const pool = require('../config/database');
const { snap } = require('../config/midtrans');
const crypto = require('crypto');

/**
 * Controller: Checkout & Generate Midtrans Snap Token
 * 
 * Flow:
 * 1. Validasi input keranjang belanja dan alamat pengiriman.
 * 2. Cek ketersediaan stok & verifikasi harga terkini langsung dari Database (Server-side validation).
 * 3. Buka Database Transaction (ACID).
 * 4. Buat Order ID unik (misal: DOA-ORD-20261030-ABCDE).
 * 5. Insert ke tabel `orders` & `order_items`.
 * 6. Panggil Midtrans Snap API `createTransaction`.
 * 7. Simpan entri awal ke tabel `payments` (status: PENDING, simpan snap_token).
 * 8. Commit transaksi dan kirimkan snapToken ke frontend.
 */
async function createCheckoutSession(req, res) {
  // Ambil koneksi dari pool untuk database transaction
  const connection = await pool.getConnection();

  try {
    const userId = req.user ? req.user.id : null;
    const { items, shippingDetails } = req.body;

    // 1. Validasi payload awal
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        status: 'error',
        message: 'Keranjang belanja kosong. Harap pilih produk terlebih dahulu.'
      });
    }

    if (!shippingDetails || !shippingDetails.recipient_name || !shippingDetails.address || !shippingDetails.phone) {
      return res.status(400).json({
        status: 'error',
        message: 'Detail pengiriman (nama, alamat, no. telepon) wajib diisi lengkap.'
      });
    }

    // 2. Mulai Database Transaction
    await connection.beginTransaction();

    // 3. Ekstraksi ID produk & kunci baris (Pessimistic Read / Stock Verification)
    const productIds = items.map(item => item.product_id);
    const placeholders = productIds.map(() => '?').join(',');

    const [dbProducts] = await connection.query(
      `SELECT id, name, price, stock, is_active FROM products WHERE id IN (${placeholders}) FOR UPDATE`,
      productIds
    );

    const productMap = new Map();
    dbProducts.forEach(p => productMap.set(p.id, p));

    let itemsSubtotal = 0;
    const verifiedOrderItems = [];
    const midtransItemDetails = [];

    // Verifikasi ketersediaan stok dan hitung ulang harga di sisi server
    for (const item of items) {
      const dbProduct = productMap.get(item.product_id);

      if (!dbProduct || !dbProduct.is_active) {
        throw new Error(`Produk dengan ID ${item.product_id} tidak ditemukan atau sudah tidak aktif.`);
      }

      if (dbProduct.stock < item.quantity) {
        throw new Error(`Stok untuk kopi "${dbProduct.name}" tidak mencukupi (Tersedia: ${dbProduct.stock}, Diminta: ${item.quantity}).`);
      }

      const unitPrice = Number(dbProduct.price);
      const subtotal = unitPrice * item.quantity;
      itemsSubtotal += subtotal;

      verifiedOrderItems.push({
        product_id: dbProduct.id,
        product_name: dbProduct.name,
        quantity: item.quantity,
        unit_price: unitPrice,
        subtotal: subtotal,
        grind_size: item.grind_size || 'WHOLE_BEAN'
      });

      // Format item untuk Midtrans Snap
      midtransItemDetails.push({
        id: `PROD-${dbProduct.id}`,
        price: Math.round(unitPrice),
        quantity: item.quantity,
        name: dbProduct.name.substring(0, 50) // Midtrans batas nama 50 char
      });
    }

    // Hitung Ongkos Kirim (Flat rate atau dari kurir yang dipilih)
    const shippingFee = Number(shippingDetails.shipping_fee) || 20000;
    const totalAmount = itemsSubtotal + shippingFee;

    // Tambahkan baris shipping fee ke item details Midtrans
    midtransItemDetails.push({
      id: 'SHIPPING-FEE',
      price: Math.round(shippingFee),
      quantity: 1,
      name: `Ongkir (${shippingDetails.courier || 'JNE/SiCepat'})`
    });

    // 4. Generate Order Number Unik
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const randomHex = crypto.randomBytes(3).toString('hex').toUpperCase();
    const orderNumber = `DOA-ORD-${dateStr}-${randomHex}`;

    // 5. Insert ke tabel `orders`
    const insertOrderQuery = `
      INSERT INTO orders (
        order_number, user_id, total_amount, items_subtotal, shipping_fee,
        status, shipping_recipient_name, shipping_phone, shipping_address,
        shipping_city, shipping_postal_code, shipping_courier, shipping_service
      ) VALUES (?, ?, ?, ?, ?, 'PENDING', ?, ?, ?, ?, ?, ?, ?)
    `;

    // Pastikan user_id valid untuk guest checkout (mencegah error FK pada database baru)
    let finalUserId = userId;
    if (!finalUserId) {
      const [guestUsers] = await connection.query(
        'SELECT id FROM users WHERE id = 1 OR email = ? ORDER BY id ASC LIMIT 1',
        ['guest@doacoffee.com']
      );

      if (guestUsers.length > 0) {
        finalUserId = guestUsers[0].id;
      } else {
        const [newGuest] = await connection.query(
          `INSERT INTO users (name, email, password_hash, role)
           VALUES ('Guest Customer', 'guest@doacoffee.com', '$2a$12$5qXNnlP8rh83/fC5ZQkmI.RPk0ffDyehEPQtpRxR1oASf.oy2iswG', 'customer')`
        );
        finalUserId = newGuest.insertId;
      }
    }

    const [orderResult] = await connection.query(insertOrderQuery, [
      orderNumber,
      finalUserId,
      totalAmount,
      itemsSubtotal,
      shippingFee,
      shippingDetails.recipient_name,
      shippingDetails.phone,
      shippingDetails.address,
      shippingDetails.city || 'Jakarta',
      shippingDetails.postal_code || '10000',
      shippingDetails.courier || 'JNE',
      shippingDetails.service || 'REG'
    ]);

    const orderId = orderResult.insertId;

    // 6. Insert ke tabel `order_items`
    for (const orderItem of verifiedOrderItems) {
      await connection.query(
        `INSERT INTO order_items (order_id, product_id, product_name, quantity, unit_price, subtotal, grind_size)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          orderId,
          orderItem.product_id,
          orderItem.product_name,
          orderItem.quantity,
          orderItem.unit_price,
          orderItem.subtotal,
          orderItem.grind_size
        ]
      );
    }

    // 7. Siapkan Payload Transaksi Midtrans Snap
    const snapParameter = {
      transaction_details: {
        order_id: orderNumber, // Gunakan order_number sebagai identitas transaksi Midtrans
        gross_amount: Math.round(totalAmount)
      },
      item_details: midtransItemDetails,
      customer_details: {
        first_name: shippingDetails.recipient_name,
        email: shippingDetails.email || (req.user ? req.user.email : 'customer@doacoffee.com'),
        phone: shippingDetails.phone,
        billing_address: {
          first_name: shippingDetails.recipient_name,
          phone: shippingDetails.phone,
          address: shippingDetails.address,
          city: shippingDetails.city || 'Jakarta',
          postal_code: shippingDetails.postal_code || '10000'
        },
        shipping_address: {
          first_name: shippingDetails.recipient_name,
          phone: shippingDetails.phone,
          address: shippingDetails.address,
          city: shippingDetails.city || 'Jakarta',
          postal_code: shippingDetails.postal_code || '10000'
        }
      },
      callbacks: {
        finish: `${process.env.CLIENT_URL || 'http://localhost:3000'}/order/success?order_id=${orderNumber}`
      }
    };

    // 8. Panggil Midtrans Snap Client
    let snapToken = null;
    let redirectUrl = null;
    let isMockMode = false;

    try {
      const transaction = await snap.createTransaction(snapParameter);
      snapToken = transaction.token;
      redirectUrl = transaction.redirect_url;
    } catch (midtransError) {
      // Jika kredensial Midtrans masih default / placeholder / return 401 Unauthorized
      const isPlaceholder = !process.env.MIDTRANS_SERVER_KEY || process.env.MIDTRANS_SERVER_KEY.includes('placeholder');
      const isAuthError = midtransError.message && midtransError.message.includes('401');

      if (isPlaceholder || isAuthError) {
        console.warn('⚠️ [Development Notice] Server Key Midtrans belum diisi dengan kredensial Sandbox asli.');
        console.warn('👉 Menghasilkan Dev Mock Snap Token agar pesanan tetap tersimpan di Database MySQL.');
        isMockMode = true;
        snapToken = `DEV_MOCK_SNAP_${orderNumber}`;
        redirectUrl = `${process.env.CLIENT_URL || 'http://localhost:3000'}/order/success?order_id=${orderNumber}`;
      } else {
        throw midtransError;
      }
    }

    // 9. Simpan Record ke Tabel `payments`
    await connection.query(
      `INSERT INTO payments (order_id, snap_token, redirect_url, gross_amount, status)
       VALUES (?, ?, ?, ?, 'PENDING')`,
      [orderId, snapToken, redirectUrl, totalAmount]
    );

    // Commit seluruh operasi database
    await connection.commit();

    return res.status(201).json({
      status: 'success',
      message: 'Sesi checkout berhasil dibuat.',
      data: {
        order_id: orderId,
        order_number: orderNumber,
        snap_token: snapToken,
        redirect_url: redirectUrl,
        total_amount: totalAmount,
        items_subtotal: itemsSubtotal,
        shipping_fee: shippingFee,
        is_mock_mode: isMockMode
      }
    });

  } catch (error) {
    // Rollback jika terjadi kesalahan saat proses DB
    await connection.rollback();
    console.error('Checkout Error:', error);

    return res.status(500).json({
      status: 'error',
      message: error.message || 'Gagal memproses checkout dan inisialisasi pembayaran.'
    });
  } finally {
    connection.release();
  }
}

module.exports = {
  createCheckoutSession
};
