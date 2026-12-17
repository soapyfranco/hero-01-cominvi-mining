/**
 * COMINVI — Expanding Center Outlined Frame Underground Mining Hero
 * Editable Content & Motion Configuration
 */
const HERO_CONFIG = {
  brandName: 'COMINVI',
  menuLabel: 'Menu',
  headlineLine1: 'Your trusted partner',
  headlineLine2: 'in underground mining',
  telemetryLabel: 'OVER TIME',
  telemetryValue: '+ 1,000,000 LINEAR METERS',
  thumb1Title: 'OUR SERVICES',
  thumb2Title: 'TECHNOLOGY',
  introHoldMs: 380,
  introExpandMs: 1180,
  spotlights: {
    services: {
      tag: '01 / OUR SERVICES',
      title: 'Mechanized Underground Development & Production',
      desc: 'From high-speed ramp access and deep shaft infrastructure to precision long-hole production stoping, our specialized crews deliver predictable advance rates in demanding geology.',
      img: './assets/thumb-services.jpg',
      target: '#services',
      specs: [
        'High-speed decline & lateral drift excavation',
        'Automated shotcrete, rock bolting & ground support',
        'Raise boring, ventilation shafts & underground crushers'
      ]
    },
    technology: {
      tag: '02 / FLEET & TECHNOLOGY',
      title: 'Telemetry-Driven Subterranean Fleet & Zero-Harm Safety',
      desc: 'Equipped with tele-remote LHD loaders, electro-hydraulic jumbos, proximity detection, and real-time subterranean LiDAR mapping to protect every operator underground.',
      img: './assets/thumb-technology.jpg',
      target: '#technology',
      specs: [
        'Surface-operated tele-remote mucking & haulage',
        'Ventilation-on-Demand (VoD) air quality optimization',
        '360° collision-avoidance radar & wearable biometrics'
      ]
    }
  }
};

window.HERO_CONFIG = HERO_CONFIG;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// Apply editable content tokens cleanly
function applyContentConfig() {
  document.querySelectorAll('[data-content]').forEach((el) => {
    const key = el.getAttribute('data-content');
    if (typeof HERO_CONFIG[key] === 'string') {
      el.textContent = HERO_CONFIG[key];
    }
  });
}

// Expanding Outlined Center Box -> Full Viewport Choreography (matches Reference 1 frames 0.0s -> 1.5s)
let introAnimId = null;

function easeInOutQuart(t) {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
}

