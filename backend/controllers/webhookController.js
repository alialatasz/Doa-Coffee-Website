const pool = require('../config/database');
const crypto = require('crypto');
require('dotenv').config();

const MIDTRANS_SERVER_KEY = process.env.MIDTRANS_SERVER_KEY || 'SB-Mid-server-placeholder';

/**
 * Controller: Webhook / Callback Handler Notifikasi Midtrans
 * Endpoint: POST /api/payments/webhook
 * 
 * Standar Keamanan & Reliabilitas:
 * 1. Verifikasi SHA-512 Signature Hash (mencegah payload tampering / spoofing).
 * 2. Idempotency Check (mencegah pemrosesan ganda jika notifikasi dikirim ulang).
 * 3. Database Transaction (Atomic state update untuk tabel `orders`, `payments`, dan `products`).
 * 4. Pengurangan stok nyata saat status settlement/paid terkonfirmasi.
 */
async function handleMidtransWebhook(req, res) {
  const connection = await pool.getConnection();

  try {
    const notification = req.body;
    const {
      order_id,
      status_code,
      gross_amount,
      signature_key,
      transaction_status,
      fraud_status,
      payment_type,
      transaction_id,
      settlement_time
    } = notification;

    console.log(`[Midtrans Webhook Received] Order: ${order_id}, Status: ${transaction_status}, Type: ${payment_type}`);

    // 1. Verifikasi SHA-512 Signature Key
    // Formula resmi Midtrans: SHA512(order_id + status_code + gross_amount + ServerKey)
    const expectedSignature = crypto
      .createHash('sha512')
      .update(`${order_id}${status_code}${gross_amount}${MIDTRANS_SERVER_KEY}`)
      .digest('hex');

    if (signature_key !== expectedSignature) {
      console.warn(`[Security Alert] Invalid Webhook Signature for Order ${order_id}`);
      return res.status(403).json({
        status: 'error',
        message: 'Invalid signature key. Akses webhook ditolak.'
      });
    }

    // 2. Mulai Database Transaction
    await connection.beginTransaction();

    // 3. Ambil data Order & Payment saat ini
    const [orders] = await connection.query(
      `SELECT o.id, o.order_number, o.status as order_status, p.id as payment_id, p.status as payment_status
       FROM orders o
       JOIN payments p ON p.order_id = o.id
       WHERE o.order_number = ?
       LIMIT 1 FOR UPDATE`,
      [order_id]
    );

    if (orders.length === 0) {
      await connection.rollback();
      return res.status(404).json({
        status: 'error',
        message: `Order dengan nomor referensi ${order_id} tidak ditemukan.`
      });
    }

    const currentOrder = orders[0];

    // Idempotency: Jika pesanan sudah PAID dan status baru adalah settlement, jangan proses ulang stok
    if (currentOrder.order_status === 'PAID' && (transaction_status === 'settlement' || transaction_status === 'capture')) {
      await connection.commit();
      return res.status(200).json({ status: 'ok', message: 'Order sudah berstatus PAID sebelumnya.' });
    }

    let nextOrderStatus = currentOrder.order_status;
    let nextPaymentStatus = currentOrder.payment_status;
    let shouldDeductStock = false;

    // 4. State Machine Transisi Status Pembayaran Midtrans
    if (transaction_status === 'capture') {
      if (fraud_status === 'challenge') {
        nextPaymentStatus = 'PENDING';
        nextOrderStatus = 'PENDING';
      } else if (fraud_status === 'accept') {
        nextPaymentStatus = 'SUCCESS';
        nextOrderStatus = 'PAID';
        shouldDeductStock = true;
      }
    } else if (transaction_status === 'settlement') {
      nextPaymentStatus = 'SUCCESS';
      nextOrderStatus = 'PAID';
      shouldDeductStock = true;
    } else if (['cancel', 'deny', 'expire'].includes(transaction_status)) {
      nextPaymentStatus = transaction_status === 'expire' ? 'EXPIRED' : 'FAILED';
      nextOrderStatus = 'CANCELLED';
    } else if (transaction_status === 'pending') {
      nextPaymentStatus = 'PENDING';
      nextOrderStatus = 'PENDING';
    }

    // 5. Kurangi Stok Produk jika Pembayaran Sukses
    if (shouldDeductStock && currentOrder.order_status !== 'PAID') {
      const [orderItems] = await connection.query(
        'SELECT product_id, quantity FROM order_items WHERE order_id = ?',
        [currentOrder.id]
      );

      for (const item of orderItems) {
        await connection.query(
          'UPDATE products SET stock = GREATEST(0, stock - ?) WHERE id = ?',
          [item.quantity, item.product_id]
        );
      }
    }

    // 6. Update Tabel `payments`
    await connection.query(
      `UPDATE payments SET
        gateway_transaction_id = ?,
        payment_type = ?,
        status = ?,
        fraud_status = ?,
        settlement_time = ?,
        raw_gateway_response = ?
       WHERE id = ?`,
      [
        transaction_id || null,
        payment_type || null,
        nextPaymentStatus,
        fraud_status || null,
        settlement_time ? new Date(settlement_time) : (nextPaymentStatus === 'SUCCESS' ? new Date() : null),
        JSON.stringify(notification),
        currentOrder.payment_id
      ]
    );

    // 7. Update Tabel `orders`
    await connection.query(
      'UPDATE orders SET status = ? WHERE id = ?',
      [nextOrderStatus, currentOrder.id]
    );

    // Commit Database Transaction
    await connection.commit();

    console.log(`[Midtrans Webhook Processed] Order ${order_id} successfully updated to Order: ${nextOrderStatus}, Payment: ${nextPaymentStatus}`);

    return res.status(200).json({
      status: 'success',
      message: 'Notifikasi webhook Midtrans berhasil diproses.',
      data: {
        order_number: order_id,
        order_status: nextOrderStatus,
        payment_status: nextPaymentStatus
      }
    });

  } catch (error) {
    await connection.rollback();
    console.error('Webhook Error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Terjadi kegagalan server saat memproses notifikasi webhook.',
      error: error.message
    });
  } finally {
    connection.release();
  }
}

module.exports = {
  handleMidtransWebhook
};
