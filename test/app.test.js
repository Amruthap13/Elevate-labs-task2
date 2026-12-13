
const { test } = require("node:test");
const assert = require("node:assert");
const { createServer } = require("../app");

test("Application should return HTTP 200", async () => {
  const server = createServer();

  await new Promise((resolve) => {
    server.listen(0, "127.0.0.1", resolve);
  });

  try {
    const address = server.address();
    const response = await fetch(
      `http://127.0.0.1:${address.port}`
    );

    const body = await response.text();

    assert.strictEqual(response.status, 200);
    assert.match(body, /Welcome to My DevOps CI\/CD Project/);
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => {
        if (error) reject(error);
        else resolve();
      });
    });
  }
});

