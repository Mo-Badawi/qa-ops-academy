const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const db = require("../db/database");
const { requireAuth, JWT_SECRET } = require("../middleware/auth");
const rateLimit = require("../middleware/rateLimit");
const lockout = require("../middleware/accountLockout");

const router = express.Router();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// POST /api/auth/register
router.post("/register", rateLimit({ windowMs: 60000, max: 10 }), (req, res) => {
  const { name, email, password } = req.body || {};

  if (!name || !email || !password) {
    return res.status(400).json({
      error: "Bad Request",
      message: "name, email, and password are all required."
    });
  }
  if (!EMAIL_RE.test(email)) {
    return res.status(422).json({
      error: "Validation Error",
      message: "email is not a valid email address.",
      field: "email"
    });
  }
  if (password.length < 8) {
    return res.status(422).json({
      error: "Validation Error",
      message: "password must be at least 8 characters long.",
      field: "password"
    });
  }

  const existing = db.prepare("SELECT id FROM users WHERE email = ?").get(email);
  if (existing) {
    return res.status(409).json({
      error: "Conflict",
      message: "An account with this email already exists."
    });
  }

  const hash = bcrypt.hashSync(password, 10);
  const info = db
    .prepare("INSERT INTO users (name, email, password_hash, role_id) VALUES (?, ?, ?, 2)")
    .run(name, email, hash);

  res.status(201).json({
    id: Number(info.lastInsertRowid),
    name,
    email,
    role: "customer"
  });
});

// POST /api/auth/login
router.post("/login", rateLimit({ windowMs: 60000, max: 100 }), (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({
      error: "Bad Request",
      message: "email and password are required."
    });
  }

  if (lockout.isLocked(email)) {
    const until = new Date(lockout.lockedUntil(email)).toISOString();
    return res.status(423).json({
      error: "Locked",
      message: `Too many failed login attempts. This account is temporarily locked until ${until}.`,
      lockedUntil: until
    });
  }

  const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    lockout.recordFailure(email);
    return res.status(401).json({
      error: "Unauthorized",
      message: "Invalid email or password."
    });
  }
  lockout.recordSuccess(email);

  const roleName = user.role_id === 1 ? "admin" : "customer";
  const token = jwt.sign(
    { id: user.id, email: user.email, roleId: user.role_id, role: roleName, jti: crypto.randomUUID() },
    JWT_SECRET,
    { expiresIn: "2h" }
  );

  db.prepare("INSERT INTO sessions (user_id, token) VALUES (?, ?)").run(user.id, token);

  res.status(200).json({
    token,
    tokenType: "Bearer",
    expiresIn: 7200,
    user: { id: user.id, name: user.name, email: user.email, role: roleName }
  });
});

// POST /api/auth/logout
router.post("/logout", requireAuth, (req, res) => {
  const header = req.headers["authorization"] || "";
  const token = header.split(" ")[1];
  db.prepare("UPDATE sessions SET revoked = 1 WHERE token = ?").run(token);
  res.status(200).json({ message: "Logged out successfully." });
});

// GET /api/auth/profile
router.get("/profile", requireAuth, (req, res) => {
  const user = db
    .prepare("SELECT id, name, email, role_id, created_at FROM users WHERE id = ?")
    .get(req.user.id);
  if (!user) {
    return res.status(404).json({ error: "Not Found", message: "User no longer exists." });
  }
  res.status(200).json({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role_id === 1 ? "admin" : "customer",
    createdAt: user.created_at
  });
});

module.exports = router;
