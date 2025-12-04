import express from "express";
import path from "path";
import productRoutes from './routes/productRoutes.js';
import authRoutes from './routes/AuthRoutes.js';

const app = express();

// === MIDDLEWARE ===
app.use(express.json());                 // parse JSON body
app.use(express.urlencoded({ extended: true })); // parse form body

// === ROUTES ===
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
