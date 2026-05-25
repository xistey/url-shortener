const express = require('express');
const cors = require('cors');
const { nanoid } = require('nanoid');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 3001;
const BASE_URL = process.env.BASE_URL || `http://localhost:${PORT}`;

app.use(cors());
app.use(express.json());

app.post('/shorten', (req, res) => {
  const { url } = req.body;
  if (!url || !url.trim()) {
    return res.status(400).json({ error: 'URL is required' });
  }

  try {
    new URL(url);
  } catch {
    return res.status(400).json({ error: 'Invalid URL' });
  }

  const shortCode = nanoid(8);

  try {
    db.prepare('INSERT INTO urls (short_code, original_url) VALUES (?, ?)').run(
      shortCode,
      url.trim()
    );
    res.json({ short_code: shortCode, short_url: `${BASE_URL}/${shortCode}` });
  } catch (err) {
    res.status(500).json({ error: 'Failed to create short URL' });
  }
});

app.get('/:code', (req, res) => {
  const row = db.prepare('SELECT * FROM urls WHERE short_code = ?').get(req.params.code);
  if (!row) return res.status(404).json({ error: 'Short URL not found' });

  db.prepare('UPDATE urls SET clicks = clicks + 1 WHERE id = ?').run(row.id);
  res.redirect(row.original_url);
});

app.get('/stats/:code', (req, res) => {
  const row = db.prepare('SELECT * FROM urls WHERE short_code = ?').get(req.params.code);
  if (!row) return res.status(404).json({ error: 'Short URL not found' });
  res.json(row);
});

app.listen(PORT, () => {
  console.log(`URL Shortener running on ${BASE_URL}`);
});
