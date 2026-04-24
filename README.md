# Dynamic Team Page — Node.js + Express

## Project Structure
```
team-page/
├── server.js           ← Node.js backend (API)
├── team.json           ← Data source (JSON database)
├── package.json
└── public/
    ├── index.html
    ├── css/
    │   └── style.css
    └── js/
        └── main.js
```

## How to Run

### Step 1 — Install Node.js
Download from: https://nodejs.org (LTS version)

### Step 2 — Install dependencies
```bash
npm install
```

### Step 3 — Start the server
```bash
node server.js
```

### Step 4 — Open browser
Go to: http://localhost:3000

---

## API Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| GET | /api/team | Get all team members |
| GET | /api/team/:id | Get one member by ID |
| GET | /api/team/filter/:role | Filter by role |

---

## Features Implemented
- ✅ Fetch API — data loaded dynamically from /api/team
- ✅ Loading skeletons while data loads
- ✅ Card/Grid layout with hover effects
- ✅ Search by name (live)
- ✅ Filter by role (Frontend, Backend, Designer, Manager, Full Stack)
- ✅ Modal popup with full profile
- ✅ Lazy image loading
- ✅ Smooth animations (staggered card entrance)
- ✅ Fully responsive (mobile-first)
- ✅ Close modal: button / overlay click / Escape key