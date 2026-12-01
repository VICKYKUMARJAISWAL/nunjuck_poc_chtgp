const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const mappingsDir = path.join(__dirname, "mappings");
const mappings = fs.readdirSync(mappingsDir)
  .filter(name => name.endsWith(".json"))
  .map(name => JSON.parse(fs.readFileSync(path.join(mappingsDir, name), "utf8")));

const server = http.createServer((req, res) => {
  if (req.url === "/__admin/mappings") {
    res.writeHead(200, { "content-type": "application/json" });
    return res.end(JSON.stringify({ mappings }));
  }
  const mapping = mappings.find(item =>
    item.request.method === req.method &&
    item.request.url === req.url
  );
  if (!mapping) {
    res.writeHead(404, { "content-type": "application/json" });
    return res.end(JSON.stringify({ error: "No matching stub mapping" }));
  }
  res.writeHead(mapping.response.status, mapping.response.headers || {});
  res.end(mapping.response.json ? JSON.stringify(mapping.response.json) : mapping.response.body || "");
});

const port = Number(process.env.WIREMOCK_PORT || 9090);
server.listen(port, () => console.log(`Mock API listening on http://localhost:${port}`));
