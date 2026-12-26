const express = require("express");
const db = require("../db/database");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();
router.use(requireAuth);

// GET /api/wishlist
router.get("/", (req, res) => {
  const items = db
    .prepare(
      `SELECT wishlist_items.id, products.id AS productId, products.title, products.price
       FROM wishlist_items JOIN products ON products.id = wishlist_items.product_id
       WHERE wishlist_items.user_id = ?`
    )
    .all(req.user.id);
  res.status(200).json({ items });
});

// POST /api/wishlist  { productId }
router.post("/", (req, res) => {
  const { productId } = req.body || {};
  if (!productId) {
    return res.status(400).json({ error: "Bad Request", message: "productId is required." });
  }
  const product = db.prepare("SELECT id FROM products WHERE id = ?").get(productId);
  if (!product) {
    return res.status(404).json({ error: "Not Found", message: `No product with id ${productId}.` });
  }
  const dup = db
    .prepare("SELECT id FROM wishlist_items WHERE user_id = ? AND product_id = ?")
    .get(req.user.id, productId);
  if (dup) {
    return res.status(409).json({ error: "Conflict", message: "This product is already on your wishlist." });
  }
  const info = db
    .prepare("INSERT INTO wishlist_items (user_id, product_id) VALUES (?, ?)")
    .run(req.user.id, productId);
  res.status(201).json({ id: Number(info.lastInsertRowid), productId });
});

// DELETE /api/wishlist/:id
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const item = db
    .prepare("SELECT * FROM wishlist_items WHERE id = ? AND user_id = ?")
    .get(id, req.user.id);
  if (!item) {
    return res.status(404).json({ error: "Not Found", message: `No wishlist item with id ${id}.` });
  }
  db.prepare("DELETE FROM wishlist_items WHERE id = ?").run(id);
  res.status(204).send();
});

module.exports = router;
