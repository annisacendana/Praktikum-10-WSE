Web Service Engineering

Identitas

Nama: An Nisa Putri Cendana

NIM: 230104040120

Praktikum: 10

Topik: Simulasi API Key & OAuth2 (JWT)

Teknologi: Node.js, Express.js, MongoDB Atlas

📌 Deskripsi Singkat

Praktikum ini bertujuan untuk membangun Web Service menggunakan Node.js dan Express dengan:

Autentikasi API Key untuk akses publik

Autentikasi JWT (OAuth2-style) untuk akses privat

Penyimpanan data menggunakan MongoDB Atlas (Free Tier)

🗂 Struktur Project
P10-oauth2-api-key-230104040120/
├─ server.js
├─ .env
├─ models/
│  ├─ Product.js
│  ├─ User.js
│  └─ ApiKey.js
├─ controllers/
│  ├─ productController.js
│  └─ authController.js
├─ middleware/
│  ├─ validateApiKey.js
│  └─ validateToken.js
├─ routes/
│  ├─ productRoutes.js
│  └─ authRoutes.js
└─ seeders/
   └─ seed.js

⚙️ Konfigurasi Environment

File .env:

PORT=3000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/p10_simulator_db
JWT_SECRET=jwt_secret_praktikum10

🚀 Menjalankan Aplikasi

Install dependency:

npm install


Jalankan server:

node server.js


Jalankan seeder:

node seeders/seed.js

🔑 Testing API (Postman)
1️⃣ API Key (Public)

GET

http://localhost:3000/api/v1/products/public


Header:

x-api-key: PRACTICUM_API_KEY_A_1234567890

2️⃣ Login JWT

POST

http://localhost:3000/api/v1/auth/token


Body (JSON):

{
  "username": "admin",
  "password": "password123"
}

3️⃣ CRUD Produk (Admin)

Header:

Authorization: Bearer <access_token>


POST

http://localhost:3000/api/v1/products/private


Body:

{
  "name": "Produk X",
  "price": 10000,
  "stock": 5
}

4️⃣ Role-based Access

Admin → bisa CREATE, UPDATE, DELETE

User biasa → akses ditolak (403 Forbidden)

✅ Kesimpulan

API Key berhasil digunakan untuk akses publik

JWT berhasil digunakan untuk autentikasi user

Role-based authorization berjalan dengan baik

MongoDB Atlas Free Tier berhasil digunakan