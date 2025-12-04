import { db } from "../config/db.js";

export const Product = {
  getAll: async () => {
    const [rows] = await db.query("SELECT * FROM products");
    return rows;
  },

  getById: async (id) => {
    const [rows] = await db.execute(
      "SELECT * FROM products WHERE id = ?",
      [id]
    );
    return rows[0]; // return single product
  },

  create: async (data) => {
    const sql = "INSERT INTO products (name, description, price, qty, image, public_id) VALUES (?, ?, ?, ?, ?, ?)";
    const [result] = await db.query(sql, [
      data.name,
      data.description,
      data.price,
      data.qty,
      data.image,
      data.public_id  
    ]);
    return result;
  },

  update: async (id, data) => {
    const { name, description, price, qty, image, public_id } = data;
    const sql = "UPDATE products SET name=?, description=?, price=?, qty=?, image=?, public_id=? WHERE id=?";
    await db.execute(sql, [name, description, price, qty, image, public_id, id]);
  },

  delete: async (id) => {
    const sql = "DELETE FROM products WHERE id = ?";
    const [result] = await db.execute(sql, [id]);
    return result;
  }
};
