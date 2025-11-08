const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql2');
const cors = require('cors');

// Import library yang diperlukan
const app = express();
app.use(cors());             // Aktifkan CORS agar bisa diakses dari browser
app.use(bodyParser.json());  // Izinkan parsing body JSON

// Konfigurasi koneksi ke database MySQL
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'book_manager'
});

// Endpoint GET - Mengambil semua data media
// URL: http://localhost:3000/media
app.get('/media', (req, res) => {
  pool.query('SELECT * FROM media ORDER BY id_media ASC', (err, results) => {
    if (err) return res.status(500).json({ message: 'Gagal mengambil data.' });
    res.json(results);
  });
});

// Endpoint POST - Menambahkan data media baru
// URL: http://localhost:3000/media
// Body: { "judul": "...", "tahun_rilis": 2023, "genre": "..." }
app.post('/media', (req, res) => {
  const { judul, tahun_rilis, genre } = req.body;

  if (!judul || !tahun_rilis || !genre)
    return res.status(400).json({ message: 'Semua kolom wajib diisi.' });

  pool.query(
    'INSERT INTO media (judul, tahun_rilis, genre) VALUES (?, ?, ?)',
    [judul, tahun_rilis, genre],
    (err, result) => {
      if (err) return res.status(500).json({ message: 'Gagal menambah data.' });
      res.status(201).json({ message: 'Data berhasil ditambahkan.', id: result.insertId });
    }
  );
});

// Endpoint PUT - Memperbarui data media berdasarkan id_media
// URL: http://localhost:3000/media/:id_media
// Body: { "judul": "...", "tahun_rilis": 2020, "genre": "..." }
app.put('/media/:id_media', (req, res) => {
  const { id_media } = req.params;
  const { judul, tahun_rilis, genre } = req.body;

  pool.query(
    'UPDATE media SET judul=?, tahun_rilis=?, genre=? WHERE id_media=?',
    [judul, tahun_rilis, genre, id_media],
    (err, result) => {
      if (err) return res.status(500).json({ message: 'Gagal memperbarui data.' });
      if (result.affectedRows === 0)
        return res.status(404).json({ message: 'Media tidak ditemukan.' });
      res.json({ message: 'Data berhasil diperbarui.' });
    }
  );
});

// Endpoint DELETE - Menghapus data media berdasarkan id_media
// URL: http://localhost:3000/media/:id_media
app.delete('/media/:id_media', (req, res) => {
  const { id_media } = req.params;

  pool.query('DELETE FROM media WHERE id_media=?', [id_media], (err, result) => {
    if (err) return res.status(500).json({ message: 'Gagal menghapus data.' });
    if (result.affectedRows === 0)
      return res.status(404).json({ message: 'Media tidak ditemukan.' });
    res.status(204).send();
  });
});

// Jalankan server di port 3000
const PORT = 3000;
app.listen(PORT, () => console.log(`✅ Server berjalan di http://localhost:${PORT}`));
