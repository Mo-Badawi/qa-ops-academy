const express = require("express");
const db = require("../db/database");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();
router.use(requireAuth);

// GET /api/orders  (supports pagination)
router.get("/", (req, res) => {
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 50);
  const offset = (page - 1) * limit;

  const total = db
    .prepare("SELECT COUNT(*) AS c FROM orders WHERE user_id = ?")
    .get(req.user.id).c;

  const orders = db
    .prepare(
      "SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC LIMIT ? OFFSET ?"
    )
    .all(req.user.id, limit, offset);

  res.status(200).json({
    data: orders,
    pagination: { page, limit, total, totalPages: Math.max(Math.ceil(total / limit), 1) }
  });
});

// GET /api/orders/:id
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const order = db
    .prepare("SELECT * FROM orders WHERE id = ? AND user_id = ?")
    .get(id, req.user.id);
  if (!order) {
    return res.status(404).json({ error: "Not Found", message: `No order with id ${id}.` });
  }
  const items = db
    .prepare(
      `SELECT order_items.*, products.title FROM order_items
       JOIN products ON products.id = order_items.product_id
       WHERE order_id = ?`
    )
    .all(id);
  res.status(200).json({ ...order, items });
});

// POST /api/orders  — checkout: turns the current cart into an order
router.post("/", (req, res) => {
  const cartItems = db
    .prepare(
      `SELECT cart_items.*, products.price, products.stock, products.title FROM cart_items
       JOIN products ON products.id = cart_items.product_id
       WHERE cart_items.user_id = ?`
    )
    .all(req.user.id);

  if (cartItems.length === 0) {
    return res.status(400).json({ error: "Bad Request", message: "Cart is empty — nothing to check out." });
  }

  for (const item of cartItems) {
    if (item.quantity > item.stock) {
      return res.status(409).json({
        error: "Conflict",
        message: `"${item.title}" no longer has enough stock (requested ${item.quantity}, available ${item.stock}).`
      });
    }
  }

  const total = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const orderInfo = db
    .prepare("INSERT INTO orders (user_id, status, total) VALUES (?, 'confirmed', ?)")
    .run(req.user.id, total);
  const orderId = Number(orderInfo.lastInsertRowid);

  const insertItem = db.prepare(
    "INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES (?, ?, ?, ?)"
  );
  cartItems.forEach((i) => insertItem.run(orderId, i.product_id, i.quantity, i.price));
  db.prepare("DELETE FROM cart_items WHERE user_id = ?").run(req.user.id);

  res.status(201).json({
    id: orderId,
    status: "confirmed",
    total,
    itemCount: cartItems.length
  });
});

module.exports = router;
