// server.js — Node.js + Express Backend
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.use(express.json());

function readTeam() {
  const data = fs.readFileSync(path.join(__dirname, 'team.json'), 'utf-8');
  return JSON.parse(data);
}

// API ROUTES 

// GET all team members  
app.get('/api/team', (req, res) => {
  try {
    const team = readTeam();
    res.json({ success: true, data: team });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Could not read team data' });
  }
});

// GET single member by ID  
app.get('/api/team/:id', (req, res) => {
  const team = readTeam();
  const member = team.find(m => m.id === parseInt(req.params.id));
  if (!member) return res.status(404).json({ success: false, message: 'Member not found' });
  res.json({ success: true, data: member });
});

// GET filter by role  
app.get('/api/team/filter/:role', (req, res) => {
  const team = readTeam();
  const role = req.params.role.toLowerCase();
  const filtered = team.filter(m => m.role.toLowerCase().includes(role));
  res.json({ success: true, data: filtered });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`API endpoint: http://localhost:${PORT}/api/team`);
});