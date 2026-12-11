/* Reading aid only: no filesystem, credential, proxy or network configuration access. */
(() => {
  'use strict';
  const root = document.querySelector('.guard-guide');
  if (!root) return;
  const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
  const panels = $$('[data-guard-panel]');
  const ids = panels.map(p => p.id);
  const storageKey = 'claude-network-reading-v1';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let mode = '', current = ids[0], storageOK = true;
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (['clean','skip'].includes(saved?.mode)) mode = saved.mode;
    if (ids.includes(saved?.step)) current = saved.step;
  } catch (_) { storageOK = false; }
  if (ids.includes(location.hash.slice(1))) current = location.hash.slice(1);
  function save() {
    try { localStorage.setItem(storageKey, JSON.stringify({mode,step:current})); }
    catch (_) { storageOK = false; }
    $('#guard-storage').firstChild.textContent = storageOK ? '只保存阅读位置和路线。' : '浏览器无法保存进度，仍可阅读和复制。';
  }
  const installPrompt = `请使用 $skill-installer，安装或更新这个开源 Windows 技能（当前教程对应 Skill 1.4.0 或兼容更新版）：
https://github.com/SWL-1229/claude-windows-privacy-guard

1. 先读取仓库 README、SKILL.md 和安装说明，检查来源、当前 Codex 支持的用户技能目录及已有同名目录。保留现有私人配置，不强行覆盖；已有 Git 克隆先 git status 检查改动，干净时才 git pull --ff-only；存在本地修改先保留并处理，不 reset --hard 或删目录重装。按本机支持的位置安装，不照搬其他电脑的路径。
2. 保留 scripts、references、agents、backend 和 detector 等完整配套文件，不要只下载 SKILL.md。缺少 Git 或 Python 时先说明缺少什么，不从第三方下载站取程序。
3. 这一步只下载并安装技能，不清理登录，不关闭应用，不改变代理或防火墙。
4. 安装后确认能识别 $claude-windows-privacy-guard；如果暂未识别，提示我开新对话或重启 Codex。核对 SKILL.md 版本（1.4.0 及以上）、Git 提交以及 references/manual-browsers.md、backend/configure_brave.py、backend/source/wfp/refresh_claude_package.py、backend/source/native-launcher/test_stability_fixes.py、detector/prepare_wfp_audit.py 是否齐全。最后报告安装位置、版本和检查结果，不输出凭据。`;
  const cleanPrompt = `使用 $claude-windows-privacy-guard，在 Windows 上清理这台电脑里 Claude / Anthropic 的本地使用残留。即使我现在已有账号，也要先盘点再逐项处理。

先只读发现实际安装与所有相关配置，完整列出要处理的具体文件、子目录、浏览器配置和 Windows 凭据条目名称，并说明每一项的用途、删除影响及是否含未同步内容。我确认一项，你再处理这一项；未确认的项目一律不动，不要批量删除。

范围：
1. 当前 Windows 用户根目录下的 .claude 及实际重定向目录。区分 Claude Code 的历史会话、缓存、登录记录、规则、记忆、技能、MCP 与设置；涉及工作资料先列清楚，不把它们当垃圾直接删。
2. 先用 scripts/layout_inventory.py 发现实际运行时资料目录，再盘点 Claude 桌面软件；新版可能使用 %LOCALAPPDATA%\\Claude-Data，不能只检查旧 MSIX LocalCache。核对 config.json 已知 OAuth 缓存和最近账户字段，不输出认证值，不按 token 关键词泛删。分别识别普通安装、MSIX / Store 安装和重定向的 AppData。盘点本地登录、Cookie、站点存储、缓存、日志及历史会话。
3. 实际使用的各浏览器及配置文件中，Claude / Anthropic 相关域名的 Cookie、站点存储、历史、缓存、已保存登录和恢复页面记录；不碰无关站点、通用 Google / Apple / Microsoft 登录、书签和下载文件。
4. 如果 Windows 凭据管理器里存在能明确归属 Claude / Anthropic 的条目，列出条目名称和用途，由我逐项确认；不要显示、解密或导出密码、Cookie、Token。不要写或执行 macOS 钥匙串命令。

清理前先让我保存未提交、未同步的工作，正常退出所有浏览器及 Claude 相关程序（包括 Claude Code），并确认相关后台进程已经结束；不要强杀尚未保存的进程。处理目录前验证绝对路径、边界和重解析点。只用已验证的原生或兼容方式；格式未知、文件被锁或无法证明归属时保留并报告，不删除整个共享数据库或浏览器目录。
保留现有 IP 限制、代理凭据和网络保护。逐项清理后复查记录及数据库完整性，并确认无关数据保留、没有敏感临时副本。说明哪些已清、哪些保留；不宣称删除云端记录、重置硬件指纹或保证账号不受限制。`;
  const scanPrompt = `使用 $claude-windows-privacy-guard，只读检查这台 Windows 电脑是否有 Claude / Anthropic 本地残留。检查实际安装、用户根目录 .claude、桌面应用数据、浏览器各配置和能明确归属的 Windows 凭据条目；不读取或输出认证值。
我认为这台电脑没有用过这些产品。如果确认没有相关记录，直接报告无需清理，接着准备固定出口保护；如果发现记录，完整列出具体项目和影响，等我逐项同意后再处理，不要自动删除。不要为了检查而启动登录、清空浏览器或修改网络。`;
  function ipList() {
    const text = $('#guard-ips').value.trim();
    if (!text) return {ips:[],error:'填写你自己的固定公网 IP 后，才能复制部署提示词。'};
    const values = [...new Set(text.split(/[\s,，;；]+/).filter(Boolean))];
    const valid = ip => {
      if (/^(?:\d{1,3}\.){3}\d{1,3}$/.test(ip)) {
        const parts=ip.split('.');
        if (!parts.every(x => Number(x) <= 255 && String(Number(x)) === x)) return false;
        const [a,b,c]=parts.map(Number);
        return !(a===0 || a===10 || a===127 || a>=224 || (a===100&&b>=64&&b<=127) || (a===169&&b===254) || (a===172&&b>=16&&b<=31) || (a===192&&b===168) || (a===192&&b===0) || (a===198&&[18,19].includes(b)) || (a===198&&b===51&&c===100) || (a===203&&b===0&&c===113));
      }
      return false;
    };
    if (values.length > 8 || !values.every(valid)) return {ips:[],error:'当前后端仅支持公网 IPv4，请填写最多 8 个有效地址；不接受内网、回环或文档示例地址，也不要填地区名、端口或密码。'};
    return {ips:values,error:''};
  }
  function deploymentPrompt(ips) {
    return `使用 $claude-windows-privacy-guard，按当前仓库的 references/replication.md，为这台 Windows 电脑部署或升级 Claude 桌面版与专用网页版的固定出口保护。

允许的固定公网 IP（精确白名单）：${ips.join('、')}。
本次清理路线：${mode === 'clean' ? '用过 Claude / Anthropic；只处理我逐项确认的残留，保留 MCP、Code/Cowork 工作资料和无关站点。' : '未用过；先只读盘点，无残留就跳过删除；发现记录仍需逐项确认。'}

先读 backend/README.md、references/replication.md、references/acceptance.md、references/manual-browsers.md 和 references/startup-prevention.md。只读核对实际包、EXE、签名、资料目录、浏览器、代理客户端、现有保护、端口及权限，列出实施与回滚方案。已有可用后端先维护，不覆盖运行目录或私人配置；缺少参数再问我，不套用作者 IP、端口、凭据或历史报告。
仓库 backend/ 提供实际源码、build.py 与 configure.py，但尚无通用跨电脑一键安装事务。缺后端时先在新目录构建和配置，再实施经审查的本机部署；不得把 built/configured 当成 installed/verified，也不得手写通过登记。当前快照面向 Windows x64、Claude MSIX、Edge/官方 Brave、Clash Verge Rev/Mihomo，依赖按 backend 文档发现；不兼容就明确列出缺项。管理员授权走正常系统流程。

请分开完成：
1. 共用链路：Claude 流量与出口探测走同一专用网关及固定住宅出口。允许更换链式代理入口，但住宅出口保持不变；核对入口跟随器选中的最终住宅节点与专用配置一致，不引用自动选择组，不加 DIRECT 或共享代理回退。IP 精确匹配且许可有效才放行；超时、矛盾/迟到结果、主动锁定、IP 不符或上游故障时拒绝新连接并撤销已有转发。报告实际检测周期、许可期限和恢复条件，不承诺逐包零延迟。
2. 桌面版（1.4.0 无常驻 DevTools 方案）：对当前包与全部真实 EXE 实施并验证进程级 WFP 边界，仅允许专用网关，阻断直连、其他本地代理/内部核心端口、未允许的 UDP/IPv6。使用 backend/source/native-launcher 中的新版安全启动器：冷启动离线阶段仅短暂通过 Claude 官方菜单开启本地 127.0.0.1:6665 安装哈希锁定的 native_rtc_runtime.js（同步禁用非代理 UDP + 每 250ms 有界只读页面元数据轮询），随后立即关闭 6665 端口；运行期由 environment_watchdog.py 在进程内完成四重核验（渲染页实时元数据、Electron WebRTC 策略、Win32 丹佛时区及 NtQueryInformationProcess 命令行参数），不再打开常驻 DevTools 窗口或每秒跑 UIA poll-live。Electron 版本从已核验签名的 claude.exe 动态提取，不硬编码旧版本；同时保留 SharedAccess 开机 53 端口引导与 ingress_follow 跨重启锁自恢复。并部署 wfp/refresh_claude_package.py 供后续软件/浏览器更新刷新。先保存工作并正常退出旧主进程，避免单实例复用错误参数，不强杀。
3. 专用网页版：日常使用官方 Brave 独立隐私入口，保留独立 Edge 手动入口为备用。先检查官方用户级 Brave 签名与文件摘要；新构建用 backend/configure_brave.py --output 准备本机绑定，不能复制他人 brave-runtime.json。当前仅支持文档规定的用户级安装路径；更新后重新核验。两者各用独立 profile，不复制普通窗口 Cookie、Token 或登录资料。用 claude_brave_launch.py 与 claude_browser_launch.py 的当前手动流程，不附着 CDP/WebDriver、不启用旧调试控制器，不注入 webdriver、Canvas、WebGL 或人机验证脚本，不使用 stealth 补丁。保留 Brave 官方原生隐私功能，不能保证匿名或所有设备信息不可见。
4. WebRTC、时区和链路：完整退出对应独立 profile 后，检查并原子写入 Default/Preferences 的 webrtc.ip_handling_policy=disable_non_proxied_udp，再读取确认，保留其他字段；不能只加参数或仅 Claude 域名策略，也不能清空异常 JSON 强行重建。实际检测站也要复测 DNS 和 ICE 候选。当前源码要求 Windows Mountain Standard Time / America/Denver、英语 en-US,en，按冬季 UTC−7、夏季 UTC−6 校验；与我现状不符时先说明影响并确认，不能擅改系统或时钟。新版桌面与网页日常均不再常驻 DevTools 窗口；冷启动临时本地 6665 Node Inspector 安装原生运行时后即刻关闭；Brave/Edge 启动器具备心跳瞬时文件锁重试与空命令行保护。启动时先确认网关、核心、DNS、入口跟随及固定出口许可；需要手动链式组时按 backend 文档配置 manual-group，只读跟随我的真实 select 组，不替我连线或改节点。保留本机实际许可期限，复现当前源码的四秒许可时记录其行为，不私自放宽。
5. 本机验收：按 references/acceptance.md，用无账号请求分别验证桌面、Brave、Edge 的正确出口、错误出口、旧连接撤销、DNS、ICE/SDP/stats 候选、目标身份 UDP/IPv6、刷新/新窗口、入口切换、监控退出与恢复，并验证普通网络。恢复自有临时改动，保留我原有锁定。不要登录账号、发消息或执行 Cowork 任务；未覆盖项标为未验证，不以面板绿字或启动预检代替实测。

最后分别列出已安装组件、真实入口、配置位置、当前出口、版本、检测窗口、窗口依赖、通过/未通过/未验证/不适用项与回滚方法。只有实际部署并独立验收通过后，才创建安全入口；不能用普通启动器绕开失败提示。`;
  }
  function verificationPrompt(ips) {
    return `使用 $claude-windows-privacy-guard，按 references/acceptance.md 对本机已有保护做独立验收。允许的公网 IP：${ips.join('、')}。
先保存原状态，不自动登录；桌面版与专用网页版分别报告通过、未通过、未验证或不适用，并注明本轮版本、时间与证据。
1. 同一专用链路的实际出口精确匹配；受保护请求成功。入口切换不改变最终住宅出口，入口跟随器没有使用旧报告。
2. 错误 IP、主动锁定、探测超时、矛盾/迟到结果、网关或执行保护的监控器停止时，拒绝新连接并关闭已有转发；重启与重新校验后才恢复，不能由过期结果重新放行。
3. 桌面当前包/EXE 的 WFP 规则与身份一致；直连、其他代理/核心端口、IPv6/UDP/QUIC 不能绕过。协议拒绝用精确目标身份与普通进程正对照验证；静默超时不算通过。
4. 桌面进程内实时证明（native-rtc-runtime.json + environment_watchdog.py）严格绑定当前进程 PID、创建时间、nonce 与 SHA-256 清单，且无常驻 DevTools 窗口、127.0.0.1:6665 与 [::1]:6665 监听为 0。核对页面时区/语言、动态 Electron 版本核验及原生 WebRTC 策略，刷新与新 WebContents 后复查；单独说明 Windows 原生组件、Code/MCP 与云端 Cowork 是否覆盖。
5. Brave 与 Edge 分别使用自己的资料目录和真实 Preferences，未复制普通浏览器登录；webrtc.ip_handling_policy 为 disable_non_proxied_udp 且官方 Brave 绑定有效。当前日常入口无 CDP/WebDriver，不以伪造 navigator.webdriver 达到分数。检查实际 DNS 路径与失败路径、WebRTC 候选、时区/语言、冷启动/刷新/新标签、控制器停止与恢复；不宣称独立 Edge profile 有进程级硬隔离。普通网站仍走原路由。
6. 确认桌面与日常网页均无常驻调试窗口、无局域网可访问调试口且 6665 端口空闲；桌面连续运行超过 2 分钟并实测切后台与最小化状态（确认无 75–90 秒 UIA 超时断网或零字节暂停）；软件版本或规则不一致时拒绝安全启动，并核验 wfp/refresh_claude_package.py --diagnose 可正常识别签名与版本状态。
7. 复查 America/Denver、en-US,en、夏令时、新标签与重启；在同一受保护手动窗口打开 https://ip.net.coffee/claude/ 、https://ippure.com/claude 、https://cleanip.io/claude 、https://who.1ms.dog/zh-cn/ ，等待项目加载完成，按实际结果记录出口/DNS/WebRTC和环境特征。第三方分数、无公网候选、策略有效与包级实测分别记录；不删除中文字体刷分，不自动完成验证码。
8. 如安装实时面板，确认每秒状态更新、过期/读取失败显示待验证、报告默认隐藏 IP；关闭面板不改变原保护。面板仅观察，不把策略状态当作 DNS/ICE/流量实测。
测试后恢复自有临时改动，不解除用户原锁，不扩大授权。输出实际通过项与缺口；未登录欢迎页不能当作已验收登录后任务。`;
  }
  function launcherPrompt(ips) {
    return `使用 $claude-windows-privacy-guard，为本机已经实际部署、独立验收通过的保护创建安全入口。
允许的固定公网 IP：${ips.join('、')}。先复核本轮状态，不用历史报告或网页勾选代替验收。

创建「Claude 安全联网」「Claude Brave 隐私环境（丹佛·英语）」「Claude 网页安全环境（丹佛·英语）」「刷新 Claude 新版本保护」四个明确区分的快捷方式，分别指向实际部署的 native-launcher/native_desktop_launch.py --gui、claude_brave_launch.py、claude_browser_launch.py 和 wfp/refresh_claude_package.py --gui（或本机已验收的等效入口），不照抄其他电脑的绝对路径、端口和凭据。
启动顺序应保证网关、专用核心和 DNS 就绪，再检查入口跟随器、真实住宅出口、规则覆盖、版本、页面环境与锁定状态；任何必需条件失败都保持拒绝并显示原因。先保存工作并正常退出错误参数的旧主进程；不关闭防火墙或改用普通入口绕过。
明确 1.4.0 桌面与网页日常均不再需要常驻 DevTools 窗口（仅保留后台静默运行的保护监控器），冷启动如出现【继续配置】时说明实际点击操作，确认临时 6665 Inspector 启动后已关闭；最小化、后台、锁屏与唤醒按本机实测如实说明。并说明日后 Claude 桌面版或 Brave 更新后如何通过【刷新 Claude 新版本保护】一键完成签名核验与规则刷新。
给出稳定的本机目录、入口位置、权限要求、状态查看、异常恢复、更新重新验收及可控回滚方法。启动后继续由网关与保护监控维持限制，不只检查一次 IP。
实际分别测试三个使用入口的允许/拒绝情形及刷新入口的只读诊断。没有完成本机部署和验收时列出缺项，不创建空壳“安全入口”。`;
  }
  const monitorPrompt = `使用 $claude-windows-privacy-guard，按 references/live-panel.md 与 detector/README.md，为我已部署并验收的环境添加「Claude 运行环境面板」。
先发现真实保护目录和 Python/Tkinter，核对兼容协议；默认目录不符时用 --root 指向本机实际安装，不指向构建输出，不复制作者登记或旧报告。只连接现有保护，不安装或重启网关、不改代理/防火墙、不清登录、不新增公网探测、不操作 DevTools。
使用仓库 detector/app.py；如需快捷方式，审查后用 detector/install_shortcut.py --guard-root 指向实际目录，遇同名入口先保留并询问，不覆盖。报告只创建了面板入口，不把它称为部署网络保护。
如需 IPv6/UDP 内核条件核验，按 detector/README.md 用 detector/prepare_wfp_audit.py 与当前版本的本机真实 EXE 清单准备只读读取器；缺清单/权限就标待验证，不复制旧绑定。管理员核验由用户在 UAC 中确认，仅读取不修改规则；36 条只是站主当时版本的示例。
确认约每秒自动更新，桌面/专用网页切换正常，证据过期或读取失败显示待验证，导出默认隐藏 IP；关闭面板不影响原保护。解释通过/异常/待验证/未运行及具体阻断原因。策略状态不等于 DNS、WebRTC 或 UDP/IPv6 完整泄露实测，缺少兼容后端就列出缺项。`;
  function updatePrompts() {
    const {ips,error} = ipList();
    const ready = !!mode && !error;
    $('#guard-install-prompt').value = installPrompt;
    $('#guard-monitor-prompt').value = monitorPrompt;
    $('[data-guard-copy="guard-monitor-prompt"]').disabled = false;
    $('[data-guard-copy="guard-install-prompt"]').disabled = false;
    $('#guard-clean-prompt').value = mode === 'skip' ? scanPrompt : cleanPrompt;
    $('#guard-clean-heading').textContent = mode === 'skip' ? '只读盘点提示词' : '逐项确认清理提示词';
    $('#guard-clean-copy').textContent = mode === 'skip' ? '复制只读盘点提示词' : '复制清理提示词';
    $('#guard-mode-summary').textContent = mode === 'clean' ? '路线 1 · 用过，逐项确认清理' : mode === 'skip' ? '路线 2 · 未用过，先只读盘点' : '尚未选择路线';
    $('#guard-ip-status').textContent = !error ? `已填写 ${ips.length} 个地址；这里只检查格式，实际出口由本机验证。` : error;
    $('#guard-ip-status').classList.toggle('guard-error',!!$('#guard-ips').value.trim() && !!error);
    $('#guard-ips').setAttribute('aria-invalid',String(!!$('#guard-ips').value.trim() && !!error));
    const missing = !mode ? '先回第 1 步选择本机使用情况。' : error;
    for (const [type,make] of [['deploy',deploymentPrompt],['verify',verificationPrompt],['launch',launcherPrompt]]) {
      $(`#guard-${type}-prompt`).value = ready ? make(ips) : `生成提示词前：${missing}`;
      $(`[data-guard-copy="guard-${type}-prompt"]`).disabled = !ready || (type === 'launch' && !$('#guard-verified').checked);
      $(`#guard-${type}-hint`).textContent = !ready ? missing : type === 'launch' && !$('#guard-verified').checked ? '本机验收通过并勾选确认后，再复制启动方式提示词。' : '填写的 IP 仅在本页生成提示词，不上传，也不保存在阅读记录中。';
    }
    $('#guard-clean-copy').disabled = !mode;
  }
  function go(id,focus=false,historyMode='push') {
    if (!ids.includes(id)) return;
    current = id;
    panels.forEach(p => { p.hidden = p.id !== current; });
    $$('[data-guard-step]').forEach(a => {
      if (a.dataset.guardStep === current) a.setAttribute('aria-current','step');
      else a.removeAttribute('aria-current');
    });
    const i = ids.indexOf(current);
    $('#guard-reading').textContent = `第 ${i+1} / ${ids.length} 步`;
    $('#guard-step-select').value = current;
    $('#guard-prev').hidden = i === 0;
    $('#guard-next').hidden = i === ids.length-1;
    $('#guard-next').textContent = i === 0 ? '确认路线，下载 Skill' : '下一步';
    save();
    if (focus) {
      try { history[historyMode === 'push' ? 'pushState' : 'replaceState'](null,'','#'+current); } catch (_) {}
      const panel = document.getElementById(current);
      panel.focus({preventScroll:true});
      panel.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});
    }
  }
  root.classList.add('guard-enhanced');
  $('.guard-step-picker').hidden = false;
  $('#guard-step-select').addEventListener('change',event=>go(event.target.value,true));
  $('#guard-pager').hidden = false;
  $$('input[name="guard-mode"]').forEach(radio => {
    radio.checked = radio.value === mode;
    radio.addEventListener('change',() => {
      mode = radio.value;
      $('#guard-verified').checked = false;
      $('#guard-route-status').textContent = '';
      updatePrompts(); save();
    });
  });
  $('#guard-ips').addEventListener('input',() => { $('#guard-verified').checked=false; updatePrompts(); });
  $('#guard-verified').addEventListener('change',updatePrompts);
  $$('[data-guard-step]').forEach(a => a.addEventListener('click',event => { event.preventDefault();go(a.dataset.guardStep,true); }));
  $('#guard-prev').addEventListener('click',()=>go(ids[ids.indexOf(current)-1],true));
  $('#guard-next').addEventListener('click',()=> {
    if (current === ids[0] && !mode) { $('#guard-route-status').textContent='请先选择这台电脑是否用过 Claude / Anthropic。';$('input[name="guard-mode"]').focus();return; }
    go(ids[ids.indexOf(current)+1],true);
  });
  $$('[data-guard-copy]').forEach(button => button.addEventListener('click',async()=> {
    const text = document.getElementById(button.dataset.guardCopy);
    const status = $('#guard-status');
    try { if (!navigator.clipboard?.writeText) throw new Error();await navigator.clipboard.writeText(text.value);status.textContent='已复制，可以粘贴到本机 Codex。'; }
    catch (_) { text.focus();text.select();status.textContent='自动复制不可用，已选中提示词，请手动复制。'; }
  }));
  window.addEventListener('hashchange',()=>go(location.hash.slice(1)));
  const toggle = document.querySelector('.menu-toggle'),nav = document.getElementById('top-nav');
  if (toggle && nav) toggle.addEventListener('click',()=> {
    const open=toggle.getAttribute('aria-expanded')!=='true';
    toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'关闭导航':'打开导航');nav.classList.toggle('open',open);
  });
  updatePrompts();go(current);
})();
