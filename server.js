require('dotenv').config();

const express = require('express');
const { differentiate } = require('./lib/derivative');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/derivative', (req, res) => {
  const { function: fn } = req.body || {};

  if (typeof fn !== 'string' || fn.trim() === '') {
    return res
      .status(400)
      .json({ error: 'Function is required. Example: "x^3 + 2x + 1"' });
  }

  try {
    const result = differentiate(fn);
    res.json(result);
  } catch (err) {
    res
      .status(400)
      .json({ error: err?.message ?? 'Invalid function format' });
  }
});

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.listen(PORT, () => {
  console.log(`Derivative backend is running on port ${PORT}`);
});
