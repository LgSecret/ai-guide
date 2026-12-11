/* Reading controls only. Subscriptions remain on their official services. */
(() => {
  'use strict';
  const root = document.querySelector('[data-credits-reader], .ultra-guide');
  if (!root) return;
  const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
  const allPanels = $$('[data-credits-panel]');
  const allIds = allPanels.map(p => p.id);
  const key = root.dataset.creditsReader || 'google-ultra-reading-v1';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  const methodBtns = $$('[data-ga-method-btn]');
  const hasMethods = methodBtns.length > 0;
  const validMethods = hasMethods ? [...new Set(methodBtns.map(b => b.dataset.gaMethodBtn))] : [];
  const defaultMethod = root.dataset.gaDefaultMethod || validMethods[0] || '';
  const methodLabels = {
    gmail: '使用 Gmail 注册（推荐）',
    web: '使用谷歌官网注册',
  };

  function matchesMethod(el, m) {
    if (!hasMethods || !el?.dataset?.gaMethods || el.dataset.gaMethods === 'all') return true;
    return el.dataset.gaMethods.split(',').includes(m);
  }

  let method = defaultMethod;
  let current = allIds[0];

  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (hasMethods && validMethods.includes(saved?.method)) method = saved.method;
    if (allIds.includes(saved?.step)) current = saved.step;
  } catch (_) {}

  if (hasMethods) {
    try {
      const urlMethod = new URLSearchParams(location.search).get('method');
      if (validMethods.includes(urlMethod)) method = urlMethod;
    } catch (_) {}
  }

  const hashId = location.hash.slice(1);
  const queryStep = (() => {
    try { return new URLSearchParams(location.search).get('step') || ''; } catch (_) { return ''; }
  })();
  const initialTarget = allIds.includes(hashId) ? hashId : (allIds.includes(queryStep) ? queryStep : '');
  if (initialTarget) {
    current = initialTarget;
    if (hasMethods) {
      const targetPanel = document.getElementById(initialTarget);
      if (targetPanel && !matchesMethod(targetPanel, method)) {
        const owner = validMethods.find(m => matchesMethod(targetPanel, m));
        if (owner) method = owner;
      }
    }
  }

  let panels = allPanels;
  let ids = allIds;

  function save() {
    try {
      const payload = hasMethods ? { step: current, method } : { step: current };
      localStorage.setItem(key, JSON.stringify(payload));
    } catch (_) {
      const storageEl = $('#credits-storage');
      if (storageEl) storageEl.textContent = '浏览器无法保存阅读位置，仍可正常阅读。';
    }
  }

  function syncMethodChrome() {
    if (!hasMethods) return;
    root.dataset.gaMethod = method;
    panels = allPanels.filter(p => matchesMethod(p, method));
    ids = panels.map(p => p.id);

    methodBtns.forEach(btn => {
      const active = btn.dataset.gaMethodBtn === method;
      btn.setAttribute('aria-pressed', String(active));
      btn.classList.toggle('is-selected', active);
    });

    $$('[data-ga-method-block]').forEach(block => {
      block.hidden = block.dataset.gaMethodBlock !== method;
    });

    $$('[data-ga-current-method-label]').forEach(el => {
      el.textContent = methodLabels[method] || method;
    });

    // Sync sidebar step list & sequential numbering (01, 02, 03...)
    const stepItems = $$('.credits-sidebar nav ol > li');
    const selectEl = $('#credits-step-select');
    if (selectEl) selectEl.replaceChildren();
    let seq = 0;
    stepItems.forEach(li => {
      const visible = matchesMethod(li, method);
      li.hidden = !visible;
      if (!visible) return;
      seq += 1;
      const numSpan = li.querySelector('a > span');
      if (numSpan) numSpan.textContent = String(seq).padStart(2, '0');
      if (selectEl) {
        const link = li.querySelector('[data-credits-step]');
        if (link) {
          const opt = document.createElement('option');
          opt.value = link.dataset.creditsStep;
          const clone = link.cloneNode(true);
          clone.querySelector('span')?.remove();
          opt.textContent = `${String(seq).padStart(2, '0')} ${clone.textContent.trim()}`;
          selectEl.append(opt);
        }
      }
    });
  }

  function go(id, focus = false) {
    if (hasMethods && allIds.includes(id) && !ids.includes(id)) {
      const targetPanel = document.getElementById(id);
      const owner = validMethods.find(m => matchesMethod(targetPanel, m));
      if (owner) {
        method = owner;
        syncMethodChrome();
      }
    }
    if (!ids.includes(id)) id = ids[0];
    if (!id) return;
    current = id;
    allPanels.forEach(panel => { panel.hidden = panel.id !== id; });
    $$('[data-credits-step]').forEach(a => {
      if (a.dataset.creditsStep === id) a.setAttribute('aria-current', 'step');
      else a.removeAttribute('aria-current');
    });
    const i = ids.indexOf(id);
    const readingEl = $('#credits-reading');
    if (readingEl) readingEl.textContent = `正在阅读 ${i + 1} / ${ids.length} · 阅读进度`;
    const selectEl = $('#credits-step-select');
    if (selectEl) selectEl.value = id;
    const prevBtn = $('#credits-prev');
    const nextBtn = $('#credits-next');
    if (prevBtn) prevBtn.hidden = i === 0;
    if (nextBtn) nextBtn.hidden = i === ids.length - 1;
    save();
    if (focus) {
      try { history.pushState(null, '', '#' + id); } catch (_) {}
      const panel = document.getElementById(id);
      if (panel) {
        panel.focus({ preventScroll: true });
        panel.scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth', block: 'start' });
      }
    }
  }

  function setMethod(nextMethod, focusOnSwitch = false) {
    if (!hasMethods || !validMethods.includes(nextMethod) || nextMethod === method) return;
    const wasStep = current;
    method = nextMethod;
    const url = new URL(location.href);
    url.searchParams.set('method', method);
    try { history.replaceState(history.state, '', url); } catch (_) {}
    syncMethodChrome();
    if (ids.includes(wasStep)) {
      go(wasStep, false);
    } else {
      // Switching methods while reading a method-specific step (03+): jump cleanly to step 03 of the new method.
      const target = ids[2] || ids[0];
      go(target, focusOnSwitch);
    }
  }

  root.classList.add('credits-enhanced');
  const picker = $('.credits-step-picker');
  if (picker) picker.hidden = false;
  const pager = $('#credits-pager');
  if (pager) pager.hidden = false;

  const stepSelect = $('#credits-step-select');
  if (stepSelect) stepSelect.addEventListener('change', e => go(e.target.value, true));
  $$('[data-credits-step]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    go(a.dataset.creditsStep, true);
  }));
  const prevBtn = $('#credits-prev');
  const nextBtn = $('#credits-next');
  if (prevBtn) prevBtn.addEventListener('click', () => go(ids[ids.indexOf(current) - 1], true));
  if (nextBtn) nextBtn.addEventListener('click', () => go(ids[ids.indexOf(current) + 1], true));

  if (hasMethods) {
    methodBtns.forEach(btn => btn.addEventListener('click', () => {
      setMethod(btn.dataset.gaMethodBtn, true);
    }));
  }

  $$('[data-ga-go-step]').forEach(btn => btn.addEventListener('click', e => {
    e.preventDefault();
    go(btn.dataset.gaGoStep, true);
  }));

  window.addEventListener('hashchange', () => {
    const nextId = location.hash.slice(1) || ids[0];
    go(nextId, false);
  });

  const toggle = document.querySelector('.menu-toggle'), nav = document.getElementById('top-nav');
  if (toggle && nav) toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '关闭导航' : '打开导航');
    nav.classList.toggle('open', open);
  });

  let dialog, lastTrigger;
  function buildImageDialog() {
    dialog = document.createElement('dialog');
    dialog.className = 'credits-image-dialog';
    dialog.setAttribute('aria-labelledby', 'credits-image-title');
    dialog.innerHTML = '<div class="credits-image-head"><h2 id="credits-image-title">教程截图</h2><div class="credits-image-tools"><button type="button" data-image-size aria-label="按原尺寸查看，可滚动图片" title="按原尺寸查看" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6M10 7v6M7 10h6"/></svg></button><button type="button" data-image-close aria-label="关闭截图"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg></button></div></div><div class="credits-image-stage" tabindex="0" aria-label="图片查看区，放大后可滚动"></div><p class="credits-image-caption"></p>';
    document.body.append(dialog);
    const stage = dialog.querySelector('.credits-image-stage');
    stage.append(document.createElement('img'));
    dialog.querySelector('[data-image-close]').addEventListener('click', () => dialog.close());
    dialog.querySelector('[data-image-size]').addEventListener('click', e => {
      const zoomed = stage.classList.toggle('is-zoomed');
      const button = e.currentTarget;
      button.setAttribute('aria-pressed', String(zoomed));
      button.setAttribute('aria-label', zoomed ? '适应窗口' : '按原尺寸查看，可滚动图片');
      button.title = zoomed ? '适应窗口' : '按原尺寸查看';
      stage.scrollTo(0, 0);
    });
    dialog.addEventListener('click', e => {
      if (e.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => {
      document.documentElement.classList.remove('credits-image-open');
      lastTrigger?.focus({ preventScroll: true });
    });
  }

  $$('[data-credits-image]').forEach(link => link.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || typeof HTMLDialogElement === 'undefined') return;
    e.preventDefault();
    if (!dialog) buildImageDialog();
    lastTrigger = link;
    const original = link.querySelector('img'), img = dialog.querySelector('img');
    img.src = link.href;
    img.alt = original.alt;
    dialog.querySelector('#credits-image-title').textContent = link.dataset.creditsImage;
    dialog.querySelector('.credits-image-caption').textContent = link.closest('figure').querySelector('figcaption').textContent;
    const stage = dialog.querySelector('.credits-image-stage');
    stage.classList.remove('is-zoomed');
    stage.scrollTo(0, 0);
    const zoom = dialog.querySelector('[data-image-size]');
    zoom.setAttribute('aria-pressed', 'false');
    zoom.setAttribute('aria-label', '按原尺寸查看，可滚动图片');
    zoom.title = '按原尺寸查看';
    document.documentElement.classList.add('credits-image-open');
    dialog.showModal();
    dialog.querySelector('[data-image-close]').focus();
  }));

  $$('[data-copy-text], [data-copy-target]').forEach(btn => btn.addEventListener('click', async () => {
    let text = btn.dataset.copyText || '';
    if (!text && btn.dataset.copyTarget) {
      const targetEl = document.querySelector(btn.dataset.copyTarget);
      text = targetEl ? targetEl.textContent.trim() : '';
    }
    if (!text) return;
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(text); ok = true; }
    } catch (_) {}
    if (!ok) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
      document.body.append(ta);
      ta.select();
      try { ok = document.execCommand('copy'); } catch (_) {}
      ta.remove();
    }
    if (!ok) return;
    const orig = btn.dataset.copyLabel || btn.textContent;
    btn.dataset.copyLabel = orig;
    btn.textContent = '已复制';
    btn.classList.add('is-copied');
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(() => { btn.textContent = orig; btn.classList.remove('is-copied'); }, 2000);
  }));

  $$('[data-cs-tab-group]').forEach(group => {
    const tabs = [...group.querySelectorAll('[data-cs-tab]')];
    const scope = group.closest('[data-credits-panel]') || root;
    const panes = [...scope.querySelectorAll('[data-cs-pane]')];
    if (!tabs.length || !panes.length) return;
    const activate = id => {
      tabs.forEach(t => {
        const on = t.dataset.csTab === id;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
      });
      panes.forEach(p => { p.hidden = p.dataset.csPane !== id; });
    };
    tabs.forEach(t => t.addEventListener('click', () => activate(t.dataset.csTab)));
  });

  const announcement = $('[data-bf-announcement]');
  if (announcement) {
    const workspace = $('[data-bf-workspace]');
    const acknowledge = $('[data-bf-acknowledge]');
    workspace.hidden = true;
    acknowledge.hidden = false;
    acknowledge.addEventListener('click', () => {
      workspace.hidden = false;
      announcement.hidden = true;
      const panel = document.getElementById(current);
      panel.focus({ preventScroll: true });
      panel.scrollIntoView({ block: 'start' });
    }, { once: true });
  }

  const fromJpBar = $('[data-su-from-jp]');
  if (fromJpBar) {
    try {
      if (new URLSearchParams(location.search).get('from') === 'jp') {
        fromJpBar.hidden = false;
      }
    } catch (_) {}
  }

  const fromClaudeBar = $('[data-pp-from-claude]');
  if (fromClaudeBar) {
    try {
      if (new URLSearchParams(location.search).get('from') === 'claude') {
        fromClaudeBar.hidden = false;
      }
    } catch (_) {}
  }

  const ppChecks = $$('[data-pp-check]');
  if (ppChecks.length) {
    const checkKey = root.dataset.checkKey || 'passport-checklist-v1';
    let savedChecks = {};
    try { savedChecks = JSON.parse(localStorage.getItem(checkKey) || '{}') || {}; } catch (_) {}
    ppChecks.forEach(cb => {
      const id = cb.dataset.ppCheck;
      if (savedChecks[id] === true) cb.checked = true;
      cb.addEventListener('change', () => {
        savedChecks[id] = cb.checked;
        try { localStorage.setItem(checkKey, JSON.stringify(savedChecks)); } catch (_) {}
      });
    });
  }

  syncMethodChrome();
  if (!ids.includes(current)) current = ids[0];
  go(current);
})();
