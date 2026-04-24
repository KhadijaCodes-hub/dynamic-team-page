// ══════════════════════════════════════════
//  main.js — Dynamic Team Page
//  Fetches from: /api/team  (Node.js server)
// ══════════════════════════════════════════

// ── State ──────────────────────────────────
let allMembers = [];       // full data from API
let activeRole = 'all';    // current filter
let searchQuery = '';      // current search

// ── DOM references ──────────────────────────
const teamGrid      = document.getElementById('teamGrid');
const noResult      = document.getElementById('noResult');
const searchInput   = document.getElementById('searchInput');
const filterBtns    = document.querySelectorAll('.filter-btn');
const modalOverlay  = document.getElementById('modalOverlay');
const modalClose    = document.getElementById('modalClose');
const modalInner    = document.getElementById('modalInner');

// ══════════════════════════════════════════
//  1. FETCH DATA FROM API
// ══════════════════════════════════════════
async function fetchTeam() {
  showSkeletons(8);   // show loading skeletons first

  try {
    const response = await fetch('/api/team');

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const json = await response.json();
    allMembers = json.data;         // store globally
    renderCards(allMembers);        // display all cards

  } catch (error) {
    console.error('Error fetching team data:', error);
    teamGrid.innerHTML = `
      <p style="color:#e8264e; text-align:center; padding:40px; grid-column:1/-1;">
        ⚠️ Could not load team data. Make sure the server is running.<br>
        <small style="color:#8a8fa8;">Run: node server.js</small>
      </p>`;
  }
}

// ══════════════════════════════════════════
//  2. RENDER CARDS
// ══════════════════════════════════════════
function renderCards(members) {
  teamGrid.innerHTML = '';   // clear

  if (members.length === 0) {
    noResult.classList.remove('hidden');
    return;
  }

  noResult.classList.add('hidden');

  members.forEach((member, index) => {
    const card = createCard(member, index);
    teamGrid.appendChild(card);
  });
}

// ── Build single card element ──────────────
function createCard(member, index) {
  const card = document.createElement('div');
  card.className = 'team-card';
  card.style.animationDelay = `${index * 0.08}s`;   // staggered animation

  card.innerHTML = `
    <div class="card-img-wrap">
      <img
        src="${member.image_url}"
        alt="${member.name}"
        loading="lazy"
        onerror="this.src='https://i.pravatar.cc/300?img=${member.id}'"
      />
      <span class="role-badge">${member.role}</span>
    </div>
    <div class="card-body">
      <h3 class="card-name">${member.name}</h3>
      <p class="card-bio">${member.bio}</p>
      <div class="card-socials">
        ${member.social_links.github
          ? `<a href="${member.social_links.github}" target="_blank" title="GitHub" onclick="event.stopPropagation()">
               <i class="fab fa-github"></i>
             </a>`
          : ''}
        ${member.social_links.linkedin
          ? `<a href="${member.social_links.linkedin}" target="_blank" title="LinkedIn" onclick="event.stopPropagation()">
               <i class="fab fa-linkedin-in"></i>
             </a>`
          : ''}
      </div>
    </div>
  `;

  // Click card → open modal
  card.addEventListener('click', () => openModal(member));

  return card;
}

// ══════════════════════════════════════════
//  3. FILTER BY ROLE
// ══════════════════════════════════════════
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    activeRole = btn.dataset.role;
    applyFilters();
  });
});

// ══════════════════════════════════════════
//  4. SEARCH BY NAME
// ══════════════════════════════════════════
searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value.trim().toLowerCase();
  applyFilters();
});

// ── Apply both filter + search together ───
function applyFilters() {
  let filtered = allMembers;

  // Role filter
  if (activeRole !== 'all') {
    filtered = filtered.filter(m => m.role === activeRole);
  }

  // Search filter
  if (searchQuery) {
    filtered = filtered.filter(m =>
      m.name.toLowerCase().includes(searchQuery)
    );
  }

  renderCards(filtered);
}

// ══════════════════════════════════════════
//  5. MODAL — Full Profile Popup
// ══════════════════════════════════════════
function openModal(member) {
  modalInner.innerHTML = `
    <img
      class="modal-img"
      src="${member.image_url}"
      alt="${member.name}"
      onerror="this.src='https://i.pravatar.cc/300?img=${member.id}'"
    />
    <div class="modal-body">
      <p class="modal-role">${member.role}</p>
      <h2 class="modal-name">${member.name}</h2>
      <p class="modal-bio">${member.bio}</p>
      <div class="modal-socials">
        ${member.social_links.github
          ? `<a href="${member.social_links.github}" target="_blank">
               <i class="fab fa-github"></i> GitHub
             </a>`
          : ''}
        ${member.social_links.linkedin
          ? `<a href="${member.social_links.linkedin}" target="_blank">
               <i class="fab fa-linkedin-in"></i> LinkedIn
             </a>`
          : ''}
      </div>
    </div>
  `;

  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';  // prevent bg scroll
}

function closeModal() {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

// Close on button click
modalClose.addEventListener('click', closeModal);

// Close on overlay click (outside modal box)
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// ══════════════════════════════════════════
//  6. LOADING SKELETONS
// ══════════════════════════════════════════
function showSkeletons(count) {
  teamGrid.innerHTML = '';

  for (let i = 0; i < count; i++) {
    const skeleton = document.createElement('div');
    skeleton.className = 'skeleton';
    skeleton.innerHTML = `
      <div class="skeleton-img"></div>
      <div class="skeleton-body">
        <div class="skeleton-line short"></div>
        <div class="skeleton-line medium"></div>
        <div class="skeleton-line long"></div>
        <div class="skeleton-line medium"></div>
      </div>
    `;
    teamGrid.appendChild(skeleton);
  }
}

// ══════════════════════════════════════════
//  INIT — Run on page load
// ══════════════════════════════════════════
document.addEventListener('DOMContentLoaded', fetchTeam);