const http = require("http");

/**
 * хост/порт на котором стартует http-сервер
 **/
const port = 3000;
const hostname = "localhost";
/**
 * сколько раз будет отдан артефакт в ответ на HTTP-GET запрос,
 * после этого в ответ подставляется пустое ("") body
 **/
const REQUEST_COUNTER_MAX = 20;

const cookie = `
long-cookie..................................................
`;

const artefact = cookie.trim();

const REQUEST_COUNTERS = {};

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/plain");
  if (req.method === "GET") {
    res.statusCode = 200;
    let body = "";
    if ((REQUEST_COUNTERS[req.url] ?? 0) < REQUEST_COUNTER_MAX) {
      REQUEST_COUNTERS[req.url] = (REQUEST_COUNTERS[req.url] ?? 0) + 1;
      body = artefact;
      console.log(
        `Send ${REQUEST_COUNTERS[req.url]} time from ${REQUEST_COUNTER_MAX}`,
        REQUEST_COUNTERS[req.url] + 1 === REQUEST_COUNTER_MAX ? "\u0007" : ""
      );
    }
    res.end(body);
  } else {
    res.statusCode = 404;
    res.end("Not Found");
  }
});

server.listen(port, hostname, () => {
  REQUEST_COUNTER = 0;
  console.log(`Server running at http://${hostname}:${port}/`);
});
