/* ═══════════════════════════════════════════════════
   PORTFOLIO — main.js  |  Neon Cyber Edition
   ═══════════════════════════════════════════════════ */
"use strict";

/* ════════════════════════════════════════════════════
   1. PARTICLE CANVAS BACKGROUND
   ════════════════════════════════════════════════════ */
(function initCanvas() {
  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  const COLORS = ['#00f5ff', '#bf5fff', '#00ff9f'];
  const COUNT  = 60;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function createParticle() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.5 + 0.3,
      dx: (Math.random() - 0.5) * 0.3,
      dy: (Math.random() - 0.5) * 0.3,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: Math.random() * 0.5 + 0.1,
    };
  }

  function initParticles() {
    particles = Array.from({ length: COUNT }, createParticle);
  }

  function drawLine(a, b) {
    const dist = Math.hypot(a.x - b.x, a.y - b.y);
    if (dist > 120) return;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.strokeStyle = `rgba(0,245,255,${0.06 * (1 - dist / 120)})`;
    ctx.lineWidth = 0.5;
    ctx.stroke();
  }

  function tick() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      p.x += p.dx; p.y += p.dy;
      if (p.x < 0 || p.x > W) p.dx *= -1;
      if (p.y < 0 || p.y > H) p.dy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();
      ctx.globalAlpha = 1;
    });
    for (let i = 0; i < particles.length; i++)
      for (let j = i + 1; j < particles.length; j++)
        drawLine(particles[i], particles[j]);
    requestAnimationFrame(tick);
  }

  window.addEventListener('resize', resize);
  resize();
  initParticles();
  tick();
})();

/* ════════════════════════════════════════════════════
   2. NAVBAR
   ════════════════════════════════════════════════════ */
const navbar    = document.getElementById('navbar');
const navLinks  = document.querySelectorAll('.nav-link');
const hamburger = document.getElementById('hamburger');
const navMenu   = document.querySelector('.nav-links');
const sections  = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 130) current = s.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
}, { passive: true });

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navMenu.classList.toggle('open');
});
navLinks.forEach(l => l.addEventListener('click', () => {
  hamburger.classList.remove('open');
  navMenu.classList.remove('open');
}));

/* ════════════════════════════════════════════════════
   3. TYPED TITLE ANIMATION
   ════════════════════════════════════════════════════ */
(function typeTitle() {
  const el = document.getElementById('typedTitle');
  if (!el) return;
  const titles = [
    'Full Stack Developer',
    'UI / UX Enthusiast',
    'Problem Solver',
    'Creative Coder',
  ];
  let ti = 0, ci = 0, deleting = false, pause = false;

  function type() {
    if (pause) { setTimeout(type, 1800); pause = false; return; }
    const word = titles[ti];
    if (!deleting) {
      ci++;
      el.textContent = word.slice(0, ci);
      if (ci === word.length) { pause = true; deleting = true; }
      setTimeout(type, 90);
    } else {
      ci--;
      el.textContent = word.slice(0, ci);
      if (ci === 0) { deleting = false; ti = (ti + 1) % titles.length; }
      setTimeout(type, 45);
    }
  }
  setTimeout(type, 1200);
})();

/* ════════════════════════════════════════════════════
   4. SCROLL REVEAL
   ════════════════════════════════════════════════════ */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (!e.isIntersecting) return;
    setTimeout(() => e.target.classList.add('visible'), i * 90);
    revealObs.unobserve(e.target);
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

/* ════════════════════════════════════════════════════
   5. COUNTER ANIMATION
   ════════════════════════════════════════════════════ */
const countObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = +el.dataset.count;
    const dur = 1600, steps = 60;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      el.textContent = Math.round(target * easeOut(step / steps));
      if (step >= steps) { el.textContent = target; clearInterval(timer); }
    }, dur / steps);
    countObs.unobserve(el);
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num[data-count]').forEach(el => countObs.observe(el));

function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

/* ════════════════════════════════════════════════════
   6. LED BUTTON EFFECTS
   ════════════════════════════════════════════════════ */
const LED_COLORS = {
  'btn-cyan'   : ['#00f5ff', '#7fffff', '#ffffff'],
  'btn-purple' : ['#bf5fff', '#df9fff', '#ffffff'],
  'btn-ghost'  : ['#00f5ff', '#aaccff', '#ffffff'],
  'btn-project': ['#00ff9f', '#00f5ff', '#bf5fff'],
};

