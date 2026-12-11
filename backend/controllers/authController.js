const pool = require('../config/database');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'your_super_secret_jwt_key_doa_coffee_2026';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

/**
 * Controller: Registrasi User Baru
 */
async function register(req, res) {
  try {
    const { name, email, password, phone, address, city, postal_code } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'Nama, email, dan password wajib diisi.'
      });
    }

    // Cek apakah email sudah terdaftar
    const [existingUsers] = await pool.query(
      'SELECT id FROM users WHERE email = ? LIMIT 1',
      [email.toLowerCase()]
    );

    if (existingUsers.length > 0) {
      return res.status(409).json({
        status: 'error',
        message: 'Email sudah terdaftar. Silakan gunakan email lain atau login.'
      });
    }

    // Hash password dengan salt 12 rounds
    const salt = await bcrypt.genSalt(12);
    const passwordHash = await bcrypt.hash(password, salt);

    // Simpan user baru
    const [result] = await pool.query(
      `INSERT INTO users (name, email, password_hash, phone, address, city, postal_code, role)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'customer')`,
      [name, email.toLowerCase(), passwordHash, phone || null, address || null, city || null, postal_code || null]
    );

    const userId = result.insertId;

    // Generate JWT token
    const token = jwt.sign(
      { id: userId, email: email.toLowerCase(), role: 'customer' },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    return res.status(201).json({
      status: 'success',
      message: 'Registrasi berhasil.',
      data: {
        token,
        user: {
          id: userId,
          name,
          email: email.toLowerCase(),
          role: 'customer'
        }
      }
    });
  } catch (error) {
    console.error('Register Error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Terjadi kesalahan pada server saat registrasi.',
      error: error.message
    });
  }
}

/**
 * Controller: Login Pengguna & JWT Issuance
 */
async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'Email dan password wajib diisi.'
      });
    }

    // Cari user berdasarkan email
    const [users] = await pool.query(
      'SELECT id, name, email, password_hash, role, phone, address, city, postal_code FROM users WHERE email = ? LIMIT 1',
      [email.toLowerCase()]
    );

    if (users.length === 0) {
      return res.status(401).json({
        status: 'error',
        message: 'Kredensial tidak valid: Email atau kata sandi salah.'
      });
    }

    const user = users[0];

    // Bandingkan password plaintext dengan bcrypt hash
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({
        status: 'error',
        message: 'Kredensial tidak valid: Email atau kata sandi salah.'
      });
    }

    // Generate token JWT
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    return res.status(200).json({
      status: 'success',
      message: 'Login berhasil.',
      data: {
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          phone: user.phone,
          address: user.address,
          city: user.city,
          postal_code: user.postal_code
        }
      }
    });
  } catch (error) {
    console.error('Login Error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Terjadi kesalahan server saat login.',
      error: error.message
    });
  }
}

/**
 * Controller: Get User Profile (Protected)
 */
async function getProfile(req, res) {
  try {
    const userId = req.user.id;
    const [rows] = await pool.query(
      'SELECT id, name, email, phone, address, city, postal_code, role, created_at FROM users WHERE id = ?',
      [userId]
    );

    if (rows.length === 0) {
      return res.status(404).json({ status: 'error', message: 'User tidak ditemukan.' });
    }

    return res.status(200).json({
      status: 'success',
      data: { user: rows[0] }
    });
  } catch (error) {
    return res.status(500).json({ status: 'error', message: error.message });
  }
}

module.exports = {
  register,
  login,
  getProfile
};
