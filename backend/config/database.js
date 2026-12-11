const mysql = require('mysql2/promise');
require('dotenv').config();

// Konfigurasi MySQL Connection Pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'doa_coffee',
  port: Number(process.env.DB_PORT) || 3306,
  waitForConnections: true,
  connectionLimit: 15,
  queueLimit: 0,
  decimalNumbers: true // Memastikan field DECIMAL dikonversi ke number di JS
});

// Helper untuk uji koneksi pool
async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Connected to MySQL database successfully.');
    connection.release();
  } catch (error) {
    console.error('❌ Error connecting to MySQL database:', error.message || error.code || error);
  }
}

testConnection();

module.exports = pool;
