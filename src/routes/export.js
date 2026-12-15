const express = require("express");
const { run } = require("../lib/shell");

const router = express.Router();

// PLANTED: command injection spanning two files (input here, exec in lib/shell.js).
router.post("/export", (req, res) => {
  const filename = (req.body && req.body.filename) || "products";
  const out = run("echo exporting " + filename);
  res.json({ result: out.trim() });
});

module.exports = router;
