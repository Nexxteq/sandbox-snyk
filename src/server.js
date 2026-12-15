const express = require("express");
const _ = require("lodash");
const config = require("./config");

function buildApp() {
  const app = express();
  app.use(express.json());
  app.get("/health", (req, res) => res.json({ status: "ok" }));
  app.use(require("./routes/search"));
  app.use(require("./routes/files"));
  app.use(require("./routes/greet"));
  app.use(require("./routes/export"));
  app.use(require("./routes/auth"));
  app.use(require("./routes/orders"));
  // lodash is used so the vulnerable dependency is reachable from app code (merge on user-supplied options).
  app.get("/settings", (req, res) => res.json(_.merge({ theme: "light" }, req.query)));
  return app;
}

module.exports = { buildApp, config };

if (require.main === module) {
  const port = process.env.PORT || 3000;
  buildApp().listen(port, () => console.log("shop listening on " + port));
}
