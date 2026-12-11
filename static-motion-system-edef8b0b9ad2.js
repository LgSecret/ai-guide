/* ==========================================================================
   motion-system.js · 6 大分类逻辑连线教程舱 + 6 项物理弹簧微动效 + 全站滚动编排
   零外部依赖 · 60fps 按需休眠真实二阶弹簧求解器 · 严格遵守 prefers-reduced-motion
   ========================================================================== */
(() => {
  'use strict';

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(pointer: fine)');

  /* ========================================================================
     0. 真实二阶弹簧物理求解器 (Damped Harmonic Oscillator)
     a = -k * (x - target) - c * v，120Hz 子步积分，静止自动休眠零耗电
     ======================================================================== */
  class SpringValue {
    constructor(initial = 0, onUpdate = () => {}) {
      this.value = initial;
      this.target = initial;
      this.velocity = 0;
      this.stiffness = 260;
      this.damping = 12;
      this.onUpdate = onUpdate;
      this.raf = 0;
      this.lastTime = 0;
    }

    set(value) {
      this.cancel();
      this.value = value;
      this.target = value;
      this.velocity = 0;
      this.onUpdate(value);
    }

    animateTo(target, { stiffness = 260, damping = 12, velocity = null, precision = 0.0008 } = {}) {
      this.target = target;
      this.stiffness = stiffness;
      this.damping = damping;
      this.precision = precision;
      if (velocity !== null) this.velocity = velocity;

      if (reducedMotion.matches) {
        this.set(target);
        return;
      }
      if (!this.raf) {
        this.lastTime = performance.now();
        this.raf = requestAnimationFrame(this._tick);
      }
    }

    _tick = now => {
      const rawDt = Math.max(0.001, (now - this.lastTime) / 1000);
      this.lastTime = now;
      if (rawDt > 0.4) {
        this.set(this.target);
        return;
      }
      const frameDt = Math.min(0.1, rawDt);

      const stepDt = 1 / 120;
      let rem = frameDt;
      while (rem > 0) {
        const dt = Math.min(stepDt, rem);
        const force = -this.stiffness * (this.value - this.target);
        const drag = -this.damping * this.velocity;
        this.velocity += (force + drag) * dt;
        this.value += this.velocity * dt;
        rem -= dt;
      }

      const settled =
        Math.abs(this.target - this.value) < this.precision &&
        Math.abs(this.velocity) < this.precision;

      if (settled) {
        this.value = this.target;
        this.velocity = 0;
        this.raf = 0;
        this.onUpdate(this.value);
      } else {
        this.onUpdate(this.value);
        this.raf = requestAnimationFrame(this._tick);
      }
    };

    cancel() {
      if (this.raf) {
        cancelAnimationFrame(this.raf);
        this.raf = 0;
      }
    }
  }

  /* ========================================================================
     1. 弹性开关工厂 (Elastic Toggle)
     滑块移动横向拉伸 1.35x -> 弹簧 k=200/c=14 收回，底轨 280ms 渐变至主题绿
     ======================================================================== */
  function createElasticToggle({ label, iconSvg = '', checked = false, onChange = () => {}, ariaLabel }) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ui-elastic-toggle';
    btn.setAttribute('role', 'switch');
    btn.setAttribute('aria-checked', String(checked));
    if (ariaLabel) btn.setAttribute('aria-label', ariaLabel);

    btn.innerHTML = `
      <span class="ui-et-label">${iconSvg}<span></span></span>
      <span class="ui-et-track" aria-hidden="true"><span class="ui-et-thumb"></span></span>
    `;
    btn.querySelector('.ui-et-label span').textContent = label;

    const thumb = btn.querySelector('.ui-et-thumb');
    const travel = 16; // 38 - 4(pad) - 18(thumb)

    const xSpring = new SpringValue(checked ? travel : 0, v => {
      thumb.style.setProperty('--et-x', `${v.toFixed(2)}px`);
    });
    const stretchSpring = new SpringValue(1, v => {
      const clamped = Math.max(0.82, Math.min(1.45, v));
      const sy = 1 - (clamped - 1) * 0.28;
      thumb.style.setProperty('--et-sx', clamped.toFixed(3));
      thumb.style.setProperty('--et-sy', sy.toFixed(3));
    });

    let state = checked;

    function setChecked(next, animate = true) {
      state = Boolean(next);
      btn.setAttribute('aria-checked', String(state));
      const targetX = state ? travel : 0;
      if (!animate || reducedMotion.matches) {
        xSpring.set(targetX);
        stretchSpring.set(1);
        return;
      }
      // Kick horizontal stretch to 1.35x mid-flight, then recover via k=200, c=14
      xSpring.animateTo(targetX, { stiffness: 200, damping: 14, precision: 0.05 });
      stretchSpring.set(1.35);
      stretchSpring.animateTo(1, { stiffness: 200, damping: 14, velocity: -1.4, precision: 0.002 });
    }

    setChecked(checked, false);

    btn.addEventListener('click', () => {
      setChecked(!state, true);
      onChange(state);
    });

    btn._setElasticState = setChecked;
    return btn;
  }

  /* ========================================================================
     2. 6 大分类逻辑连线教程舱 (.topic-cabinet 渐进式原地升级)
     100% 保留原有 <a class="topic-tile" data-topic="..."> 及共创站「密令」角标
     ======================================================================== */
  const TOPIC_TAGS = {
    residential: 'Gemini / Claude 前置',
    payment: 'ChatGPT / 订阅前置',
    passport: 'Claude KYC / 海外实名',
    geministudentunlock: '解决无学生资格',
    sheeridstudentguide: '苏城共创 · 材料案例',
  };

  const CATEGORY_DEFS = [
    {
      id: 'chatgpt',
      label: 'ChatGPT',
      icon: '<img class="tc-mono" src="assets/openai.svg" alt="" width="16" height="16">',
      prereq: { topic: 'payment', badge: '前置', label: '虚拟卡准备' },
      flow: ['chatgpt', 'apicredits'],
      subLabel: '开发工具',
      extra: ['cockpit'],
      related: { topic: 'claudemigrate', badge: '衔接', label: 'Claude 迁移到 Codex' },
    },
    {
      id: 'gemini',
      label: 'Gemini',
      icon: '<img src="assets/gemini-color.svg" alt="" width="16" height="16">',
      prereq: { topic: 'residential', badge: '前置', label: '家宽 IP 配置' },
      flow: ['googleaccount', 'googleprojp', 'geministudentunlock'],
      subLabel: '认证与进阶',
      extra: ['sheeridstudentguide', 'geminiproxy'],
      archive: ['geminiblackfriday', 'googleultra'],
    },
    {
      id: 'claude',
      label: 'Claude',
      icon: '<img src="assets/claude-color.svg" alt="" width="16" height="16">',
      prereq: { topic: 'residential', badge: '前置', label: '家宽 IP 配置' },
      flow: ['claude', 'claudeguard', 'claudesubscribe'],
      subLabel: '配套与迁移',
      extra: ['claudemigrate'],
      helperChips: [
        { topic: 'passport', badge: 'KYC', label: '护照办理', href: 'passport.html?from=claude', title: 'Claude 触发 Persona 身份验证或海外开卡实名时使用：普通护照办理全流程' },
      ],
    },
    {
      id: 'grok',
      label: 'Grok',
      icon: '<img class="tc-mono" src="assets/grok.svg" alt="" width="16" height="16">',
      flow: ['groktrial', 'grokbot'],
    },
    {
      id: 'utility',
      label: '实用工具',
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z"/></svg>',
      plain: [
        { topic: 'residential' },
        { topic: 'payment' },
        { topic: 'passport' },
      ],
    },
    {
      id: 'other',
      label: '其他工具',
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.8"/><rect x="14" y="3" width="7" height="7" rx="1.8"/><rect x="3" y="14" width="7" height="7" rx="1.8"/><path d="M14 17.5h7M17.5 14v7"/></svg>',
      plain: [
        { topic: 'muse' },
        { topic: 'more' },
      ],
    },
  ];

  const ROADMAP_LANES = [
    {
      id: 'chatgpt',
      title: '想用 ChatGPT',
      nodes: [
        { topic: 'payment', label: '虚拟卡准备', tilt: -1.1 },
        { topic: 'chatgpt', label: 'ChatGPT 开通', tilt: 0.9 },
        { topic: 'apicredits', label: 'API 额度领取', tilt: -0.7 },
      ],
    },
    {
      id: 'gemini',
      title: '想用 Gemini（720日元/月）',
      nodes: [
        { topic: 'residential', label: '家宽 IP 配置', tilt: 0.8 },
        { topic: 'googleaccount', label: '谷歌账号注册', tilt: -1.0 },
        { topic: 'googleprojp', label: '日本学生 Pro', tilt: 0.7 },
        { topic: 'geministudentunlock', label: '开启学生资格', tilt: -0.5 },
      ],
    },
    {
      id: 'claude',
      title: '想用 Claude',
      nodes: [
        { topic: 'claude', label: 'Claude 教程概要', tilt: -0.9 },
        { topic: 'claudeguard', label: '固定 IP 保护', tilt: 0.8 },
        { topic: 'claudesubscribe', label: 'Claude 订阅', tilt: -0.6 },
      ],
    },
    {
      id: 'grok',
      title: '想试 Grok',
      nodes: [
        { topic: 'groktrial', label: 'Grok 试用教程', tilt: -0.8 },
        { topic: 'grokbot', label: 'Grok Bot 安装使用', tilt: 0.9 },
      ],
    },
  ];

  const FLOW_CONNECTOR_SVG = '<svg viewBox="0 0 28 14" aria-hidden="true"><line class="tc-dash-a" x1="2" y1="7" x2="8.5" y2="7"/><line class="tc-dash-b" x1="13" y1="7" x2="20" y2="7"/><path class="tc-dash-tip" d="m19 3.6 4.2 3.4-4.2 3.4"/></svg>';
  const RM_SEP_SVG = '<svg viewBox="0 0 20 12" aria-hidden="true"><line class="tc-rm-dash" x1="2" y1="6" x2="8" y2="6"/><line class="tc-rm-dash" x1="12" y1="6" x2="18" y2="6"/></svg>';
  const JUMP_ARROW_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>';
  const MAP_ICON_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20V6.5Z"/><path d="M9 4v13.5M15 6.5V20"/></svg>';
  const ARCHIVE_ICON_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8M10 12h4"/></svg>';

  function initTutorialHub() {
    const cabinet = document.querySelector('.topic-cabinet');
    if (!cabinet || cabinet.classList.contains('is-hub-ready')) return;

    const rawTiles = [...cabinet.querySelectorAll('.topic-tile[data-topic]')];
    if (!rawTiles.length) return;

    const tileMap = new Map();
    const hrefMap = new Map();
    rawTiles.forEach(tile => {
      const id = tile.dataset.topic;
      tileMap.set(id, tile);
      hrefMap.set(id, tile.getAttribute('href') || '#');
    });

    // Map each topic to its primary category
    const topicToCat = new Map();
    CATEGORY_DEFS.forEach(cat => {
      [...(cat.flow || []), ...(cat.extra || []), ...(cat.archive || []), ...(cat.plain || []).map(x => x.topic)]
        .forEach(t => { if (!topicToCat.has(t)) topicToCat.set(t, cat.id); });
    });

    function detectCurrentTopic() {
      const cur = rawTiles.find(t => t.hasAttribute('aria-current'));
      if (cur) return cur.dataset.topic;
      const g = new URLSearchParams(location.search).get('guide');
      if (g && tileMap.has(g)) return g;
      if (location.pathname.endsWith('/tutorials.html')) return 'chatgpt';
      return rawTiles[0]?.dataset.topic || 'chatgpt';
    }

    let currentTopic = detectCurrentTopic();
    let activeCatId = topicToCat.get(currentTopic) || 'chatgpt';
    let showArchive = ['geminiblackfriday', 'googleultra'].includes(currentTopic);
    let showRoadmap = false;

    const usedTopics = new Set();

    function makeConnector(kind = '') {
      const el = document.createElement('span');
      el.className = 'tc-connector' + (kind ? ` is-${kind}` : '');
      el.setAttribute('aria-hidden', 'true');
      el.innerHTML = FLOW_CONNECTOR_SVG;
      return el;
    }

    function makePrereqChip(info, kind) {
      const a = document.createElement('a');
      a.className = 'tc-prereq-chip' + (kind === 'related' ? ' is-related' : '');
      a.href = info.href || hrefMap.get(info.topic) || '#';
      a.dataset.tcJump = info.topic;
      a.innerHTML = `<span class="tc-prereq-badge">${info.badge}</span><span class="tc-prereq-text">${info.label}</span><span class="tc-prereq-arrow" aria-hidden="true">${JUMP_ARROW_SVG}</span>`;
      if (info.title) a.title = info.title;
      else if (kind === 'related') a.title = `关联教程：${info.label}`;
      else a.title = `建议先完成前置教程：${info.label}`;
      return a;
    }

    function wrapTile(topicId, { stepNum = null } = {}) {
      const tile = tileMap.get(topicId);
      if (!tile) return null;
      usedTopics.add(topicId);

      if (stepNum !== null && !tile.querySelector('.tc-step-dot')) {
        const dot = document.createElement('span');
        dot.className = 'tc-step-dot';
        dot.setAttribute('aria-hidden', 'true');
        dot.textContent = String(stepNum);
        tile.prepend(dot);
      }

      const tag = TOPIC_TAGS[topicId];
      if (tag && !tile.querySelector('.tc-tile-note')) {
        const note = document.createElement('span');
        note.className = 'tc-tile-note';
        note.textContent = tag;
        tile.append(note);
      }

      const node = document.createElement('span');
      node.className = 'tc-flow-node';
      node.append(tile);
      return node;
    }

    // Build top bar
    const bar = document.createElement('div');
    bar.className = 'tc-bar';

    const railWrap = document.createElement('div');
    railWrap.className = 'tc-cat-rail-wrap';
    const rail = document.createElement('div');
    rail.className = 'tc-cat-rail';
    rail.setAttribute('role', 'tablist');
    rail.setAttribute('aria-label', '教程六大分类');

    const glider = document.createElement('span');
    glider.className = 'tc-cat-glider';
    glider.setAttribute('aria-hidden', 'true');
    rail.append(glider);

    const tabButtons = new Map();
    const countEls = new Map();

    // Build panes inside clean light-paper stage
    const stage = document.createElement('div');
    stage.className = 'tc-track-stage';
    const panes = new Map();
    let archiveTray = null;

    CATEGORY_DEFS.forEach(cat => {
      const pane = document.createElement('div');
      pane.className = 'tc-pane';
      pane.id = `tc-pane-${cat.id}`;
      pane.setAttribute('role', 'tabpanel');
      pane.dataset.tcPane = cat.id;

      let baseCount = 0;

      if (cat.flow) {
        const primaryRow = document.createElement('div');
        primaryRow.className = 'tc-row tc-row-primary';

        if (cat.prereq && hrefMap.has(cat.prereq.topic)) {
          primaryRow.append(makePrereqChip(cat.prereq, 'prereq'));
          primaryRow.append(makeConnector('prereq'));
        }

        const presentFlow = cat.flow.filter(id => tileMap.has(id));
        presentFlow.forEach((id, idx) => {
          const node = wrapTile(id, { stepNum: presentFlow.length > 1 ? idx + 1 : null });
          if (node) {
            primaryRow.append(node);
            baseCount += 1;
            if (idx < presentFlow.length - 1) primaryRow.append(makeConnector());
          }
        });
        pane.append(primaryRow);
      }

      const hasExtra = !!(cat.extra && cat.extra.some(id => tileMap.has(id)));
      const hasHelpers = !!(cat.helperChips && cat.helperChips.some(c => hrefMap.has(c.topic)));
      if (hasExtra || hasHelpers) {
        const subRow = document.createElement('div');
        subRow.className = 'tc-row tc-row-sub';
        if (cat.subLabel) {
          const lbl = document.createElement('span');
          lbl.className = 'tc-row-tag';
          lbl.textContent = cat.subLabel;
          subRow.append(lbl);
        }
        if (hasExtra) {
          cat.extra.forEach(id => {
            const node = wrapTile(id);
            if (node) {
              subRow.append(node);
              baseCount += 1;
            }
          });
        }
        if (cat.related && hrefMap.has(cat.related.topic)) {
          subRow.append(makeConnector('related'));
          subRow.append(makePrereqChip(cat.related, 'related'));
        }
        if (hasHelpers) {
          cat.helperChips.forEach(c => {
            if (hrefMap.has(c.topic)) subRow.append(makePrereqChip(c, 'related'));
          });
        }
        pane.append(subRow);
      }

      if (cat.plain) {
        const plainRow = document.createElement('div');
        plainRow.className = 'tc-row tc-row-plain';
        cat.plain.forEach(item => {
          const node = wrapTile(item.topic);
          if (node) {
            plainRow.append(node);
            baseCount += 1;
          }
        });
        pane.append(plainRow);
      }

      if (cat.archive && cat.archive.some(id => tileMap.has(id))) {
        archiveTray = document.createElement('div');
        archiveTray.className = 'tc-archive-tray';
        archiveTray.hidden = !showArchive;
        const lbl = document.createElement('span');
        lbl.className = 'tc-row-tag is-archive';
        lbl.textContent = '历史归档';
        archiveTray.append(lbl);
        cat.archive.forEach(id => {
          const node = wrapTile(id);
          if (node) archiveTray.append(node);
        });
        pane.append(archiveTray);
      }

      // Create category tab button
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'tc-cat-tab';
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', pane.id);
      tab.dataset.tcCat = cat.id;

      const countNum = cat.id === 'gemini' && showArchive ? baseCount + (cat.archive?.length || 0) : baseCount;
      tab.innerHTML = `<span class="tc-cat-icon">${cat.icon}</span><span class="tc-cat-label">${cat.label}</span><span class="tc-cat-count">${countNum}</span>`;
      tabButtons.set(cat.id, tab);
      countEls.set(cat.id, { el: tab.querySelector('.tc-cat-count'), base: baseCount, archive: cat.archive?.length || 0 });
      rail.append(tab);
      panes.set(cat.id, pane);
      stage.append(pane);
    });

    // Safety net: append any unexpected future tile into "other"
    rawTiles.forEach(tile => {
      if (!usedTopics.has(tile.dataset.topic)) {
        const otherRow = panes.get('other')?.querySelector('.tc-row-plain') || panes.get('other');
        if (otherRow) {
          const node = document.createElement('span');
          node.className = 'tc-flow-node';
          node.append(tile);
          otherRow.append(node);
        }
      }
    });

    railWrap.append(rail);
    bar.append(railWrap);

    // Right actions: Elastic Toggle for Archive (shown in Gemini) + Elastic Toggle for Starter Roadmap
    const actions = document.createElement('div');
    actions.className = 'tc-bar-actions';

    const archiveToggle = createElasticToggle({
      label: '历史归档',
      iconSvg: ARCHIVE_ICON_SVG,
      checked: showArchive,
      ariaLabel: '显示或隐藏已结束与已失效的历史教程',
      onChange: on => {
        showArchive = on;
        if (archiveTray) archiveTray.hidden = !on;
        const c = countEls.get('gemini');
        if (c) c.el.textContent = String(on ? c.base + c.archive : c.base);
        requestAnimationFrame(() => moveGlider(activeCatId, true));
      },
    });
    archiveToggle.dataset.tcArchiveToggle = '';
    actions.append(archiveToggle);

    const roadmapWrap = document.createElement('div');
    roadmapWrap.className = 'tc-roadmap-wrap';
    roadmapWrap.setAttribute('aria-hidden', 'true');
    const roadmapInner = document.createElement('div');
    roadmapInner.className = 'tc-roadmap-inner';
    const roadmapCard = document.createElement('div');
    roadmapCard.className = 'tc-roadmap-card';
    roadmapCard.innerHTML = `
      <span class="tc-roadmap-sticker">第一次来看这里</span>
      <div class="tc-roadmap-head">
        <p class="tc-roadmap-title">按这几条路走，基本不会绕弯</p>
      </div>
      <div class="tc-roadmap-lanes"></div>
    `;
    const lanesBox = roadmapCard.querySelector('.tc-roadmap-lanes');
    const anyTopicInRoadmap = ROADMAP_LANES.some(l => l.nodes.some(n => n.topic === currentTopic));

    ROADMAP_LANES.forEach((lane, laneIdx) => {
      const laneEl = document.createElement('div');
      laneEl.className = 'tc-roadmap-lane';
      laneEl.dataset.lane = lane.id;

      const titleEl = document.createElement('div');
      titleEl.className = 'tc-roadmap-lane-title';
      titleEl.textContent = lane.title;

      const nodesEl = document.createElement('div');
      nodesEl.className = 'tc-roadmap-lane-nodes';
      lane.nodes.forEach((n, idx) => {
        const a = document.createElement('a');
        const isHighlighted = n.topic === currentTopic || (!anyTopicInRoadmap && laneIdx === 0 && idx === 0);
        a.className = 'tc-rm-node' + (isHighlighted ? ' is-current' : '');
        a.href = hrefMap.get(n.topic) || '#';
        a.dataset.tcRmTopic = n.topic;
        a.style.setProperty('--rm-tilt', `${n.tilt || 0}deg`);
        a.innerHTML = `<span class="tc-rm-num">${idx + 1}</span><span class="tc-rm-label">${n.label}</span>`;
        nodesEl.append(a);
        if (idx < lane.nodes.length - 1) {
          const sep = document.createElement('span');
          sep.className = 'tc-rm-sep';
          sep.setAttribute('aria-hidden', 'true');
          sep.innerHTML = RM_SEP_SVG;
          nodesEl.append(sep);
        }
      });
      laneEl.append(titleEl, nodesEl);
      lanesBox.append(laneEl);
    });
    roadmapInner.append(roadmapCard);
    roadmapWrap.append(roadmapInner);

    const roadmapToggle = createElasticToggle({
      label: '新手路线',
      iconSvg: MAP_ICON_SVG,
      checked: showRoadmap,
      ariaLabel: '展开或收起新手推荐学习路线图',
      onChange: on => {
        showRoadmap = on;
        roadmapWrap.classList.toggle('is-open', on);
        roadmapWrap.setAttribute('aria-hidden', String(!on));
      },
    });
    roadmapToggle.dataset.tcRoadmapToggle = '';
    actions.append(roadmapToggle);

    bar.append(actions);

    cabinet.replaceChildren(bar, stage, roadmapWrap);
    cabinet.classList.add('is-hub-ready');

    // Spring-gliding category tab pill
    const gliderX = new SpringValue(4, v => {
      glider.style.transform = `translate3d(${v.toFixed(1)}px, 0, 0)`;
    });
    const gliderW = new SpringValue(88, v => {
      glider.style.width = `${Math.max(40, v).toFixed(1)}px`;
    });

    function moveGlider(catId, animate = true) {
      const btn = tabButtons.get(catId);
      if (!btn) return;
      const targetX = btn.offsetLeft;
      const targetW = btn.offsetWidth;
      if (!animate || reducedMotion.matches) {
        gliderX.set(targetX);
        gliderW.set(targetW);
      } else {
        gliderX.animateTo(targetX, { stiffness: 280, damping: 24, precision: 0.25 });
        gliderW.animateTo(targetW, { stiffness: 280, damping: 24, precision: 0.25 });
      }
    }

    function syncCurrentDot() {
      const ownerCat = topicToCat.get(currentTopic);
      tabButtons.forEach((btn, id) => {
        const existing = btn.querySelector('.tc-cat-current-dot');
        if (id === ownerCat && id !== activeCatId) {
          if (!existing) {
            const dot = document.createElement('span');
            dot.className = 'tc-cat-current-dot';
            dot.title = '当前阅读教程所属分类';
            btn.append(dot);
          }
        } else if (existing) {
          existing.remove();
        }
      });
    }

    function selectCategory(catId, animate = true) {
      if (!panes.has(catId)) return;
      activeCatId = catId;
      cabinet.dataset.activeCat = catId;
      tabButtons.forEach((btn, id) => {
        const on = id === catId;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-selected', String(on));
      });
      panes.forEach((pane, id) => {
        pane.hidden = id !== catId;
      });
      archiveToggle.hidden = catId !== 'gemini';
      syncCurrentDot();
      moveGlider(catId, animate);
      // Scroll active tab into view cleanly on narrow rails
      const activeBtn = tabButtons.get(catId);
      if (activeBtn && rail.scrollWidth > rail.clientWidth) {
        const targetScroll = activeBtn.offsetLeft - (rail.clientWidth - activeBtn.offsetWidth) / 2;
        rail.scrollTo({ left: Math.max(0, targetScroll), behavior: animate && !reducedMotion.matches ? 'smooth' : 'instant' });
      }
    }

    tabButtons.forEach((btn, id) => {
      btn.addEventListener('click', () => selectCategory(id, true));
    });

    // Hovering a flow node illuminates both incoming and outgoing connectors
    stage.addEventListener('pointerover', e => {
      const node = e.target.closest('.tc-flow-node, .tc-prereq-chip');
      if (!node) return;
      node.previousElementSibling?.classList.contains('tc-connector') && node.previousElementSibling.classList.add('is-lit');
      node.nextElementSibling?.classList.contains('tc-connector') && node.nextElementSibling.classList.add('is-lit');
    });
    stage.addEventListener('pointerout', e => {
      const node = e.target.closest('.tc-flow-node, .tc-prereq-chip');
      if (!node) return;
      node.previousElementSibling?.classList.contains('tc-connector') && node.previousElementSibling.classList.remove('is-lit');
      node.nextElementSibling?.classList.contains('tc-connector') && node.nextElementSibling.classList.remove('is-lit');
    });

    // Watch for SPA updates to [aria-current] (e.g. tutorials.html guide scripts)
    const attrObs = new MutationObserver(() => {
      const next = detectCurrentTopic();
      if (next !== currentTopic) {
        currentTopic = next;
        const nextCat = topicToCat.get(currentTopic);
        if (['geminiblackfriday', 'googleultra'].includes(currentTopic) && !showArchive) {
          showArchive = true;
          archiveToggle._setElasticState?.(true, false);
          if (archiveTray) archiveTray.hidden = false;
        }
        roadmapCard.querySelectorAll('[data-tc-rm-topic]').forEach(el => {
          el.classList.toggle('is-current', el.dataset.tcRmTopic === currentTopic);
        });
        if (nextCat && nextCat !== activeCatId) selectCategory(nextCat, true);
        else syncCurrentDot();
      }
    });
    rawTiles.forEach(t => attrObs.observe(t, { attributes: true, attributeFilter: ['aria-current'] }));

    selectCategory(activeCatId, false);
    requestAnimationFrame(() => moveGlider(activeCatId, false));
    window.addEventListener('resize', () => moveGlider(activeCatId, false), { passive: true });
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => moveGlider(activeCatId, false));
    }

    // Horizontal drag-to-scroll on category rail & roadmap rails
    [rail, ...roadmapCard.querySelectorAll('.tc-roadmap-lane-nodes')].forEach(enableDragScroll);
  }

  function enableDragScroll(el) {
    if (!el) return;
    let isDown = false;
    let startX = 0;
    let startLeft = 0;
    let moved = false;

    el.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      if (el.scrollWidth <= el.clientWidth + 4) return;
      isDown = true;
      moved = false;
      startX = e.clientX;
      startLeft = el.scrollLeft;
    });
    window.addEventListener('pointermove', e => {
      if (!isDown) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 6) moved = true;
      if (moved) el.scrollLeft = startLeft - dx;
    }, { passive: true });
    window.addEventListener('pointerup', () => {
      if (isDown && moved) {
        const suppress = ev => { ev.preventDefault(); ev.stopPropagation(); };
        el.addEventListener('click', suppress, { capture: true, once: true });
        setTimeout(() => el.removeEventListener('click', suppress, { capture: true }), 40);
      }
      isDown = false;
    }, { passive: true });
  }

  /* ========================================================================
     3. 物理微动效集合 (Press Spring + Ripple + Like Burst + Checkbox + Magnetic)
     ======================================================================== */

  // 3.1 按压回弹 (Press & Spring Back: press=0.94 -> release k=260, c=12)
  const PRESS_SELECTOR = [
    '.button',
    '.primary-action',
    '.outline-button',
    '.credits-button',
    '.topic-tile',
    '.tc-cat-tab',
    '.tc-prereq-chip',
    '.tc-rm-node',
    '.request-filter-chip',
    '.request-sort-button',
    '.request-vote-btn',
    '.theme-toggle',
    '.hero-key',
    '.ga-method-card',
    '.ga-route-pill',
    '.route-choice',
    '.step-nav-button',
    '.nav-start',
    '.intro-share',
    '.pass-chip',
    '.ke-btn',
    '.sh-btn',
  ].join(',');

  const pressSprings = new WeakMap();
  let activePressedEl = null;

  function getPressSpring(el) {
    let sp = pressSprings.get(el);
    if (!sp) {
      el.setAttribute('data-ui-spring', '');
      sp = new SpringValue(1, v => {
        el.style.setProperty('--press-scale', v.toFixed(4));
      });
      pressSprings.set(el, sp);
    }
    return sp;
  }

  function releasePressed() {
    if (!activePressedEl) return;
    const el = activePressedEl;
    activePressedEl = null;
    el.classList.remove('is-pressing');
    const sp = getPressSpring(el);
    // Slight crisp overshoot back to 1.0 (stiffness 260, damping 12)
    sp.animateTo(1, { stiffness: 260, damping: 12, velocity: 0.4 });
  }

  // 3.2 波纹跟手 (Touch Ripple: click (x,y) center, 450ms to 2.4x width, alpha 0.28 -> 0)
  const RIPPLE_SELECTOR = [
    '.button',
    '.primary-action',
    '.outline-button',
    '.credits-button',
    '.topic-tile',
    '.tc-cat-tab',
    '.tc-prereq-chip',
    '.tc-rm-node',
    '.request-filter-chip',
    '.theme-toggle',
    '.hero-key',
    '.ga-method-card',
    '.ga-route-pill',
    '.route-choice',
    '.nav-start',
    '.intro-share',
    '.ke-btn',
    '.sh-btn',
  ].join(',');

  function spawnTouchRipple(el, clientX, clientY) {
    if (reducedMotion.matches) return;
    if (el.disabled || el.getAttribute('aria-disabled') === 'true') return;
    const rect = el.getBoundingClientRect();
    if (rect.width < 12 || rect.height < 12) return;

    if (!el.classList.contains('ui-ripple-host')) {
      el.classList.add('ui-ripple-host');
    }
    let layer = el.querySelector(':scope > .ui-ripple-layer');
    if (!layer) {
      layer = document.createElement('span');
      layer.className = 'ui-ripple-layer';
      layer.setAttribute('aria-hidden', 'true');
      el.prepend(layer);
    }

    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const diameter = Math.max(72, rect.width * 2.4);

    const wave = document.createElement('span');
    wave.className = 'ui-ripple';
    wave.style.left = `${x.toFixed(1)}px`;
    wave.style.top = `${y.toFixed(1)}px`;
    wave.style.width = `${diameter.toFixed(1)}px`;
    wave.style.height = `${diameter.toFixed(1)}px`;
    layer.append(wave);
    setTimeout(() => wave.remove(), 480);
  }

  function initPressAndRipple() {
    document.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      const pressEl = e.target.closest(PRESS_SELECTOR);
      if (pressEl && !pressEl.disabled && pressEl.getAttribute('aria-disabled') !== 'true') {
        activePressedEl = pressEl;
        pressEl.classList.add('is-pressing');
        if (!reducedMotion.matches) {
          getPressSpring(pressEl).animateTo(0.94, { stiffness: 520, damping: 28 });
        }
      }
      const rippleEl = e.target.closest(RIPPLE_SELECTOR);
      if (rippleEl) spawnTouchRipple(rippleEl, e.clientX, e.clientY);
    }, { passive: true });

    window.addEventListener('pointerup', releasePressed, { passive: true });
    window.addEventListener('pointercancel', releasePressed, { passive: true });
    window.addEventListener('blur', releasePressed, { passive: true });
  }

  // 3.3 三档主题滑块圆钮弹性拉伸联动 (scaleX 1.35 + k=200/c=14)
  function initThemeSliderElasticity() {
    let thumbSpring = null;
    let boundThumb = null;
    function pulseThemeThumb(el) {
      if (!el || reducedMotion.matches) return;
      if (boundThumb !== el) {
        boundThumb = el;
        thumbSpring = new SpringValue(1, v => {
          const sx = Math.max(0.84, Math.min(1.42, v));
          const sy = 1 - (sx - 1) * 0.25;
          el.style.setProperty('--ts-sx', sx.toFixed(3));
          el.style.setProperty('--ts-sy', sy.toFixed(3));
        });
      }
      thumbSpring.set(1.35);
      thumbSpring.animateTo(1, { stiffness: 200, damping: 14, velocity: -1.3, precision: 0.002 });
    }
    document.addEventListener('guide:theme-change', () => {
      pulseThemeThumb(document.querySelector('.theme-slider-pop .ts-thumb'));
    });
  }

  // 3.4 点赞反馈 (Like Burst: icon 1.3 spring k=300/c=10 + 8 radial dots + upward odometer +1)
  function playLikeBurstOnButton(btn, prevCount, nextCount) {
    if (!btn) return;
    const icon = btn.querySelector('svg, .icon');
    if (icon && !reducedMotion.matches) {
      const sp = new SpringValue(1.3, v => {
        icon.style.transform = `scale(${v.toFixed(3)})`;
      });
      sp.animateTo(1, { stiffness: 300, damping: 10, velocity: 2.2, precision: 0.002 });
      setTimeout(() => { if (icon.isConnected) icon.style.transform = ''; }, 900);
    }

    if (!reducedMotion.matches) {
      const host = document.createElement('span');
      host.className = 'ui-burst-host';
      host.setAttribute('aria-hidden', 'true');
      const theme = document.documentElement.dataset.theme;
      const colors = theme === 'mecha'
        ? ['#1553cc', '#e02438', '#ffd000', '#00c4ff']
        : ['#4840d4', '#f43f5e', '#f59e0b', '#10b981'];
      for (let i = 0; i < 8; i++) {
        const angle = (i * Math.PI * 2) / 8 - Math.PI / 8;
        const dist = 22 + (i % 2) * 8;
        const dot = document.createElement('span');
        dot.className = 'ui-burst-dot';
        dot.style.setProperty('--tx', `${(Math.cos(angle) * dist).toFixed(1)}px`);
        dot.style.setProperty('--ty', `${(Math.sin(angle) * dist).toFixed(1)}px`);
        dot.style.setProperty('--dot-color', colors[i % colors.length]);
        dot.style.setProperty('--dot-delay', `${(i % 2) * 28}ms`);
        host.append(dot);
      }
      btn.append(host);
      setTimeout(() => host.remove(), 620);
    }

    const countEl = btn.querySelector('[data-vote-count]');
    if (countEl && typeof prevCount === 'number' && typeof nextCount === 'number' && nextCount > prevCount && !reducedMotion.matches) {
      countEl.innerHTML = `<span class="ui-odo-wrap"><span class="ui-odo-old" aria-hidden="true">${prevCount}</span><span class="ui-odo-new">${nextCount}</span></span>`;
      setTimeout(() => {
        if (countEl.isConnected) countEl.textContent = String(nextCount);
      }, 380);
    }
  }

  function initLikeBurst() {
    document.addEventListener('guide:like-burst', e => {
      const { id, prevCount, nextCount } = e.detail || {};
      if (!id) return;
      requestAnimationFrame(() => {
        const cardBtn = document.querySelector(`[data-request-id="${id}"] .request-vote-btn.is-up`);
        if (cardBtn) playLikeBurstOnButton(cardBtn, prevCount, nextCount);
        const detailBtn = document.querySelector('#request-detail-dialog[open] .request-vote-btn.is-up');
        if (detailBtn) playLikeBurstOnButton(detailBtn, prevCount, nextCount);
      });
    });
  }

  // 3.5 复选框动画 (Animated Checkbox: 0.8 spring pop + 300ms SVG stroke + strikethrough gray)
  const CHECKBOX_SCOPE = [
    '.wizard-confirm',
    '.cl-complete label',
    '.cockpit-complete label',
    '.geminiproxy-complete label',
    '.grokbot-complete label',
    '.muse-complete label',
    '.migration-complete label',
    '.ip-confirm',
    '.guard-check',
    '.pp-checklist label',
    '.cs-checklist label',
  ].join(',');

  function enhanceCheckboxes(root = document) {
    root.querySelectorAll(CHECKBOX_SCOPE).forEach(label => {
      if (label.classList.contains('ui-cb-enhanced')) return;
      const input = label.querySelector('input[type="checkbox"]');
      if (!input) return;

      label.classList.add('ui-cb-enhanced');
      const box = document.createElement('span');
      box.className = 'ui-cb-box';
      box.setAttribute('aria-hidden', 'true');
      box.innerHTML = '<svg class="ui-cb-svg" viewBox="0 0 24 24"><path class="ui-cb-check" d="M4.5 12.5 9.5 17.5 19.5 6.5"/></svg>';
      input.after(box);

      // Wrap label text span for smooth animated strikethrough & gray-out
      const span = label.querySelector('span:not(.ui-cb-box)');
      if (span) {
        span.classList.add('ui-cb-text');
      }

      const scaleSpring = new SpringValue(1, v => {
        box.style.setProperty('--cb-scale', v.toFixed(3));
      });

      const sync = animate => {
        const checked = input.checked;
        label.classList.toggle('is-checked', checked);
        if (animate && !reducedMotion.matches) {
          scaleSpring.set(checked ? 0.8 : 0.9);
          scaleSpring.animateTo(1, { stiffness: 300, damping: 13, velocity: checked ? 1.8 : 0.6, precision: 0.002 });
        }
      };

      sync(false);
      input.addEventListener('change', () => sync(true));
    });
  }

  function initAnimatedCheckboxes() {
    enhanceCheckboxes(document);
    let queued = false;
    const obs = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        enhanceCheckboxes(document);
      });
    });
    const targets = document.querySelectorAll('#reading-content, #step-panel, #main, main');
    targets.forEach(t => obs.observe(t, { childList: true, subtree: true }));
  }

  // 3.6 磁吸按钮 (Magnetic Button: 120px proximity, 0.35 strength, k=150/c=15 return)
  const MAGNETIC_SELECTOR = [
    '.hero .primary-action',
    '.hero .hero-key',
    '.requests-publish-btn',
    '.nav-start',
    '.about-card .button.primary',
    '#credits-next',
  ].join(',');

  function initMagneticButtons() {
    if (!finePointer.matches || reducedMotion.matches) return;
    const radius = 120;
    const strength = 0.35;
    const tracked = new Map();

    function scan() {
      document.querySelectorAll(MAGNETIC_SELECTOR).forEach(el => {
        if (tracked.has(el)) return;
        el.setAttribute('data-ui-spring', '');
        const sx = new SpringValue(0, v => el.style.setProperty('--mag-x', `${v.toFixed(2)}px`));
        const sy = new SpringValue(0, v => el.style.setProperty('--mag-y', `${v.toFixed(2)}px`));
        tracked.set(el, { sx, sy, engaged: false });
      });
    }
    scan();

    window.addEventListener('pointermove', e => {
      if (reducedMotion.matches || e.pointerType !== 'mouse') return;
      tracked.forEach((st, el) => {
        if (!el.isConnected || el.hidden || el.disabled || el.offsetParent === null) {
          if (st.engaged) {
            st.engaged = false;
            st.sx.animateTo(0, { stiffness: 150, damping: 15, precision: 0.08 });
            st.sy.animateTo(0, { stiffness: 150, damping: 15, precision: 0.08 });
          }
          return;
        }
        const rect = el.getBoundingClientRect();
        // Distance to button bounding box perimeter
        const dxEdge = Math.max(rect.left - e.clientX, 0, e.clientX - rect.right);
        const dyEdge = Math.max(rect.top - e.clientY, 0, e.clientY - rect.bottom);
        const dist = Math.hypot(dxEdge, dyEdge);

        if (dist <= radius) {
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const falloff = 1 - (dist / radius) * 0.45;
          const tx = Math.max(-24, Math.min(24, (e.clientX - cx) * strength * falloff));
          const ty = Math.max(-14, Math.min(14, (e.clientY - cy) * strength * falloff));
          st.engaged = true;
          st.sx.animateTo(tx, { stiffness: 220, damping: 20, precision: 0.08 });
          st.sy.animateTo(ty, { stiffness: 220, damping: 20, precision: 0.08 });
        } else if (st.engaged) {
          st.engaged = false;
          st.sx.animateTo(0, { stiffness: 150, damping: 15, precision: 0.08 });
          st.sy.animateTo(0, { stiffness: 150, damping: 15, precision: 0.08 });
        }
      });
    }, { passive: true });

    window.addEventListener('pointerleave', () => {
      tracked.forEach(st => {
        if (!st.engaged) return;
        st.engaged = false;
        st.sx.animateTo(0, { stiffness: 150, damping: 15, precision: 0.08 });
        st.sy.animateTo(0, { stiffness: 150, damping: 15, precision: 0.08 });
      });
    }, { passive: true });
  }

  /* ========================================================================
     4. 全站滚动动效编排 (Scroll Reveal + Scroll-Linked + Parallax + Sticky)
     ======================================================================== */
  function initScrollChoreography() {
    // 4.1 吸顶导航微投影状态 + 教程页顶部 2.5px 滚动联动阅读进度条
    const stickyHeader = document.querySelector('.tutorial-header, .support-header');
    let progressFill = null;
    if (document.querySelector('.tutorial-wrap, .credits-guide, .ip-wrap')) {
      const bar = document.createElement('div');
      bar.className = 'ui-read-progress';
      bar.setAttribute('aria-hidden', 'true');
      bar.innerHTML = '<div class="ui-read-progress-fill"></div>';
      document.body.append(bar);
      progressFill = bar.firstElementChild;
    }

    // 4.2 首页多层视差滚动 (Parallax Scroll on floating AI brand cards)
    const heroSection = document.querySelector('.hero');
    const floatCards = heroSection
      ? [...heroSection.querySelectorAll('.float-gpt, .float-claude, .float-gemini, .float-grok, .float-muse, .float-ollama')]
      : [];
    const parallaxDepths = [-0.14, -0.22, -0.18, -0.26, -0.15, -0.24];
    let parallaxRaf = 0;

    function updateScrollFX() {
      parallaxRaf = 0;
      const y = window.scrollY || 0;

      if (stickyHeader) {
        stickyHeader.classList.toggle('is-stuck', y > 12);
      }

      if (progressFill) {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const ratio = Math.max(0, Math.min(1, y / max));
        progressFill.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }

      if (floatCards.length && !reducedMotion.matches) {
        const clampedY = Math.min(y, 900);
        floatCards.forEach((card, idx) => {
          const depth = parallaxDepths[idx % parallaxDepths.length];
          card.style.translate = `0px ${(clampedY * depth).toFixed(1)}px`;
        });
      }
    }

    window.addEventListener('scroll', () => {
      if (!parallaxRaf) parallaxRaf = requestAnimationFrame(updateScrollFX);
    }, { passive: true });
    updateScrollFX();

    // 4.3 滚动触发错峰入场 (Scroll Reveal via IntersectionObserver)
    if (reducedMotion.matches || !('IntersectionObserver' in window)) return;

    const revealSelector = [
      '.evidence-grid .record-card',
      '.group-card',
      '.faq-list details',
      '.cl-research-list article',
      '.pass-section > *',
      '.answer-section .chat-static-card',
    ].join(',');

    const candidates = [...document.querySelectorAll(revealSelector)].filter(el => {
      const rect = el.getBoundingClientRect();
      return rect.top > window.innerHeight * 0.94;
    });

    if (!candidates.length) return;
    document.documentElement.classList.add('ui-reveal-ready');

    const io = new IntersectionObserver(entries => {
      let batchIdx = 0;
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.style.setProperty('--rev-delay', `${Math.min(batchIdx, 4) * 55}ms`);
        el.classList.add('is-shown');
        io.unobserve(el);
        batchIdx += 1;
      });
    }, { rootMargin: '0px 0px 90px 0px', threshold: 0.02 });

    candidates.forEach(el => {
      el.setAttribute('data-ui-reveal', '');
      io.observe(el);
    });

    window.addEventListener('beforeprint', () => {
      candidates.forEach(el => el.classList.add('is-shown'));
    });
  }

  /* ========================================================================
     5. 初始化入口
     ======================================================================== */
  function boot() {
    initTutorialHub();
    initPressAndRipple();
    initThemeSliderElasticity();
    initLikeBurst();
    initAnimatedCheckboxes();
    initMagneticButtons();
    initScrollChoreography();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
