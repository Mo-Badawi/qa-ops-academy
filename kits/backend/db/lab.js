// ============================================================
// SQL Lab Database — an ISOLATED copy of the real schema + seed
// data, dedicated to Module 8's SQL Lab. Students can freely run
// INSERT/UPDATE/DELETE/CREATE VIEW/CREATE INDEX here without ever
// touching the main application's live data (used by Module 7's
// API testing missions). Fully real SQLite — just sandboxed.
// ============================================================
const { DatabaseSync } = require("node:sqlite");
const path = require("path");
const fs = require("fs");
const { createSchema, seed } = require("./database");

const LAB_DB_PATH = process.env.LAB_DB_PATH || path.join(__dirname, "lab.sqlite");

let labDb = openFresh();

function openFresh() {
  const database = new DatabaseSync(LAB_DB_PATH);
  database.exec("PRAGMA foreign_keys = ON;");
  createSchema(database);
  seed(database);
  return database;
}

function resetLab() {
  try {
    labDb.close();
  } catch (e) {
    /* already closed or never opened */
  }
  try {
    if (fs.existsSync(LAB_DB_PATH)) fs.unlinkSync(LAB_DB_PATH);
  } catch (e) {
    /* ignore */
  }
  labDb = openFresh();
  return labDb;
}

module.exports = {
  getLabDb: () => labDb,
  resetLab
};