function runExpandingIntro() {
  const stage = document.querySelector('.hero-stage');
  const root = document.documentElement;
  const outline = document.getElementById('expandingOutline');
  const wordmark = document.getElementById('preloaderWordmark');

  if (!stage || !outline || !wordmark) return;

  if (introAnimId) {
    cancelAnimationFrame(introAnimId);
    introAnimId = null;
  }

  if (prefersReducedMotion.matches) {
    root.style.setProperty('--clip-top', '0px');
    root.style.setProperty('--clip-right', '0px');
    root.style.setProperty('--clip-bottom', '0px');
    root.style.setProperty('--clip-left', '0px');
    outline.style.opacity = '0';
    stage.classList.add('is-revealed');
    return;
  }

  stage.classList.remove('is-revealed');
  outline.style.display = 'flex';
  outline.style.opacity = '1';
  wordmark.style.opacity = '1';

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const boxW = vw < 600 ? 148 : 188;
  const boxH = vw < 600 ? 60 : 74;

  const startX = Math.max(0, (vw - boxW) / 2);
  const startY = Math.max(0, (vh - boxH) / 2);

  root.style.setProperty('--clip-top', `${startY}px`);
  root.style.setProperty('--clip-right', `${startX}px`);
  root.style.setProperty('--clip-bottom', `${startY}px`);
  root.style.setProperty('--clip-left', `${startX}px`);
  outline.style.backgroundColor = 'rgba(43, 53, 68, 0.78)';

  const t0 = performance.now();
  const hold = HERO_CONFIG.introHoldMs;
  const duration = HERO_CONFIG.introExpandMs;

  function step(now) {
    const elapsed = now - t0;

    if (elapsed < hold) {
      // Subtle initial growth pulse inside center box before rapid expansion
      const pHold = elapsed / hold;
      const growX = startX - pHold * 10;
      const growY = startY - pHold * 4;
      root.style.setProperty('--clip-top', `${growY}px`);
      root.style.setProperty('--clip-right', `${growX}px`);
      root.style.setProperty('--clip-bottom', `${growY}px`);
      root.style.setProperty('--clip-left', `${growX}px`);
      introAnimId = requestAnimationFrame(step);
      return;
    }

    const rawProgress = Math.min(1, (elapsed - hold) / duration);
    const eased = easeInOutQuart(rawProgress);

    const baseX = Math.max(0, startX - 10);
    const baseY = Math.max(0, startY - 4);
    const curX = baseX * (1 - eased);
    const curY = baseY * (1 - eased);

    root.style.setProperty('--clip-top', `${curY.toFixed(1)}px`);
    root.style.setProperty('--clip-right', `${curX.toFixed(1)}px`);
    root.style.setProperty('--clip-bottom', `${curY.toFixed(1)}px`);
    root.style.setProperty('--clip-left', `${curX.toFixed(1)}px`);

    // Slate tint clears rapidly so the cavern & haul truck show inside the expanding white frame
    const bgAlpha = Math.max(0, 0.78 * (1 - Math.min(1, rawProgress * 2.1)));
    outline.style.backgroundColor = `rgba(43, 53, 68, ${bgAlpha.toFixed(3)})`;

    // Center COMINVI wordmark lingers ghost-like in center (as seen in Frame 2 & 6) then fades out
    const wordAlpha = Math.max(0, 1 - Math.pow(rawProgress, 0.85) * 1.25);
    wordmark.style.opacity = wordAlpha.toFixed(3);

    if (rawProgress > 0.76) {
      stage.classList.add('is-revealed');
    }

    if (rawProgress < 1) {
      // Fade white border cleanly during final 15% as it meets viewport edges
      if (rawProgress > 0.86) {
        const borderFade = 1 - (rawProgress - 0.86) / 0.14;
        outline.style.opacity = Math.max(0, borderFade).toFixed(3);
      }
      introAnimId = requestAnimationFrame(step);
    } else {
      root.style.setProperty('--clip-top', '0px');
      root.style.setProperty('--clip-right', '0px');
      root.style.setProperty('--clip-bottom', '0px');
      root.style.setProperty('--clip-left', '0px');
      outline.style.opacity = '0';
      outline.style.display = 'none';
      stage.classList.add('is-revealed');
      animateMetricCount();
    }
  }

  introAnimId = requestAnimationFrame(step);
}

function animateMetricCount() {
  const el = document.getElementById('telemetryMetric');
  if (!el || prefersReducedMotion.matches) return;
  const duration = 900;
  const start = performance.now();
  function tick(now) {
    const p = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    const val = Math.round(750000 + 250000 * eased);
    el.textContent = `+ ${val.toLocaleString('en-US')} LINEAR METERS`;
    if (p < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = HERO_CONFIG.telemetryValue;
    }
  }
  requestAnimationFrame(tick);
}

