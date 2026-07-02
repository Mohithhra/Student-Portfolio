/* ============================================================
   MOHITHHRA P — PORTFOLIO SCRIPT
   ============================================================ */

// EMAILJS CONFIG — Replace with your actual keys from emailjs.com
const EMAILJS_SERVICE_ID  = 'service_amchrqq';
const EMAILJS_TEMPLATE_ID = 'template_oyhhu1r';
const EMAILJS_PUBLIC_KEY  = 'U0WK_FRywf7YWmp79';

// Initialize EmailJS
(function() {
  if (typeof emailjs !== 'undefined') {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }
})();

// LOADER
const loader     = document.getElementById('loader');
const loaderText = document.getElementById('loaderText');
const loaderMsg  = 'Loading portfolio...';
let   loaderIdx  = 0;

function typeLoader() {
  if (loaderIdx <= loaderMsg.length) {
    loaderText.textContent = loaderMsg.slice(0, loaderIdx++);
    setTimeout(typeLoader, 55);
  } else {
    setTimeout(() => loader.classList.add('hidden'), 700);
  }
}
typeLoader();

// PARTICLE CANVAS
const canvas = document.getElementById('particles');
const ctx    = canvas.getContext('2d');
let W, H, particles = [];

function resize() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', () => { resize(); initParticles(); });

const PARTICLE_COLORS = ['rgba(0,229,176,', 'rgba(157,111,255,', 'rgba(255,77,143,'];

function initParticles() {
  particles = [];
  const count = Math.floor((W * H) / 14000);
  for (let i = 0; i < count; i++) {
    const col = PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)];
    particles.push({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: 1 + Math.random() * 1.5,
      alpha: 0.15 + Math.random() * 0.4,
      color: col
    });
  }
}
initParticles();

function drawParticles() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
    if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color + p.alpha + ')';
    ctx.fill();
  });
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = 'rgba(0,229,176,' + (0.07 * (1 - dist / 120)) + ')';
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(drawParticles);
}
drawParticles();

// NAVBAR
const navbar = document.getElementById('navbar');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const current = window.scrollY;
  navbar.classList.toggle('scrolled', current > 20);
  if (current > lastScroll && current > 150) {
    navbar.style.transform = 'translateY(-100%)';
  } else {
    navbar.style.transform = 'translateY(0)';
  }
  lastScroll = current;
  updateActiveLink();
  handleBackToTop();
}, { passive: true });
navbar.style.transition = 'transform 0.3s cubic-bezier(0.4,0,0.2,1), background 0.3s, box-shadow 0.3s';

// HAMBURGER
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ACTIVE NAV LINK
const sections   = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-link');
function updateActiveLink() {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 100) current = sec.getAttribute('id');
  });
  navAnchors.forEach(a => {
    a.classList.toggle('active-link', a.getAttribute('href') === '#' + current);
  });
}

// THEME TOGGLE
const themeToggle = document.getElementById('themeToggle');
if (localStorage.getItem('theme') === 'light') document.body.classList.add('light-theme');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-theme');
  localStorage.setItem('theme', document.body.classList.contains('light-theme') ? 'light' : 'dark');
});

// TYPEWRITER (HERO ROLE)
const roles = [
  'CSE Student',
  'Web Developer',
  'Problem Solver',
  'Python Developer',
  'Aspiring Engineer',
];
const typedEl = document.getElementById('typedRole');
let roleIdx = 0, charIdx = 0, deleting = false;
function typeRole() {
  const current = roles[roleIdx];
  if (deleting) {
    typedEl.textContent = current.slice(0, --charIdx);
    if (charIdx === 0) { deleting = false; roleIdx = (roleIdx + 1) % roles.length; setTimeout(typeRole, 400); return; }
    setTimeout(typeRole, 60);
  } else {
    typedEl.textContent = current.slice(0, ++charIdx);
    if (charIdx === current.length) { deleting = true; setTimeout(typeRole, 1800); return; }
    setTimeout(typeRole, 110);
  }
}
setTimeout(typeRole, 1800);

// SCROLL REVEAL
const revealEls = document.querySelectorAll(
  '.section-tag, .section-title, .section-sub, .hero-content > *, ' +
  '.about-photo-wrap, .about-content, ' +
  '.skill-category, .project-card, .timeline-item, .achv-card, ' +
  '.contact-info, .contact-form, .journey-subtitle'
);
revealEls.forEach(el => {
  el.classList.add('reveal');
  const parent = el.closest('.skills-grid, .projects-grid, .achv-grid, .timeline, .contact-info');
  if (parent) {
    const siblings = [...parent.children].filter(c => c.classList.contains('reveal'));
    const idx = siblings.indexOf(el);
    if (idx > 0) el.style.transitionDelay = (idx * 0.1) + 's';
  }
});
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObserver.observe(el));

// SKILL BARS
const skillSection = document.getElementById('skills');
const barObserver  = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      document.querySelectorAll('.skill-bar-fill').forEach(bar => {
        setTimeout(() => { bar.style.width = bar.dataset.width + '%'; }, 200);
      });
    }
  });
}, { threshold: 0.2 });
if (skillSection) barObserver.observe(skillSection);

// COUNTER ANIMATION WITH + SUFFIX
const counters = document.querySelectorAll('.stat-number');
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el     = entry.target;
    const target = parseInt(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const start  = Date.now();
    const dur    = 1200;
    function tick() {
      const elapsed = Date.now() - start;
      const prog    = Math.min(elapsed / dur, 1);
      const eased   = 1 - Math.pow(1 - prog, 3);
      el.textContent = Math.round(eased * target) + (prog >= 1 ? suffix : '');
      if (prog < 1) requestAnimationFrame(tick);
    }
    tick();
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

// BACK TO TOP
const backToTop = document.getElementById('backToTop');
function handleBackToTop() {
  backToTop.classList.toggle('visible', window.scrollY > 400);
}
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// CONTACT FORM WITH EMAILJS
const contactForm = document.getElementById('contactForm');
const submitText  = document.getElementById('submitText');
const formNote    = document.getElementById('formNote');

contactForm.addEventListener('submit', async function(e) {
  e.preventDefault();
  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    formNote.textContent = 'Please fill in all fields.';
    formNote.className = 'form-note error';
    return;
  }

  submitText.textContent = 'Sending...';
  formNote.textContent = '';

  try {
    await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
      from_name:  name,
      from_email: email,
      message:    message,
      to_email:   'mohithhra15@gmail.com',
    });
    submitText.textContent = 'Message Sent!';
    formNote.textContent = 'Thanks! I will get back to you soon.';
    formNote.className = 'form-note success';
    contactForm.reset();
  } catch (err) {
    submitText.textContent = 'Send Message';
    formNote.textContent = 'Something went wrong. Please try again.';
    formNote.className = 'form-note error';
  }

  setTimeout(() => {
    submitText.textContent = 'Send Message';
    formNote.textContent = '';
    formNote.className = 'form-note';
  }, 5000);
});

// SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});
