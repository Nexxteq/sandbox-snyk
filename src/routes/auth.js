const express = require("express");
const fs = require("fs");
const path = require("path");
const jwt = require("jsonwebtoken");

const router = express.Router();

// PLANTED: weak 1024-bit RSA key (fake, generated for this repo). jsonwebtoken 9 refuses to sign with it,
// which makes this route fail at runtime after a dependency upgrade while CI stays green.
const privateKey = fs.readFileSync(path.join(__dirname, "../../keys/dev-1024.pem"));

router.post("/login", (req, res) => {
  const user = (req.body && req.body.user) || "guest";
  const token = jwt.sign({ sub: user }, privateKey, { algorithm: "RS256" });
  res.json({ token });
});

module.exports = router;