// Volumetric Subterranean Mist & Headlight Dust Simulation
function initMistCanvas() {
  const canvas = document.getElementById('mistCanvas');
  if (!canvas || prefersReducedMotion.matches) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let w = 0;
  let h = 0;
  const particles = Array.from({ length: 42 }, () => ({
    x: Math.random(),
    y: 0.25 + Math.random() * 0.65,
    r: 1.1 + Math.random() * 2.4,
    vx: -0.00018 - Math.random() * 0.00028,
    vy: -0.00006 + (Math.random() - 0.5) * 0.00012,
    alpha: 0.14 + Math.random() * 0.35
  }));

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  function render(time) {
    ctx.clearRect(0, 0, w, h);

    // Soft drifting volumetric headlight beam cone from haul truck (center-right aiming left)
    const pulse = 0.055 + 0.018 * Math.sin(time * 0.0014);
    const beamGrad = ctx.createRadialGradient(
      w * 0.57, h * 0.60, 10,
      w * 0.43, h * 0.58, w * 0.32
    );
    beamGrad.addColorStop(0, `rgba(205, 228, 255, ${pulse * 1.6})`);
    beamGrad.addColorStop(0.45, `rgba(120, 165, 220, ${pulse * 0.65})`);
    beamGrad.addColorStop(1, 'rgba(15, 25, 40, 0)');
    ctx.fillStyle = beamGrad;
    ctx.fillRect(0, 0, w, h);

    // Floating subterranean rock dust motes catching the headlights
    for (const pt of particles) {
      pt.x += pt.vx;
      pt.y += pt.vy;
      if (pt.x < 0.05) pt.x = 0.88;
      if (pt.y < 0.15) pt.y = 0.85;
      if (pt.y > 0.9) pt.y = 0.25;

      ctx.beginPath();
      ctx.arc(pt.x * w, pt.y * h, pt.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(210, 230, 255, ${pt.alpha})`;
      ctx.fill();
    }

    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
}

// Subtle pointer depth parallax on desktop
function initParallax() {
  const mediaWrap = document.getElementById('heroMediaWrap');
  const stage = document.querySelector('.hero-stage');
  if (!mediaWrap || !stage || prefersReducedMotion.matches) return;

  stage.addEventListener('pointermove', (e) => {
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    mediaWrap.style.transform = `scale(1.025) translate3d(${(-nx * 7).toFixed(1)}px, ${(-ny * 5).toFixed(1)}px, 0)`;
  });

  stage.addEventListener('pointerleave', () => {
    mediaWrap.style.transform = 'scale(1)';
  });
}

// Interactive Menu Drawer, Spotlight Cards & Form
function initInteractions() {
  const menuTrigger = document.getElementById('menuTrigger');
  const navDrawer = document.getElementById('navDrawer');
  const drawerClose = document.getElementById('drawerClose');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const replayBtn = document.getElementById('replayIntroBtn');

  function setDrawer(open) {
    if (!navDrawer || !menuTrigger || !drawerBackdrop) return;
    navDrawer.classList.toggle('is-open', open);
    navDrawer.setAttribute('aria-hidden', String(!open));
    menuTrigger.setAttribute('aria-expanded', String(open));
    drawerBackdrop.hidden = !open;
  }

  menuTrigger?.addEventListener('click', () => setDrawer(true));
  drawerClose?.addEventListener('click', () => setDrawer(false));
  drawerBackdrop?.addEventListener('click', () => setDrawer(false));

  document.querySelectorAll('.drawer-nav-link').forEach((link) => {
    link.addEventListener('click', () => setDrawer(false));
  });

  replayBtn?.addEventListener('click', () => {
    setDrawer(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
    runExpandingIntro();
  });

  // Bottom-Right Thumbnail Cards -> Spotlight Modal
  const modal = document.getElementById('spotlightModal');
  const modalClose = document.getElementById('spotlightClose');
  const modalImg = document.getElementById('spotlightImg');
  const modalTag = document.getElementById('spotlightTag');
  const modalTitle = document.getElementById('spotlightTitle');
  const modalDesc = document.getElementById('spotlightDesc');
  const modalSpecs = document.getElementById('spotlightSpecs');
  const modalJump = document.getElementById('spotlightJumpBtn');

  function openSpotlight(key) {
    const data = HERO_CONFIG.spotlights[key];
    if (!data || !modal) return;
    modalImg.src = data.img;
    modalImg.alt = data.title;
    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalJump.setAttribute('href', data.target);
    modalSpecs.innerHTML = '';
    data.specs.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalSpecs.appendChild(li);
    });
    modal.hidden = false;
  }

  function closeSpotlight() {
    if (modal) modal.hidden = true;
  }

  document.querySelectorAll('.thumb-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      openSpotlight(btn.getAttribute('data-spotlight'));
    });
  });

  modalClose?.addEventListener('click', closeSpotlight);
  modalJump?.addEventListener('click', closeSpotlight);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeSpotlight();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setDrawer(false);
      closeSpotlight();
    }
  });

  // Tender Briefing Form
  const form = document.getElementById('inquiryForm');
  const feedback = document.getElementById('formFeedback');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = new FormData(form).get('email');
    if (feedback) {
      feedback.textContent = `Thank you — underground engineering credentials queued for ${email}.`;
    }
    form.reset();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  applyContentConfig();
  initInteractions();
  initMistCanvas();
  initParallax();
  runExpandingIntro();
});
