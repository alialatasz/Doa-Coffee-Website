const pool = require('../config/database');

const ALLOWED_STATUSES = ['NEW', 'READ', 'REPLIED'];

/**
 * Public: Simpan pesan dari halaman /contact ke tabel contact_messages
 */
async function submitContactMessage(req, res) {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        status: 'error',
        message: 'Nama, email, dan pesan wajib diisi.'
      });
    }

    const trimmedName = String(name).trim();
    const trimmedEmail = String(email).trim().toLowerCase();
    const trimmedMessage = String(message).trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      return res.status(400).json({
        status: 'error',
        message: 'Format alamat email tidak valid.'
      });
    }

    if (trimmedMessage.length < 5) {
      return res.status(400).json({
        status: 'error',
        message: 'Pesan terlalu singkat (minimal 5 karakter).'
      });
    }

    const [result] = await pool.query(
      `INSERT INTO contact_messages (name, email, message, status)
       VALUES (?, ?, ?, 'NEW')`,
      [trimmedName, trimmedEmail, trimmedMessage]
    );

    return res.status(201).json({
      status: 'success',
      message: 'Pesan Anda berhasil terkirim dan tersimpan.',
      data: {
        id: result.insertId,
        name: trimmedName,
        email: trimmedEmail,
        status: 'NEW'
      }
    });
  } catch (error) {
    console.error('Submit Contact Message Error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Gagal menyimpan pesan kontak.',
      error: error.message
    });
  }
}

/**
 * Admin: Daftar semua pesan kontak masuk
 */
async function getContactMessages(req, res) {
  try {
    const [messages] = await pool.query(
      `SELECT id, name, email, message, status, created_at, updated_at
       FROM contact_messages
       ORDER BY created_at DESC`
    );

    return res.status(200).json({
      status: 'success',
      data: { messages }
    });
  } catch (error) {
    console.error('Get Contact Messages Error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Gagal mengambil daftar pesan kontak.',
      error: error.message
    });
  }
}

/**
 * Admin: Ubah status pesan kontak (NEW / READ / REPLIED)
 */
async function updateContactMessageStatus(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!ALLOWED_STATUSES.includes(status)) {
      return res.status(400).json({
        status: 'error',
        message: `Status tidak valid. Pilihan: ${ALLOWED_STATUSES.join(', ')}`
      });
    }

    const [result] = await pool.query(
      'UPDATE contact_messages SET status = ? WHERE id = ?',
      [status, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        status: 'error',
        message: 'Pesan tidak ditemukan.'
      });
    }

    return res.status(200).json({
      status: 'success',
      message: 'Status pesan berhasil diperbarui.',
      data: { id: Number(id), status }
    });
  } catch (error) {
    console.error('Update Contact Message Status Error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Gagal memperbarui status pesan.',
      error: error.message
    });
  }
}

module.exports = {
  submitContactMessage,
  getContactMessages,
  updateContactMessageStatus
};
