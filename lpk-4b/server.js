require("dotenv").config();

// Mengatur DNS agar Node.js bisa menemukan MongoDB Atlas
const dns = require("dns");
dns.setServers(["1.1.1.1", "8.8.8.8"]);

// Memanggil library
const express = require("express");
const mongoose = require("mongoose");
const itemsRouter = require("./routes/items");

// Membuat aplikasi Express
const app = express();

// Agar Express bisa membaca JSON
app.use(express.json());

// Menghubungkan route items
app.use("/api/items", itemsRouter);

// Menentukan port server
const PORT = process.env.PORT || 3000;

// Menghubungkan ke MongoDB Atlas
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("✅ MongoDB terhubung");

        // Menjalankan server
        app.listen(PORT, () => {
            console.log(`🚀 Server: http://localhost:${PORT}`);
        });
    })
    .catch(err => {
        console.error("❌ Gagal koneksi MongoDB:", err.message);
        process.exit(1);
    });
