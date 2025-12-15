const Product = require('../models/Product');

/* =========================
   PUBLIC (API KEY)
========================= */
async function getPublicProducts(req, res) {
  try {
    const products = await Product.find();
    res.status(200).json({
      message: 'Daftar produk (akses publik)',
      data: products
    });
  } catch (err) {
    res.status(500).json({
      message: 'Gagal mengambil produk'
    });
  }
}

/* =========================
   PRIVATE (JWT)
========================= */
async function createProduct(req, res) {
  if (req.user.role !== 'admin') {
    return res.status(403).json({
      message: 'Hanya admin yang boleh menambah produk'
    });
  }

  try {
    const product = await Product.create(req.body);
    res.status(201).json({
      message: 'Produk berhasil dibuat',
      data: product
    });
  } catch (err) {
    res.status(500).json({
      message: 'Gagal membuat produk'
    });
  }
}

async function updateProduct(req, res) {
  if (req.user.role !== 'admin') {
    return res.status(403).json({
      message: 'Hanya admin yang boleh mengubah produk'
    });
  }

  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!product) {
      return res.status(404).json({
        message: 'Produk tidak ditemukan'
      });
    }

    res.status(200).json({
      message: 'Produk berhasil diupdate',
      data: product
    });
  } catch (err) {
    res.status(500).json({
      message: 'Gagal update produk'
    });
  }
}

async function deleteProduct(req, res) {
  if (req.user.role !== 'admin') {
    return res.status(403).json({
      message: 'Hanya admin yang boleh menghapus produk'
    });
  }

  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: 'Produk tidak ditemukan'
      });
    }

    res.status(200).json({
      message: 'Produk berhasil dihapus'
    });
  } catch (err) {
    res.status(500).json({
      message: 'Gagal menghapus produk'
    });
  }
}

module.exports = {
  getPublicProducts,
  createProduct,
  updateProduct,
  deleteProduct
};
