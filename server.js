// server.js — Node.js + Express Backend
// Run: node server.js  →  open http://localhost:3000

const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Serve static files (HTML, CSS, JS) from /public folder
app.use(express.static(path.join(__dirname, 'public')));

// Allow JSON body parsing for POST/PUT
app.use(express.json());

// ─── HELPER: read JSON file ───────────────────────────────
function readTeam() {
  const data = fs.readFileSync(path.join(__dirname, 'team.json'), 'utf-8');
  return JSON.parse(data);
}

// ─── API ROUTES ───────────────────────────────────────────

// GET all team members  →  /api/team
app.get('/api/team', (req, res) => {
  try {
    const team = readTeam();
    res.json({ success: true, data: team });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Could not read team data' });
  }
});

// GET single member by ID  →  /api/team/:id
app.get('/api/team/:id', (req, res) => {
  const team = readTeam();
  const member = team.find(m => m.id === parseInt(req.params.id));
  if (!member) return res.status(404).json({ success: false, message: 'Member not found' });
  res.json({ success: true, data: member });
});

// GET filter by role  →  /api/team?role=Developer
// (already works with GET /api/team, handled on frontend, but here's server-side too)
app.get('/api/team/filter/:role', (req, res) => {
  const team = readTeam();
  const role = req.params.role.toLowerCase();
  const filtered = team.filter(m => m.role.toLowerCase().includes(role));
  res.json({ success: true, data: filtered });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
  console.log(`📡 API endpoint: http://localhost:${PORT}/api/team`);
});