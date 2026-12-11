const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');
const productController = require('../controllers/productController');
const checkoutController = require('../controllers/checkoutController');
const webhookController = require('../controllers/webhookController');
const contactController = require('../controllers/contactController');
const adminController = require('../controllers/adminController');
const { verifyToken, optionalToken, requireAdmin } = require('../middleware/authMiddleware');
const pool = require('../config/database');

// ==========================================
// 1. AUTHENTICATION ROUTES
// ==========================================
router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);
router.get('/auth/me', verifyToken, authController.getProfile);

// ==========================================
// 2. PRODUCT CATALOG ROUTES (PUBLIC)
// ==========================================
router.get('/products', productController.getAllProducts);
router.get('/products/:identifier', productController.getProductDetail);

// ==========================================
// 3. CONTACT MESSAGES ROUTE (PUBLIC)
// ==========================================
router.post('/contact', contactController.submitContactMessage);

// ==========================================
// 4. CHECKOUT & ORDERS ROUTES
// ==========================================
router.post('/orders/checkout', optionalToken, checkoutController.createCheckoutSession);

// Daftar order milik user yang sedang login
router.get('/orders/my-orders', verifyToken, async (req, res) => {
  try {
    const [orders] = await pool.query(
      `SELECT o.*, p.status AS payment_status, p.payment_type, p.settlement_time
       FROM orders o
       LEFT JOIN payments p ON p.order_id = o.id
       WHERE o.user_id = ?
       ORDER BY o.created_at DESC`,
      [req.user.id]
    );
    return res.status(200).json({
      status: 'success',
      data: { orders }
    });
  } catch (error) {
    return res.status(500).json({ status: 'error', message: error.message });
  }
});

// Endpoint cek status order by order_number
router.get('/orders/:orderNumber', async (req, res) => {
  try {
    const { orderNumber } = req.params;
    const [orders] = await pool.query(
      `SELECT o.*, p.status as payment_status, p.payment_type, p.settlement_time
       FROM orders o
       LEFT JOIN payments p ON p.order_id = o.id
       WHERE o.order_number = ?
       LIMIT 1`,
      [orderNumber]
    );

    if (orders.length === 0) {
      return res.status(404).json({ status: 'error', message: 'Order tidak ditemukan.' });
    }

    const [items] = await pool.query(
      'SELECT * FROM order_items WHERE order_id = ?',
      [orders[0].id]
    );

    return res.status(200).json({
      status: 'success',
      data: {
        order: orders[0],
        items
      }
    });
  } catch (error) {
    return res.status(500).json({ status: 'error', message: error.message });
  }
});

// ==========================================
// 5. PAYMENT GATEWAY WEBHOOK
// ==========================================
router.post('/payments/webhook', webhookController.handleMidtransWebhook);

// ==========================================
// 6. ADMIN ROUTES (JWT + ROLE ADMIN)
// ==========================================
router.get('/admin/products', verifyToken, requireAdmin, adminController.getAllProductsAdmin);
router.post('/admin/products', verifyToken, requireAdmin, adminController.createProduct);
router.put('/admin/products/:id', verifyToken, requireAdmin, adminController.updateProduct);
router.delete('/admin/products/:id', verifyToken, requireAdmin, adminController.deleteProduct);

router.get('/admin/orders', verifyToken, requireAdmin, adminController.getAllOrdersAdmin);
router.patch('/admin/orders/:id', verifyToken, requireAdmin, adminController.updateOrderAdmin);

router.get('/admin/messages', verifyToken, requireAdmin, contactController.getContactMessages);
router.patch('/admin/messages/:id', verifyToken, requireAdmin, contactController.updateContactMessageStatus);

module.exports = router;
