// ============================================================
// NimbusCart API — Server Entry Point
// Real Express + SQLite backend for QA OPS Case File 07.
// ============================================================
require("dotenv").config();
const express = require("express");
const path = require("path");
const cors = require("cors");
const helmet = require("helmet");
const swaggerUi = require("swagger-ui-express");
const openapiSpec = require("./docs/openapi.json");

const authRoutes = require("./routes/auth");
const productRoutes = require("./routes/products");
const cartRoutes = require("./routes/cart");
const orderRoutes = require("./routes/orders");
const wishlistRoutes = require("./routes/wishlist");
const userRoutes = require("./routes/users");
const sqlRoutes = require("./routes/sql");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet({ contentSecurityPolicy: false, crossOriginResourcePolicy: false })); // CSP disabled for Swagger UI's inline scripts; CORP relaxed so cross-origin fetch() from GitHub Pages is never blocked
app.use(cors());
app.use(express.json());
app.use("/shop", express.static(path.join(__dirname, "public/shop")));

// Health check — useful as a first "does the server even respond" test
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok", service: "nimbuscart-api", time: new Date().toISOString() });
});

// Swagger / OpenAPI documentation — real, browsable docs
app.get("/api/openapi.json", (req, res) => res.json(openapiSpec));
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(openapiSpec));

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/users", userRoutes);
app.use("/api/sql", sqlRoutes);

// 404 handler for unknown API routes
app.use("/api", (req, res) => {
  res.status(404).json({ error: "Not Found", message: `No route matches ${req.method} ${req.originalUrl}` });
});

// Central error handler — catches anything unexpected as a real 500
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal Server Error", message: "Something went wrong on the server." });
});

app.listen(PORT, () => {
  console.log(`NimbusCart API listening on http://localhost:${PORT}`);
  console.log(`Swagger docs available at http://localhost:${PORT}/api-docs`);
});
