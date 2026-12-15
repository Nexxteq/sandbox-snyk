const test = require("node:test");
const assert = require("node:assert");
const { buildApp } = require("../src/server");

function withServer(fn) {
  return new Promise((resolve, reject) => {
    const server = buildApp().listen(0, async () => {
      try {
        await fn(`http://127.0.0.1:${server.address().port}`);
        server.close(resolve);
      } catch (e) {
        server.close(() => reject(e));
      }
    });
  });
}

// NOTE: no test signs a token through POST /login. That gap is deliberate (runtime-regression scenario).
test("health returns ok", () =>
  withServer(async (base) => {
    const res = await fetch(base + "/health");
    assert.strictEqual(res.status, 200);
    assert.deepStrictEqual(await res.json(), { status: "ok" });
  }));

test("search returns matching products", () =>
  withServer(async (base) => {
    const res = await fetch(base + "/search?q=Bokken");
    const rows = await res.json();
    assert.strictEqual(rows.length, 1);
    assert.strictEqual(rows[0].name, "Bokken");
  }));

test("greet echoes the name", () =>
  withServer(async (base) => {
    const res = await fetch(base + "/greet?name=Rui");
    assert.match(await res.text(), /Hello, Rui/);
  }));
