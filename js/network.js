/* network.js - My Network connections and invitations page interactions */

// Mock invitations data
const MOCK_INVITATIONS = [
  {
    id: 1,
    name: 'David H.',
    avatar: 'assets/avatars/avatar_fit.jpg',
    headline: 'Founder & CEO at GymFlow Systems | Personal Trainer',
    mutual: 8
  },
  {
    id: 2,
    name: 'Melody Chord',
    avatar: 'assets/avatars/avatar_melody.jpg',
    headline: 'Acoustic Guitarist & Classical Vocalist | Educator',
    mutual: 3
  }
];

// Mock recommendations suggestions data
const MOCK_SUGGESTIONS = [
  {
    id: 1,
    name: 'Sarah Connor',
    avatar: 'assets/avatars/avatar_travel.jpg',
    headline: 'Senior UI/UX Researcher | Human-Centered Design Advocate',
    mutual: 15
  },
  {
    id: 2,
    name: 'Marco Silva',
    avatar: 'assets/avatars/avatar_chef.jpg',
    headline: 'Founder & Head Chef at Verde Kitchen | Food Consultant',
    mutual: 6
  },
  {
    id: 3,
    name: 'Aria Lee',
    avatar: 'assets/avatars/avatar_artist.jpg',
    headline: '3D Artist & Digital Illustrator | Freelance Designer',
    mutual: 11
  },
  {
    id: 4,
    name: 'Gadget Guru',
    avatar: 'assets/avatars/avatar_gadget.jpg',
    headline: 'Hardware Tech Reviewer & Geek Culture Blogger',
    mutual: 2
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const invitesContainer = document.getElementById('invitations-container');
  const suggestionsGrid = document.getElementById('suggestions-grid');

  if (invitesContainer || suggestionsGrid) {
    renderInvitations(MOCK_INVITATIONS);
    renderSuggestions(MOCK_SUGGESTIONS);
  }
});

/* ==========================================
   1. Render Pending Invitations
   ========================================== */
function renderInvitations(invites) {
  const container = document.getElementById('invitations-container');
  if (!container) return;

  if (invites.length === 0) {
    container.innerHTML = `
      <div style="padding: 16px; text-align: center; color: var(--text-secondary); font-size: 14px;">
        No pending invitations.
      </div>
    `;
    return;
  }

  container.innerHTML = invites.map(inv => `
    <div class="invitation-item-row" data-invite-id="${inv.id}">
      <div class="invitation-details">
        <img src="${inv.avatar}" class="poster-avatar" alt="">
        <div class="invitation-meta">
          <span class="invitation-name" onclick="window.location.href='profile.html'">${inv.name}</span>
          <span class="invitation-headline">${inv.headline}</span>
          <span class="invitation-mutual"><i class="fa-solid fa-user-group"></i> ${inv.mutual} mutual connections</span>
        </div>
      </div>
      <div class="invitation-actions">
        <button class="btn-secondary-pill" style="padding: 4px 12px; font-size: 14px;" onclick="ignoreInvite(${inv.id})">Ignore</button>
        <button class="btn-outline-pill" style="padding: 4px 12px; font-size: 14px;" onclick="acceptInvite(${inv.id}, '${inv.name}')">Accept</button>
      </div>
    </div>
  `).join('');
}

window.acceptInvite = function(id, name) {
  // Remove invitation
  const index = MOCK_INVITATIONS.findIndex(i => i.id === id);
  if (index !== -1) {
    MOCK_INVITATIONS.splice(index, 1);
  }
  
  // Re-render
  renderInvitations(MOCK_INVITATIONS);
  showToast(`Connection request from ${name} accepted.`);
}

window.ignoreInvite = function(id) {
  // Remove invitation
  const index = MOCK_INVITATIONS.findIndex(i => i.id === id);
  if (index !== -1) {
    MOCK_INVITATIONS.splice(index, 1);
  }

  // Re-render
  renderInvitations(MOCK_INVITATIONS);
  showToast('Invitation ignored.');
}

/* ==========================================
   2. Render Suggestions Grid
   ========================================== */
function renderSuggestions(suggestions) {
  const grid = document.getElementById('suggestions-grid');
  if (!grid) return;

  grid.innerHTML = suggestions.map(sug => `
    <div class="suggestion-grid-card" data-sug-id="${sug.id}">
      <div class="suggestion-banner"></div>
      <img src="${sug.avatar}" class="suggestion-avatar" onclick="window.location.href='profile.html'" alt="">
      
      <span class="suggestion-name" onclick="window.location.href='profile.html'">${sug.name}</span>
      <span class="suggestion-headline">${sug.headline}</span>
      <span class="suggestion-mutual"><i class="fa-solid fa-user-group"></i> ${sug.mutual} mutual connections</span>
      
      <button class="suggestion-btn" onclick="sendConnectionRequest(this, '${sug.name}')">Connect</button>
    </div>
  `).join('');
}

window.sendConnectionRequest = function(btn, name) {
  if (btn.classList.contains('pending')) {
    btn.classList.remove('pending');
    btn.textContent = 'Connect';
    showToast(`Connection invitation to ${name} cancelled.`);
  } else {
    btn.classList.add('pending');
    btn.textContent = 'Pending';
    showToast(`Connection invitation sent to ${name}.`);
  }
}
