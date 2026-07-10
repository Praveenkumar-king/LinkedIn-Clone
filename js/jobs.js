/* jobs.js - Jobs page dynamic rendering and application interactions */

// Mock Jobs data
const MOCK_JOBS = [
  {
    id: 1,
    title: 'Frontend Developer (React)',
    company: 'Google',
    logo: 'assets/logos/logo_large.png', // Or default
    location: 'Mountain View, CA (Hybrid)',
    easyApply: true,
    time: '2 hours ago',
    details: 'Looking for a skilled React developer with 3+ years of experience in building high-fidelity dashboards and responsive interfaces.'
  },
  {
    id: 2,
    title: 'Software Engineer',
    company: 'Microsoft',
    logo: 'assets/logos/logo_large.png',
    location: 'Seattle, WA (Remote)',
    easyApply: true,
    time: '1 day ago',
    details: 'Join the Azure Core UX team. Requirements include expert proficiency in HTML5, CSS3, and modern JS framework ecosystems.'
  },
  {
    id: 3,
    title: 'UI Developer Intern',
    company: 'Verde Kitchen',
    logo: 'assets/logos/logo_large.png',
    location: 'San Francisco, CA (Onsite)',
    easyApply: false,
    time: '3 days ago',
    details: 'Learn how to build digital menus and reservation platforms. HTML/CSS essentials and basic DOM manipulation skills required.'
  },
  {
    id: 4,
    title: 'Senior Frontend Architect',
    company: 'Netflix',
    logo: 'assets/logos/logo_large.png',
    location: 'Los Gatos, CA (Hybrid)',
    easyApply: true,
    time: '5 days ago',
    details: 'Responsible for leading the growth of UI modules, micro-frontend structures, and performance optimizations across web and TV interfaces.'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const jobsContainer = document.getElementById('jobs-container');
  if (jobsContainer) {
    renderJobsList(MOCK_JOBS);

    // Setup live search/filter for jobs
    const jobSearchInput = document.getElementById('job-filter-input');
    if (jobSearchInput) {
      jobSearchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = MOCK_JOBS.filter(job => 
          job.title.toLowerCase().includes(query) || 
          job.company.toLowerCase().includes(query)
        );
        renderJobsList(filtered);
      });
    }
  }
});

/* ==========================================
   1. Render Job Listings
   ========================================== */
function renderJobsList(jobs) {
  const container = document.getElementById('jobs-container');
  if (!container) return;

  if (jobs.length === 0) {
    container.innerHTML = `
      <div class="empty-placeholder">
        <i class="fa-solid fa-briefcase"></i>
        <p>No jobs match your search.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = jobs.map(job => {
    const easyApplyHtml = job.easyApply 
      ? `<span class="job-easy-apply"><i class="fa-brands fa-linkedin" style="font-size:14px;"></i> Easy Apply</span>` 
      : '';

    return `
      <div class="job-card" data-job-id="${job.id}">
        <img src="${job.logo}" class="job-company-logo" alt="${job.company} logo" onerror="this.src='https://via.placeholder.com/48/ccc/fff?text=${job.company.substring(0,1)}'">
        <div class="job-card-details">
          <a href="#" class="job-title" onclick="openJobDetailModal(${job.id}); return false;">${job.title}</a>
          <span class="job-company">${job.company}</span>
          <span class="job-location">${job.location}</span>
          ${easyApplyHtml}
          <span class="job-meta-row">${job.time} &bull; 14 applicants</span>
        </div>
        <button class="btn-job-action" onclick="toggleSaveJob(this, ${job.id})"><i class="fa-regular fa-bookmark"></i></button>
      </div>
    `;
  }).join('');
}

/* ==========================================
   2. Job Actions (Save, Apply)
   ========================================== */
window.toggleSaveJob = function(btn, jobId) {
  const icon = btn.querySelector('i');
  if (icon.classList.contains('fa-regular')) {
    icon.className = 'fa-solid fa-bookmark';
    btn.style.color = 'var(--primary)';
    showToast('Job saved successfully.');
  } else {
    icon.className = 'fa-regular fa-bookmark';
    btn.style.color = 'var(--text-secondary)';
    showToast('Job removed from saved.');
  }
}

window.openJobDetailModal = function(jobId) {
  const job = MOCK_JOBS.find(j => j.id === jobId);
  if (!job) return;

  const modalBody = document.getElementById('job-detail-modal-body');
  if (modalBody) {
    modalBody.innerHTML = `
      <div style="display:flex; gap:16px; align-items:center; margin-bottom:20px;">
        <img src="${job.logo}" style="width:60px; height:60px; border-radius:4px;" alt="">
        <div>
          <h2 style="font-size:20px; font-weight:600;">${job.title}</h2>
          <div style="font-size:14px; margin-top:2px;">${job.company} &bull; ${job.location}</div>
        </div>
      </div>
      <h3 style="font-size:16px; font-weight:600; margin-bottom:8px;">Job Description</h3>
      <p style="font-size:14px; line-height:1.6; color:var(--text-primary); margin-bottom:20px;">${job.details}</p>
      
      <div style="display:flex; justify-content:flex-end; gap:12px;">
        <button class="btn-secondary" onclick="closeModal('job-detail-modal')">Close</button>
        <button class="btn-primary" onclick="applyToJob('${job.title}', '${job.company}')">
          ${job.easyApply ? 'Easy Apply' : 'Apply on Company Site'}
        </button>
      </div>
    `;
    openModal('job-detail-modal');
  }
}

window.applyToJob = function(title, company) {
  closeModal('job-detail-modal');
  showToast(`Successfully applied to ${title} at ${company}!`);
}
