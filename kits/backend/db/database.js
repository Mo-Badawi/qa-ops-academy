// ============================================================
// NimbusCart API — SQLite Database Layer
// Uses Node's built-in node:sqlite (real SQLite, no native build step).
//
// createSchema(db) / seed(db) are exported so a second, isolated
// database (the Module 8 SQL Lab) can be built from the exact same
// real schema and seed data — see db/lab.js.
// ============================================================
const { DatabaseSync } = require("node:sqlite");
const path = require("path");
const bcrypt = require("bcryptjs");

const DB_PATH = process.env.DB_PATH || path.join(__dirname, "nimbuscart.sqlite");
const db = new DatabaseSync(DB_PATH);
db.exec("PRAGMA foreign_keys = ON;");

function createSchema(database) {
  database.exec(`
    CREATE TABLE IF NOT EXISTS roles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT UNIQUE NOT NULL
    );

    CREATE TABLE IF NOT EXISTS permissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT UNIQUE NOT NULL
    );

    CREATE TABLE IF NOT EXISTS role_permissions (
      role_id INTEGER NOT NULL REFERENCES roles(id),
      permission_id INTEGER NOT NULL REFERENCES permissions(id),
      PRIMARY KEY (role_id, permission_id)
    );

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role_id INTEGER NOT NULL REFERENCES roles(id) DEFAULT 2,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id),
      token TEXT UNIQUE NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      revoked INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS addresses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id),
      line1 TEXT NOT NULL,
      city TEXT NOT NULL,
      country TEXT NOT NULL,
      is_default INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT UNIQUE NOT NULL
    );

    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      price REAL NOT NULL,
      stock INTEGER NOT NULL DEFAULT 0,
      category_id INTEGER REFERENCES categories(id),
      image_url TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS inventory (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id INTEGER NOT NULL REFERENCES products(id),
      quantity_on_hand INTEGER NOT NULL DEFAULT 0,
      warehouse TEXT NOT NULL DEFAULT 'MAIN',
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS cart_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id),
      product_id INTEGER NOT NULL REFERENCES products(id),
      quantity INTEGER NOT NULL DEFAULT 1,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id),
      status TEXT NOT NULL DEFAULT 'pending',
      total REAL NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id INTEGER NOT NULL REFERENCES orders(id),
      product_id INTEGER NOT NULL REFERENCES products(id),
      quantity INTEGER NOT NULL,
      unit_price REAL NOT NULL
    );

    CREATE TABLE IF NOT EXISTS payments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id INTEGER NOT NULL REFERENCES orders(id),
      amount REAL NOT NULL,
      method TEXT NOT NULL DEFAULT 'card',
      status TEXT NOT NULL DEFAULT 'paid',
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS coupons (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      code TEXT UNIQUE NOT NULL,
      percent_off REAL NOT NULL,
      active INTEGER DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS wishlist_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id),
      product_id INTEGER NOT NULL REFERENCES products(id),
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id INTEGER NOT NULL REFERENCES products(id),
      user_id INTEGER NOT NULL REFERENCES users(id),
      rating INTEGER NOT NULL,
      comment TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS notifications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id),
      message TEXT NOT NULL,
      read_at TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS audit_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER REFERENCES users(id),
      action TEXT NOT NULL,
      details TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);
}

function seed(database) {
  const userCount = database.prepare("SELECT COUNT(*) AS c FROM users").get().c;
  if (userCount > 0) return; // already seeded

  database.prepare("INSERT INTO roles (id, name) VALUES (1, 'admin'), (2, 'customer')").run();
  database
    .prepare("INSERT INTO permissions (name) VALUES ('manage_products'), ('manage_users'), ('place_orders')")
    .run();
  database.prepare("INSERT INTO role_permissions VALUES (1,1),(1,2),(1,3),(2,3)").run();

  const categories = ["Electronics", "Home & Kitchen", "Books", "Fashion", "Sports"];
  const insertCat = database.prepare("INSERT INTO categories (name) VALUES (?)");
  categories.forEach((c) => insertCat.run(c));

  const insertUser = database.prepare(
    "INSERT INTO users (name, email, password_hash, role_id) VALUES (?, ?, ?, ?)"
  );
  insertUser.run("Layla Haddad", "layla@nimbuscart.com", bcrypt.hashSync("QaOps!2026", 10), 1);
  insertUser.run("Test Shopper", "shopper@nimbuscart.com", bcrypt.hashSync("Shopper!123", 10), 2);
  insertUser.run("Omar Nasser", "omar@nimbuscart.com", bcrypt.hashSync("Omar!12345", 10), 2);

  database
    .prepare("INSERT INTO addresses (user_id, line1, city, country, is_default) VALUES (?, ?, ?, ?, 1)")
    .run(2, "14 Rafidia St", "Nablus", "Palestine");
  database
    .prepare("INSERT INTO addresses (user_id, line1, city, country, is_default) VALUES (?, ?, ?, ?, 1)")
    .run(3, "22 Al-Manara Sq", "Ramallah", "Palestine");

  const products = [
    ["Wireless Earbuds Pro", "Noise-cancelling wireless earbuds with 30h battery life.", 89.99, 42, 1],
    ["Smart Home Hub", "Voice-controlled hub for smart home devices.", 129.5, 18, 1],
    ["Ceramic Non-Stick Pan Set", "3-piece non-stick pan set, dishwasher safe.", 64.0, 25, 2],
    ["The Pragmatic Tester", "A practical guide to modern software testing.", 24.99, 60, 3],
    ["Running Jacket (Waterproof)", "Lightweight waterproof jacket for running.", 54.0, 33, 4],
    ["Adjustable Dumbbell Set", "5-50 lb adjustable dumbbell pair.", 199.0, 10, 5],
    ["4K Streaming Stick", "Compact streaming device with voice remote.", 39.99, 75, 1],
    ["Stainless Steel Water Bottle", "Insulated bottle, keeps drinks cold 24h.", 19.99, 120, 5]
  ];
  const insertProduct = database.prepare(
    "INSERT INTO products (title, description, price, stock, category_id, image_url) VALUES (?, ?, ?, ?, ?, ?)"
  );
  products.forEach((p, i) =>
    insertProduct.run(p[0], p[1], p[2], p[3], p[4], `https://picsum.photos/seed/nimbus${i}/400/300`)
  );

  const insertInventory = database.prepare(
    "INSERT INTO inventory (product_id, quantity_on_hand, warehouse) VALUES (?, ?, 'MAIN')"
  );
  for (let pid = 1; pid <= products.length; pid++) {
    insertInventory.run(pid, products[pid - 1][3]);
  }

  // A completed order + payment, for testing joins/aggregates against realistic data
  const orderInfo = database
    .prepare("INSERT INTO orders (user_id, status, total) VALUES (2, 'confirmed', ?)")
    .run(89.99 + 24.99 * 2);
  const orderId = Number(orderInfo.lastInsertRowid);
  database
    .prepare("INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES (?, 1, 1, 89.99)")
    .run(orderId);
  database
    .prepare("INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES (?, 4, 2, 24.99)")
    .run(orderId);
  database
    .prepare("INSERT INTO payments (order_id, amount, method, status) VALUES (?, ?, 'card', 'paid')")
    .run(orderId, 89.99 + 24.99 * 2);

  database.prepare("INSERT INTO coupons (code, percent_off, active) VALUES ('SAVE10', 10, 1)").run();
  database.prepare("INSERT INTO coupons (code, percent_off, active) VALUES ('WELCOME20', 20, 1)").run();
  database.prepare("INSERT INTO coupons (code, percent_off, active) VALUES ('EXPIRED5', 5, 0)").run();

  database.prepare("INSERT INTO wishlist_items (user_id, product_id) VALUES (2, 2)").run();
  database.prepare("INSERT INTO wishlist_items (user_id, product_id) VALUES (3, 6)").run();

  database
    .prepare("INSERT INTO reviews (product_id, user_id, rating, comment) VALUES (1, 2, 5, 'Great sound quality!')")
    .run();
  database
    .prepare("INSERT INTO reviews (product_id, user_id, rating, comment) VALUES (1, 3, 4, 'Good, battery could be better.')")
    .run();
  database
    .prepare("INSERT INTO reviews (product_id, user_id, rating, comment) VALUES (4, 2, 5, 'Every QA engineer should read this.')")
    .run();

  database
    .prepare("INSERT INTO notifications (user_id, message) VALUES (2, 'Your order #1 has been confirmed.')")
    .run();

  database
    .prepare("INSERT INTO audit_logs (user_id, action, details) VALUES (2, 'ORDER_CREATED', 'Order #1 created')")
    .run();
}

createSchema(db);
seed(db);

module.exports = db;
module.exports.createSchema = createSchema;
module.exports.seed = seed;
