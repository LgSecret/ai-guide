/* Claude Overview & Risk-Control Architecture Route (replaces legacy Claude 使用 guide). */
(() => {
  'use strict';
  if (new URLSearchParams(location.search).get('guide') !== 'claude') return;
  const $ = s => document.querySelector(s);
  const key = 'claude-overview-v2';
  const arrow = '<svg class="icon" aria-hidden="true"><use href="#t-arrow"/></svg>';

  const steps = [
    {
      id: 'risk',
      label: '风控原理与 5 大诱因',
      title: '为什么总被封？先看懂风控交叉判定原理',
      goal: '6 月 Claude 风控收紧后，单靠“换个美国节点”早已不够。下面这张科学简图浓缩了 9 个测试号（封禁 4 个）踩出的 5 条核心触发路径。',
      check: '我已了解 IP 漂移、隐性泄露、本地残留、跨端分裂与支付实名这 5 条风控路径。'
    },
    {
      id: 'architecture',
      label: '四层防护工程架构',
      title: '本体系核心原理：四层纵深防护简图',
      goal: '汇总「家宽 IP 配置」、站主开源的「claude-windows-privacy-guard」固定 IP 断网保护，以及「FlClash + Google Play + 护照 KYC」跨端订阅逻辑。',
      check: '我已理解四层防护如何把网络、进程、支付与证件风控拆开隔离。'
    },
    {
      id: 'evidence',
      label: '实测前后对照证据',
      title: '不是纸上谈兵：配置前后的真实环境实测对照',
      goal: '以下均为站主在 Windows 本机实测的真实检测结果，直观展示部署固定 IP 与断网保护前后的隐性泄露消除效果。',
      check: '我已了解如何客观查看 DNS、WebRTC 与实时监控面板的验收依据。'
    },
    {
      id: 'roadmap',
      label: '完整通关执行顺序',
      title: '按这条顺序操作，基本不会绕弯',
      goal: '把原理对应到具体执行页面：先搭好干净固定环境养号 3–5 天，再用手机同家宽走 Google Play 订阅，遇到 KYC 用中国普通护照兜底。',
      check: '我已记清整套 Claude 系列教程的先后顺序，准备按步实操。'
    }
  ];

  let state = { current: 'risk', checks: {}, done: [] };
  let storageOK = true;
  try {
    const old = JSON.parse(localStorage.getItem(key));
    if (old && typeof old === 'object') {
      if (steps.some(s => s.id === old.current)) state.current = old.current;
      state.done = Array.isArray(old.done) ? old.done.filter(id => steps.some(s => s.id === id)) : [];
      if (old.checks && typeof old.checks === 'object') {
        for (const step of steps) state.checks[step.id] = old.checks[step.id] === true;
      }
    }
  } catch { storageOK = false; }

  const params = new URLSearchParams(location.search);
  const requested = params.get('step');
  const legacyMap = {
    start: 'risk',
    network: 'architecture',
    account: 'architecture',
    billing: 'roadmap',
    verification: 'roadmap',
    daily: 'evidence'
  };
  if (steps.some(s => s.id === requested)) state.current = requested;
  else if (legacyMap[requested]) state.current = legacyMap[requested];

  function save() {
    try { localStorage.setItem(key, JSON.stringify(state)); } catch { storageOK = false; }
    const el = $('#cl-storage');
    if (el) el.textContent = storageOK ? '阅读进度自动保存在此浏览器' : '此浏览器暂不能保存进度，可复制本步链接。';
  }
  function share() { return new URL(`tutorials.html?guide=claude&step=${state.current}`, location.href).href; }
  function syncURL() { try { history.replaceState(null, '', share()); } catch {} }

  const figures = {
    before: {
      src: 'assets/claude-network/overview-before-5704a90c80c6.png.webp',
      w: 1509,
      h: 1200,
      title: '修改前：2 个高风险问题（隐性泄露）',
      caption: '仅挂普通代理时，实测暴露 25 个国内 DNS 解析器与 WebRTC 真实 CN IP，中文环境特征达 57 / 100，时区与出口地区冲突。'
    },
    after: {
      src: 'assets/claude-network/overview-after-7c6db9b0fcfa.png.webp',
      w: 1620,
      h: 1035,
      title: '修改后：高风险问题清零',
      caption: '部署固定 IP 保护与独立浏览器后，DNS 变为美国远程解析（0 泄露），WebRTC 不再暴露本机地址，中文环境特征降至 23 / 100。'
    },
    panel: {
      src: 'assets/claude-network/panel-monitoring-8b03463b5f38.png.webp',
      w: 1485,
      h: 1109,
      title: 'Claude 运行环境面板实时监控示例',
      caption: '开源项目内置的 detector 实时面板每秒巡检桌面与专用网页双出口、WFP 规则核验、DNS 定向、WebRTC 策略及语言时区状态。'
    }
  };

  function figure(id, cls = '') {
    const f = figures[id];
    return `<figure class="cl-figure ${cls}"><button type="button" class="cl-zoom" data-figure="${id}" aria-label="放大：${f.title}"><img ${window.GuideImages.attrs(f.src)} width="${f.w}" height="${f.h}" alt="${f.title}" loading="lazy" decoding="async"><span>点击放大查看实测原图</span></button><figcaption><strong>${f.title}</strong>${f.caption}</figcaption></figure>`;
  }

  // Scientific Schematic 1: 5-Vector Risk Convergence Diagram (Theme-Adaptive Inline SVG)
  const SVG_RISK_DIAGRAM = `<figure class="cl-diagram-card">
    <div class="cl-diagram-head">
      <strong>Claude 多维风控信号交叉判定简图</strong>
      <span class="cl-diagram-badge">FIG 01 · RISK VECTORS</span>
    </div>
    <div class="cl-diagram-svg-wrap">
      <svg viewBox="0 0 820 344" role="img" aria-label="Claude 多维风控信号交叉判定简图：5 类常见环境与支付异常信号汇聚到风控引擎，导致支付失败、KYC 验证或封禁">
        <defs>
          <marker id="ov-arr-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--ov-ink)"/>
          </marker>
          <marker id="ov-arr-coral" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--ov-coral)"/>
          </marker>
        </defs>

        <!-- Column Headers -->
        <text x="14" y="22" font-size="11.5" font-weight="700" fill="var(--ov-muted)">常见 5 类异常信号源</text>
        <text x="410" y="22" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ov-muted)">平台侧交叉核验</text>
        <text x="698" y="22" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ov-muted)">典型拦截结果</text>

        <!-- Left 5 Risk Source Boxes -->
        <g stroke="var(--ov-ink)" stroke-width="1.5">
          <rect x="14" y="36" width="248" height="48" rx="12" fill="var(--ov-cream)"/>
          <rect x="14" y="96" width="248" height="48" rx="12" fill="var(--ov-cream)"/>
          <rect x="14" y="156" width="248" height="48" rx="12" fill="var(--ov-cream)"/>
          <rect x="14" y="216" width="248" height="48" rx="12" fill="var(--ov-cream)"/>
          <rect x="14" y="276" width="248" height="48" rx="12" fill="var(--ov-cream)"/>
        </g>

        <!-- Number Circles on Left Boxes -->
        <g stroke="var(--ov-ink)" stroke-width="1.5" fill="var(--ov-lavender)">
          <circle cx="36" cy="60" r="11"/><circle cx="36" cy="120" r="11"/><circle cx="36" cy="180" r="11"/><circle cx="36" cy="240" r="11"/><circle cx="36" cy="300" r="11"/>
        </g>
        <g font-size="11" font-weight="800" fill="var(--ov-ink)" text-anchor="middle">
          <text x="36" y="64">1</text><text x="36" y="124">2</text><text x="36" y="184">3</text><text x="36" y="244">4</text><text x="36" y="304">5</text>
        </g>
        <g font-size="12.5" font-weight="700" fill="var(--ov-ink)">
          <text x="56" y="57">出口 IP 漂移 / 共享机房段</text>
          <text x="56" y="117">DNS 与 WebRTC 隐性泄露</text>
          <text x="56" y="177">本地残留与多号串号</text>
          <text x="56" y="237">手机登录与收信 IP 分裂</text>
          <text x="56" y="297">电脑链式代理直连 Stripe</text>
        </g>
        <g font-size="10.8" fill="var(--ov-muted)">
          <text x="56" y="74">切节点或断网瞬间回退国内直连</text>
          <text x="56" y="134">HTTP 显示美国，底层暴露 CN 解析/UDP</text>
          <text x="56" y="194">.claude / OAuth / Cookie / 凭据混用</text>
          <text x="56" y="254">验证邮件在另一条 IP 环境下打开</text>
          <text x="56" y="314">Radar 拦截付款表单或虚拟卡拒付</text>
        </g>

        <!-- Dashed Convergence Lines Left -> Center -->
        <g fill="none" stroke="var(--ov-ink)" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#ov-arr-ink)" opacity="0.72">
          <path d="M 262 60 C 300 60, 296 142, 326 150"/>
          <path d="M 262 120 C 296 120, 300 162, 326 165"/>
          <path d="M 262 180 L 326 180"/>
          <path d="M 262 240 C 296 240, 300 198, 326 195"/>
          <path d="M 262 300 C 300 300, 296 218, 326 210"/>
        </g>

        <!-- Center Risk Engine Block -->
        <rect x="332" y="106" width="160" height="148" rx="18" fill="var(--ov-lavender)" stroke="var(--ov-ink)" stroke-width="1.8"/>
        <rect x="352" y="120" width="120" height="24" rx="12" fill="var(--ov-butter)" stroke="var(--ov-ink)" stroke-width="1.3"/>
        <text x="412" y="136" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ov-butter-ink)">多维风控交叉判定</text>
        <g font-size="12" font-weight="700" fill="var(--ov-ink)" text-anchor="middle">
          <text x="412" y="168">Anthropic 反滥用</text>
          <text x="412" y="190">× Stripe Radar</text>
          <text x="412" y="212">× Persona KYC</text>
        </g>
        <text x="412" y="238" text-anchor="middle" font-size="10.5" fill="var(--ov-muted)">任一维度冲突即抬高风险分</text>

        <!-- Arrows Center -> Right Outcomes -->
        <g fill="none" stroke="var(--ov-coral)" stroke-width="1.7" marker-end="url(#ov-arr-coral)">
          <path d="M 492 152 C 534 152, 540 84, 578 84"/>
          <path d="M 492 180 L 578 180"/>
          <path d="M 492 208 C 534 208, 540 276, 578 276"/>
        </g>

        <!-- Right 3 Outcome Cards -->
        <rect x="586" y="52" width="220" height="64" rx="14" fill="var(--ov-cream)" stroke="var(--ov-ink)" stroke-width="1.5"/>
        <text x="602" y="78" font-size="13" font-weight="780" fill="var(--ov-ink)">付款表单加载失败 / 拒付</text>
        <text x="602" y="99" font-size="11" fill="var(--ov-muted)">Failed to load payment form</text>

        <rect x="586" y="148" width="220" height="64" rx="14" fill="var(--ov-butter)" stroke="var(--ov-ink)" stroke-width="1.5"/>
        <text x="602" y="174" font-size="13" font-weight="780" fill="var(--ov-butter-ink)">触发 Persona 身份核验</text>
        <text x="602" y="195" font-size="11" fill="var(--ov-butter-ink)" opacity="0.82">需实体护照原件 + 活体自拍</text>

        <rect x="586" y="244" width="220" height="64" rx="14" fill="var(--ov-coral-bg)" stroke="var(--ov-coral)" stroke-width="1.7"/>
        <text x="602" y="270" font-size="13" font-weight="780" fill="var(--ov-coral)">账号受限或直接封禁</text>
        <text x="602" y="291" font-size="11" fill="var(--ov-coral)" opacity="0.88">登录/订阅后数分钟至数日内触发</text>
      </svg>
    </div>
    <figcaption>核心规律：风控并不是只看“IP 在不在美国”，而是把 <strong>IP 稳定性、底层网络泄露、会话残留、跨端一致性、支付收单与证件核验</strong> 串联交叉校验。</figcaption>
  </figure>`;

  // Scientific Schematic 2: 4-Layer Defense-in-Depth Architecture Diagram
  const SVG_ARCH_DIAGRAM = `<figure class="cl-diagram-card">
    <div class="cl-diagram-head">
      <strong>本体系「四层纵深防护」工程原理简图</strong>
      <span class="cl-diagram-badge">FIG 02 · 4-LAYER SYSTEM</span>
    </div>
    <div class="cl-diagram-svg-wrap">
      <svg viewBox="0 0 820 432" role="img" aria-label="本体系四层纵深防护工程原理简图：第一层家宽净源，第二层 Windows WFP 与独立浏览器 Fail-Closed 隔离，第三层手机 FlClash 同 IP 走 Google Play 订阅，第四层中国普通护照 KYC 兜底">
        <defs>
          <marker id="ov-arr-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--ov-ink)"/>
          </marker>
          <marker id="ov-arr-mint" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--ov-mint)"/>
          </marker>
          <marker id="ov-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--ov-coral)"/>
          </marker>
        </defs>

        <!-- Layer 1: Residential Proxy Chain -->
        <rect x="14" y="14" width="792" height="74" rx="14" fill="var(--ov-cream)" stroke="var(--ov-ink)" stroke-width="1.5"/>
        <rect x="26" y="26" width="114" height="24" rx="12" fill="var(--ov-butter)" stroke="var(--ov-ink)" stroke-width="1.3"/>
        <text x="83" y="42" text-anchor="middle" font-size="11.2" font-weight="800" fill="var(--ov-butter-ink)">L1 · 网络净源层</text>
        <text x="28" y="70" font-size="11" fill="var(--ov-muted)">家宽 IP 配置</text>

        <rect x="156" y="28" width="148" height="46" rx="10" fill="var(--ov-paper)" stroke="var(--ov-ink)" stroke-width="1.4"/>
        <text x="230" y="48" text-anchor="middle" font-size="12.2" font-weight="750" fill="var(--ov-ink)">机场入口节点</text>
        <text x="230" y="64" text-anchor="middle" font-size="10.5" fill="var(--ov-muted)">仅作中转，可按需更换</text>

        <line x1="306" y1="51" x2="390" y2="51" stroke="var(--ov-ink)" stroke-width="1.6" stroke-dasharray="5 3" marker-end="url(#ov-arr-a)"/>
        <text x="348" y="42" text-anchor="middle" font-size="10" font-weight="700" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" fill="var(--ov-muted)">dialer-proxy</text>

        <rect x="398" y="28" width="204" height="46" rx="10" fill="var(--ov-lavender)" stroke="var(--ov-ink)" stroke-width="1.5"/>
        <text x="500" y="48" text-anchor="middle" font-size="12.2" font-weight="780" fill="var(--ov-ink)">固定静态住宅 SOCKS5 出口</text>
        <text x="500" y="64" text-anchor="middle" font-size="10.5" fill="var(--ov-muted)">唯一恒定公网 IPv4（如原生住宅）</text>

        <line x1="602" y1="51" x2="634" y2="51" stroke="var(--ov-ink)" stroke-width="1.6" marker-end="url(#ov-arr-a)"/>

        <rect x="642" y="28" width="150" height="46" rx="10" fill="var(--ov-paper)" stroke="var(--ov-ink)" stroke-width="1.4"/>
        <text x="717" y="48" text-anchor="middle" font-size="12" font-weight="750" fill="var(--ov-ink)">交叉纯净度筛查</text>
        <text x="717" y="64" text-anchor="middle" font-size="10.5" fill="var(--ov-muted)">IPSuper + IPPure 复核</text>

        <!-- Layer 2: Windows Privacy Guard (Fail-Closed) -->
        <rect x="14" y="102" width="792" height="140" rx="14" fill="var(--ov-lavender)" stroke="var(--ov-ink)" stroke-width="1.6"/>
        <rect x="26" y="114" width="144" height="24" rx="12" fill="var(--ov-butter)" stroke="var(--ov-ink)" stroke-width="1.3"/>
        <text x="98" y="130" text-anchor="middle" font-size="11.2" font-weight="800" fill="var(--ov-butter-ink)">L2 · Windows 硬隔离层</text>
        <text x="28" y="156" font-size="11" font-weight="700" fill="var(--ov-ink)">claude-windows-</text>
        <text x="28" y="171" font-size="11" font-weight="700" fill="var(--ov-ink)">privacy-guard</text>
        <text x="28" y="191" font-size="10.3" fill="var(--ov-muted)">① 清 .claude / Cookie</text>
        <text x="28" y="206" font-size="10.3" fill="var(--ov-muted)">② 精确 IPv4 白名单</text>
        <text x="28" y="221" font-size="10.3" fill="var(--ov-muted)">③ detector 每秒巡检</text>

        <!-- Dual Client Tracks -->
        <rect x="184" y="116" width="184" height="50" rx="10" fill="var(--ov-paper)" stroke="var(--ov-ink)" stroke-width="1.4"/>
        <text x="276" y="136" text-anchor="middle" font-size="12" font-weight="760" fill="var(--ov-ink)">桌面端 Claude 安全入口</text>
        <text x="276" y="153" text-anchor="middle" font-size="10.3" fill="var(--ov-muted)">WFP 进程级规则绑定网关</text>

        <rect x="184" y="178" width="184" height="50" rx="10" fill="var(--ov-paper)" stroke="var(--ov-ink)" stroke-width="1.4"/>
        <text x="276" y="198" text-anchor="middle" font-size="12" font-weight="760" fill="var(--ov-ink)">Brave / Edge 独立隐私环境</text>
        <text x="276" y="215" text-anchor="middle" font-size="10.3" fill="var(--ov-muted)">无调试 + 堵 WebRTC + 远程 DNS</text>

        <line x1="368" y1="141" x2="404" y2="164" stroke="var(--ov-ink)" stroke-width="1.5" marker-end="url(#ov-arr-a)"/>
        <line x1="368" y1="203" x2="404" y2="180" stroke="var(--ov-ink)" stroke-width="1.5" marker-end="url(#ov-arr-a)"/>

        <!-- Fail-Closed Gateway -->
        <rect x="412" y="132" width="166" height="80" rx="12" fill="var(--ov-paper)" stroke="var(--ov-ink)" stroke-width="1.8"/>
        <text x="495" y="158" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ov-ink)">Fail-Closed 网关</text>
        <text x="495" y="177" text-anchor="middle" font-size="10.6" fill="var(--ov-muted)">只放行指定公网 IPv4</text>
        <text x="495" y="195" text-anchor="middle" font-size="10.6" fill="var(--ov-muted)">持续探活与规则校验</text>

        <!-- Allow vs Block Branches -->
        <line x1="578" y1="154" x2="622" y2="142" stroke="var(--ov-mint)" stroke-width="1.7" marker-end="url(#ov-arr-mint)"/>
        <line x1="578" y1="190" x2="622" y2="202" stroke="var(--ov-coral)" stroke-width="1.7" marker-end="url(#ov-arr-red)"/>

        <rect x="630" y="118" width="162" height="46" rx="10" fill="var(--ov-mint-bg)" stroke="var(--ov-mint)" stroke-width="1.5"/>
        <text x="711" y="138" text-anchor="middle" font-size="12" font-weight="780" fill="var(--ov-mint)">✓ IP 精确匹配</text>
        <text x="711" y="154" text-anchor="middle" font-size="10.3" fill="var(--ov-mint)">允许访问 · 养号 3–5 天</text>

        <rect x="630" y="180" width="162" height="48" rx="10" fill="var(--ov-coral-bg)" stroke="var(--ov-coral)" stroke-width="1.5"/>
        <text x="711" y="200" text-anchor="middle" font-size="12" font-weight="780" fill="var(--ov-coral)">✕ 漂移 / 断连 / 异常</text>
        <text x="711" y="216" text-anchor="middle" font-size="10.3" fill="var(--ov-coral)">立刻断网阻断 · 绝不直连</text>

        <!-- Layer 3: Cross-Device Same-IP Subscription -->
        <rect x="14" y="256" width="792" height="76" rx="14" fill="var(--ov-cream)" stroke="var(--ov-ink)" stroke-width="1.5"/>
        <rect x="26" y="268" width="136" height="24" rx="12" fill="var(--ov-butter)" stroke="var(--ov-ink)" stroke-width="1.3"/>
        <text x="94" y="284" text-anchor="middle" font-size="11.2" font-weight="800" fill="var(--ov-butter-ink)">L3 · 同 IP 订阅层</text>
        <text x="28" y="313" font-size="11" fill="var(--ov-muted)">绕开电脑端 Stripe 拦截</text>

        <rect x="184" y="270" width="174" height="48" rx="10" fill="var(--ov-paper)" stroke="var(--ov-ink)" stroke-width="1.4"/>
        <text x="271" y="290" text-anchor="middle" font-size="12" font-weight="760" fill="var(--ov-ink)">手机 FlClash 导入 YAML</text>
        <text x="271" y="306" text-anchor="middle" font-size="10.3" fill="var(--ov-muted)">复用电脑同一条家宽出口</text>

        <line x1="358" y1="294" x2="394" y2="294" stroke="var(--ov-ink)" stroke-width="1.6" marker-end="url(#ov-arr-a)"/>

        <rect x="402" y="270" width="184" height="48" rx="10" fill="var(--ov-paper)" stroke="var(--ov-ink)" stroke-width="1.4"/>
        <text x="494" y="290" text-anchor="middle" font-size="12" font-weight="760" fill="var(--ov-ink)">隔离浏览器收验证邮件</text>
        <text x="494" y="306" text-anchor="middle" font-size="10.3" fill="var(--ov-muted)">收信与登录双端 IP 一致</text>

        <line x1="586" y1="294" x2="622" y2="294" stroke="var(--ov-ink)" stroke-width="1.6" marker-end="url(#ov-arr-a)"/>

        <rect x="630" y="270" width="162" height="48" rx="10" fill="var(--ov-butter)" stroke="var(--ov-ink)" stroke-width="1.5"/>
        <text x="711" y="290" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ov-butter-ink)">Google Play 美区免税</text>
        <text x="711" y="306" text-anchor="middle" font-size="10.3" fill="var(--ov-butter-ink)" opacity="0.85">Google Payments 接管收单</text>

        <!-- Layer 4: Real Passport KYC -->
        <rect x="14" y="346" width="792" height="72" rx="14" fill="var(--ov-cream)" stroke="var(--ov-ink)" stroke-width="1.5"/>
        <rect x="26" y="358" width="136" height="24" rx="12" fill="var(--ov-butter)" stroke="var(--ov-ink)" stroke-width="1.3"/>
        <text x="94" y="374" text-anchor="middle" font-size="11.2" font-weight="800" fill="var(--ov-butter-ink)">L4 · 合规兜底层</text>
        <text x="28" y="402" font-size="11" fill="var(--ov-muted)">应对例行 Persona 核验</text>

        <rect x="184" y="359" width="174" height="46" rx="10" fill="var(--ov-paper)" stroke="var(--ov-ink)" stroke-width="1.4"/>
        <text x="271" y="379" text-anchor="middle" font-size="12" font-weight="760" fill="var(--ov-ink)">中国普通护照原件</text>
        <text x="271" y="395" text-anchor="middle" font-size="10.3" fill="var(--ov-muted)">全国通办 120 元 · 10 年有效</text>

        <line x1="358" y1="382" x2="394" y2="382" stroke="var(--ov-ink)" stroke-width="1.6" marker-end="url(#ov-arr-a)"/>

        <rect x="402" y="359" width="184" height="46" rx="10" fill="var(--ov-paper)" stroke="var(--ov-ink)" stroke-width="1.4"/>
        <text x="494" y="379" text-anchor="middle" font-size="12" font-weight="760" fill="var(--ov-ink)">Persona 选 China + 实拍</text>
        <text x="494" y="395" text-anchor="middle" font-size="10.3" fill="var(--ov-muted)">平铺清晰 + 摘眼镜活体识别</text>

        <line x1="586" y1="382" x2="622" y2="382" stroke="var(--ov-mint)" stroke-width="1.7" marker-end="url(#ov-arr-mint)"/>

        <rect x="630" y="359" width="162" height="46" rx="10" fill="var(--ov-mint-bg)" stroke="var(--ov-mint)" stroke-width="1.5"/>
        <text x="711" y="379" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ov-mint)">长期稳定使用</text>
        <text x="711" y="395" text-anchor="middle" font-size="10.3" fill="var(--ov-mint)">始终从安全入口启动 Claude</text>
      </svg>
    </div>
    <figcaption>核心设计哲学：每一层只解决一类确定的风险——<strong>L1 固定干净出口 → L2 进程与浏览器断网防漏 → L3 同 IP 换道 Google Play 扣款 → L4 本人实体护照合规兜底</strong>。</figcaption>
  </figure>`;

  function content(id) {
    if (id === 'risk') {
      return `${SVG_RISK_DIAGRAM}
      <div class="cl-vector-grid">
        <article class="cl-vector-card">
          <h3><span class="cl-num-pill">1</span>出口 IP 漂移与高风险 ASN</h3>
          <p>普通机场节点多人共用、IP 频繁跳变；一旦代理断开或切换节点，Claude 后台进程会自动回退国内直连，瞬间留下跨区异常记录。</p>
        </article>
        <article class="cl-vector-card">
          <h3><span class="cl-num-pill">2</span>DNS &amp; WebRTC 隐性泄露</h3>
          <p>浏览器代理看似连上了美国，但底层常常同时命中 <strong>25 个国内 DNS 解析器</strong>，并通过 WebRTC 非代理 UDP 通道把真实本机/国内 IP 暴露给风控。</p>
        </article>
        <article class="cl-vector-card">
          <h3><span class="cl-num-pill">3</span>本地旧残留导致多号串号</h3>
          <p>之前被封或登录过其他账号的电脑，在 <code>.claude</code>、<code>%LOCALAPPDATA%\\Claude-Data</code>、OAuth 缓存、浏览器 Cookie 及 Windows 凭据管理器里都会留下关联状态。</p>
        </article>
        <article class="cl-vector-card">
          <h3><span class="cl-num-pill">4</span>跨端 IP 分裂（尤其收验证邮件）</h3>
          <p>手机端发起登录，却在普通网络环境点开邮箱里的登录链接或收验证码——Anthropic 会校验收信与登录两端 IP 是否一致，分裂极易触发风控。</p>
        </article>
        <article class="cl-vector-card is-wide">
          <h3><span class="cl-num-pill">5</span>网页端 Stripe 拦截与实名误操作</h3>
          <p>电脑端通过 Webshare 链式代理直连 Claude 网页付款时，Stripe 嵌入式表单与 Radar 风控极易报 <code>Failed to load the payment form</code> 或直接拒付虚拟卡；若后续触发 Persona 核验，证件国家误留在默认的 <code>United States</code> 或找第三方“代过 KYC”也会导致直接封号。</p>
        </article>
      </div>`;
    }

    if (id === 'architecture') {
      return `${SVG_ARCH_DIAGRAM}
      <section class="cl-repo-box" aria-labelledby="cl-repo-title">
        <h3 id="cl-repo-title">核心底座：开源项目 claude-windows-privacy-guard（站主免费开源）</h3>
        <p>第 2 步「Claude 固定 IP 保护」所用的整套 Windows 隔离与断网保护工具，由站主<strong>玩家22186848</strong>开源在 GitHub（<code>SWL-1229/claude-windows-privacy-guard</code>），针对上述风控维度做了四项硬工程控制：</p>
        <ul class="cl-repo-points">
          <li><strong>逐项授权清残留</strong>先只读盘点 <code>.claude</code>、<code>Claude-Data</code>、OAuth 缓存、浏览器记录与 Windows 凭据，逐项确认后定向清理，不误删无关数据。</li>
          <li><strong>WFP + 精确 IPv4 白名单（Fail-Closed）</strong>不以“美国地区”放行，而是精确锁定单个公网 IPv4；一旦 IP 漂移、代理断连或监控失效，直接切断连接，绝不回退直连。</li>
          <li><strong>去常驻 DevTools + 无调试独立浏览器</strong>桌面端（Skill 1.4.0）改用进程内实时核验，彻底消除 90 秒 UIA 断网并支持最小化；日常网页使用独立 Brave（Edge 备用），不挂伪装脚本并显式写入 <code>disable_non_proxied_udp</code> 与远程 DNS。</li>
          <li><strong>detector 实时面板 + 一键版本刷新</strong>面板每秒展示桌面/网页出口 IP、放行或阻断原因、WFP 规则核验、DNS 与 WebRTC 状态；内置 <code>wfp/refresh_claude_package.py</code>，Claude 或 Brave 自动更新后 10 秒一键核验签名并刷新保护。</li>
        </ul>
        <div class="cl-links">
          <a class="cl-pill-btn is-solid" href="claude-network.html">前往部署：Claude 固定 IP 保护 ${arrow}</a>
          <a class="cl-pill-btn is-butter" href="https://github.com/SWL-1229/claude-windows-privacy-guard" target="_blank" rel="noopener noreferrer">查看 GitHub 开源仓库 ${arrow}</a>
        </div>
      </section>
      <div class="cl-note">
        <strong>为什么订阅阶段要转到安卓手机 Google Play？</strong>
        <p>电脑端完成固定 IP 环境并养号 <strong>3–5 天</strong> 后，用 AI Agent 把电脑已跑通的链式代理导出为手机 <code>FlClash</code> 配置文件（<code>dialer-proxy</code>），让手机与电脑共享同一条家宽出口；再由 <strong>Google Play（美区免税州地址 + 虚拟卡）</strong> 接管收单，即可彻底跳过电脑网页端 Stripe 表单报错，实测 Pro 与 Max 均可稳定开通。</p>
      </div>`;
    }

    if (id === 'evidence') {
      return `<div class="cl-delta-grid" aria-label="实测环境前后变化">
        <div class="cl-delta-card">
          <span class="cl-delta-title">DNS 解析器检测</span>
          <div class="cl-delta-row"><span class="cl-delta-bad">25 个国内解析器</span><span>→</span><span class="cl-delta-good">6 个美国（0 泄露）</span></div>
        </div>
        <div class="cl-delta-card">
          <span class="cl-delta-title">WebRTC 真实地址探测</span>
          <div class="cl-delta-row"><span class="cl-delta-bad">暴露 CN IP</span><span>→</span><span class="cl-delta-good">未暴露</span></div>
        </div>
        <div class="cl-delta-card">
          <span class="cl-delta-title">中文环境特征分（越低越自然）</span>
          <div class="cl-delta-row"><span class="cl-delta-bad">57 / 100</span><span>→</span><span class="cl-delta-good">23 / 100</span></div>
        </div>
      </div>

      <div class="cl-compare-grid">
        ${figure('before')}
        ${figure('after')}
      </div>

      ${figure('panel', 'is-single')}

      <div class="cl-note">
        <strong>客观工程边界说明</strong>
        <p>这套体系的目标是<strong>把可控的环境变量、隐性泄露和支付冲突降到最低</strong>（也是 9 个测试号迭代出 3 Pro + 1 Max 稳定存活的核心原因）。但它不是“百分百免封外挂”：第三方检测分数不代表 Anthropic 官方审核，本地清理也不会抹除云端历史；长期稳定依然依赖<strong>固定单一安全入口 + 本人真实证件 + 正常个人使用</strong>。</p>
      </div>`;
    }

    return `<ol class="cl-roadmap-list">
      <li class="cl-roadmap-item">
        <div class="cl-roadmap-copy">
          <h3><span class="cl-stage-pill">前置准备</span>家宽静态住宅 IP + 海外支付虚拟卡</h3>
          <p>先准备一条经 IPSuper / IPPure 筛选的纯净静态住宅 SOCKS5 出口，并备好用于 Google Play 美区扣款的卡片（Pro 需 US$20/月，建议多留余量）。</p>
        </div>
        <div class="cl-roadmap-actions">
          <a class="cl-pill-btn" href="residential-ip.html?from=claude">家宽 IP 配置 ${arrow}</a>
          <a class="cl-pill-btn" href="tutorials.html?guide=payment">虚拟卡准备 ${arrow}</a>
        </div>
      </li>
      <li class="cl-roadmap-item is-primary">
        <div class="cl-roadmap-copy">
          <h3><span class="cl-stage-pill">第 1 步</span>部署「Claude 固定 IP 保护」并养号 3–5 天</h3>
          <p>清理 Windows 本地残留，部署 WFP 断网保护与独立 Brave/Edge 安全入口；在安全环境里注册账号（推荐 Google 或 Outlook）后，先正常轻度对话养号 3–5 天。</p>
        </div>
        <div class="cl-roadmap-actions">
          <a class="cl-pill-btn is-solid" href="claude-network.html">开始第 1 步：固定 IP 保护 ${arrow}</a>
        </div>
      </li>
      <li class="cl-roadmap-item is-primary">
        <div class="cl-roadmap-copy">
          <h3><span class="cl-stage-pill">第 2 步</span>安卓 FlClash 同家宽 + Google Play 订阅</h3>
          <p>用内置提示词让 AI 生成手机 FlClash 配置，同 IP 隔离浏览器收登录验证邮件，绑定美区免税州地址并开通 Pro / Max（附 Persona 实拍过审步骤）。</p>
        </div>
        <div class="cl-roadmap-actions">
          <a class="cl-pill-btn is-butter" href="claude-subscribe.html?from=claude">开始第 2 步：Claude 订阅 ${arrow}</a>
        </div>
      </li>
      <li class="cl-roadmap-item">
        <div class="cl-roadmap-copy">
          <h3><span class="cl-stage-pill">实名兜底</span>提前备好中国普通护照（应对 Persona KYC）</h3>
          <p>全国通办不限户籍，微信「移民局 12367」预约 + 120 元工本费，约 7 个工作日拿证；触发 Persona 验证时国家务必选 <code>China</code>，2 分钟通过。</p>
        </div>
        <div class="cl-roadmap-actions">
          <a class="cl-pill-btn" href="passport.html?from=claude">护照办理教程 ${arrow}</a>
          <a class="cl-pill-btn" href="claude-subscribe.html?from=claude&step=cs-kyc">KYC 实拍步骤 ${arrow}</a>
        </div>
      </li>
      <li class="cl-roadmap-item">
        <div class="cl-roadmap-copy">
          <h3><span class="cl-stage-pill">可选扩展</span>迁移至 Codex 或了解免官网入口</h3>
          <p>如果需要把已有 Claude 工作流与记忆迁移到 Codex，或暂时不想折腾本地环境，也可以查看以下两条现成路径。</p>
        </div>
        <div class="cl-roadmap-actions">
          <a class="cl-pill-btn" href="tutorials.html?guide=claudemigrate">Claude 迁移到 Codex ${arrow}</a>
          <a class="cl-pill-btn" href="tutorials.html?guide=grokbot&from=claude">Grok Bot 入口 ${arrow}</a>
        </div>
      </li>
    </ol>`;
  }

  const faq = [
    ['这套体系能保证 100% 不封号吗？', '不能保证绝对免封。撰写本系列教程时站主实测了 9 个账号（其中 4 个触发封禁），正是通过复盘这 4 次封禁原因并迭代出「固定 IP 硬隔离 + 3–5 天养号 + 同 IP Google Play 订阅 + 中国护照兜底」，最终才跑通 3 个 Pro 与 1 个 Max 长期稳定存活。'],
    ['为什么不直接挂机场在电脑网页订阅？', '有两个核心死穴：一是普通机场共享 IP 与 DNS/WebRTC 隐性泄露极易触发 Anthropic 风控；二是电脑端走 Webshare 链式代理直连 Stripe 付款页经常报 Failed to load the payment form，改走安卓 Google Play 内购成功率高得多。'],
    ['还没有中国普通护照，建议先去办吗？', '非常建议提前办一本。内地居民全国通办仅需 120 元、有效期 10 年，微信「移民局 12367」即可预约；不仅能稳过 Claude 的 Persona KYC，后续办海外卡和其他 AI 实名都通用。<a href="passport.html?from=claude">查看普通护照办理教程 →</a>'],
    ['订阅和 KYC 都通过后，日常最容易踩的封号雷区是什么？', '最常见就是图省事直接打开普通浏览器、切换了杂乱机场节点，或者在电脑/手机用不同 IP 收发验证邮件。务必始终从「Claude 固定 IP 保护」生成的安全快捷方式启动，保持出口 IP 长期恒定。'],
    ['我只需要在手机上用，或者我还没买家宽，应该从哪一步开始？', '先看 <a href="residential-ip.html?from=claude">家宽 IP 配置</a> 备好干净静态住宅代理，再按 <a href="claude-network.html">Claude 固定 IP 保护</a> 建好安全入口注册养号 3–5 天，最后进 <a href="claude-subscribe.html?from=claude">Claude 订阅</a> 同步到手机 FlClash 开通即可。']
  ];

  document.body.classList.add('claude-route');
  document.title = 'Claude 教程概要 · 起源与风控原理 · AI 使用指南';
  $('#guide-title').textContent = 'Claude 教程概要：起源与风控原理';
  $('#guide-description').textContent = '9 个测试号、近两个月实测沉淀的防风控体系。先花 2 分钟看懂原理简图，再按顺序零踩坑完成配置与订阅。';

  const claudeTile = $('[data-topic="claude"]');
  if (claudeTile) {
    claudeTile.setAttribute('aria-current', 'page');
    const tEl = claudeTile.querySelector('.topic-title');
    if (tEl) tEl.textContent = 'Claude 教程概要';
  }

  $('#reading-content').innerHTML = `
    <section class="cl-preface" aria-label="站主实测前言">
      <span class="cl-preface-tag">写在前面 · 站主实测前言</span>
      <p class="cl-preface-quote">自从 6 月份 Claude 风控严格之后，为了让大家用上 Claude，我研究了这个系列的教程。撰写本次教程共使用了 <strong>9 个账号</strong>，封禁了 <strong>4 个账号</strong>，成功订阅 <strong>3 个 Pro 账号</strong> 与 <strong>1 个 Max 账号</strong>，历时<strong>将近两个月</strong>时间，花费<strong>超 1000 元</strong>（成功退款 200 余元），研究出了这套相对稳定的体系。</p>
      <div class="cl-metrics-grid" aria-label="实测数据摘要">
        <div class="cl-metric-card is-highlight">
          <span class="cl-metric-label">实测样本</span>
          <strong class="cl-metric-val">9 个测试号</strong>
          <span class="cl-metric-sub">封禁 4 个，摸清触发红线</span>
        </div>
        <div class="cl-metric-card">
          <span class="cl-metric-label">成功存活</span>
          <strong class="cl-metric-val">3 Pro + 1 Max</strong>
          <span class="cl-metric-sub">均已实测稳定订阅跑通</span>
        </div>
        <div class="cl-metric-card">
          <span class="cl-metric-label">研发周期</span>
          <strong class="cl-metric-val">近 2 个月</strong>
          <span class="cl-metric-sub">6 月风控升级后持续迭代</span>
        </div>
        <div class="cl-metric-card">
          <span class="cl-metric-label">实测投入</span>
          <strong class="cl-metric-val">超 1000 元</strong>
          <span class="cl-metric-sub">已成功退款 200 余元</span>
        </div>
      </div>
      <div class="cl-preface-foot">
        <span>先花 2 分钟看懂下面 4 节风控原理与工程简图，再按「固定 IP 保护 → Claude 订阅」顺着做，省时省钱。</span>
        <div class="cl-links">
          <a class="cl-pill-btn is-solid" href="claude-network.html">直接进入：固定 IP 保护 ${arrow}</a>
          <a class="cl-pill-btn is-butter" href="claude-subscribe.html?from=claude">直接进入：Claude 订阅 ${arrow}</a>
        </div>
      </div>
    </section>

    <div class="cl-workspace">
      <aside class="cl-sidebar">
        <div class="cl-progress-line"><span id="cl-progress-copy"></span><strong id="cl-percent"></strong></div>
        <progress id="cl-progress" max="${steps.length}" value="0" aria-label="Claude 教程概要阅读进度"></progress>
        <nav id="cl-nav" aria-label="Claude 教程概要章节"></nav>
        <p id="cl-storage"></p>
        <button type="button" class="cl-link" id="cl-reset">重置阅读进度</button>
      </aside>
      <article id="cl-panel" aria-labelledby="cl-title"></article>
    </div>
  `;

  $('#help-title').innerHTML = '关于这套 Claude 体系，<br>有疑问一起排查。';
  $('.faq-list').innerHTML = faq.map(([q, a]) => `<details><summary>${q}<svg class="icon" aria-hidden="true"><use href="#t-plus"/></svg></summary><p>${a}</p></details>`).join('');
  $('#faq-search').placeholder = '搜索：风控、家宽、封号、护照、Google Play';
  $('#faq-count').textContent = `${faq.length} 个核心疑问解答`;

  const fallback = $('#copy-fallback');
  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      $('#toast').textContent = '已复制';
      $('#toast').classList.add('visible');
      setTimeout(() => $('#toast').classList.remove('visible'), 2400);
    } catch {
      fallback.hidden = false;
      $('#copy-text').value = text;
      $('#copy-text').focus();
      $('#copy-text').select();
    }
  }

  function template() {
    const cur = steps.find(s => s.id === state.current) || steps[0];
    return `Claude 系列教程咨询\n当前位置：Claude 教程概要 / ${cur.label}\n当前处于哪一步（家宽 / 固定 IP 保护 / Play 订阅 / KYC）：\n具体报错或截图说明：\n（截图请遮挡完整 IP、邮箱、卡号与证件信息）`;
  }

  function progress() {
    const count = state.done.length;
    $('#cl-progress-copy').textContent = `已读 ${count} / ${steps.length} 节`;
    $('#cl-percent').textContent = Math.round(count / steps.length * 100) + '%';
    $('#cl-progress').value = count;
    $('#cl-nav').innerHTML = steps.map((s, i) => `<button type="button" data-cl-step="${s.id}" ${s.id === state.current ? 'aria-current="step"' : ''}><span>${state.done.includes(s.id) ? '<svg class="icon" aria-label="已读"><use href="#t-check"/></svg>' : String(i + 1).padStart(2, '0')}</span>${s.label}</button>`).join('');
  }

  function render(focus = false) {
    const i = Math.max(0, steps.findIndex(s => s.id === state.current));
    const step = steps[i];
    progress();
    $('#cl-panel').innerHTML = `
      <header class="cl-panel-head">
        <h2 id="cl-title" tabindex="-1">${step.title}</h2>
        <span>${String(i + 1).padStart(2, '0')} / ${String(steps.length).padStart(2, '0')}</span>
      </header>
      <p class="cl-goal">${step.goal}</p>
      ${content(step.id)}
      <div class="cl-complete">
        <label><input id="cl-check" type="checkbox" ${state.checks[step.id] ? 'checked' : ''}><span>${step.check}</span></label>
        <p>本地阅读记录，左侧可随时自由跳读任意章节。</p>
        <div class="cl-actions">
          <button type="button" id="cl-prev" class="button secondary" ${i === 0 ? 'disabled' : ''}>上一节</button>
          ${i < steps.length - 1
            ? `<button type="button" id="cl-next" class="button primary">下一节：${steps[i + 1].label}${arrow}</button>`
            : `<a class="button primary" href="claude-network.html">开始实操：Claude 固定 IP 保护${arrow}</a>`
          }
        </div>
      </div>
      <div class="cl-links cl-bottom-links">
        <button type="button" class="cl-link" id="cl-copy">复制本节链接</button>
        <button type="button" class="cl-link" id="cl-question">复制提问模板</button>
      </div>
    `;

    $('#cl-check').onchange = e => {
      state.checks[step.id] = e.target.checked;
      if (e.target.checked) {
        if (!state.done.includes(step.id)) state.done.push(step.id);
      } else {
        state.done = state.done.filter(x => x !== step.id);
      }
      save();
      progress();
    };
    $('#cl-prev').onclick = () => go(steps[Math.max(0, i - 1)].id);
    const nextBtn = $('#cl-next');
    if (nextBtn) {
      nextBtn.onclick = () => {
        state.checks[step.id] = true;
        if (!state.done.includes(step.id)) state.done.push(step.id);
        save();
        go(steps[i + 1].id);
      };
    }
    $('#cl-copy').onclick = () => copy(share());
    $('#cl-question').onclick = () => copy(template());
    $('#question-context').textContent = `当前：Claude 教程概要 / ${step.label}。遇到卡点带上具体报错，我们一起排查。`;
    $('#context-support').href = `support.html?topic=claude&step=${step.id}#question-template`;
    $('#empty-support').href = $('#context-support').href;

    save();
    syncURL();
    if (focus) {
      $('#cl-title').focus({ preventScroll: true });
      $('#cl-panel').scrollIntoView({ block: 'start', behavior: 'instant' });
      $('#step-announcement').textContent = `第 ${i + 1} 节：${step.label}`;
    }
  }

  function go(id) {
    if (!steps.some(s => s.id === id)) return;
    state.current = id;
    render(true);
  }

  document.addEventListener('click', e => {
    const step = e.target.closest('[data-cl-step]');
    if (step) go(step.dataset.clStep);
    const zoom = e.target.closest('[data-figure]');
    if (zoom) {
      const f = figures[zoom.dataset.figure];
      if (!f) return;
      $('#guide-image-title').textContent = f.title;
      $('#guide-image-full').src = f.src;
      $('#guide-image-full').alt = f.title;
      $('#guide-image-caption').textContent = f.caption;
      $('#guide-image-dialog').showModal();
    }
  });

  $('#close-guide-image').onclick = () => $('#guide-image-dialog').close();
  $('#cl-reset').onclick = () => $('#reset-dialog').showModal();
  $('#reset-title').textContent = '重置 Claude 教程概要阅读进度？';
  $('#cancel-reset').onclick = () => $('#reset-dialog').close();
  $('#confirm-reset').onclick = () => {
    state.checks = {};
    state.done = [];
    state.current = 'risk';
    $('#reset-dialog').close();
    render(true);
  };
  $('#copy-question').onclick = () => copy(template());

  function filter() {
    const q = $('#faq-search').value.trim().toLocaleLowerCase();
    let n = 0;
    $('.faq-list').querySelectorAll('details').forEach(d => {
      d.hidden = !!q && !d.textContent.toLocaleLowerCase().includes(q);
      if (!d.hidden) n++;
      if (q && !d.hidden) d.open = true;
    });
    $('#faq-count').textContent = q ? `找到 ${n} 个相关问题` : `${faq.length} 个核心疑问解答`;
    $('#faq-empty').hidden = n > 0;
    $('#clear-faq').hidden = !q;
  }
  $('#faq-search').oninput = filter;
  function clear() {
    $('#faq-search').value = '';
    $('.faq-list').querySelectorAll('details').forEach(d => d.open = false);
    filter();
    $('#faq-search').focus();
  }
  $('#clear-faq').onclick = clear;
  $('#restore-faq').onclick = clear;

  $('.menu-toggle').onclick = () => {
    const open = $('#top-nav').classList.toggle('open');
    $('.menu-toggle').setAttribute('aria-expanded', String(open));
  };
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && $('#top-nav').classList.contains('open')) {
      $('#top-nav').classList.remove('open');
      $('.menu-toggle').setAttribute('aria-expanded', 'false');
      $('.menu-toggle').focus();
    }
  });
  window.addEventListener('popstate', () => {
    const id = new URLSearchParams(location.search).get('step');
    if (steps.some(s => s.id === id)) { state.current = id; render(true); }
  });

  render();
})();
