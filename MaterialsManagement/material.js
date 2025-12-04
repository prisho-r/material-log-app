const express = require('express');
const path = require('path');
const app = express();
const port = 80;

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));

// Serve static files (HTML, CSS)
app.use(express.static(path.join(__dirname, 'public')));

// Temporary storage for logs
let logs = [];

// Route to handle form submission
app.post('/log', (req, res) => {
  const { materialName, quantity, type } = req.body;
  logs.push({ materialName, quantity, type, timestamp: new Date() });
  res.redirect('/');
});

// Route to get logs
app.get('/logs', (req, res) => {
  res.json(logs);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
