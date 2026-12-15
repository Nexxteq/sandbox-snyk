const express = require("express");
const db = require("../db");

const router = express.Router();

// PLANTED: SQL injection (query built by string concatenation).
router.get("/search", (req, res) => {
  const q = req.query.q || "";
  const rows = db.prepare("SELECT id, name, price FROM products WHERE name LIKE '%" + q + "%'").all();
  res.json(rows);
});

module.exports = router;
