import express from "express";
import jwt from "jsonwebtoken";
import pool, { User, Payment, ScrapedQuery, Admin } from "../database.js";

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "secretkey";

// ----------------- Middleware: Admin Authentication -----------------
async function authenticateAdmin(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader)
    return res.status(401).json({ success: false, error: "No token provided" });

  const token = authHeader.split(" ")[1];
  if (!token)
    return res.status(401).json({ success: false, error: "No token provided" });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (!user)
      return res.status(401).json({ success: false, error: "User not found" });

    // 🔐 Check admin privilege
    if (user.role !== "admin")
      return res.status(403).json({ success: false, error: "Not authorized" });

    req.user = user;
    next();
  } catch (err) {
    console.error("Admin auth error:", err);
    return res.status(401).json({ success: false, error: "Invalid token" });
  }
}

// ----------------- Admin Endpoints -----------------

// ✅ GET all users
router.get("/users", authenticateAdmin, async (req, res) => {
  try {
    // Check if helper exists, otherwise query directly
    let users = [];
    if (User.getAllUsers) {
      users = await User.getAllUsers();
    } else {
      const result = await pool.query(
        "SELECT id, name, email, number, plan_type, allowed_queries, queries_used, created_at FROM users ORDER BY id DESC"
      );
      users = result.rows;
    }

    res.json({ success: true, users });
  } catch (err) {
    console.error("Error fetching users:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ✅ GET all payments
router.get("/payments", authenticateAdmin, async (req, res) => {
  try {
    const payments = await Admin.getAllPayments();
    res.json({ success: true, payments });
  } catch (err) {
    console.error("Error fetching payments:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ✅ GET all scraped queries
router.get("/queries", authenticateAdmin, async (req, res) => {
  try {
    const queries = await Admin.getAllQueries();
    res.json({ success: true, queries });
  } catch (err) {
    console.error("Error fetching queries:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ✅ GET dashboard stats (for /admin/stats)
router.get("/stats", authenticateAdmin, async (req, res) => {
  try {
    const totalUsers = await pool.query("SELECT COUNT(*) AS total FROM users");
    const totalQueries = await pool.query("SELECT COUNT(*) AS total FROM scraped_queries");
    const totalRevenue = await pool.query("SELECT COALESCE(SUM(amount), 0) AS total FROM payments");

    res.json({
      success: true,
      totalUsers: parseInt(totalUsers.rows[0].total, 10),
      totalQueries: parseInt(totalQueries.rows[0].total, 10),
      totalRevenue: parseFloat(totalRevenue.rows[0].total),
    });
  } catch (err) {
    console.error("Error fetching admin stats:", err);
    res.status(500).json({ success: false, error: "Failed to fetch stats" });
  }
});

export default router;
