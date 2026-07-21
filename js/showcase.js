/* CMT demo data */
const cmtCourses = [
  { code: 'CSC-120', title: 'Intro to Programming', term: 'Fall 2025', status: 'approved', updated: 'Mar 12' },
  { code: 'MAT-171', title: 'Precalculus Algebra', term: 'Fall 2025', status: 'pending', updated: 'Mar 10' },
  { code: 'ENG-111', title: 'Writing & Inquiry', term: 'Spring 2026', status: 'draft', updated: 'Mar 8' },
  { code: 'CSC-151', title: 'Java Programming', term: 'Spring 2026', status: 'approved', updated: 'Mar 5' },
  { code: 'CTI-110', title: 'Web & Computer Concepts', term: 'Fall 2025', status: 'pending', updated: 'Mar 3' },
  { code: 'ACA-122', title: 'College Transfer Success', term: 'Fall 2025', status: 'draft', updated: 'Feb 28' },
];

let cmtFilter = 'approved';
let cmtSearch = '';

function renderCmtTable() {
  const tbody = document.querySelector('#cmt-table tbody');
  if (!tbody) return;

  const filtered = cmtCourses.filter((c) => {
    const matchStatus = c.status === cmtFilter;
    const q = cmtSearch.toLowerCase();
    const matchSearch = !q || c.code.toLowerCase().includes(q) || c.title.toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });

  tbody.innerHTML = filtered.length
    ? filtered.map((c) => `
        <tr>
          <td><strong>${c.code}</strong></td>
          <td>${c.title}</td>
          <td>${c.term}</td>
          <td><span class="status-chip ${c.status}">${c.status}</span></td>
          <td>${c.updated}</td>
        </tr>
      `).join('')
    : '<tr><td colspan="5" style="text-align:center;color:#90a4ae;padding:1.5rem">No courses match your filter.</td></tr>';
}

document.querySelectorAll('.cmt-toggle').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cmt-toggle').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    cmtFilter = btn.dataset.filter;
    renderCmtTable();
  });
});

const cmtSearchEl = document.getElementById('cmt-search');
if (cmtSearchEl) {
  cmtSearchEl.addEventListener('input', (e) => {
    cmtSearch = e.target.value;
    renderCmtTable();
  });
}

document.querySelectorAll('#cmt-nav .cmt-card').forEach((card) => {
  card.addEventListener('click', () => {
    document.querySelectorAll('#cmt-nav .cmt-card').forEach((c) => c.classList.remove('active'));
    card.classList.add('active');
    const view = card.dataset.view;
    if (view === 'todo') {
      cmtFilter = 'pending';
      document.querySelectorAll('.cmt-toggle').forEach((b) => {
        b.classList.toggle('active', b.dataset.filter === 'pending');
      });
    }
    renderCmtTable();
  });
});

const cmtAlert = document.getElementById('cmt-alert');
const showTodoBtn = document.querySelector('[data-action="show-todo"]');
if (cmtAlert) cmtAlert.hidden = false;

