require('dotenv').config();
const mongoose = require('mongoose');

const Product = require('../models/Product');
const User = require('../models/User');
const ApiKey = require('../models/ApiKey');

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Koneksi MongoDB Berhasil (Seeder)');

    await Product.deleteMany();
    await User.deleteMany();
    await ApiKey.deleteMany();

    await Product.insertMany([
      { name: 'Laptop A', price: 15000000, stock: 10 },
      { name: 'Mouse B', price: 150000, stock: 50 }
    ]);

    await User.create({
      username: 'admin',
      password: 'password123',
      role: 'admin'
    });

    await User.create({
      username: 'userbiasa',
      password: 'userpass',
      role: 'user'
    });

    await ApiKey.create({
      key: 'PRACTICUM_API_KEY_A_1234567890',
      owner: 'Public Client',
      status: 'active'
    });

    console.log('✅ Seeder berhasil dijalankan');
    process.exit();
  } catch (err) {
    console.error('❌ Seeder error:', err.message);
    process.exit(1);
  }
}

seed();
