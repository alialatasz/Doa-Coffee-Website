const pool = require('../config/database');

/**
 * Controller: Mendapatkan Daftar Produk Specialty Coffee (dengan Filter & Pagination)
 */
async function getAllProducts(req, res) {
  try {
    const { origin, process: coffeeProcess, roast_level, search, page = 1, limit = 12 } = req.query;

    const offset = (Number(page) - 1) * Number(limit);
    const conditions = ['is_active = TRUE'];
    const params = [];

    if (origin) {
      conditions.push('origin LIKE ?');
      params.push(`%${origin}%`);
    }

    if (coffeeProcess) {
      conditions.push('process LIKE ?');
      params.push(`%${coffeeProcess}%`);
    }

    if (roast_level) {
      conditions.push('roast_level = ?');
      params.push(roast_level);
    }

    if (search) {
      conditions.push('(name LIKE ? OR description LIKE ? OR tasting_notes LIKE ?)');
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    // Query Total Record untuk pagination
    const [countResult] = await pool.query(
      `SELECT COUNT(*) as total FROM products ${whereClause}`,
      params
    );
    const totalItems = countResult[0].total;

    // Query Data Produk
    const query = `
      SELECT id, slug, name, description, price, stock, weight_grams,
             origin, variety, process, roast_level, altitude, tasting_notes,
             image_url, created_at
      FROM products
      ${whereClause}
      ORDER BY created_at DESC
      LIMIT ? OFFSET ?
    `;
    
    // Append limit dan offset
    const [products] = await pool.query(query, [...params, Number(limit), Number(offset)]);

    return res.status(200).json({
      status: 'success',
      data: {
        products,
        pagination: {
          total_items: totalItems,
          total_pages: Math.ceil(totalItems / Number(limit)),
          current_page: Number(page),
          limit: Number(limit)
        }
      }
    });
  } catch (error) {
    console.error('Get Products Error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Gagal mengambil data produk katalog kopi.',
      error: error.message
    });
  }
}

/**
 * Controller: Mendapatkan Detail Produk Berdasarkan Slug atau ID
 */
async function getProductDetail(req, res) {
  try {
    const { identifier } = req.params; // Bisa berupa slug atau numeric ID

    const isNumeric = /^\d+$/.test(identifier);
    const query = isNumeric
      ? 'SELECT * FROM products WHERE id = ? AND is_active = TRUE LIMIT 1'
      : 'SELECT * FROM products WHERE slug = ? AND is_active = TRUE LIMIT 1';

    const [products] = await pool.query(query, [identifier]);

    if (products.length === 0) {
      return res.status(404).json({
        status: 'error',
        message: 'Produk kopi specialty tidak ditemukan.'
      });
    }

    return res.status(200).json({
      status: 'success',
      data: { product: products[0] }
    });
  } catch (error) {
    console.error('Get Product Detail Error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Gagal mengambil detail produk.',
      error: error.message
    });
  }
}

module.exports = {
  getAllProducts,
  getProductDetail
};
