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
  const OWNER = '黑盒玩家22186848';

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
    claudesubscribe: { title: 'Claude 订阅全流程指南（Google Play + KYC 实拍）', path: 'claude-subscribe.html', desc: '养号 3-5 天、AI 生成手机 FlClash 家宽配置、同 IP 收验证邮件、Google Play 美区免税州绑卡开通 Pro/Max 及 Persona 中国护照实拍认证全步骤。' },
    passport: { title: '普通护照办理全流程指南', path: 'passport.html', desc: '全国通办、微信「移民局 12367」预约与线下办理全步骤图解，涵盖材料清单、120 元缴费、领证与配合 Claude KYC 实名说明。' },
    googleaccount: { title: '如何顺利注册一个外区谷歌账号？', path: 'google-account.html', desc: '含使用 Gmail App 注册（推荐）与谷歌官网注册两种方式，涵盖 IP 纯净度检测、账号创建、两步验证与安全设置。' },
    sheeridstudentguide: { title: 'SheerID 学生认证真实材料准备与排查指南', path: 'sheerid-student-guide.html', desc: '苏城与站主共创整理：详解 SheerID 官方认可的真实材料清单、三要素自查、三类真实通过组合（含脱敏样张）及 IP/邮箱风控排查。' },
    geministudentunlock: { title: '强制开启 Gemini 学生优惠资格教程', path: 'gemini-student-unlock.html', desc: '解决点开 Google One 学生优惠页显示「无法享受此优惠」的问题：适用于从未用过 Google Cloud 的账号，6 步手输短链完成验证解锁。' },
    googleprojp: { title: 'Google AI Pro 日本学生订阅教程', path: 'google-pro-jp.html', desc: '面向符合条件的日本在读学生。按图核对账号与付款地区、完成 SheerID 验证，再确认每月 720 日元的 Pro 学生方案和续费。' },
    geminiblackfriday: { title: 'Gemini 黑五半价订阅教程（已结束）', path: 'gemini-black-friday.html', desc: 'Google AI Pro 首轮黑五五折已结束。查看活动公告与当时的订阅图解。' },
    googleultra: { title: 'google 5×ultra低价区订阅（已失效）', path: 'google-ultra.html', desc: '此 Google 5× Ultra 低价区订阅方案已失效。2026年11月16日凌晨，土耳其区、埃及区等本教程涉及地区均已涨价，旧价格不再适用；原流程仅作历史参考。' },
    groktrial: { title: 'Grok（Grok Bot）试用教程', path: 'grok-trial.html', desc: '准备银行卡，通过邀请链接开通试用，再核对到期日与取消自动续费。' },
    apicredits: { title: 'ChatGPT 订阅附赠 API 额度', path: 'api-credits.html', desc: '先核对 Pro / Business 领取资格，按图关联 API 组织并确认到账。' },
    claudeguard: { title: 'Claude 固定 IP 与断网保护', path: 'claude-network.html', desc: 'Windows 本地残留逐项确认清理、固定出口与安全启动，附可复制提示词。' },
    site: { title: 'AI 使用指南', name: 'AI 使用指南', path: '', desc: '免费图文教程：ChatGPT、Claude、Gemini 等 AI 工具的开通与使用，跟着步骤自己完成。', poster: true },
    chatgpt: { title: 'ChatGPT 开通教程', path: 'tutorials.html?guide=chatgpt', desc: '从选地区到订阅成功，每次完成一件事，进度自动保存。' },
    payment: { title: '虚拟卡准备教程', path: 'tutorials.html?guide=payment', desc: '看清卡种、费用与到账流程，再决定采用哪种支付方式。' },
    residential: { title: '家宽 IP 配置教程', path: 'residential-ip.html', desc: '美国静态住宅 IP 分步配置：从选择方案到验证出口，一次完成一步。' },
    claude: { title: 'Claude 教程概要 · 起源与风控原理', path: 'tutorials.html?guide=claude', desc: '9 个测试号、近两个月实测沉淀的 Claude 防风控体系：风控原理科学简图、四层纵深防护架构、前后实测对比与完整通关顺序。' },
    geminiproxy: { title: 'Gemini 反代接入教程', path: 'tutorials.html?guide=geminiproxy', desc: '按图完成授权、启动本地 API、填写连接信息，再做一次真实对话测试。' },
    claudemigrate: { title: 'Claude 迁移到 Codex 教程', path: 'tutorials.html?guide=claudemigrate', desc: '备份、导入与项目交接，七步完成迁移和验收。' },
    cockpit: { title: 'Codex 账号切换教程', path: 'tutorials.html?guide=cockpit', desc: '用 Cockpit Tools 添加账号、浏览器授权，一键切换 Codex 账号。' },
    grokbot: { title: 'Grok Bot 安装使用教程', path: 'tutorials.html?guide=grokbot', desc: '按图完成下载、登录、选套餐、绑卡和初始化。' },
    muse: { title: 'Muse 注册使用教程', path: 'tutorials.html?guide=muse', desc: '完成年龄验证、兑换邀请码，再开始第一次对话。' },
    more: { title: '更多 AI 教程', path: 'tutorials.html?guide=more', desc: 'Gemini、Ollama 等更多 AI 工具的入门指南。' }
  };
  function currentGuide() {
    if (location.pathname.endsWith('/google-account.html')) return 'googleaccount';
    if (location.pathname.endsWith('/gemini-student-unlock.html')) return 'geministudentunlock';
    if (location.pathname.endsWith('/sheerid-student-guide.html')) return 'sheeridstudentguide';
    if (location.pathname.endsWith('/passport.html')) return 'passport';
    if (location.pathname.endsWith('/claude-subscribe.html')) return 'claudesubscribe';
    if (location.pathname.endsWith('/google-pro-jp.html')) return 'googleprojp';
    if (location.pathname.endsWith('/gemini-black-friday.html')) return 'geminiblackfriday';
    if (/google-ultra\.html$/.test(location.pathname)) return 'googleultra';
    if (/grok-trial\.html$/.test(location.pathname)) return 'groktrial';
    if (/api-credits\.html$/.test(location.pathname)) return 'apicredits';
    if (/claude-network\.html$/.test(location.pathname)) return 'claudeguard';
    if (/residential-ip\.html$/.test(location.pathname)) return 'residential';
    const g = new URLSearchParams(location.search).get('guide');
    return Object.hasOwn(SHARES, g) && g !== 'site' ? g : 'chatgpt';
  }
  function shareData(key, current) {
    const item = SHARES[key] || SHARES.site;
    const address = current ? location.href : BASE + item.path;
    const url = localPreview ? (address.slice(BASE.length) || 'index.html') : address;
    const instruction = key === 'googleultra' ? '' : '免费图文，跟着步骤自己完成。';
    const text = localPreview
      ? `【AI 使用指南】请解压收到的便携包，双击启动。打开后可在浏览器地址末尾输入：${url}`
      : key === 'site'
      ? `【AI 使用指南】${item.desc} ${url}`
      : `【AI 使用指南】${item.title}：${item.desc}${instruction}${url}`;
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
    const current = trigger?.dataset.share === 'current' || trigger?.classList.contains('intro-share');
    const data = shareData(key, current);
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
      const key = button.dataset.share === 'current' ? currentGuide() : button.dataset.share;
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

  /* ---------- 2. 角落里的站主小人 ---------- */
  let peekPop;
  function onSupportPage() { return /support\.html$/.test(location.pathname); }
  function showFound(trigger) {
    if (!peekPop) {
      peekPop = document.createElement('div');
      peekPop.className = 'peek-pop';
      peekPop.setAttribute('role', 'dialog');
      peekPop.setAttribute('aria-label', '找到站主了');
      peekPop.innerHTML = `
        <img src="assets/about/avatar-256.webp" width="64" height="64" alt="">
        <div class="peek-pop-copy">
          <strong>被你找到啦！</strong>
          <p>我是站主「${OWNER}」。神秘入口要对的暗号，就是这个 ID。</p>
          <div class="peek-pop-actions">
            <a class="sh-btn sh-btn-primary" data-peek-go href="support.html#mystery">去神秘入口</a>
            <button type="button" class="sh-btn" data-peek-copy>复制 ID</button>
          </div>
        </div>
        <button type="button" class="peek-pop-close" aria-label="关闭"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg></button>`;
      document.body.append(peekPop);
      $('.peek-pop-close', peekPop).addEventListener('click', () => hideFound());
      $('[data-peek-copy]', peekPop).addEventListener('click', async () => toast(await copy(OWNER) ? `已复制：${OWNER}` : `站主 ID：${OWNER}`));
      $('[data-peek-go]', peekPop).addEventListener('click', event => {
        if (!onSupportPage()) return;
        event.preventDefault();
        hideFound();
        $('#mystery-open')?.click();
      });
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && peekPop.classList.contains('visible')) hideFound(); });
    }
    peekPop._trigger = trigger;
    peekPop.classList.add('visible');
    $('[data-peek-go]', peekPop).focus({ preventScroll: true });
  }
  function hideFound() {
    peekPop?.classList.remove('visible');
    peekPop?._trigger?.focus({ preventScroll: true });
  }
  $$('[data-peek]').forEach(buddy => {
    buddy.addEventListener('click', () => {
      buddy.classList.add('found');
      showFound(buddy);
    });
  });
  // 从其他页面点「去神秘入口」过来时，直接打开小屋
  if (onSupportPage() && location.hash === '#mystery') {
    window.addEventListener('load', () => setTimeout(() => $('#mystery-open')?.click(), 250), { once: true });
  }
  // 「关于我」里的复制站主 ID
  $$('[data-copy-owner]').forEach(button => {
    button.addEventListener('click', async () => toast(await copy(OWNER) ? `已复制站主 ID：${OWNER}` : `站主 ID：${OWNER}`));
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
