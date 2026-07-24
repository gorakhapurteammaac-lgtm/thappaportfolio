/* ==========================================================================
   Icon library (inline SVG, no external dependency)
   ========================================================================== */
const ICONS = {
  instagram: `<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" stroke-width="1.6"/><circle cx="12" cy="12" r="4" stroke-width="1.6"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3" stroke-width="1.6"/><line x1="7" y1="10" x2="7" y2="17" stroke-width="1.6"/><circle cx="7" cy="7" r="1" fill="currentColor" stroke="none"/><path d="M11 17v-4.5c0-1.5 1-2.5 2.5-2.5s2.5 1 2.5 2.5V17" stroke-width="1.6"/></svg>`,
  dribbble: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke-width="1.6"/><path d="M4 9.5c4 1.4 9 1.4 15.3-.6M4.5 16c3-2.6 8-3.6 13-2M9 3.2c2.7 3.6 4.3 8 4 17" stroke-width="1.4"/></svg>`,
  behance: `<svg viewBox="0 0 24 24"><path d="M3 6h5.2c2 0 3.3 1 3.3 2.7 0 1.2-.6 2-1.7 2.4 1.4.4 2.2 1.4 2.2 2.8 0 2-1.6 3.1-3.9 3.1H3V6Z" stroke-width="1.5"/><path d="M5.3 8v3h2.6c1 0 1.6-.5 1.6-1.5S9 8 8 8H5.3ZM5.3 13.2v3.2H8c1.2 0 1.9-.6 1.9-1.6s-.7-1.6-1.9-1.6H5.3Z" fill="currentColor" stroke="none"/><path d="M14 8.5h6M13.3 14.2c0-2.4 1.6-4 3.9-4 2.4 0 3.7 1.6 3.7 4.2v.4h-6.1c.1 1.4 1 2.2 2.3 2.2.9 0 1.6-.4 1.9-1.1h2c-.4 1.6-1.9 2.7-3.9 2.7-2.5 0-4.1-1.6-4.1-4.4Z" stroke-width="1.4"/></svg>`,
  users: `<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.2" stroke-width="1.6"/><path d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5" stroke-width="1.6"/><circle cx="17" cy="9" r="2.5" stroke-width="1.5"/><path d="M15 19c.2-2.2 1.8-3.8 4-3.9" stroke-width="1.5"/></svg>`,
  download: `<svg viewBox="0 0 24 24"><path d="M12 3v12m0 0 4-4m-4 4-4-4" stroke-width="1.7"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" stroke-width="1.7"/></svg>`,
  mail: `<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" stroke-width="1.6"/><path d="m4 7 8 6 8-6" stroke-width="1.6"/></svg>`,
  phone: `<svg viewBox="0 0 24 24"><path d="M6 3h3l2 5-2.5 1.6a10 10 0 0 0 5.9 5.9L16 13l5 2v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4 5.2 2 2 0 0 1 6 3Z" stroke-width="1.5"/></svg>`,
  "arrow-up": `<svg viewBox="0 0 24 24"><path d="M12 19V5m0 0-6 6m6-6 6 6" stroke-width="2"/></svg>`,
  figma: `<svg viewBox="0 0 24 24"><path d="M9 3h4a3 3 0 0 1 0 6H9a3 3 0 0 1 0-6Z" stroke-width="1.4"/><path d="M9 9h4a3 3 0 0 1 0 6H9V9Z" stroke-width="1.4"/><path d="M9 15h1a3 3 0 1 1-3 3v-3h2Z" stroke-width="1.4"/></svg>`,
  xd: `<svg viewBox="0 0 24 24"><path d="M4 6h5l3 5.5L15 6h5l-6 8.6L20 22h-5l-3-5.7L9 22H4l6.2-9.3L4 6Z" stroke-width="1.2"/></svg>`,
  ps: `<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2" stroke-width="1.5"/><path d="M7 16V8h2.5a2.5 2.5 0 1 1 0 5H7" stroke-width="1.4"/><path d="M14 16c1.5.6 3.5.3 3.5-1.3 0-2-3.7-1.2-3.7-3.2 0-1.4 1.9-1.7 3.2-1.1" stroke-width="1.3"/></svg>`,
  ai: `<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2" stroke-width="1.5"/><path d="M6.5 15.5 9 8l2.5 7.5M7 13h4" stroke-width="1.3"/><path d="M14.5 15.5V8h1.7a1.9 1.9 0 1 1 0 3.8h-1.7" stroke-width="1.3"/></svg>`,
  pr: `<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2" stroke-width="1.5"/><path d="m10 9 5 3.5L10 16V9Z" stroke-width="1.3"/></svg>`
};

function injectIcons(){
  document.querySelectorAll('[data-icon]').forEach(el=>{
    const name = el.getAttribute('data-icon');
    if(ICONS[name]) el.innerHTML = ICONS[name];
  });
}
injectIcons();

/* ==========================================================================
   Preloader
   ========================================================================== */
window.addEventListener('load', ()=>{
  const pre = document.getElementById('preloader');
  setTimeout(()=> pre.classList.add('hide'), 400);
});

/* ==========================================================================
   Cursor glow
   ========================================================================== */
const glow = document.getElementById('cursorGlow');
window.addEventListener('mousemove', e=>{
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
});

/* ==========================================================================
   Header scroll state + active nav link
   ========================================================================== */
