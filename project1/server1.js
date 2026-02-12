const http = require('http');
const PORT = 3000;

const server = http.createServer((req,res) => {
    console.log(`${req.method} request recieved for ${req.url}`);

    res.writeHead(200,{'content-type':'text/plain'});
    res.end('Hello world from Node.js!\n');
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});