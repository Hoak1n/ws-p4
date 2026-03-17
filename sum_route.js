const http = require("http");

const port = process.argv[2];

const server = http.createServer(function (req, res) {
  const url = new URL(req.url, "http://localhost");

  if (req.method === "GET" && url.pathname === "/sum") {
    const aParam = url.searchParams.get("a");
    const bParam = url.searchParams.get("b");

    const a = Number(aParam);
    const b = Number(bParam);

    if (aParam === null || bParam === null || isNaN(a) || isNaN(b)) {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Invalid numbers" }));
    } else {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ sum: a + b }));
    }
  } else {
    res.writeHead(404);
    res.end("Not Found");
  }
});

server.listen(port);
