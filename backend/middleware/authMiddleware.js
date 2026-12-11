const jwt = require('jsonwebtoken');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET || 'your_super_secret_jwt_key_doa_coffee_2026';

/**
 * Middleware untuk verifikasi JWT pada protected routes
 */
function verifyToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      status: 'error',
      message: 'Akses ditolak: Token autentikasi tidak ditemukan atau format tidak valid.'
    });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // { id, email, role }
    next();
  } catch (error) {
    return res.status(403).json({
      status: 'error',
      message: 'Token tidak valid atau telah kedaluwarsa.',
      details: error.message
    });
  }
}

/**
 * Middleware opsional: Mengambil user jika token ada, tapi tidak memblokir guest
 */
function optionalToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    try {
      req.user = jwt.verify(token, JWT_SECRET);
    } catch (e) {
      // Abaikan jika token invalid untuk rute publik/guest
    }
  }
  next();
}

/**
 * Middleware verifikasi role Admin
 */
function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({
      status: 'error',
      message: 'Akses ditolak: Memerlukan hak akses administrator.'
    });
  }
  next();
}

module.exports = {
  verifyToken,
  optionalToken,
  requireAdmin
};
