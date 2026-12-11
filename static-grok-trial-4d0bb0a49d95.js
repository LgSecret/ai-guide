/* Reading controls only. Registration and billing stay on the official Grok site. */
(() => {
  'use strict';
  const root = document.querySelector('.trial-guide');
  if (!root) return;
  const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
  const panels = $$('[data-credits-panel]'), ids = panels.map(p => p.id);
  const key = 'grok-trial-reading-v1';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let current = ids[0];
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (ids.includes(saved?.step)) current = saved.step;
  } catch (_) {}
  if (ids.includes(location.hash.slice(1))) current = location.hash.slice(1);
  function save() {
    try { localStorage.setItem(key, JSON.stringify({step:current})); }
    catch (_) { $('#credits-storage').textContent = '浏览器无法保存阅读位置，仍可正常阅读。'; }
  }
  function go(id, focus = false) {
    if (!ids.includes(id)) return;
    current = id;
    panels.forEach(panel => { panel.hidden = panel.id !== id; });
    $$('[data-credits-step]').forEach(a => {
      if (a.dataset.creditsStep === id) a.setAttribute('aria-current','step');
      else a.removeAttribute('aria-current');
    });
    const i = ids.indexOf(id);
    $('#credits-reading').textContent = `正在阅读 ${i + 1} / ${ids.length} · 阅读进度`;
    $('#credits-step-select').value = id;
    $('#credits-prev').hidden = i === 0;
    $('#credits-next').hidden = i === ids.length - 1;
    save();
    if (focus) {
      try { history.pushState(null,'','#' + id); } catch (_) {}
      const panel = document.getElementById(id);
      panel.focus({preventScroll:true});
      panel.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});
    }
  }
  root.classList.add('credits-enhanced');
  $('.credits-step-picker').hidden = false;
  $('#credits-pager').hidden = false;
  $('#credits-step-select').addEventListener('change', e => go(e.target.value, true));
  $$('[data-credits-step]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); go(a.dataset.creditsStep,true); }));
  $('#credits-prev').addEventListener('click', () => go(ids[ids.indexOf(current)-1],true));
  $('#credits-next').addEventListener('click', () => go(ids[ids.indexOf(current)+1],true));
  window.addEventListener('hashchange', () => go(location.hash.slice(1) || ids[0]));
  const toggle = document.querySelector('.menu-toggle'), nav = document.getElementById('top-nav');
  if (toggle && nav) toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded',String(open)); toggle.setAttribute('aria-label',open?'关闭导航':'打开导航'); nav.classList.toggle('open',open);
  });
  let dialog, lastTrigger;
  function buildImageDialog() {
    dialog = document.createElement('dialog');
    dialog.className = 'credits-image-dialog';
    dialog.setAttribute('aria-labelledby','credits-image-title');
    dialog.innerHTML = '<div class="credits-image-head"><h2 id="credits-image-title">教程截图</h2><div class="credits-image-tools"><button type="button" data-image-size aria-label="按原尺寸查看，可滚动图片" title="按原尺寸查看" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6M10 7v6M7 10h6"/></svg></button><button type="button" data-image-close aria-label="关闭截图"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg></button></div></div><div class="credits-image-stage" tabindex="0" aria-label="图片查看区，放大后可滚动"></div><p class="credits-image-caption"></p>';
    document.body.append(dialog);
    const stage = dialog.querySelector('.credits-image-stage');
    stage.append(document.createElement('img'));
    dialog.querySelector('[data-image-close]').addEventListener('click', () => dialog.close());
    dialog.querySelector('[data-image-size]').addEventListener('click', e => {
      const zoomed = stage.classList.toggle('is-zoomed');
      const button = e.currentTarget;
      button.setAttribute('aria-pressed',String(zoomed));
      button.setAttribute('aria-label',zoomed?'适应窗口':'按原尺寸查看，可滚动图片');
      button.title = zoomed?'适应窗口':'按原尺寸查看';
      stage.scrollTo(0,0);
    });
    dialog.addEventListener('click', e => {
      if (e.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => { document.documentElement.classList.remove('credits-image-open'); lastTrigger?.focus({preventScroll:true}); });
  }
  $$('[data-credits-image]').forEach(link => link.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || typeof HTMLDialogElement === 'undefined') return;
    e.preventDefault();
    if (!dialog) buildImageDialog();
    lastTrigger = link;
    const original = link.querySelector('img'), img = dialog.querySelector('img');
    img.src = link.href; img.alt = original.alt;
    dialog.querySelector('#credits-image-title').textContent = link.dataset.creditsImage;
    dialog.querySelector('.credits-image-caption').textContent = link.closest('figure').querySelector('figcaption').textContent;
    const stage = dialog.querySelector('.credits-image-stage');
    stage.classList.remove('is-zoomed'); stage.scrollTo(0,0);
    const zoom = dialog.querySelector('[data-image-size]');
    zoom.setAttribute('aria-pressed','false'); zoom.setAttribute('aria-label','按原尺寸查看，可滚动图片'); zoom.title = '按原尺寸查看';
    document.documentElement.classList.add('credits-image-open');
    dialog.showModal(); dialog.querySelector('[data-image-close]').focus();
  }));
  const copyInvite = $('#trial-copy-invite');
  copyInvite.hidden = false;
  copyInvite.addEventListener('click', async () => {
    const input = $('#trial-invite-url'), status = $('#trial-copy-status');
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(input.value);
      status.textContent = '邀请链接已复制。';
    } catch (_) {
      input.focus(); input.select();
      status.textContent = '请复制已选中的邀请链接。';
    }
  });
  go(current);
})();
