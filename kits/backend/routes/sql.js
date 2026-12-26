const express = require("express");
const { getLabDb, resetLab } = require("../db/lab");

const router = express.Router();

const BLOCKED_PATTERNS = [
  /\bpragma\b/i,
  /\battach\b/i,
  /\bdetach\b/i,
  /\bvacuum\b/i,
  /\bdrop\s+table\b/i,
  /\balter\s+table\b/i,
  /\bdrop\s+database\b/i,
  /\bcreate\s+trigger\b/i,
  /\breindex\b/i
];

function isSafeSingleStatement(sql) {
  const trimmed = sql.trim().replace(/;\s*$/, "");
  if (trimmed.length === 0) {
    return { ok: false, reason: "Query is empty." };
  }
  if (trimmed.includes(";")) {
    return { ok: false, reason: "Only a single SQL statement is allowed per run in the Lab." };
  }
  for (const pattern of BLOCKED_PATTERNS) {
    if (pattern.test(trimmed)) {
      return {
        ok: false,
        reason: "That statement type isn't permitted in the SQL Lab for safety (schema/PRAGMA-level commands are blocked)."
      };
    }
  }
  return { ok: true, statement: trimmed };
}

// POST /api/sql/execute — runs ONE real SQL statement against the isolated lab database
router.post("/execute", (req, res) => {
  const { query } = req.body || {};
  if (!query || typeof query !== "string") {
    return res.status(400).json({ error: "Bad Request", message: "query (a SQL string) is required." });
  }
  const check = isSafeSingleStatement(query);
  if (!check.ok) {
    return res.status(400).json({ error: "Bad Request", message: check.reason });
  }

  const db = getLabDb();
  const lower = check.statement.trim().toLowerCase();
  const isReadStatement = lower.startsWith("select") || lower.startsWith("with");

  try {
    const stmt = db.prepare(check.statement);
    if (isReadStatement) {
      const rows = stmt.all();
      const columns = rows.length > 0 ? Object.keys(rows[0]) : [];
      return res.status(200).json({ columns, rows, rowCount: rows.length });
    } else {
      const info = stmt.run();
      return res.status(200).json({
        columns: [],
        rows: [],
        rowCount: 0,
        changes: info.changes,
        lastInsertRowid: info.lastInsertRowid !== undefined ? Number(info.lastInsertRowid) : null
      });
    }
  } catch (err) {
    return res.status(400).json({ error: "Bad Request", message: err.message });
  }
});

// POST /api/sql/reset — wipes and reseeds the lab database back to its known starting state
router.post("/reset", (req, res) => {
  resetLab();
  res.status(200).json({ message: "SQL Lab database reset to its seeded starting state." });
});

// GET /api/sql/schema — real introspection of the lab database's tables, columns, and foreign keys
router.get("/schema", (req, res) => {
  const db = getLabDb();
  const tableNames = db
    .prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name")
    .all()
    .map((r) => r.name);

  const tables = tableNames.map((name) => {
    const columns = db.prepare(`PRAGMA table_info(${name})`).all();
    const foreignKeys = db.prepare(`PRAGMA foreign_key_list(${name})`).all();
    return { table: name, columns, foreignKeys };
  });

  res.status(200).json({ tables });
});

module.exports = router;
