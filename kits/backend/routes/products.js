const express = require("express");
const db = require("../db/database");
const { requireAuth, requireAdmin } = require("../middleware/auth");

const router = express.Router();

const SORT_FIELDS = { price: "price", title: "title", created: "created_at" };

// GET /api/products  (supports pagination, filtering by category/search, sorting)
router.get("/", (req, res) => {
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 50);
  const offset = (page - 1) * limit;

  const sortField = SORT_FIELDS[req.query.sortBy] || "id";
  const sortDir = (req.query.order || "asc").toLowerCase() === "desc" ? "DESC" : "ASC";

  const where = [];
  const params = [];
  if (req.query.category) {
    where.push("categories.name = ?");
    params.push(req.query.category);
  }
  if (req.query.search) {
    where.push("products.title LIKE ?");
    params.push(`%${req.query.search}%`);
  }
  const whereClause = where.length ? "WHERE " + where.join(" AND ") : "";

  const total = db
    .prepare(
      `SELECT COUNT(*) AS c FROM products LEFT JOIN categories ON categories.id = products.category_id ${whereClause}`
    )
    .get(...params).c;

  const rows = db
    .prepare(
      `SELECT products.*, categories.name AS category
       FROM products LEFT JOIN categories ON categories.id = products.category_id
       ${whereClause}
       ORDER BY ${sortField} ${sortDir}
       LIMIT ? OFFSET ?`
    )
    .all(...params, limit, offset);

  res.status(200).json({
    data: rows,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.max(Math.ceil(total / limit), 1)
    }
  });
});

// GET /api/products/:id
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: "Bad Request", message: "Product id must be an integer." });
  }
  const product = db
    .prepare(
      `SELECT products.*, categories.name AS category FROM products
       LEFT JOIN categories ON categories.id = products.category_id
       WHERE products.id = ?`
    )
    .get(id);
  if (!product) {
    return res.status(404).json({ error: "Not Found", message: `No product with id ${id}.` });
  }
  res.status(200).json(product);
});

// POST /api/products  (admin only)
router.post("/", requireAuth, requireAdmin, (req, res) => {
  const { title, description, price, stock, categoryId } = req.body || {};
  if (!title || price === undefined) {
    return res.status(400).json({ error: "Bad Request", message: "title and price are required." });
  }
  if (typeof price !== "number" || price < 0) {
    return res.status(422).json({ error: "Validation Error", message: "price must be a non-negative number.", field: "price" });
  }
  const info = db
    .prepare(
      "INSERT INTO products (title, description, price, stock, category_id) VALUES (?, ?, ?, ?, ?)"
    )
    .run(title, description || "", price, stock || 0, categoryId || null);
  const created = db.prepare("SELECT * FROM products WHERE id = ?").get(Number(info.lastInsertRowid));
  res.status(201).json(created);
});

// PUT /api/products/:id  (admin only)
router.put("/:id", requireAuth, requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare("SELECT * FROM products WHERE id = ?").get(id);
  if (!existing) {
    return res.status(404).json({ error: "Not Found", message: `No product with id ${id}.` });
  }
  const { title, description, price, stock, categoryId } = req.body || {};
  db.prepare(
    "UPDATE products SET title = ?, description = ?, price = ?, stock = ?, category_id = ? WHERE id = ?"
  ).run(
    title ?? existing.title,
    description ?? existing.description,
    price ?? existing.price,
    stock ?? existing.stock,
    categoryId ?? existing.category_id,
    id
  );
  res.status(200).json(db.prepare("SELECT * FROM products WHERE id = ?").get(id));
});

// DELETE /api/products/:id  (admin only)
router.delete("/:id", requireAuth, requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare("SELECT id FROM products WHERE id = ?").get(id);
  if (!existing) {
    return res.status(404).json({ error: "Not Found", message: `No product with id ${id}.` });
  }
  db.prepare("DELETE FROM products WHERE id = ?").run(id);
  res.status(204).send();
});

module.exports = router;
