const http = require('http');

const PORT = 3002;

// In-memory tasks storage
let tasks = [
  { id: 1, task: 'Learn Node.js' },
  { id: 2, task: 'Build a REST API' }
];

const server = http.createServer((req, res) => {
  const url = req.url;
  const method = req.method;

  if (url === '/tasks' && method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(tasks));
  } 
  else if (url === '/tasks' && method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      const newTask = JSON.parse(body);
      newTask.id = tasks.length + 1;
      tasks.push(newTask);
      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(newTask));
    });
  } 
  else if (url.startsWith('/tasks/') && method === 'DELETE') {
    const id = parseInt(url.split('/')[2]);
    tasks = tasks.filter(task => task.id !== id);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: `Task ${id} deleted` }));
  } 
  else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404 Not Found');
  }
});

server.listen(PORT, () => {
  console.log(`Task API running at http://localhost:${PORT}/tasks`);
});