const header = document.getElementById('header');
const navLinks = document.querySelectorAll('.nav__link');
const sections = document.querySelectorAll('section[id], .hero[id]');
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', ()=>{
  header.classList.toggle('scrolled', window.scrollY > 40);
  scrollTopBtn.classList.toggle('show', window.scrollY > 500);

  let current = '';
  sections.forEach(sec=>{
    const top = sec.offsetTop - 120;
    if(window.scrollY >= top) current = sec.getAttribute('id');
  });
  navLinks.forEach(link=>{
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
});

scrollTopBtn.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));

/* ==========================================================================
   Mobile burger menu
   ========================================================================== */
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', ()=>{
  burger.classList.toggle('active');
  nav.classList.toggle('open');
});
navLinks.forEach(link=> link.addEventListener('click', ()=>{
  burger.classList.remove('active');
  nav.classList.remove('open');
}));

/* ==========================================================================
   Scroll reveal (IntersectionObserver)
   ========================================================================== */
const revealObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      const delay = entry.target.getAttribute('data-delay') || 0;
      setTimeout(()=> entry.target.classList.add('in-view'), delay * 120);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('[data-animate]').forEach(el=> revealObserver.observe(el));

/* ==========================================================================
   Hero stat counters
   ========================================================================== */
const counters = document.querySelectorAll('.stat__num');
const counterObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c=> counterObserver.observe(c));

function animateCounter(el){
  const target = parseInt(el.getAttribute('data-count'), 10);
  const duration = 1400;
  const start = performance.now();
  function tick(now){
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if(progress < 1) requestAnimationFrame(tick);
    else el.textContent = target;
  }
  requestAnimationFrame(tick);
}

/* ==========================================================================
   Skill rings
   ========================================================================== */
const CIRCUMFERENCE = 2 * Math.PI * 52; // r=52
document.querySelectorAll('.skill__bar').forEach(bar=>{
  bar.style.strokeDasharray = CIRCUMFERENCE;
  bar.style.strokeDashoffset = CIRCUMFERENCE;
});

const skillObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      const skill = entry.target;
      const percent = parseInt(skill.getAttribute('data-percent'), 10);
      const bar = skill.querySelector('.skill__bar');
      const valueEl = skill.querySelector('.skill__value');
      const offset = CIRCUMFERENCE - (percent / 100) * CIRCUMFERENCE;
      requestAnimationFrame(()=> bar.style.strokeDashoffset = offset);
      animatePercentText(valueEl, percent);
      skillObserver.unobserve(skill);
    }
  });
}, { threshold: 0.4 });
document.querySelectorAll('.skill').forEach(s=> skillObserver.observe(s));

function animatePercentText(el, target){
  const duration = 1400;
  const start = performance.now();
  function tick(now){
    const progress = Math.min((now - start)/duration, 1);
    el.textContent = Math.floor(progress * target);
    if(progress < 1) requestAnimationFrame(tick);
    else el.textContent = target;
  }
  requestAnimationFrame(tick);
}

/* ==========================================================================
   Portfolio: build cards + filtering
   ========================================================================== */
const PROJECTS = [
  { name: 'Zalha Portfolio',   category: 'Website Design',    filter: 'website', seed: 'proj-1' },
  { name: 'Black Minimal',     category: 'App Mobile Design', filter: 'app',     seed: 'proj-2' },
  { name: 'Mountain Trail',    category: 'App Desktop',       filter: 'desktop', seed: 'proj-3' },
  { name: 'Works Studio',      category: 'App Mobile Design', filter: 'app',     seed: 'proj-4' },
  { name: 'Lion Editorial',    category: 'Website Design',    filter: 'website', seed: 'proj-5' },
  { name: 'Ember Concept',     category: 'App Desktop',       filter: 'desktop', seed: 'proj-6' },
  { name: 'Zalha Redesign',    category: 'Braiding',          filter: 'branding',seed: 'proj-7' },
  { name: 'Portfield UI',      category: 'Website Design',    filter: 'website', seed: 'proj-8' },
  { name: 'Advance Kit',       category: 'Braiding',          filter: 'branding',seed: 'proj-9' }
];

const grid = document.getElementById('portfolioGrid');
PROJECTS.forEach((p, i)=>{
  const card = document.createElement('div');
  card.className = 'portfolio-card';
  card.dataset.filter = p.filter;
  card.setAttribute('data-animate', 'fade-up');
  card.setAttribute('data-delay', i % 3);
  card.innerHTML = `
    <div class="portfolio-card__img">
      <img src="https://picsum.photos/seed/${p.seed}/500/420" alt="${p.name}" loading="lazy">
    </div>
    <div class="portfolio-card__info">
      <span>${p.name}</span>
      <span>${p.category}</span>
    </div>
  `;
  grid.appendChild(card);
  revealObserver.observe(card);
});

const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn=>{
  btn.addEventListener('click', ()=>{
    filterBtns.forEach(b=> b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');
    document.querySelectorAll('.portfolio-card').forEach(card=>{
      const match = filter === 'all' || card.dataset.filter === filter;
      card.classList.toggle('hide', !match);
    });
  });
});

/* ==========================================================================
   Contact form (front-end only demo)
   ========================================================================== */
const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');

document.querySelectorAll('.form-group input, .form-group textarea').forEach(field=>{
  field.setAttribute('placeholder', ' ');
});

form.addEventListener('submit', (e)=>{
  e.preventDefault();
  formMsg.textContent = 'Thanks! Your message has been sent — I will get back to you soon.';
  form.reset();
  setTimeout(()=> formMsg.textContent = '', 5000);
});
