const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'reception_demo',
});

app.get('/api/members/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM members WHERE member_id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: 'Member not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/logs', async (req, res) => {
  const { member_id, entry_type, remarks } = req.body;
  try {
    const [result] = await pool.query(
      'INSERT INTO reception_logs (member_id, entry_type, remarks) VALUES (?, ?, ?)',
      [member_id, entry_type, remarks]
    );
    res.status(201).json({ id: result.insertId, member_id, entry_type, remarks });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => console.log('API running on port 5000'));
