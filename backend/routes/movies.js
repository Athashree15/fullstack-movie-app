const express = require('express');
const db = require('../db');
const router = express.Router();
// GET all movies
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM movies ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});
// GET single movie
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM movies WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});
// CREATE movie
router.post('/', async (req, res) => {
  const { title, director, year } = req.body;
  if (!title) return res.status(400).json({ error: 'Title required' });
  try {
    const [result] = await db.query('INSERT INTO movies (title, director, year) VALUES (?, ?, ?)', [title, director || null, year || null]);
    const [rows] = await db.query('SELECT * FROM movies WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});
// UPDATE movie
router.put('/:id', async (req, res) => {
  const { title, director, year } = req.body;
  try {
    await db.query('UPDATE movies SET title = ?, director = ?, year = ? WHERE id = ?', [title, director, year, req.params.id]);
    const [rows] = await db.query('SELECT * FROM movies WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});
// DELETE movie
router.delete('/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM movies WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});
module.exports = router;
