const express = require("express");
const db = require("../db/database");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();
router.use(requireAuth);

// GET /api/cart
router.get("/", (req, res) => {
  const items = db
    .prepare(
      `SELECT cart_items.id, cart_items.quantity, products.id AS productId, products.title,
              products.price, (products.price * cart_items.quantity) AS lineTotal
       FROM cart_items JOIN products ON products.id = cart_items.product_id
       WHERE cart_items.user_id = ?`
    )
    .all(req.user.id);
  const total = items.reduce((sum, i) => sum + i.lineTotal, 0);
  res.status(200).json({ items, total });
});

// POST /api/cart  { productId, quantity }
router.post("/", (req, res) => {
  const { productId, quantity } = req.body || {};
  if (!productId || !quantity || quantity < 1) {
    return res.status(400).json({
      error: "Bad Request",
      message: "productId and a positive quantity are required."
    });
  }
  const product = db.prepare("SELECT * FROM products WHERE id = ?").get(productId);
  if (!product) {
    return res.status(404).json({ error: "Not Found", message: `No product with id ${productId}.` });
  }
  if (quantity > product.stock) {
    return res.status(422).json({
      error: "Validation Error",
      message: `Only ${product.stock} units of "${product.title}" are in stock.`,
      field: "quantity"
    });
  }
  const info = db
    .prepare("INSERT INTO cart_items (user_id, product_id, quantity) VALUES (?, ?, ?)")
    .run(req.user.id, productId, quantity);
  res.status(201).json({
    id: Number(info.lastInsertRowid),
    productId,
    quantity
  });
});

// PUT /api/cart/:id  { quantity }
router.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  const item = db
    .prepare("SELECT * FROM cart_items WHERE id = ? AND user_id = ?")
    .get(id, req.user.id);
  if (!item) {
    return res.status(404).json({ error: "Not Found", message: `No cart item with id ${id}.` });
  }
  const { quantity } = req.body || {};
  if (!quantity || quantity < 1) {
    return res.status(400).json({ error: "Bad Request", message: "quantity must be a positive number." });
  }
  db.prepare("UPDATE cart_items SET quantity = ? WHERE id = ?").run(quantity, id);
  res.status(200).json({ id, quantity });
});

// DELETE /api/cart/:id
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const item = db
    .prepare("SELECT * FROM cart_items WHERE id = ? AND user_id = ?")
    .get(id, req.user.id);
  if (!item) {
    return res.status(404).json({ error: "Not Found", message: `No cart item with id ${id}.` });
  }
  db.prepare("DELETE FROM cart_items WHERE id = ?").run(id);
  res.status(204).send();
});

module.exports = router;
