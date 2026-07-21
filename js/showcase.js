/* Course workflow demo data */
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

/* Records workflow demo */
const wrDrawer = document.getElementById('wr-drawer');
const wrDrawerToggle = document.getElementById('wr-drawer-toggle');
const wrViewHome = document.getElementById('wr-view-home');
const wrViewStudent = document.getElementById('wr-view-student');
const wrPageTitle = document.getElementById('wr-page-title');
const wrPersona = document.getElementById('wr-persona');
const wrDialog = document.getElementById('wr-dialog');
const wrDialogCourse = document.getElementById('wr-dialog-course');

function wrShowView(view) {
  const isStudent = view === 'student';
  if (wrViewHome) wrViewHome.hidden = isStudent;
  if (wrViewStudent) wrViewStudent.hidden = !isStudent;
  if (wrPageTitle) {
    wrPageTitle.textContent = isStudent ? 'Student' : 'Student Records Workflow';
  }
  document.querySelectorAll('.wr-nav-link[data-view]').forEach((link) => {
    link.classList.toggle('active', link.dataset.view === view);
  });
}

wrDrawerToggle?.addEventListener('click', () => {
  wrDrawer?.classList.toggle('open');
});

document.querySelectorAll('.wr-nav-link[data-view]').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    wrShowView(link.dataset.view);
  });
});

document.querySelectorAll('[data-goto="student"]').forEach((btn) => {
  btn.addEventListener('click', () => wrShowView('student'));
});

document.getElementById('wr-registrar-toggle')?.addEventListener('click', () => {
  document.getElementById('wr-registrar-items')?.classList.toggle('open');
});

wrPersona?.addEventListener('change', (e) => {
  const val = e.target.value;
  document.querySelectorAll('.wr-dash-section').forEach((section) => {
    const persona = section.dataset.persona;
    section.hidden = val !== 'all' && val !== persona;
  });
});

function wrOpenDialog(course) {
  if (wrDialogCourse) wrDialogCourse.textContent = course;
  if (wrDialog) wrDialog.hidden = false;
}

function wrCloseDialog() {
  if (wrDialog) wrDialog.hidden = true;
}

document.querySelectorAll('.wr-withdraw-btn').forEach((btn) => {
  btn.addEventListener('click', () => wrOpenDialog(btn.dataset.course));
});

document.getElementById('wr-dialog-close')?.addEventListener('click', wrCloseDialog);
document.getElementById('wr-dialog-cancel')?.addEventListener('click', wrCloseDialog);
document.getElementById('wr-dialog-submit')?.addEventListener('click', () => {
  wrCloseDialog();
  const snack = document.createElement('div');
  snack.className = 'wr-snackbar';
  snack.textContent = 'Withdrawal request submitted — awaiting instructor sign-off.';
  document.getElementById('wrtool-app')?.appendChild(snack);
  setTimeout(() => snack.remove(), 3500);
});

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
  'course-workflow-dashboard.png': 'course-workflow-dashboard.png',
  'course-workflow-pipeline.png': 'course-workflow-pipeline.png',
  'records-workflow-home.png': 'records-workflow-home.png',
  'records-workflow-student.png': 'records-workflow-student.png',
  'guide-builder.png': 'guide-builder.png',
  'guide-pdf-preview.png': 'guide-pdf-preview.png',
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