if (showTodoBtn) {
  showTodoBtn.addEventListener('click', () => {
    document.querySelector('#cmt-nav .cmt-card[data-view="todo"]')?.click();
    document.getElementById('cmt-panel')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

renderCmtTable();

/* WRTool demo */
const wrtoolHome = document.getElementById('wrtool-home');
const wrtoolFlow = document.getElementById('wrtool-flow');
const wrtoolBack = document.getElementById('wrtool-back');
const wrtoolFlowTitle = document.getElementById('wrtool-flow-title');
const wrtoolSteps = document.getElementById('wrtool-steps');
const wrtoolStepContent = document.getElementById('wrtool-step-content');
const wrtoolNext = document.getElementById('wrtool-next');

const roleTitles = {
  student: 'Student Course Withdrawal',
  instructor: 'Instructor Processing',
  registrar: 'Registrar Processing',
  reports: 'Reports Dashboard',
};

let wrtoolStep = 0;

function openWrtoolFlow(role) {
  if (!wrtoolHome || !wrtoolFlow) return;
  wrtoolHome.hidden = true;
  wrtoolFlow.hidden = false;
  wrtoolStep = 0;
  if (wrtoolFlowTitle) wrtoolFlowTitle.textContent = roleTitles[role] || 'Withdrawal';
  updateWrtoolSteps();
  renderWrtoolStep();
  document.querySelectorAll('.wrtool-nav-item').forEach((n) => {
    n.classList.toggle('active', n.dataset.role === role);
  });
}

function closeWrtoolFlow() {
  if (!wrtoolHome || !wrtoolFlow) return;
  wrtoolHome.hidden = false;
  wrtoolFlow.hidden = true;
  wrtoolStep = 0;
}

function updateWrtoolSteps() {
  if (!wrtoolSteps) return;
  wrtoolSteps.querySelectorAll('li').forEach((li, i) => {
    li.classList.remove('active', 'done');
    if (i < wrtoolStep) li.classList.add('done');
    if (i === wrtoolStep) li.classList.add('active');
  });
}

function renderWrtoolStep() {
  if (!wrtoolStepContent) return;

  if (wrtoolStep === 0) {
    wrtoolStepContent.innerHTML = `
      <label class="wrtool-field">
        <span>Enrolled course</span>
        <select id="wrtool-course">
          <option value="">Choose a course…</option>
          <option value="csc-120">CSC-120 — Intro to Programming</option>
          <option value="mat-171">MAT-171 — Precalculus Algebra</option>
          <option value="eng-111">ENG-111 — Writing &amp; Inquiry</option>
        </select>
      </label>
      <button type="button" class="btn btn-primary btn-sm" id="wrtool-next">Continue</button>
    `;
  } else if (wrtoolStep === 1) {
    wrtoolStepContent.innerHTML = `
      <label class="wrtool-field">
        <span>Withdrawal reason</span>
        <select id="wrtool-reason">
          <option value="">Select a reason…</option>
          <option value="schedule">Schedule conflict</option>
          <option value="personal">Personal circumstances</option>
          <option value="academic">Academic difficulty</option>
        </select>
      </label>
      <button type="button" class="btn btn-primary btn-sm" id="wrtool-next">Continue</button>
    `;
  } else if (wrtoolStep === 2) {
    wrtoolStepContent.innerHTML = `
      <p style="font-size:0.9rem;margin:0 0 1rem">Review your withdrawal request before submitting. Your instructor will be notified to complete their portion.</p>
      <button type="button" class="btn btn-primary btn-sm" id="wrtool-next">Submit request</button>
    `;
  } else {
    wrtoolStepContent.innerHTML = `
      <div style="background:#e8f5e9;border:1px solid #a5d6a7;border-radius:8px;padding:1rem;font-size:0.9rem;color:#2e7d32">
        Request submitted. Awaiting instructor sign-off.
      </div>
    `;
  }

  document.getElementById('wrtool-next')?.addEventListener('click', () => {
    if (wrtoolStep < 3) {
      wrtoolStep++;
      updateWrtoolSteps();
      renderWrtoolStep();
    }
  });
}

document.querySelectorAll('.wrtool-card, .wrtool-nav-item').forEach((el) => {
  el.addEventListener('click', () => openWrtoolFlow(el.dataset.role));
});

wrtoolBack?.addEventListener('click', closeWrtoolFlow);

/* CMS PDF preview */
const pdfOverlay = document.getElementById('pdf-overlay');
const openPreview = () => { if (pdfOverlay) pdfOverlay.hidden = false; };
const closePreview = () => { if (pdfOverlay) pdfOverlay.hidden = true; };

document.getElementById('cms-preview')?.addEventListener('click', openPreview);
document.getElementById('cms-export')?.addEventListener('click', openPreview);
document.getElementById('pdf-close')?.addEventListener('click', closePreview);
document.getElementById('pdf-close-btn')?.addEventListener('click', closePreview);

pdfOverlay?.addEventListener('click', (e) => {
  if (e.target === pdfOverlay) closePreview();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closePreview();
});

/* Auto-load screenshots if present */
const screenshotMap = {
  'cmt-dashboard.png': 'cmt-dashboard.png',
  'cmt-workflow.png': 'cmt-workflow.png',
  'wrtool-home.png': 'wrtool-home.png',
  'wrtool-student.png': 'wrtool-student.png',
  'ppg-builder.png': 'ppg-builder.png',
  'ppg-pdf-preview.png': 'ppg-pdf-preview.png',
};

document.querySelectorAll('.screenshot-placeholder').forEach((slot) => {
  const code = slot.querySelector('code');
  if (!code) return;
  const filename = code.textContent.replace('assets/images/', '');
  const img = new Image();
  img.onload = () => {
    const figure = slot.closest('.screenshot-slot');
    if (!figure) return;
    img.alt = slot.dataset.label || filename;
    slot.replaceWith(img);
  };
  img.src = `assets/images/${filename}`;
});
