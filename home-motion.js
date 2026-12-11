(() => {
  'use strict';

  const hero = document.querySelector('.hero');
  const canvas = document.querySelector('#stardust');
  const motionButton = document.querySelector('.motion-toggle');
  const header = document.querySelector('.site-nav');
  const nav = document.querySelector('#navigation');
  const menu = document.querySelector('.menu-toggle');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const symbol = (name) => `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;
  const ctx = canvas.getContext('2d');
  let paused = false;
  let visible = true;
  let frame = 0;
  let navFrame = 0;
  let lastPaint = 0;
  let width = 0;
  let height = 0;
  let particles = [];

  try { paused = localStorage.getItem('ai-guide-motion') === 'paused'; } catch {}

  function toggleMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? '关闭导航' : '打开导航');
    nav.classList.toggle('open', open);
    menu.innerHTML = symbol(open ? 'cross' : 'menu');
  }
  menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => toggleMenu(false)));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      toggleMenu(false);
      menu.focus();
    }
  });

  function paint(time) {
    if (!ctx || !width || !height) return;
    ctx.clearRect(0, 0, width, height);
    const light = document.documentElement.dataset.theme !== 'dark';
    const color = light ? '198,103,56' : '255,187,135';
    for (const p of particles) {
      const y = (p.y - time * .002 * (p.r + .8)) % height;
      ctx.beginPath();
      ctx.fillStyle = `rgba(${color},${.2 + (Math.sin(time * .0007 + p.phase) + 1) * .19})`;
      ctx.arc(p.x, y < 0 ? height + y : y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function draw(time) {
    if (paused || reduced.matches || document.hidden || !visible) return;
    if (time - lastPaint > 40) {
      paint(time);
      lastPaint = time;
    }
    frame = requestAnimationFrame(draw);
  }

  function syncMotion() {
    const still = paused || reduced.matches;
    document.body.classList.toggle('motion-paused', still);
    motionButton.setAttribute('aria-pressed', String(still));
    motionButton.setAttribute('aria-label', reduced.matches ? '系统已减少动态效果' : paused ? '播放动态效果' : '暂停动态效果');
    motionButton.title = motionButton.getAttribute('aria-label');
    motionButton.disabled = reduced.matches;
    motionButton.innerHTML = symbol(still ? 'play' : 'pause');
    cancelAnimationFrame(frame);
    if (!still && !document.hidden && visible) frame = requestAnimationFrame(draw);
  }

  function resize() {
    if (!ctx) return;
    const ratio = Math.min(devicePixelRatio || 1, 1.5);
    ({ width, height } = canvas.getBoundingClientRect());
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    particles = Array.from({length: width < 600 ? 36 : 75}, (_, i) => ({
      x: (i * 127.61) % width,
      y: (i * 239.43) % height,
      r: i % 9 === 0 ? 1.4 : .6,
      phase: i * 1.7,
    }));
    paint(performance.now());
  }

  motionButton.addEventListener('click', () => {
    paused = !paused;
    try { localStorage.setItem('ai-guide-motion', paused ? 'paused' : 'playing'); } catch {}
    syncMotion();
  });
  reduced.addEventListener('change', syncMotion);
  document.addEventListener('guide:theme-change', () => paint(performance.now()));
  document.addEventListener('visibilitychange', () => {
    document.body.classList.toggle('tab-inactive', document.hidden);
    syncMotion();
  });
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    hero.classList.toggle('offscreen', !visible);
    syncMotion();
  }).observe(hero);

  function syncNav() {
    const section = document.querySelector('#share').getBoundingClientRect().top < innerHeight * .4 ? '#share' : '#home';
    header.classList.toggle('is-scrolled', scrollY > 40);
    for (const link of nav.querySelectorAll('a')) {
      const current = link.getAttribute('href') === section;
      link.classList.toggle('active', current);
      if (current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  window.addEventListener('scroll', () => {
    if (!navFrame) navFrame = requestAnimationFrame(() => {
      navFrame = 0;
      syncNav();
    });
  }, { passive: true });
  const stepNames = {
    network: '网络准备', account: '账号准备', payment: '开卡步骤', card: '开卡步骤',
    subscribe: '订阅开通', renew: '续费管理', daily: '日常使用',
  };
  try {
    const saved = JSON.parse(localStorage.getItem('ai-guide-progress-v1'));
    if (saved && ['new', 'account', 'member'].includes(saved.route) && Object.hasOwn(stepNames, saved.current)) {
      const link = document.querySelector('#resume-reading');
      link.href = 'tutorials.html?' + new URLSearchParams({guide: 'chatgpt', route: saved.route, step: saved.current});
      link.textContent = `${saved.finished ? '回顾已完成的教程' : '继续上次阅读'} · ${stepNames[saved.current]}`;
      link.hidden = false;
    }
  } catch {}
  document.querySelector('.ticket-url').textContent = location.host;
  resize();
  syncMotion();
  requestAnimationFrame(syncNav);
})();
