/* profile.js - Profile Page timeline loaders and editing modal handlers */

// Mock profile data
const MOCK_EXPERIENCE = [
  {
    id: 1,
    title: 'Lead Design Systems Researcher',
    company: 'Google',
    logo: 'assets/logos/logo_large.png',
    date: 'Jul 2026 - Present &bull; 1 mo',
    desc: 'Empowering development workflows worldwide by designing, maintaining, and testing scalable component libraries and interaction design tokens.'
  },
  {
    id: 2,
    title: 'Frontend Developer Intern',
    company: 'Microsoft',
    logo: 'assets/logos/logo_large.png',
    date: 'Jan 2026 - Jun 2026 &bull; 6 mos',
    desc: 'Assisted in building responsive dashboards and user-experience widgets for the Azure Admin UX portal using semantic markup and CSS3 grid architectures.'
  }
];

const MOCK_EDUCATION = [
  {
    id: 1,
    school: 'Nandha Engineering College',
    degree: 'Bachelor of Engineering - BE, Computer Science',
    date: '2022 - 2026',
    logo: 'assets/logos/logo_large.png'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  // Render Experience and Education
  renderProfileTimelines();

  // Setup Profile Edit Modal Pre-fill
  initProfileEditForm();
});

/* ==========================================
   1. Render Experience & Education timelines
   ========================================== */
function renderProfileTimelines() {
  const expContainer = document.getElementById('experience-timeline');
  if (expContainer) {
    expContainer.innerHTML = MOCK_EXPERIENCE.map(item => `
      <div class="timeline-item">
        <img src="${item.logo}" class="timeline-logo" alt="${item.company}">
        <div class="timeline-details">
          <span class="timeline-title">${item.title}</span>
          <span class="timeline-subtitle">${item.company}</span>
          <span class="timeline-date-row">${item.date}</span>
          <p class="timeline-desc">${item.desc}</p>
        </div>
      </div>
    `).join('');
  }

  const eduContainer = document.getElementById('education-timeline');
  if (eduContainer) {
    eduContainer.innerHTML = MOCK_EDUCATION.map(item => `
      <div class="timeline-item">
        <img src="${item.logo}" class="timeline-logo" alt="${item.school}">
        <div class="timeline-details">
          <span class="timeline-title">${item.school}</span>
          <span class="timeline-subtitle">${item.degree}</span>
          <span class="timeline-date-row">${item.date}</span>
        </div>
      </div>
    `).join('');
  }
}

/* ==========================================
   2. Edit Profile Info Modal Form Handlers
   ========================================= */
function initProfileEditForm() {
  const editBtn = document.getElementById('edit-profile-trigger');
  const editForm = document.getElementById('edit-profile-form');
  
  if (!editBtn || !editForm) return;

  // Modal Inputs
  const inputName = document.getElementById('profile-edit-name');
  const inputHeadline = document.getElementById('profile-edit-headline');
  const inputLocation = document.getElementById('profile-edit-location');
  const inputAbout = document.getElementById('profile-edit-about');

  // Page Elements
  const pageName = document.getElementById('profile-page-fullname');
  const pageHeadline = document.getElementById('profile-page-headline');
  const pageLocation = document.getElementById('profile-page-location');
  const pageAbout = document.getElementById('profile-page-about');

  // Click Trigger to Prefill Modal
  editBtn.addEventListener('click', (e) => {
    e.preventDefault();
    
    if (pageName) inputName.value = pageName.textContent.trim();
    if (pageHeadline) inputHeadline.value = pageHeadline.textContent.trim();
    if (pageLocation) inputLocation.value = pageLocation.textContent.split('•')[0].trim();
    if (pageAbout) inputAbout.value = pageAbout.textContent.trim();
    
    openModal('edit-profile-modal');
  });

  // Handle Form Submission
  editForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameVal = inputName.value.trim();
    const headlineVal = inputHeadline.value.trim();
    const locationVal = inputLocation.value.trim();
    const aboutVal = inputAbout.value.trim();

    if (!nameVal) {
      showToast('Name cannot be empty.');
      return;
    }

    // Update DOM
    if (pageName) pageName.textContent = nameVal;
    if (pageHeadline) pageHeadline.textContent = headlineVal;
    if (pageLocation) pageLocation.innerHTML = `${locationVal} &bull; <a href="#" class="profile-contact-link" onclick="showToast('Contact Info modal opened.')">Contact info</a>`;
    if (pageAbout) pageAbout.textContent = aboutVal;

    closeModal('edit-profile-modal');
    showToast('Profile updated successfully.');
  });
}

/* ==========================================
   3. Skill Endorsement Toggles
   ========================================== */
window.endorseSkill = function(btn) {
  const countEl = btn.querySelector('.endorse-count');
  if (!countEl) return;

  let count = parseInt(countEl.textContent);
  const isEndorsed = btn.dataset.endorsed === 'true';

  if (isEndorsed) {
    count--;
    btn.dataset.endorsed = 'false';
    btn.querySelector('i').className = 'fa-regular fa-circle-check';
  } else {
    count++;
    btn.dataset.endorsed = 'true';
    btn.querySelector('i').className = 'fa-solid fa-circle-check';
    btn.querySelector('i').classList.add('icon-pop');
    setTimeout(() => btn.querySelector('i').classList.remove('icon-pop'), 400);
  }

  countEl.textContent = count;
  showToast(isEndorsed ? 'Endorsement removed.' : 'Skill endorsed successfully.');
}
