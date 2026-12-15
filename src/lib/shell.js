const { execSync } = require("child_process");

// Helper used by routes/export.js. The unsafe call is here, the tainted input comes from another file.
function run(cmd) {
  return execSync(cmd).toString();
}

module.exports = { run };
