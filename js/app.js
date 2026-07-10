/* app.js - LinkedIn Clone global app controller and utilities */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Profile dropdown (Me Menu)
  initMeDropdown();

  // Initialize Modal close buttons
  initModals();

  // Handle mobile search expansion or key listeners
  initSearch();
});

/* ==========================================
   1. Me Profile Nav Dropdown Toggle
   ========================================== */
function initMeDropdown() {
  const meNavBtn = document.getElementById('me-nav-trigger');
  const meDropdown = document.getElementById('me-dropdown-menu');

  if (!meNavBtn || !meDropdown) return;

  meNavBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    meDropdown.classList.toggle('open');
  });

  // Close dropdown on click outside
  document.addEventListener('click', (e) => {
    if (!meNavBtn.contains(e.target) && !meDropdown.contains(e.target)) {
      meDropdown.classList.remove('open');
    }
  });
}

/* ==========================================
   2. Generic Modal Open/Close Event Handlers
   ========================================== */
function initModals() {
  const closeBtns = document.querySelectorAll('.modal-close, [data-modal-close]');
  closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal');
      if (modal) {
        modal.classList.remove('open');
      }
    });
  });

  // Close modal when clicking on the backdrop
  const modals = document.querySelectorAll('.modal');
  modals.forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('open');
      }
    });
  });
}

window.openModal = function(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('open');
  }
}

window.closeModal = function(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('open');
  }
}

/* ==========================================
   3. Search Auto Filter
   ========================================== */
function initSearch() {
  const searchInput = document.getElementById('global-search-input');
  if (!searchInput) return;

  searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      const query = searchInput.value.trim();
      if (query) {
        showToast(`Searching LinkedIn for "${query}"...`);
      }
    }
  });
}

/* ==========================================
   4. Utility Functions (Toasts/Notifications)
   ========================================== */
window.showToast = function(message) {
  let toast = document.getElementById('linkedin-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'linkedin-toast';
    toast.style.cssText = `
      position: fixed;
      bottom: 24px;
      left: 24px;
      background-color: #2b3a42;
      color: #ffffff;
      padding: 14px 24px;
      border-radius: 4px;
      font-size: 14px;
      font-weight: 500;
      z-index: 2000;
      box-shadow: 0 4px 12px rgba(0,0,0,0.25);
      transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s;
      transform: translateY(100px);
      opacity: 0;
      display: flex;
      align-items: center;
      gap: 10px;
    `;
    document.body.appendChild(toast);
  }
  
  toast.innerHTML = `<i class="fa-solid fa-circle-info" style="color: #70b5f9;"></i> <span>${message}</span>`;
  toast.style.opacity = '1';
  toast.style.transform = 'translateY(0)';
  
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(100px)';
  }, 3000);
}
