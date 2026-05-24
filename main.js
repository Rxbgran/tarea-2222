// ===== THEME =====
function toggleTheme() {
  document.body.classList.toggle('light');
  localStorage.setItem('theme', document.body.classList.contains('light') ? 'light' : 'dark');
  updateThemeIcon();
}
function updateThemeIcon() {
  const btn = document.getElementById('theme-btn');
  if (!btn) return;
  const isLight = document.body.classList.contains('light');
  btn.innerHTML = isLight ? sunIcon() : moonIcon();
}
function sunIcon() {
  return `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.22" y1="4.22" x2="7.05" y2="7.05"/><line x1="16.95" y1="16.95" x2="19.78" y2="19.78"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.22" y1="19.78" x2="7.05" y2="16.95"/><line x1="16.95" y1="7.05" x2="19.78" y2="4.22"/></svg>`;
}
function moonIcon() {
  return `<svg viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
}

// ===== LANGUAGE =====
function toggleLang() {
  const isEN = document.body.classList.contains('lang-en');
  document.body.classList.toggle('lang-en', !isEN);
  localStorage.setItem('lang', isEN ? 'es' : 'en');
  const btn = document.getElementById('lang-btn');
  if (btn) btn.textContent = isEN ? 'EN' : 'ES';
}

// ===== MOBILE MENU =====
function toggleMenu() {
  document.querySelector('.nav-menu').classList.toggle('open');
}

// ===== BACK TO TOP =====
window.addEventListener('scroll', () => {
  const btn = document.getElementById('back-top');
  if (btn) btn.classList.toggle('show', window.scrollY > 400);
});

// ===== SCROLL REVEAL =====
function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  // restore theme
  if (localStorage.getItem('theme') === 'light') document.body.classList.add('light');
  // restore lang
  if (localStorage.getItem('lang') === 'en') document.body.classList.add('lang-en');
  updateThemeIcon();
  const langBtn = document.getElementById('lang-btn');
  if (langBtn) langBtn.textContent = document.body.classList.contains('lang-en') ? 'ES' : 'EN';
  initReveal();
  // active nav link
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-menu a').forEach(a => {
    const href = a.getAttribute('href');
    if (href && (href === path || (path === '' && href === 'index.html'))) a.classList.add('active');
  });
});
