/* notifications.js - Activity and notifications feed lists controllers */

// Mock notifications data
const MOCK_NOTIFICATIONS = [
  {
    id: 1,
    name: 'Sarah Connor',
    avatar: 'assets/avatars/avatar_travel.jpg',
    text: '<strong>Sarah Connor</strong> viewed your profile. See all views.',
    time: '2 hours ago',
    unread: true,
    category: 'view'
  },
  {
    id: 2,
    name: 'David H.',
    avatar: 'assets/avatars/avatar_fit.jpg',
    text: '<strong>David H.</strong> accepted your connection invitation. Welcomes them to your network!',
    time: '4 hours ago',
    unread: true,
    category: 'connection'
  },
  {
    id: 3,
    name: 'Aria Lee',
    avatar: 'assets/avatars/avatar_artist.jpg',
    text: '<strong>Aria Lee</strong> liked your article: "Building responsive architectures with CSS Grids".',
    time: '1 day ago',
    unread: false,
    category: 'post'
  },
  {
    id: 4,
    name: 'Marco Silva',
    avatar: 'assets/avatars/avatar_chef.jpg',
    text: '<strong>Marco Silva</strong> posted: "Understanding consistency in modular design systems".',
    time: '2 days ago',
    unread: false,
    category: 'post'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('notifications-container');
  if (container) {
    renderNotificationsList(MOCK_NOTIFICATIONS);

    // Setup filter links
    const filterBtns = document.querySelectorAll('.notification-filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Remove active class
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Apply filter
        const filterVal = btn.dataset.filter;
        if (filterVal === 'all') {
          renderNotificationsList(MOCK_NOTIFICATIONS);
        } else if (filterVal === 'unread') {
          const filtered = MOCK_NOTIFICATIONS.filter(n => n.unread);
          renderNotificationsList(filtered);
        } else {
          // e.g. posts, connections
          const filtered = MOCK_NOTIFICATIONS.filter(n => n.category === filterVal);
          renderNotificationsList(filtered);
        }
      });
    });
  }
});

/* ==========================================
   1. Render Notifications list
   ========================================== */
function renderNotificationsList(notifications) {
  const container = document.getElementById('notifications-container');
  if (!container) return;

  if (notifications.length === 0) {
    container.innerHTML = `
      <div style="padding: 24px; text-align: center; color: var(--text-secondary);">
        <i class="fa-regular fa-bell" style="font-size:32px; margin-bottom:12px;"></i>
        <p>No notifications found.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = notifications.map(notif => {
    const unreadClass = notif.unread ? 'unread' : '';
    const readDot = notif.unread ? `<div style="width:8px; height:8px; border-radius:50%; background-color:var(--primary); margin-left:12px; flex-shrink:0;"></div>` : '';

    return `
      <div class="notification-row ${unreadClass}" onclick="clickNotificationItem(this, ${notif.id})" data-notif-id="${notif.id}">
        <div class="notification-main">
          <img src="${notif.avatar}" class="notification-avatar" alt="${notif.name}">
          <div class="notification-message">
            <span>${notif.text}</span>
            <span class="notification-time">${notif.time}</span>
          </div>
        </div>
        <div class="notification-actions">
          <button class="btn-job-action" onclick="event.stopPropagation(); deleteNotification(${notif.id})"><i class="fa-regular fa-trash-can" style="font-size:14px;"></i></button>
          ${readDot}
        </div>
      </div>
    `;
  }).join('');
}

/* ==========================================
   2. Actions (Click, Delete, Mark Read)
   ========================================== */
window.clickNotificationItem = function(row, id) {
  const notif = MOCK_NOTIFICATIONS.find(n => n.id === id);
  if (!notif) return;

  if (notif.unread) {
    notif.unread = false;
    row.classList.remove('unread');
    
    // Remove the read blue dot
    const dot = row.querySelector('.notification-actions div');
    if (dot) dot.remove();

    // Decrement top nav notifications badge if active
    const badge = document.querySelector('.nav-link-item .badge');
    if (badge) {
      let val = parseInt(badge.textContent);
      if (val > 1) {
        badge.textContent = val - 1;
      } else {
        badge.remove(); // hide badge if 0
      }
    }
  }

  showToast('Viewing details for this notification...');
}

window.deleteNotification = function(id) {
  const index = MOCK_NOTIFICATIONS.findIndex(n => n.id === id);
  if (index !== -1) {
    MOCK_NOTIFICATIONS.splice(index, 1);
  }

  // Re-render
  renderNotificationsList(MOCK_NOTIFICATIONS);
  showToast('Notification deleted.');
}

window.markAllNotificationsRead = function() {
  let markedCount = 0;
  MOCK_NOTIFICATIONS.forEach(n => {
    if (n.unread) {
      n.unread = false;
      markedCount++;
    }
  });

  if (markedCount > 0) {
    renderNotificationsList(MOCK_NOTIFICATIONS);
    
    // Clear top nav badge
    const badge = document.querySelector('.nav-link-item .badge');
    if (badge) badge.remove();

    showToast('All notifications marked as read.');
  } else {
    showToast('All notifications are already read.');
  }
}
