/* Seven-step migration guide; progress stays in this browser. */
(() => {
  'use strict';
  if (new URLSearchParams(location.search).get('guide') !== 'claudemigrate') return;
  const $ = selector => document.querySelector(selector);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const data = window.CLAUDE_MIGRATION_DATA;
  const key = 'claudemigrate-reading-v2';
  const methods = {cli:'Codex CLI', desktop:'桌面应用', manual:'手工接入'};
  document.title = 'Claude 迁移到 Codex · AI 使用指南';
  $('#guide-title').textContent = '把 Claude 的项目和记录，迁移到 Codex';
  $('#guide-description').textContent = '先保住资料，再选一种接入方式，把手头的工作接着做下去。';
  $('[data-topic="claudemigrate"]').setAttribute('aria-current', 'page');
  if (data?.version !== 2 || data.steps?.length !== 7) {
    $('#reading-content').innerHTML = '<div class="migration-load-error"><h2>教程数据暂未载入</h2><p>请刷新重试，或返回目录选择其他教程。</p><button type="button" class="button secondary" id="migration-retry">重新加载</button><a href="tutorials.html?guide=more">返回教程目录</a></div>';
    $('#faq').hidden = true;
    $('#migration-retry').onclick = () => location.reload();
    return;
  }
  const ids = data.steps.map(step => step.id);
  const aliases = {prepare:'routes', 'backup-1':'backup', 'backup-2':'backup', 'import-1':'import', 'import-2':'import', 'import-3':'verify', manual:'import', 'manual-1':'gaps', 'manual-2':'gaps', 'manual-3':'gaps', web:'backup', sources:'future'};
  const contexts = ['web:windows','web:unix','files', ...['windows','unix'].flatMap(os => Object.keys(methods).map(method => `code:${os}:${method}`))];
  let storage = true, legacyBookmark = false, timer;
  let state = {source:'code', os:'windows', method:'cli', current:'routes', records:{}};
  const validStep = id => ids.includes(id) || id === 'done';
  const adaptStep = id => validStep(id) ? id : aliases[id] || 'routes';
  try {
    const raw = localStorage.getItem(key);
    const saved = raw ? JSON.parse(raw) : null;
    if (saved && typeof saved === 'object') {
      if (['code','web','files'].includes(saved.source)) state.source = saved.source;
      if (['windows','unix'].includes(saved.os)) state.os = saved.os;
      if (Object.hasOwn(methods, saved.method)) state.method = saved.method;
      state.current = adaptStep(saved.current);
      for (const ctx of contexts) {
        const record = saved.records?.[ctx];
        if (!record || typeof record !== 'object') continue;
        const checks = {};
        for (const id of ids) if (Array.isArray(record.checks?.[id])) checks[id] = record.checks[id].slice(0,12).map(value => value === true);
        state.records[ctx] = {done:[...new Set((Array.isArray(record.done) ? record.done : []).filter(id => ids.includes(id)))], checks, skipped:(Array.isArray(record.skipped) ? record.skipped : []).filter(id => id === 'gaps')};
      }
    } else {
      const old = JSON.parse(localStorage.getItem('claudemigrate-reading-v1'));
      if (old && typeof old === 'object') {
        if (['code','web','files'].includes(old.source)) state.source = old.source;
        if (['windows','unix'].includes(old.os)) state.os = old.os;
        state.current = adaptStep(old.current);
        if (old.current === 'import-1') state.method = 'desktop';
        if (old.current === 'import-2') state.method = 'cli';
        if (String(old.current).startsWith('manual')) state.method = 'manual';
        legacyBookmark = true;
      }
    }
  } catch (_) { storage = false; }
  function readURL() {
    const params = new URLSearchParams(location.search), oldStep = params.get('step');
    if (['code','web','files'].includes(params.get('source'))) state.source = params.get('source');
    if (['windows','unix'].includes(params.get('os'))) state.os = params.get('os');
    if (Object.hasOwn(methods, params.get('method'))) state.method = params.get('method');
    else if (oldStep === 'import-1') state.method = 'desktop';
    else if (oldStep === 'import-2') state.method = 'cli';
    else if (String(oldStep).startsWith('manual')) state.method = 'manual';
    if (params.has('step')) state.current = adaptStep(oldStep);
  }
  readURL();
  const context = () => state.source === 'code' ? `code:${state.os}:${state.method}` : state.source === 'web' ? `web:${state.os}` : 'files';
  const record = () => state.records[context()] ?? (state.records[context()] = {done:[], checks:{}, skipped:[]});
  function share() {
    const url = new URL('tutorials.html', location.href);
    url.searchParams.set('guide','claudemigrate'); url.searchParams.set('source',state.source);
    if (state.source !== 'files') url.searchParams.set('os',state.os);
    if (state.source === 'code') url.searchParams.set('method',state.method);
    url.searchParams.set('step',state.current);
    return url.href;
  }
  const titleFor = step => step.titleBySource?.[state.source] || step.title;
  const shortFor = step => step.shortBySource?.[state.source] || step.short;
  const currentTitle = () => state.current === 'done' ? '本路线核对记录' : titleFor(data.steps.find(step => step.id === state.current));
  const template = () => `Claude 迁移到 Codex\n当前步骤：${currentTitle()}\n资料来源：${{code:'Claude Code 本地记录',web:'Claude 网页导出',files:'项目文件／已有备份'}[state.source]}${state.source !== 'files' ? ` / ${state.os}${state.source === 'code' ? ' / '+methods[state.method] : ''}` : ''}\n系统与工具版本：\n报错原文：\n已尝试的操作：\n步骤链接：${share()}\n请遮挡账号、密钥和聊天隐私，不要上传整个 .claude 目录。`;
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); $('#toast').textContent = '已复制'; $('#toast').classList.add('visible'); clearTimeout(timer); timer = setTimeout(() => $('#toast').classList.remove('visible'),2200); }
    catch (_) { $('#copy-fallback').hidden = false; $('#copy-text').value = text; $('#copy-text').focus(); $('#copy-text').select(); }
  }
  function save() {
    try { localStorage.setItem(key, JSON.stringify(state)); } catch (_) { storage = false; }
    $('#migration-storage').textContent = !storage ? '浏览器未允许保存进度，本次仍可阅读。' : legacyBookmark ? '已定位旧书签；合并后的 7 步请重新核对。' : '进度保存在此浏览器';
  }
  $('#reading-content').innerHTML = `<section class="migration-route"><div class="migration-choices"><fieldset><legend>资料来源</legend>${[['code','Claude Code 本地记录'],['web','Claude 网页导出'],['files','项目文件／已有备份']].map(([value,title]) => `<label><input type="radio" name="migration-source" value="${value}"><span>${title}</span></label>`).join('')}</fieldset><fieldset id="migration-os"><legend>操作环境</legend>${[['windows','Windows / PowerShell'],['unix','macOS / Linux / WSL']].map(([value,title]) => `<label><input type="radio" name="migration-os" value="${value}"><span>${title}</span></label>`).join('')}</fieldset></div><div class="migration-workspace"><aside class="migration-sidebar" aria-label="迁移步骤"><div class="migration-progress"><span id="migration-progress-copy"></span><strong id="migration-percent"></strong></div><progress id="migration-progress" aria-label="本路线核对进度" max="7"></progress><button class="text-link migration-method-link" id="migration-method-link" type="button"></button><nav id="migration-nav" aria-label="迁移步骤"></nav><label class="migration-mobile-select" for="migration-select">当前步骤<select id="migration-select"></select></label><button class="text-link migration-result-link" type="button" data-migration-step="done">查看核对记录</button><p id="migration-storage"></p><button class="text-link" type="button" id="migration-reset">重置本路线进度</button></aside><article id="migration-panel" aria-labelledby="migration-title"></article></div></section>`;
  function labelsFor(step) { return step.checks?.[state.source] || step.checks?.all || [step.optional ? '需要补齐的内容已处理。' : '我已完成本步核对。']; }
  function resolve(value) { return typeof value === 'string' ? value : value?.[state.os] || ''; }
  function contentFor(step) {
    if (step.methodChoice && state.source === 'code') return resolve(step.methods[state.method]);
    return resolve(step.content?.[state.source] ?? step.content?.all);
  }
  function summaryHTML(r) {
    const count = ids.filter(id => r.done.includes(id)).length;
    return `<header class="migration-panel-head"><h2 id="migration-title" tabindex="-1">本路线核对记录</h2></header><p class="migration-goal">已核对 ${count} / 7 步${r.skipped.includes('gaps') ? '，其中“按需补齐”无需处理。' : '。'}</p><ol class="migration-summary">${data.steps.map(step => `<li><span>${esc(shortFor(step))}</span><strong>${r.skipped.includes(step.id) ? '已跳过' : r.done.includes(step.id) ? '已核对' : '待核对'}</strong><button type="button" class="text-link" data-migration-step="${step.id}">回看</button></li>`).join('')}</ol><p class="migration-goal">${count === 7 ? '请继续保留原始备份。' : '核对记录不代表迁移已全部完成，可回看尚未核对的步骤。'}</p><button type="button" class="button primary" data-migration-step="${ids.find(id => !r.done.includes(id)) || 'routes'}">${count === 7 ? '回看教程' : '继续核对'}</button>`;
  }
  function render(focus = false) {
    const r = record(), index = ids.indexOf(state.current), step = data.steps[index], completed = ids.filter(id => r.done.includes(id)).length;
    document.querySelectorAll('[name="migration-source"]').forEach(input => input.checked = input.value === state.source);
    document.querySelectorAll('[name="migration-os"]').forEach(input => input.checked = input.value === state.os);
    $('#migration-os').hidden = state.source === 'files';
    $('#migration-progress-copy').textContent = `已核对 ${completed} / 7 步`;
    $('#migration-percent').textContent = Math.round(completed / 7 * 100) + '%'; $('#migration-progress').value = completed;
    $('#migration-method-link').hidden = state.source !== 'code'; $('#migration-method-link').textContent = '接入方式：' + methods[state.method];
    $('#migration-nav').innerHTML = data.steps.map((item,i) => `<button type="button" data-migration-step="${item.id}" ${item.id === state.current ? 'aria-current="step"' : ''}><span>${r.done.includes(item.id) ? '<svg class="icon" aria-hidden="true"><use href="#t-check"/></svg>' : i + 1}</span><span class="migration-nav-title">${esc(shortFor(item))}${item.optional ? '<small>可跳过</small>' : ''}</span></button>`).join('');
    $('#migration-select').innerHTML = [...data.steps.map((item,i) => `<option value="${item.id}">${i + 1}. ${esc(shortFor(item))}${item.optional ? '（可跳过）' : ''}</option>`), '<option value="done">核对记录</option>'].join(''); $('#migration-select').value = state.current;
    if (state.current === 'done') $('#migration-panel').innerHTML = summaryHTML(r);
    else {
      const labels = labelsFor(step), checked = r.checks[step.id] || [], ready = labels.every((_,i) => checked[i] === true);
      const picker = step.methodChoice && state.source === 'code' ? `<fieldset class="migration-methods"><legend>接入方式 · 选择一种即可</legend>${Object.entries(methods).map(([value,title]) => `<label><input type="radio" name="migration-method" value="${value}" ${value === state.method ? 'checked' : ''}><span>${title}</span></label>`).join('')}</fieldset>` : '';
      $('#migration-panel').innerHTML = `<header class="migration-panel-head"><h2 id="migration-title" tabindex="-1">${esc(titleFor(step))}</h2><span>第 ${index + 1} / 7 步</span></header>${step.intro ? `<p class="migration-goal">${esc(step.intro)}</p>` : ''}${picker}<div class="migration-content">${contentFor(step)}</div><div class="migration-complete">${labels.map((label,i) => `<label><input type="checkbox" data-migration-check="${i}" ${checked[i] ? 'checked' : ''}><span>${esc(label)}</span></label>`).join('')}<div class="migration-actions"><button type="button" class="button secondary" id="migration-prev" ${index ? '' : 'disabled'}>上一步</button><button type="button" class="button primary" id="migration-next" ${ready ? '' : 'disabled'}>${index === ids.length - 1 ? '查看核对结果' : step.optional ? '补齐完成，继续' : '本步完成，继续'}<svg class="icon" aria-hidden="true"><use href="#t-arrow"/></svg></button></div>${step.optional ? '<button class="text-link migration-skip" id="migration-skip" type="button">无需补齐，继续</button>' : ''}</div>`;
      $('#migration-panel').querySelectorAll('pre').forEach((pre,i) => {
        const wrapper = document.createElement('div'); wrapper.className = 'migration-code'; pre.before(wrapper); wrapper.append(pre);
        const button = document.createElement('button'); button.type = 'button'; button.className = 'text-link'; button.textContent = '复制这段内容'; button.setAttribute('aria-label',`复制第 ${i + 1} 段命令或模板`); button.onclick = () => copy(pre.querySelector('code')?.textContent || pre.textContent); wrapper.prepend(button);
      });
      $('#migration-panel').querySelectorAll('[data-migration-check]').forEach(input => input.onchange = () => {
        const open = [...$('#migration-panel').querySelectorAll('details')].map(detail => detail.open);
        r.checks[step.id] = [...$('#migration-panel').querySelectorAll('[data-migration-check]')].map(item => item.checked);
        if (!r.checks[step.id].every(Boolean)) { r.done = r.done.filter(id => id !== step.id); r.skipped = r.skipped.filter(id => id !== step.id); }
        render(false); $('#migration-panel').querySelectorAll('details').forEach((detail,i) => detail.open = !!open[i]); $('#migration-panel').querySelector(`[data-migration-check="${input.dataset.migrationCheck}"]`)?.focus({preventScroll:true});
      });
      $('#migration-next').onclick = () => { if (!labels.every((_,i) => r.checks[step.id]?.[i])) return; if (!r.done.includes(step.id)) r.done.push(step.id); r.skipped = r.skipped.filter(id => id !== step.id); go(ids[index + 1] || 'done'); };
      $('#migration-prev').onclick = () => { if (index) go(ids[index - 1]); };
      if (step.optional) $('#migration-skip').onclick = () => { if (!r.done.includes(step.id)) r.done.push(step.id); if (!r.skipped.includes(step.id)) r.skipped.push(step.id); r.checks[step.id] = []; go(ids[index + 1]); };
      $('#migration-panel').querySelectorAll('[name="migration-method"]').forEach(input => input.onchange = () => {
        const previous = record(); state.method = input.value;
        const target = record(), keep = ['routes','backup'];
        target.done = [...target.done.filter(id => !keep.includes(id)), ...previous.done.filter(id => keep.includes(id))];
        target.checks = {...Object.fromEntries(Object.entries(target.checks).filter(([id]) => !keep.includes(id))), ...Object.fromEntries(Object.entries(previous.checks).filter(([id]) => keep.includes(id)).map(([id,values]) => [id,[...values]]))};
        render(false); $('#migration-panel').querySelector(`[name="migration-method"][value="${state.method}"]`)?.focus({preventScroll:true});
      });
    }
    $('#migration-panel').insertAdjacentHTML('beforeend','<div class="migration-utilities"><button type="button" class="text-link" id="migration-share">复制本步链接</button><button type="button" class="text-link" id="migration-question">复制提问模板</button></div>');
    $('#migration-share').onclick = () => copy(share()); $('#migration-question').onclick = () => copy(template());
    $('#question-context').textContent = '当前：Claude 迁移到 Codex / ' + currentTitle();
    const support = `support.html?topic=claudemigrate&step=${state.current}#question-template`;
    $('#context-support').href = support; $('#empty-support').href = support;
    $('#step-announcement').textContent = state.current === 'done' ? '本路线核对记录' : `第 ${index + 1} 步，共 7 步：${titleFor(step)}`;
    save(); try { history.replaceState(null,'',share()); } catch (_) {}
    if (focus) { $('#migration-title').focus({preventScroll:true}); $('#migration-panel').scrollIntoView({block:'start',behavior:'instant'}); }
  }
  function go(id, focus = true) { if (!validStep(id)) return; state.current = id; render(focus); }
  document.addEventListener('click',event => { const button = event.target.closest('[data-migration-step]'); if (button) go(button.dataset.migrationStep); });
  $('#migration-method-link').onclick = () => go('import');
  document.querySelectorAll('[name="migration-source"],[name="migration-os"]').forEach(input => input.onchange = event => { state[event.target.name === 'migration-source' ? 'source' : 'os'] = event.target.value; go('routes',false); });
  $('#migration-select').onchange = event => go(event.target.value);
  $('#help-title').textContent = '迁移遇到问题？';
  $('.faq-list').innerHTML = data.faqs.map(faq => `<details><summary>${esc(faq.q)}<svg class="icon" aria-hidden="true"><use href="#t-plus"/></svg></summary>${faq.a}</details>`).join('');
  if (data.referencesHTML) $('.faq-list').insertAdjacentHTML('afterend',`<details class="migration-reference"><summary>官方操作说明</summary>${data.referencesHTML}</details>`);
  $('#faq-search').placeholder = '搜索：导入、备份、会话、路径';
  function filter() { const query = $('#faq-search').value.trim().toLowerCase(); let count = 0; $('.faq-list').querySelectorAll('details').forEach(detail => { detail.hidden = !!query && !detail.textContent.toLowerCase().includes(query); if (!detail.hidden) count++; if (query && !detail.hidden) detail.open = true; }); $('#faq-count').textContent = query ? `找到 ${count} 个相关问题` : `${data.faqs.length} 个迁移常见问题`; $('#faq-empty').hidden = count > 0; $('#clear-faq').hidden = !query; }
  function clear() { $('#faq-search').value = ''; $('.faq-list').querySelectorAll('details').forEach(detail => detail.open = false); filter(); $('#faq-search').focus(); }
  $('#faq-search').oninput = filter; $('#clear-faq').onclick = clear; $('#restore-faq').onclick = clear; $('#copy-question').onclick = () => copy(template()); filter();
  $('#migration-reset').onclick = () => $('#reset-dialog').showModal(); $('#reset-title').textContent = '重置当前迁移路线的核对记录？'; $('#cancel-reset').onclick = () => $('#reset-dialog').close();
  $('#confirm-reset').onclick = () => { state.records[context()] = {done:[],checks:{},skipped:[]}; legacyBookmark = false; $('#reset-dialog').close(); go('routes'); };
  $('.menu-toggle').onclick = () => { const open = $('#top-nav').classList.toggle('open'); $('.menu-toggle').setAttribute('aria-expanded',String(open)); };
  document.addEventListener('keydown',event => { if (event.key === 'Escape' && $('#top-nav').classList.contains('open')) { $('#top-nav').classList.remove('open'); $('.menu-toggle').setAttribute('aria-expanded','false'); $('.menu-toggle').focus(); } });
  window.addEventListener('popstate',() => { readURL(); render(); });
  render();
})();
