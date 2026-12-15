const express = require("express");
const fs = require("fs");
const path = require("path");
const jwt = require("jsonwebtoken");

const router = express.Router();
const publicKey = fs.readFileSync(path.join(__dirname, "../../keys/dev-1024.pub"));
const orders = { 1: { id: 1, owner: "alice", items: ["Bokken"] }, 2: { id: 2, owner: "bob", items: ["Jo Staff"] } };

function requireToken(req, res, next) {
  const header = req.headers.authorization || "";
  try {
    req.user = jwt.verify(header.replace("Bearer ", ""), publicKey, { algorithms: ["RS256"] });
    next();
  } catch (e) {
    res.status(401).json({ error: "unauthorized" });
  }
}

// PLANTED: IDOR. Any logged-in user can read any order, there is no owner check.
router.get("/orders/:id", requireToken, (req, res) => {
  const order = orders[req.params.id];
  if (!order) return res.status(404).json({ error: "not found" });
  res.json(order);
});

router.post("/checkout", requireToken, (req, res) => {
  res.json({ ok: true, user: req.user.sub, items: (req.body && req.body.items) || [] });
});

module.exports = router;
