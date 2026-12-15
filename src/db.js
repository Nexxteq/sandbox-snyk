const Database = require("better-sqlite3");

const db = new Database(":memory:");
db.exec(`
  CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price REAL);
  INSERT INTO products (name, price) VALUES ('Aikido Gi', 89.0), ('Bokken', 35.5), ('Jo Staff', 22.0);
`);

module.exports = db;
