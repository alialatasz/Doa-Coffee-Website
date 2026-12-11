const pool = require('../config/database');

const ALLOWED_ROAST_LEVELS = ['LIGHT', 'LIGHT_MEDIUM', 'MEDIUM', 'MEDIUM_DARK', 'DARK'];
const ALLOWED_ORDER_STATUSES = ['PENDING', 'PAID', 'PROCESSING', 'SHIPPED', 'COMPLETED', 'CANCELLED'];

function slugify(text) {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

// ==============================================================================
// 1. ADMIN PRODUCT CRUD
// ==============================================================================

async function getAllProductsAdmin(req, res) {
  try {
    const [products] = await pool.query(
      `SELECT id, slug, name, description, price, stock, weight_grams,
              origin, variety, process, roast_level, altitude, tasting_notes,
              image_url, is_active, created_at, updated_at
       FROM products
       ORDER BY id ASC`
    );

    return res.status(200).json({
      status: 'success',
      data: { products }
    });
  } catch (error) {
    console.error('Admin Get Products Error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Gagal mengambil daftar produk admin.',
      error: error.message
    });
  }
}

async function createProduct(req, res) {
  try {
    const {
      name,
      slug,
      description,
      price,
      stock = 0,
      weight_grams = 200,
      origin,
      variety,
      process: coffeeProcess,
      roast_level = 'LIGHT_MEDIUM',
      altitude = null,
      tasting_notes = null,
      image_url = '/products/arabica-fullwash.jpg',
      is_active = true
    } = req.body;

    if (!name || !description || price === undefined || !origin || !variety || !coffeeProcess) {
      return res.status(400).json({
        status: 'error',
        message: 'Nama, deskripsi, harga, origin, varietas, dan proses wajib diisi.'
      });
    }

    if (Number(price) < 0 || Number(stock) < 0) {
      return res.status(400).json({
        status: 'error',
        message: 'Harga dan stok tidak boleh bernilai negatif.'
      });
    }

    if (!ALLOWED_ROAST_LEVELS.includes(roast_level)) {
      return res.status(400).json({
        status: 'error',
        message: `Roast level tidak valid. Pilihan: ${ALLOWED_ROAST_LEVELS.join(', ')}`
      });
    }

    const finalSlug = slug ? slugify(slug) : slugify(name);

    const [existing] = await pool.query('SELECT id FROM products WHERE slug = ? LIMIT 1', [finalSlug]);
    const uniqueSlug = existing.length > 0 ? `${finalSlug}-${Date.now().toString().slice(-4)}` : finalSlug;

    const [result] = await pool.query(
      `INSERT INTO products (
        slug, name, description, price, stock, weight_grams,
        origin, variety, process, roast_level, altitude, tasting_notes,
        image_url, is_active
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        uniqueSlug,
        String(name).trim(),
        String(description).trim(),
        Number(price),
        Number(stock),
        Number(weight_grams) || 200,
        String(origin).trim(),
        String(variety).trim(),
        String(coffeeProcess).trim(),
        roast_level,
        altitude ? String(altitude).trim() : null,
        tasting_notes ? String(tasting_notes).trim() : null,
        image_url ? String(image_url).trim() : '/products/arabica-fullwash.jpg',
        Boolean(is_active)
      ]
    );

    const [created] = await pool.query('SELECT * FROM products WHERE id = ? LIMIT 1', [result.insertId]);

    return res.status(201).json({
      status: 'success',
      message: 'Produk kopi berhasil ditambahkan.',
      data: { product: created[0] }
    });
  } catch (error) {
    console.error('Admin Create Product Error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Gagal menambahkan produk baru.',
      error: error.message
    });
  }
}

async function updateProduct(req, res) {
  try {
    const { id } = req.params;
    const [existingRows] = await pool.query('SELECT * FROM products WHERE id = ? LIMIT 1', [id]);

    if (existingRows.length === 0) {
      return res.status(404).json({
        status: 'error',
        message: 'Produk tidak ditemukan.'
      });
    }

    const current = existingRows[0];
    const {
      name = current.name,
      slug = current.slug,
      description = current.description,
      price = current.price,
      stock = current.stock,
      weight_grams = current.weight_grams,
      origin = current.origin,
      variety = current.variety,
      process: coffeeProcess = current.process,
      roast_level = current.roast_level,
      altitude = current.altitude,
      tasting_notes = current.tasting_notes,
      image_url = current.image_url,
      is_active = current.is_active
    } = req.body;

    if (!ALLOWED_ROAST_LEVELS.includes(roast_level)) {
      return res.status(400).json({
        status: 'error',
        message: `Roast level tidak valid. Pilihan: ${ALLOWED_ROAST_LEVELS.join(', ')}`
      });
    }

    await pool.query(
      `UPDATE products SET
        slug = ?, name = ?, description = ?, price = ?, stock = ?, weight_grams = ?,
        origin = ?, variety = ?, process = ?, roast_level = ?, altitude = ?,
        tasting_notes = ?, image_url = ?, is_active = ?
       WHERE id = ?`,
      [
        slugify(slug),
        String(name).trim(),
        String(description).trim(),
        Number(price),
        Number(stock),
        Number(weight_grams) || 200,
        String(origin).trim(),
        String(variety).trim(),
        String(coffeeProcess).trim(),
        roast_level,
        altitude ? String(altitude).trim() : null,
        tasting_notes ? String(tasting_notes).trim() : null,
        image_url ? String(image_url).trim() : '/products/arabica-fullwash.jpg',
        Boolean(is_active),
        id
      ]
    );

    const [updated] = await pool.query('SELECT * FROM products WHERE id = ? LIMIT 1', [id]);

    return res.status(200).json({
      status: 'success',
      message: 'Produk berhasil diperbarui.',
      data: { product: updated[0] }
    });
  } catch (error) {
    console.error('Admin Update Product Error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Gagal memperbarui produk.',
      error: error.message
    });
  }
}

async function deleteProduct(req, res) {
  try {
    const { id } = req.params;
    const [existingRows] = await pool.query('SELECT id, name FROM products WHERE id = ? LIMIT 1', [id]);

    if (existingRows.length === 0) {
      return res.status(404).json({
        status: 'error',
        message: 'Produk tidak ditemukan.'
      });
    }

    // Cek apakah produk sudah pernah dipesan (terikat FK order_items)
    const [referenced] = await pool.query(
      'SELECT COUNT(*) as cnt FROM order_items WHERE product_id = ?',
      [id]
    );

    if (referenced[0].cnt > 0) {
      await pool.query('UPDATE products SET is_active = FALSE WHERE id = ?', [id]);
      return res.status(200).json({
        status: 'success',
        message: 'Produk memiliki riwayat transaksi sehingga dinonaktifkan (arsip) agar riwayat order tetap aman.',
        data: { id: Number(id), mode: 'archived' }
      });
    }

    await pool.query('DELETE FROM products WHERE id = ?', [id]);
    return res.status(200).json({
      status: 'success',
      message: 'Produk berhasil dihapus permanen.',
      data: { id: Number(id), mode: 'deleted' }
    });
  } catch (error) {
    console.error('Admin Delete Product Error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Gagal menghapus produk.',
      error: error.message
    });
  }
}

// ==============================================================================
// 2. ADMIN ORDER MANAGEMENT & TRACKING NUMBER (RESI)
// ==============================================================================

async function getAllOrdersAdmin(req, res) {
  try {
    const [orders] = await pool.query(
      `SELECT o.*, p.status AS payment_status, p.payment_type, p.settlement_time, p.snap_token
       FROM orders o
       LEFT JOIN payments p ON p.order_id = o.id
       ORDER BY o.created_at DESC`
    );

    const [allItems] = await pool.query(
      `SELECT id, order_id, product_id, product_name, quantity, unit_price, subtotal, grind_size
       FROM order_items
       ORDER BY id ASC`
    );

    const itemsByOrder = new Map();
    for (const item of allItems) {
      if (!itemsByOrder.has(item.order_id)) {
        itemsByOrder.set(item.order_id, []);
      }
      itemsByOrder.get(item.order_id).push(item);
    }

    const enrichedOrders = orders.map((order) => ({
      ...order,
      items: itemsByOrder.get(order.id) || []
    }));

    const summary = {
      total_orders: enrichedOrders.length,
      paid_orders: enrichedOrders.filter((o) => ['PAID', 'PROCESSING', 'SHIPPED', 'COMPLETED'].includes(o.status)).length,
      pending_orders: enrichedOrders.filter((o) => o.status === 'PENDING').length,
      total_revenue: enrichedOrders
        .filter((o) => ['PAID', 'PROCESSING', 'SHIPPED', 'COMPLETED'].includes(o.status))
        .reduce((acc, o) => acc + Number(o.total_amount || 0), 0)
    };

    return res.status(200).json({
      status: 'success',
      data: {
        summary,
        orders: enrichedOrders
      }
    });
  } catch (error) {
    console.error('Admin Get Orders Error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Gagal mengambil daftar pesanan.',
      error: error.message
    });
  }
}

async function updateOrderAdmin(req, res) {
  try {
    const { id } = req.params;
    const { status, tracking_number, shipping_courier, shipping_service } = req.body;

    const [existingRows] = await pool.query('SELECT * FROM orders WHERE id = ? LIMIT 1', [id]);
    if (existingRows.length === 0) {
      return res.status(404).json({
        status: 'error',
        message: 'Pesanan tidak ditemukan.'
      });
    }

    const current = existingRows[0];
    const nextStatus = status || current.status;

    if (!ALLOWED_ORDER_STATUSES.includes(nextStatus)) {
      return res.status(400).json({
        status: 'error',
        message: `Status order tidak valid. Pilihan: ${ALLOWED_ORDER_STATUSES.join(', ')}`
      });
    }

    const nextTracking =
      tracking_number !== undefined ? (String(tracking_number).trim() || null) : current.tracking_number;
    const nextCourier = shipping_courier ? String(shipping_courier).trim() : current.shipping_courier;
    const nextService = shipping_service ? String(shipping_service).trim() : current.shipping_service;

    await pool.query(
      `UPDATE orders SET
        status = ?,
        tracking_number = ?,
        shipping_courier = ?,
        shipping_service = ?
       WHERE id = ?`,
      [nextStatus, nextTracking, nextCourier, nextService, id]
    );

    const [updated] = await pool.query(
      `SELECT o.*, p.status AS payment_status, p.payment_type, p.settlement_time
       FROM orders o
       LEFT JOIN payments p ON p.order_id = o.id
       WHERE o.id = ? LIMIT 1`,
      [id]
    );

    return res.status(200).json({
      status: 'success',
      message: 'Status pesanan & nomor resi berhasil diperbarui.',
      data: { order: updated[0] }
    });
  } catch (error) {
    console.error('Admin Update Order Error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Gagal memperbarui pesanan.',
      error: error.message
    });
  }
}

module.exports = {
  getAllProductsAdmin,
  createProduct,
  updateProduct,
  deleteProduct,
  getAllOrdersAdmin,
  updateOrderAdmin
};
