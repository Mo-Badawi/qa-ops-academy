const express = require("express");
const db = require("../db/database");
const { requireAuth, requireAdmin } = require("../middleware/auth");

const router = express.Router();
router.use(requireAuth);

// GET /api/users  (admin only)
router.get("/", requireAdmin, (req, res) => {
  const users = db
    .prepare("SELECT id, name, email, role_id, created_at FROM users")
    .all()
    .map((u) => ({ ...u, role: u.role_id === 1 ? "admin" : "customer" }));
  res.status(200).json({ data: users });
});

// GET /api/users/:id  (self or admin)
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  if (req.user.id !== id && req.user.roleId !== 1) {
    return res.status(403).json({ error: "Forbidden", message: "You can only view your own profile." });
  }
  const user = db
    .prepare("SELECT id, name, email, role_id, created_at FROM users WHERE id = ?")
    .get(id);
  if (!user) {
    return res.status(404).json({ error: "Not Found", message: `No user with id ${id}.` });
  }
  res.status(200).json({ ...user, role: user.role_id === 1 ? "admin" : "customer" });
});

// PUT /api/users/:id  (self or admin)
router.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  if (req.user.id !== id && req.user.roleId !== 1) {
    return res.status(403).json({ error: "Forbidden", message: "You can only edit your own profile." });
  }
  const existing = db.prepare("SELECT * FROM users WHERE id = ?").get(id);
  if (!existing) {
    return res.status(404).json({ error: "Not Found", message: `No user with id ${id}.` });
  }
  const { name } = req.body || {};
  db.prepare("UPDATE users SET name = ? WHERE id = ?").run(name ?? existing.name, id);
  const updated = db.prepare("SELECT id, name, email, role_id FROM users WHERE id = ?").get(id);
  res.status(200).json({ ...updated, role: updated.role_id === 1 ? "admin" : "customer" });
});

module.exports = router;
