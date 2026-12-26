// ============================================================
// JWT Authentication Middleware
// ============================================================
const jwt = require("jsonwebtoken");
const db = require("../db/database");

const JWT_SECRET = process.env.JWT_SECRET || "nimbuscart-dev-secret-change-me";

function requireAuth(req, res, next) {
  const header = req.headers["authorization"] || "";
  const [scheme, token] = header.split(" ");

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({
      error: "Unauthorized",
      message: "Missing or malformed Authorization header. Expected: Bearer <token>"
    });
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET);

    // A syntactically valid, unexpired JWT is NOT enough on its own — it must
    // also not have been revoked (e.g. via logout). Without this check, logout
    // only flips a flag in the database that nothing ever reads, and a
    // "logged out" token remains fully usable until it naturally expires.
    const session = db
      .prepare("SELECT revoked FROM sessions WHERE token = ?")
      .get(token);
    if (session && session.revoked) {
      return res.status(401).json({
        error: "Unauthorized",
        message: "This session has been logged out. Please log in again."
      });
    }

    req.user = payload; // { id, email, roleId }
    next();
  } catch (err) {
    return res.status(401).json({
      error: "Unauthorized",
      message: "Invalid or expired token."
    });
  }
}

function requireAdmin(req, res, next) {
  if (!req.user || req.user.roleId !== 1) {
    return res.status(403).json({
      error: "Forbidden",
      message: "This action requires administrator privileges."
    });
  }
  next();
}

module.exports = { requireAuth, requireAdmin, JWT_SECRET };
