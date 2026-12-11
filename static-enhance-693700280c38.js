/* enhance.js · 全站共用的小功能（2026-10）
   1. 分享面板：首页分享本站、每篇教程单独分享（链接 / 二维码 / 文案 / 分享图）
   2. 角落里的站主小人：点一下会被「找到」
   3. 首页记录区「更多筛选」折叠
   4. 教程切换栏：把当前教程滚到可见位置
   5. 区块进入视野时轻轻浮现（尊重「减少动态效果」）
   每个功能都先检查页面上有没有对应元素，没有就跳过。 */
(() => {
  'use strict';
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const BASE = new URL('./', location.href).href;
  const localPreview = location.protocol === 'file:' ||
    ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);

  // Native anchors still work without JavaScript; the enhanced path respects reduced motion.
  $$('[data-share-jump]').forEach(link => link.addEventListener('click', event => {
    const target = $('#share');
    if (!target) return;
    event.preventDefault();
    if ($('#navigation')?.classList.contains('open')) $('.menu-toggle')?.click();
    $$('[data-reveal]', target).forEach(el => el.classList.add('is-visible'));
    if (location.hash !== '#share') {
      try { history.pushState(null, '', '#share'); } catch (_) {}
    }
    target.scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth', block: 'start' });
  }));

  /* ---------- 通用：轻提示 ---------- */
  let toastEl, toastTimer;
  function toast(message) {
    if (!toastEl) {
      toastEl = document.createElement('p');
      toastEl.className = 'enh-toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.append(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('visible'), 3200);
  }
  async function copy(text) {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('no clipboard');
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  }

  /* ---------- 1. 分享 ---------- */
  const SHARES = {
    site: { title: 'AI 使用指南', path: '', desc: 'ChatGPT、Claude、Gemini 等 AI 工具的使用教程。' },
    chatgpt: { title: '开始使用 ChatGPT', path: 'tutorials.html?guide=chatgpt', desc: '从官方入口开始第一次对话。' },
    claude: { title: 'Claude 订阅', path: 'claude-subscribe.html', desc: '查看官方订阅入口和账单管理方式。' }
  };
  function shareData(key) {
    const item = SHARES[key] || SHARES.site;
    const url = new URL(item.path, BASE).href;
    const text = `【${item.title}】${item.desc} ${url}`;
    return { key, ...item, url, text };
  }

  let dialog;
  function buildDialog() {
    dialog = document.createElement('dialog');
    dialog.className = 'share-dialog';
    dialog.setAttribute('aria-labelledby', 'share-dialog-title');
    dialog.innerHTML = `
      <div class="share-head">
        <div><p class="share-kicker">分享给朋友</p><h2 id="share-dialog-title"></h2></div>
        <button type="button" class="share-close" aria-label="关闭分享面板"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg></button>
      </div>
      <div class="share-body share-body-local">
        <div class="share-info">
          <p class="share-desc"></p>
          <div class="share-url"><label class="sr-only" for="share-url-input">${localPreview ? '教程路径' : '分享链接'}</label><input id="share-url-input" readonly><button type="button" data-act="link">${localPreview ? '复制路径' : '复制链接'}</button></div>
          <div class="share-btns">
            <button type="button" class="sh-btn sh-btn-primary" data-act="native" hidden>分享给朋友</button>
            <button type="button" class="sh-btn" data-act="text">复制分享文案</button>
          </div>
          <p class="share-status" role="status" aria-live="polite"></p>
        </div>
      </div>`;
    document.body.append(dialog);
    const status = $('.share-status', dialog);
    const input = $('#share-url-input', dialog);
    $('.share-close', dialog).addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => {
      if (e.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => { document.documentElement.classList.remove('share-open'); lastTrigger?.focus(); });
    $('[data-act="link"]', dialog).addEventListener('click', async () => {
      if (await copy(input.value)) status.textContent = localPreview ? '教程路径已复制。请和便携包一起发送。' : '链接已复制，去粘贴给朋友吧。';
      else { input.focus(); input.select(); status.textContent = '已选中，请手动复制。'; }
    });
    $('[data-act="text"]', dialog).addEventListener('click', async () => {
      const data = dialog._data;
      if (await copy(data.text)) status.textContent = localPreview ? '分享说明已复制。请和便携包一起发送。' : '分享文案已复制，带着链接一起发出去。';
      else { input.focus(); input.select(); status.textContent = '已选中，请手动复制。'; }
    });
    $('[data-act="native"]', dialog).addEventListener('click', async () => {
      const data = dialog._data;
      try { await navigator.share({ title: data.title, text: data.text.replace(data.url, '').trim(), url: data.url }); }
      catch (err) { if (err?.name !== 'AbortError') status.textContent = '系统分享暂不可用，可以复制链接发送。'; }
    });
  }
  let lastTrigger = null;
  function openShare(key, trigger) {
    if (!dialog) buildDialog();
    const data = shareData(key);
    $('.share-kicker', dialog).hidden = ['apicredits','groktrial'].includes(key);
    dialog._data = data;
    lastTrigger = trigger || null;
    $('#share-dialog-title', dialog).textContent = key === 'site' ? '把 AI 使用指南分享出去' : `分享「${data.title}」`;
    $('.share-desc', dialog).textContent = localPreview
      ? '当前是本地版。请把完整便携压缩包发给朋友。对方解压并启动后，可把下面的教程路径粘贴到本机首页地址末尾。'
      : data.desc;
    $('#share-url-input', dialog).value = data.url;
    $('[data-act="native"]', dialog).hidden = localPreview || !navigator.share;
    $('.share-status', dialog).textContent = '';
    document.documentElement.classList.add('share-open');
    dialog.showModal();
    $('.share-close', dialog).focus();
  }
  $$('[data-share]').forEach(button => {
    button.addEventListener('click', event => {
      event.preventDefault();
      const key = button.dataset.share;
      openShare(key, button);
    });
  });
  $$('[data-copy-link]').forEach(button => {
    if (localPreview) {
      const label = Array.from(button.childNodes).find(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
      if (label) label.textContent = '查看分享方式';
      button.setAttribute('aria-label', '查看分享方式');
      button.addEventListener('click', () => openShare('site', button));
      return;
    }
    button.addEventListener('click', async () => {
      const url = button.dataset.copyLink || BASE;
      toast(await copy(url) ? '网址已复制，去粘贴给朋友吧。' : `没能自动复制，网址是 ${url}`);
    });
  });

  /* ---------- 3. 记录区「更多筛选」 ---------- */
  const filterToggle = $('#filter-toggle');
  const filterMore = $('#filter-more');
  if (filterToggle && filterMore) {
    const summary = $('.filter-summary', filterToggle);
    const selects = $$('select', filterMore);
    const describe = () => {
      summary.textContent = selects.map(s => s.options[s.selectedIndex]?.text || '').filter(Boolean).join(' · ');
    };
    filterToggle.addEventListener('click', () => {
      const open = filterToggle.getAttribute('aria-expanded') !== 'true';
      filterToggle.setAttribute('aria-expanded', String(open));
      filterMore.hidden = !open;
      if (open) selects[0]?.focus();
    });
    selects.forEach(s => s.addEventListener('change', describe));
    // 「清空筛选」等脚本会直接改值，稍后再同步一次
    $('#reset-filters')?.addEventListener('click', () => setTimeout(describe, 0));
    describe();
  }

  /* ---------- 4. 教程切换栏 ---------- */
  const rail = $('.topic-cabinet');
  if (rail) {
    const centerActive = () => {
      const active = $('[aria-current]', rail);
      if (!active || rail.scrollWidth <= rail.clientWidth) return;
      rail.scrollLeft = active.offsetLeft - (rail.clientWidth - active.offsetWidth) / 2;
    };
    requestAnimationFrame(centerActive);
    window.addEventListener('load', centerActive, { once: true });
    const updateFades = () => {
      rail.classList.toggle('can-left', rail.scrollLeft > 4);
      rail.classList.toggle('can-right', rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 4);
    };
    rail.addEventListener('scroll', updateFades, { passive: true });
    window.addEventListener('resize', updateFades);
    requestAnimationFrame(updateFades);
  }

  /* ---------- 5. 进入视野时浮现 ---------- */
  const revealTargets = [
    '#evidence .section-intro', '.support-teaser', '.stories-heading', '.share-section .share-copy', '.share-section .share-stage',
    '.about-card', '.answer-intro', '.answer-main', '.question-section > *', '.help-section > *'
  ];
  if ('IntersectionObserver' in window && !reduced.matches) {
    const els = $$(revealTargets.join(',')).filter(el => el.getBoundingClientRect().top > innerHeight * 0.92);
    if (els.length) {
      document.documentElement.classList.add('reveal-on');
      const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      els.forEach((el, i) => { el.setAttribute('data-reveal', ''); el.style.setProperty('--reveal-delay', `${(i % 2) * 80}ms`); io.observe(el); });
      // 打印或意外情况下保证内容可见
      window.addEventListener('beforeprint', () => els.forEach(el => el.classList.add('is-visible')));
    }
  }
})();
