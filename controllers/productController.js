import { Product } from "../models/productModel.js";
import { cloudinary } from "../config/cloudinary.js";

// Get all products
export const getProducts = async (req, res) => {
  try {
    const products = await Product.getAll();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get single product by id
export const show = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.getById(id);

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create new product
export const createProduct = async (req, res) => {
  try {
    const { name, description, price, qty } = req.body;

    let image = null;
    let public_id = null;

    if (req.file) {
      // Cloudinary URL
      image = req.file.path;          
      // Cloudinary public_id
      public_id = req.file.filename;  
    }

    const result = await Product.create({ name, description, price, qty, image, public_id });
    res.json({ message: "Product created successfully", id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update product
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, qty } = req.body;

    const oldProduct = await Product.getById(id);
    if (!oldProduct) return res.status(404).json({ error: "Product not found" });

    let image = oldProduct.image;
    let public_id = oldProduct.public_id;

    if (req.file) {
      // Delete old image from Cloudinary
      if (oldProduct.public_id) {
        await cloudinary.uploader.destroy(oldProduct.public_id);
      }
      // Save new image
      image = req.file.path;
      public_id = req.file.filename;
    }

    await Product.update(id, { name, description, price, qty, image, public_id });
    res.json({ message: "Product updated successfully", image });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete product
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const oldProduct = await Product.getById(id);
    if (!oldProduct) return res.status(404).json({ error: "Product not found" });

    // Delete image from Cloudinary if exists
    if (oldProduct.public_id) {
      await cloudinary.uploader.destroy(oldProduct.public_id);
    }

    await Product.delete(id); // Delete from DB
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
