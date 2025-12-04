import { db } from "../config/db.js";

export const User = {
  // Create user
  createUser: async (name, email, password) => {
    const [result] = await db.execute(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name, email, password]
    );
    return result;
  },

  // Get user by email
  getUserByEmail: async (email) => {
    const [rows] = await db.execute(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );
    return rows[0];
  },

  // Get user by ID
  getUserById: async (u_id) => {
    const [rows] = await db.execute(
      "SELECT * FROM users WHERE u_id = ?",
      [u_id]
    );
    return rows[0];
  }
};
