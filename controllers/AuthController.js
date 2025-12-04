import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User } from "../models/UserModel.js";


const SECRET_KEY = "MY_SECRET_KEY";

export const register = async (req, res) => {
  try {

    console.log("BODY:", req.body);  // CHECK body

    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: "Missing fields!" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.createUser(name, email, hashedPassword);

    res.json({ message: "User registered successfully!" });

  } catch (error) {
    console.log("Register Error:", error);
    res.status(500).json({ error: "Register failed!" });
  }
};


export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.getUserByEmail(email);
    if (!user) return res.status(404).json({ error: "Email not found!" });

    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return res.status(401).json({ error: "Incorrect password!" });

    const token = jwt.sign(
      { u_id: user.u_id, email: user.email, name: user.name },
      SECRET_KEY,
      { expiresIn: "1d" }
    );

    res.json({ message: "Login success", token });

  } catch (error) {
    res.status(500).json({ error: "Login failed!" });
  }
};
