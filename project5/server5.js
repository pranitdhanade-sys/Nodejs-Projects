const express = require('express');
const app = express();
const PORT = 3004;

// Middleware to parse JSON
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.send('Hello from Express!');
});

app.get('/api/info', (req, res) => {
  res.json({ message: 'Express API working', date: new Date() });
});

app.post('/api/echo', (req, res) => {
  res.json({ youSent: req.body });
});

// Start server
app.listen(PORT, () => {
  console.log(`Express server running at http://localhost:${PORT}/`);
});
