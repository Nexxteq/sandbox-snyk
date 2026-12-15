const express = require("express");
const path = require("path");

const router = express.Router();

// PLANTED: path traversal (user input joined into a file path).
router.get("/files", (req, res) => {
  const name = req.query.name || "README.md";
  res.sendFile(path.join(__dirname, "../../public", name));
});

module.exports = router;