function spawnLEDParticles(btn, x, y) {
  const cls    = [...btn.classList].find(c => LED_COLORS[c]) || 'btn-cyan';
  const colors = LED_COLORS[cls];
  const count  = 14;
  for (let i = 0; i < count; i++) {
    const p     = document.createElement('div');
    p.className = 'led-tap-particle';
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const dist  = 36 + Math.random() * 40;
    const tx    = Math.cos(angle) * dist;
    const ty    = Math.sin(angle) * dist;
    const size  = 4 + Math.random() * 5;
    const color = colors[Math.floor(Math.random() * colors.length)];
    p.style.cssText = `
      left: ${x}px; top: ${y}px;
      width: ${size}px; height: ${size}px;
      background: ${color};
      box-shadow: 0 0 ${size * 2}px ${color};
      --tx: ${tx}px; --ty: ${ty}px;
      animation-duration: ${0.5 + Math.random() * 0.3}s;
    `;
    document.body.appendChild(p);
    p.addEventListener('animationend', () => p.remove());
  }
}

function attachLEDEffect(btn) {
  const trigger = (e) => {
    const rect = btn.getBoundingClientRect();
    const x = (e.clientX ?? rect.left + rect.width / 2);
    const y = (e.clientY ?? rect.top  + rect.height / 2);
    btn.classList.remove('led-burst');
    void btn.offsetWidth;
    btn.classList.add('led-burst');
    btn.addEventListener('animationend', () => btn.classList.remove('led-burst'), { once: true });
    spawnLEDParticles(btn, x, y);
  };
  btn.addEventListener('click', trigger);
  btn.addEventListener('touchstart', trigger, { passive: true });
}

document.querySelectorAll('.led-btn').forEach(attachLEDEffect);

/* ════════════════════════════════════════════════════
   7. HERO PHOTO FALLBACK
   ════════════════════════════════════════════════════ */
const heroPhoto = document.getElementById('heroPhoto');
if (heroPhoto) {
  heroPhoto.addEventListener('error', () => {
    const wrap = heroPhoto.parentElement;
    heroPhoto.style.display = 'none';
    const ph = document.createElement('div');
    ph.style.cssText = `
      width:270px;height:330px;
      background:linear-gradient(135deg,#0d0f1a 0%,#12152a 100%);
      border:1px solid #1e2240;border-radius:6px;
      display:flex;align-items:center;justify-content:center;
      flex-direction:column;gap:12px;position:relative;z-index:1;
    `;
    ph.innerHTML = `
      <svg width="64" height="64" viewBox="0 0 24 24" fill="none"
        stroke="#00f5ff" stroke-width="1" stroke-linecap="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
      <span style="font-family:'Space Mono',monospace;font-size:10px;
        color:#5a6080;letter-spacing:2px;text-transform:uppercase;">
        Add Your Photo
      </span>
    `;
    wrap.insertBefore(ph, wrap.firstChild);
  });
}

/* ════════════════════════════════════════════════════
   8. CONTACT FORM
   ════════════════════════════════════════════════════ */
const contactForm = document.getElementById('contactForm');
const formMsg     = document.getElementById('formMsg');
const submitBtn   = document.getElementById('submitBtn');

if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const name    = contactForm.name.value.trim();
    const email   = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();

    if (!name || !email || !message) {
      showFeedback('Please fill in all fields.', 'error'); return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showFeedback('Please enter a valid email.', 'error'); return;
    }

    const labelEl = submitBtn.querySelector('.btn-label');
    submitBtn.disabled  = true;
    labelEl.textContent = 'Sending…';

    setTimeout(() => {
      showFeedback("✓ Message sent! I'll get back to you soon.", 'success');
      contactForm.reset();
      submitBtn.disabled  = false;
      labelEl.textContent = 'Send Message ✈';
    }, 1400);
  });
}

function showFeedback(text, type) {
  formMsg.textContent = text;
  formMsg.className = `form-feedback ${type}`;
  setTimeout(() => { formMsg.textContent = ''; formMsg.className = 'form-feedback'; }, 5000);
}

/* ════════════════════════════════════════════════════
   9. SMOOTH SCROLL
   ════════════════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

/* ════════════════════════════════════════════════════
   10. CUSTOM CURSOR (desktop)
   ════════════════════════════════════════════════════ */
