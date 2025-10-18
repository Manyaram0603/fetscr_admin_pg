import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { User } from "../database.js";

dotenv.config();
const JWT_SECRET = process.env.JWT_SECRET || "secretkey";

// Verify token
export const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ success: false, error: "No token provided" });
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({ success: false, error: "Invalid token" });
  }
};

// Admin check
export const isAdmin = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user || user.role !== "admin") {
      return res.status(403).json({ success: false, error: "Access denied. Admins only." });
    }
    next();
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
