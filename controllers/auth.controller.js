import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// SIGNUP
export const signup = async (req, res) => {
  try {
    let { name, email, password } = req.body;

    let existUser = await User.findOne({ email });
    if (existUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    let hashPassword = await bcrypt.hash(password, 10);

    let user = await User.create({ name, email, password: hashPassword });

    return res.status(201).json({ message: "Signup successful", user });
  } catch (error) {
    return res.status(500).json({ message: "Signup error", error: error.message });
  }
};

// LOGIN
export const login = async (req, res) => {
  try {
    let { email, password } = req.body;

    let user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    let isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    let token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    return res
      .cookie("token", token, { httpOnly: true })
      .status(200)
      .json({ message: "Login successful", token });
  } catch (error) {
    return res.status(500).json({ message: "Login error", error: error.message });
  }
};

// LOGOUT
export const logout = async (req, res) => {
  try {
    res.clearCookie("token");
    return res.status(200).json({ message: "Logout successful" });
  } catch (error) {
    return res.status(500).json({ message: "Logout error", error: error.message });
  }
};
