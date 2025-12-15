require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const productRoutes = require('./routes/productRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// route test
app.get('/', (req, res) => {
  res.json({
    message: 'Server berjalan!',
    praktikum: 'P10 - API Key & OAuth2 (JWT)'
  });
});

// routes utama
app.use('/api/v1/products', productRoutes);
app.use('/api/v1/auth', authRoutes);

// koneksi MongoDB
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('✅ Koneksi ke MongoDB Atlas Berhasil!');
    app.listen(PORT, () => {
      console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ Gagal koneksi MongoDB:', err.message);
  });
