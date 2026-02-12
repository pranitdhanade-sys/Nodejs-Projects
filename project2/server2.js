const http = require('http');

const PORT = 3001;

const server = http.createServer((req, res) => {
  if (req.url === '/api') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    const data = { message: "Hello JSON World", date: new Date() };
    res.end(JSON.stringify(data));
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404 Not Found');
  }
});

server.listen(PORT, () => {
  console.log(`JSON API Server running at http://localhost:${PORT}/api`);
});
