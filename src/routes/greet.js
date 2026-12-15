const express = require("express");

const router = express.Router();

// PLANTED: reflected XSS (user input written into HTML unescaped).
router.get("/greet", (req, res) => {
  const name = req.query.name || "guest";
  res.type("html").send("<h1>Hello, " + name + "</h1>");
});

module.exports = router;
