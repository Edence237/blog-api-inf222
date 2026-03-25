// index.js
const express = require('express');
const app = express();
const db = require('./database'); // import better-sqlite3 database
const port = 3000;

app.use(express.json()); // parse JSON bodies

// -------------------- CREATE ARTICLE --------------------
app.post('/api/articles', (req, res) => {
  console.log("POST /api/articles handler called");  // <- add this

  const { title, content, author, category, tags, date } = req.body;
  if (!title || !author) return res.status(400).json({ error: "Title and author required." });

  const stmt = db.prepare(`
    INSERT INTO articles (title, content, author, category, tags, date)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  const info = stmt.run(title, content, author, category, tags, date);
  res.status(201).json({ id: info.lastInsertRowid, title, content, author, category, tags, date });
});

// -------------------- GET ALL ARTICLES --------------------
app.get('/api/articles', (req, res) => {
  const stmt = db.prepare("SELECT * FROM articles");
  const articles = stmt.all();
  res.json(articles);
});

// -------------------- GET ONE ARTICLE --------------------
app.get('/api/articles/:id', (req, res) => {
  const { id } = req.params;
  const stmt = db.prepare("SELECT * FROM articles WHERE id = ?");
  const article = stmt.get(id);

  if (!article) return res.status(404).json({ error: "Article not found" });
  res.json(article);
});

// -------------------- UPDATE ARTICLE --------------------
app.put('/api/articles/:id', (req, res) => {
  const { id } = req.params;
  const { title, content, author, category, tags, date } = req.body;

  const stmt = db.prepare(`
    UPDATE articles
    SET title = ?, content = ?, author = ?, category = ?, tags = ?, date = ?
    WHERE id = ?
  `);

  const info = stmt.run(title, content, author, category, tags, date, id);

  if (info.changes === 0) return res.status(404).json({ error: "Article not found" });

  res.json({ id: Number(id), title, content, author, category, tags, date });
});

// -------------------- DELETE ARTICLE --------------------
app.delete('/api/articles/:id', (req, res) => {
  const { id } = req.params;
  const stmt = db.prepare("DELETE FROM articles WHERE id = ?");
  const info = stmt.run(id);

  if (info.changes === 0) return res.status(404).json({ error: "Article not found" });

  res.json({ message: "Article deleted successfully" });
});

// -------------------- SEARCH ARTICLES --------------------
app.get('/api/articles/search/:keyword', (req, res) => {
  const { keyword } = req.params;
  const stmt = db.prepare("SELECT * FROM articles WHERE title LIKE ?");
  const articles = stmt.all(`%${keyword}%`);
  res.json(articles);
});

// -------------------- START SERVER --------------------
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});