if (window.matchMedia('(pointer: fine)').matches) {
  const dot = document.createElement('div');
  dot.style.cssText = `
    position:fixed;pointer-events:none;z-index:9999;
    width:8px;height:8px;border-radius:50%;
    background:#00f5ff;mix-blend-mode:screen;
    transform:translate(-50%,-50%);
    box-shadow:0 0 12px #00f5ff,0 0 24px rgba(0,245,255,0.4);
    transition:transform 0.15s ease,width 0.2s ease,height 0.2s ease;
  `;
  document.body.appendChild(dot);

  const ring = document.createElement('div');
  ring.style.cssText = `
    position:fixed;pointer-events:none;z-index:9998;
    width:28px;height:28px;border-radius:50%;
    border:1px solid rgba(0,245,255,0.4);
    transform:translate(-50%,-50%);
    transition:left 0.12s ease,top 0.12s ease,transform 0.2s ease;
  `;
  document.body.appendChild(ring);

  document.addEventListener('mousemove', e => {
    dot.style.left = e.clientX + 'px'; dot.style.top = e.clientY + 'px';
    ring.style.left = e.clientX + 'px'; ring.style.top = e.clientY + 'px';
  });

  document.querySelectorAll('a,.btn-led,.skill-tag,.project-card,.cert-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      dot.style.transform  = 'translate(-50%,-50%) scale(2.5)';
      ring.style.transform = 'translate(-50%,-50%) scale(1.6)';
    });
    el.addEventListener('mouseleave', () => {
      dot.style.transform  = 'translate(-50%,-50%) scale(1)';
      ring.style.transform = 'translate(-50%,-50%) scale(1)';
    });
  });
}

/* ════════════════════════════════════════════════════
   11. CERTIFICATION MODAL
   ════════════════════════════════════════════════════ */
(function initCertModal() {
  const overlay     = document.getElementById('certModal');
  const closeBtn    = document.getElementById('certModalClose');
  const modalImg    = document.getElementById('certModalImg');
  const placeholder = document.getElementById('certModalPlaceholder');
  const modalIcon   = document.getElementById('certModalIcon');
  const modalTitle  = document.getElementById('certModalTitle');
  const modalIssuer = document.getElementById('certModalIssuer');
  const modalDate   = document.getElementById('certModalDate');
  const modalBox    = overlay.querySelector('.cert-modal-box');

  if (!overlay) return;

  function openModal(card) {
    const title  = card.dataset.title;
    const issuer = card.dataset.issuer;
    const date   = card.dataset.date;
    const icon   = card.dataset.icon;
    const imgSrc = card.dataset.img;
    const color  = getComputedStyle(card).getPropertyValue('--cert-color').trim() || '#00f5ff';

    // Set text content
    modalTitle.textContent  = title;
    modalIssuer.textContent = issuer;
    modalDate.textContent   = date;
    modalIcon.textContent   = icon;

    // Apply accent color to modal box
    modalBox.style.setProperty('--modal-color', color);
    overlay.querySelector('.cert-modal-issuer') && (modalIssuer.style.color = color);

    // Handle image
    modalImg.classList.remove('loaded');
    modalImg.src = '';
    placeholder.classList.remove('hidden');

    if (imgSrc) {
      const testImg = new Image();
      testImg.onload = () => {
        modalImg.src = imgSrc;
        modalImg.alt = title;
        modalImg.classList.add('loaded');
        placeholder.classList.add('hidden');
      };
      testImg.onerror = () => {
        // Image not found — keep placeholder visible with icon
        placeholder.classList.remove('hidden');
        modalImg.classList.remove('loaded');
      };
      testImg.src = imgSrc;
    }

    // Open
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';

    // Trap focus
    setTimeout(() => closeBtn.focus(), 50);
  }

  function closeModal() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    // Reset image after transition
    setTimeout(() => {
      modalImg.src = '';
      modalImg.classList.remove('loaded');
      placeholder.classList.remove('hidden');
    }, 350);
  }

  // Attach click to all clickable cert cards
  document.querySelectorAll('.cert-clickable').forEach(card => {
    card.addEventListener('click', () => openModal(card));
    // Keyboard accessibility
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `View ${card.dataset.title} certificate`);
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(card);
      }
    });
  });

  // Close handlers
  closeBtn.addEventListener('click', closeModal);

  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeModal();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) closeModal();
  });
})();
