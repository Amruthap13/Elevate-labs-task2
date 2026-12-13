
const http = require("node:http");

function createServer() {
  return http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/html" });

    res.end(`
      <h1>Welcome to My DevOps CI/CD Project!</h1>
      <p>Node.js application deployed using Docker and GitHub Actions.</p>
      <p>Status: Running Successfully</p>
    `);
  });
}

if (require.main === module) {
  const PORT = process.env.PORT || 3000;

  createServer().listen(PORT, "0.0.0.0", () => {
    console.log(`Application running on port ${PORT}`);
  });
}

module.exports = { createServer };
