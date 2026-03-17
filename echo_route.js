const http = require("http");

const port = process.argv[2];

const server = http.createServer(function (req, res) {
  const fullUrl = new URL(req.url, "http://localhost");

  if (req.method === "GET" && fullUrl.pathname === "/echo") {
    const msgValue = fullUrl.searchParams.get("msg") || "";

    res.statusCode = 200;
    res.setHeader("Content-Type", "text/plain");
    res.end(msgValue);
  } else {
    res.statusCode = 404;
    res.end("Not Found");
  }
});

server.listen(port);
