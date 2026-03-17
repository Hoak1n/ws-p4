const http = require("http");

const port = process.argv[2];

const server = http.createServer(function (req, res) {
  if (req.method === "GET" && req.url === "/time") {
    const responseData = {
      now: new Date().toISOString(),
    };

    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify(responseData));
  } else {
    res.statusCode = 404;
    res.end("Not Found");
  }
});

server.listen(port);
