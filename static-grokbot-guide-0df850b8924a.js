/* Grok Bot: source screenshots, user-controlled sign-in and a separate learning record. */
(() => {
 'use strict';
 if(new URLSearchParams(location.search).get('guide')!=='grokbot')return;
 const $=selector=>document.querySelector(selector);
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const arrow='<svg class="icon" aria-hidden="true"><use href="#t-arrow"/></svg>';
 const copyIcon='<svg class="icon" aria-hidden="true"><use href="#t-copy"/></svg>';
 const firstTask='帮我做一个植物大战僵尸风格的最小版 demo，使用原创简易图形。生成一个无需安装依赖、可以直接用浏览器打开的单文件 HTML。先实现种植物、收集阳光、僵尸前进和失败判定，完成后提供下载文件并说明怎么玩。';
 const external=(label,url,cls='grokbot-link')=>`<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}${arrow}</a>`;
 const launch='https://x.ai/news/introducing-grok-bot';
 const models='https://prod.cursor.com/help/grok-bot/models';
 const plans='https://prod.cursor.com/help/grok-bot/plans';
 const post='https://x.com/elonmusk/status/2107724314451878104';
 const figures={
  download:{src:'assets/grok-bot/download.png.webp',w:2549,h:1403,view:[470,120,1610,600],title:'图 1：点击官网「Windows 版下载」',caption:'从 x.ai 的 Grok Bot 介绍页下载。点击正文中的 Windows 下载按钮，下载完成后再运行安装程序。',marks:[[1060,594,260,83,'1']],legend:['点击「Windows 版下载」。']},
  login:{src:'assets/grok-bot/login.png.webp',w:810,h:908,view:[75,65,650,800],title:'图 2：选择自己的登录方式',caption:'Google、X、Apple、GitHub 或邮箱均在这张登录页中提供。已有账号请选原来使用的方式，避免登录到另一个账号。',marks:[[108,333,598,384,'1'],[312,798,196,44,'2']],legend:['选一种你能持续使用的登录方式。','没有账号时，点击「注册」。']},
  plan:{"src":"assets/grok-bot/plan-20261101-580244364941.png.webp","w":2067,"h":1146,"view":[0,0,2067,1146],"title":"图 3：选择包含 Grok Bot 的 Premium","caption":"Premium 常规 US$30/月。新截图显示首月 50% 优惠 US$15，之后 US$30/月；Plus 不包含 Grok Bot。","marks":[[545,175,458,262,"1"]],"legend":["选择 Premium 的「领取优惠」；没有首月优惠时按常规价格显示。","核对首月金额和之后每月 US$30 的续费安排。"]},
  card:{"src":"assets/grok-bot/card-20261101-63c87d463f4b.png.webp","w":1242,"h":993,"view":[35,280,610,680],"title":"图 4：银行卡验证与支付","caption":"新截图中选择了「银行卡」。右侧为 Premium 首月 US$15、之后 US$30/月的订单示例；卡号栏是占位内容。","marks":[[45,290,590,320,"1"]],"legend":["选择「银行卡」，填写本人卡号、有效期和安全码。","按本人账单资料填写国家、地址等必填项。","确认今日金额与续费安排，再按页面完成验证或付款。"]},
  alipay:{"src":"assets/grok-bot/alipay-20261101-837075688bcc.png.webp","w":1224,"h":978,"view":[24,275,610,675],"title":"图 5：支付宝支付验证（推荐）","caption":"新截图中选择了「支付宝」。提交后跳转到支付宝完成后续步骤；示例为首月 US$15、之后 US$30/月。","marks":[[32,365,593,249,"1"]],"legend":["选择「支付宝」。","按结账页填写必要的账单资料，确认今日金额。","点击「同意、订阅并支付」，在支付宝确认金额和自动扣费授权，然后返回 Grok。"]},
  authorize:{src:'assets/grok-bot/authorize.png.webp',w:1053,h:777,view:[195,72,690,510],title:'图 6：确认账号，点击 Sign in',caption:'网页标题为 Sign in to Grok Bot。核对中间显示的账号，再点击右侧黑色 Sign in 按钮。',marks:[[230,278,607,93,'1'],[538,399,300,50,'2']],legend:['核对用于 Grok Bot 的账号。','点击 Sign in，返回 Grok Bot 应用。']},
  initialize:{src:'assets/grok-bot/initialize.png.webp',w:1563,h:1142,view:[450,395,680,300],title:'图 7：等待「正在设置 Grok Bot 的电脑」',caption:'这是首次初始化界面。等待它进入聊天工作区；不是再填一次银行卡的页面。',marks:[[612,610,337,53,'1']],legend:['看到设置电脑提示时，等待初始化完成。']},
  use:{src:'assets/grok-bot/use.png.webp',w:1566,h:1145,view:[420,145,1145,995],title:'图 8：发送任务，下载生成的 HTML 文件',caption:'实测示例让 Grok Bot 制作一个小游戏，回复中出现 pvz.html 下载文件。',marks:[[1130,194,415,62,'1'],[480,371,351,83,'2'],[443,1061,1117,62,'3']],legend:['示例任务：制作一个最小版小游戏。','点击文件卡片右侧下载图标，下载后用浏览器打开。','从底部消息框继续发任务。']}
 };
 const steps=[
  {id:'why',label:'用途与模型',title:'为什么可以试试 Grok Bot？',goal:'重点了解 Opus 5.5 的自动路由，以及 Grok Bot 和 Claude 官网的区别，再决定是否安装。',check:'我已了解用途和自动选择模型的方式。'},
  {id:'download',label:'下载与安装',title:'从官网下载，安装到自己的电脑',goal:'本教程按 Windows 截图演示。安装路径可选有足够空间的磁盘，安装后打开 Grok Bot。',check:'我已下载并安装 Grok Bot，打开了应用。'},
  {id:'login',label:'登录账号',title:'选择登录方式，登录自己的账号',goal:'从 Grok Bot 应用发起登录，在打开的网页完成账号登录，然后进入套餐页。',check:'我已登录正确账号，并看到套餐或已有权限页面。'},
  {id:'plan',label:'选择套餐',title:'选择包含 Grok Bot 的套餐',goal:'最低选 Premium，常规 US$30/月。常见首月半价优惠为 US$15，第一个月结束后恢复 US$30/月。已有权限时，用同一账号登录。',check:'我已确认本次订阅或已有账号权益。'},
  {id:'card',label:'选择支付方式',title:'选择支付方式，完成验证或付款',goal:'可以使用银行卡，也可以选择支付宝支付验证（推荐）。先确认本次金额，再完成所选方式的操作。',check:'我已完成所选方式的验证或付款，并核对账号权益。'},
  {id:'initialize',label:'回到应用',title:'确认 Sign in，等待电脑初始化',goal:'验证或权限开通后，返回 Grok Bot 应用，确认登录同一个账号，等待初始化完成。',check:'我已进入 Grok Bot 聊天工作区。'},
  {id:'use',label:'第一次使用',title:'发一条小任务，拿到可检查的结果',goal:'先用小游戏或文字整理验证使用流程，再逐渐增加任务复杂度。',check:'我已发送任务，并看到回复或下载结果。'}
 ];
 const key='grokbot-reading-v1';let storage=true,state={version:2,current:'why',plan:null,payment:'alipay',done:[],checks:{}};
 try{const old=JSON.parse(localStorage.getItem(key));if(old&&typeof old==='object'){if(steps.some(s=>s.id===old.current))state.current=old.current;if(['pro','included'].includes(old.plan))state.plan=old.plan;if(['card','alipay'].includes(old.payment))state.payment=old.payment;state.done=[...new Set((Array.isArray(old.done)?old.done:[]).filter(id=>steps.some(s=>s.id===id)))];for(const s of steps)state.checks[s.id]=old.checks?.[s.id]===true;if(old.version!==2){state.done=state.done.filter(id=>!['plan','card'].includes(id));state.checks.plan=false;state.checks.card=false;}if(old.plan==='trial'){state.plan=null;state.done=state.done.filter(id=>!['plan','card'].includes(id));state.checks.plan=false;state.checks.card=false;}}}catch{storage=false;}
 const query=new URLSearchParams(location.search);const routeSteps=()=>steps;const asked=query.get('step');if(steps.some(s=>s.id===asked))state.current=asked;
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(state));}catch{storage=false;}$('#grokbot-storage').textContent=storage?'学习进度保存在此浏览器':'浏览器未允许保存；本次仍可正常阅读。';};
 const share=()=>new URL(`tutorials.html?guide=grokbot&step=${state.current}`,location.href).href;
 const rows=items=>`<ol class="grokbot-instructions">${items.map(([title,body])=>`<li><h3>${title}</h3><p>${body}</p></li>`).join('')}</ol>`;
 const notice=(title,body)=>`<aside class="grokbot-note"><strong>${title}</strong><p>${body}</p></aside>`;
 function figure(id,zoom=false){const f=figures[id],box=f.view.join(' ');return `<${zoom?'div':'button'} ${zoom?'class="grokbot-enlarged"':'type="button" class="grokbot-zoom" data-grokbot-figure="'+id+'" aria-label="放大图解：'+esc(f.title)+'"'}><svg class="grokbot-screenshot" viewBox="${box}" role="img" aria-label="${esc(f.title)}"><title>${esc(f.title)}</title><image ${window.GuideImages.svg(f.src,f,zoom)}/><g class="grokbot-marks" aria-hidden="true">${f.marks.map(([x,y,w,h,n])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"/><circle cx="${x+15}" cy="${y+15}" r="23"/><text x="${x+15}" y="${y+15}">${n}</text>`).join('')}</g></svg>${zoom?'':'<span>点击放大图解</span>'}</${zoom?'div':'button'}>`;}
 function image(id){const f=figures[id];return `<figure class="grokbot-figure">${figure(id)}<div class="grokbot-image-error" hidden><p role="status">图解暂未加载。文字步骤仍可阅读；点击重试加载原图。</p><button type="button" class="button secondary" data-grokbot-retry="${id}">重新加载图解</button></div><figcaption><strong>${f.title}</strong><p>${f.caption}</p><ol class="grokbot-legend">${f.legend.map(line=>`<li>${line}</li>`).join('')}</ol></figcaption></figure>`;}
 function planChoice(){const options=[['pro','订阅 Premium：US$30/月','出现首月 50% 优惠时，第一个月 US$15；之后 US$30/月。'],['included','已经有可用订阅','Premium、Super、Ultra 用同一账号登录；旧版 Cursor 或 Grok 订阅按官方说明关联。']];return `<fieldset class="grokbot-route-choice"><legend>选择你的用途</legend><div class="grokbot-route-options">${options.map(([id,title,body])=>`<label><input type="radio" name="grokbot-plan" value="${id}" ${state.plan===id?'checked':''}><span><strong>${title}</strong><span>${body}</span></span></label>`).join('')}</div></fieldset>`;}
 function paymentChoice(){return `<fieldset class="grokbot-route-choice"><legend>选择支付方式</legend><div class="grokbot-route-options">${[['card','绑卡验证','使用已有银行卡，或按本站教程准备虚拟卡。'],['alipay','支付宝支付验证（推荐）','在支付宝核对金额和自动扣费授权后，完成支付验证。']].map(([id,title,body])=>`<label><input type="radio" name="grokbot-payment" value="${id}" ${state.payment===id?'checked':''}><span><strong>${title}</strong><span>${body}</span></span></label>`).join('')}</div></fieldset>`;}
 function content(id){switch(id){
 case 'why':return rows([
  ['想用 Opus 5.5，又不想反复折腾 Claude 官网登录','Grok Bot 提供另一种任务入口，平台可以把任务路由给 Opus 5.5。你登录的是 Grok Bot 的账号，不是把自己的 Claude 账号导进去。'],
  ['不只是聊天，还能做出文件和执行任务','Grok Bot 有自己的云电脑，可以查资料、写代码、制作网页和整理文件，还能让多个 Bot 分工协作。把目标、资料和输出要求说清楚，就可以把任务交给它推进；你离开电脑后，工作仍可继续，完成后再查看结果、下载文件。']
 ])+`<article class="grokbot-source"><h3>热门原帖：马斯克宣布按任务选择模型</h3><p>2026年10月7日，Elon Musk 在 X 宣布 Grok Bot 按任务选择更适合的后端，并点名 Opus 5.5、Midjourney 和 Suno。</p><small>检索时 X 显示约 7,952.8 万浏览量 · 2026年10月13日核对。热度反映传播范围，不是使用效果保证。</small>${external('打开马斯克的 X 原帖',post)}${external('核对官方模型说明',models)}</article>`+notice('自动选择，不能手动锁定 Opus 5.5','官方说明 Grok Bot 没有模型选择器，也不显示每次请求背后的具体模型。可以体验它的结果，但不要把「每条消息一定使用 Opus 5.5」当作前提。')+`<table class="grokbot-proof-table"><thead><tr><th>名称 / 能力</th><th>该怎样理解</th></tr></thead><tbody><tr><td>Opus 5.5</td><td>官方模型说明已提及其路由；由平台选择。</td></tr><tr><td>xAI 与第三方模型</td><td>模型组合会随平台更新，任务之间可能不同。</td></tr><tr><td>Midjourney / Suno</td><td>原帖点名图片和音乐方向；本教程不把它们写成每个账号都已开放的按钮。</td></tr></tbody></table>`+external('查看 Grok Bot 官方介绍',launch);
 case 'download':return rows([
  ['点击下面的官网入口','打开 x.ai 的 Introducing Grok Bot 页面，找到正文里的「Windows 版下载」，位置见图 1。'],
  ['下载完成后，运行安装程序','打开浏览器下载列表或电脑的「下载」文件夹，双击刚下载的安装文件。按安装向导继续；出现安装位置选项时，选择有足够空间的磁盘和文件夹。'],
  ['安装完成，打开 Grok Bot','从桌面快捷方式或开始菜单打开 Grok Bot，进入登录流程。这里只安装客户端，不用先安装另一个 Claude 客户端。']
 ])+external('前往 Grok Bot 官方下载页',launch,'button primary')+image('download');
 case 'login':return rows([
  ['在应用中发起登录','打开 Grok Bot，点击应用中的登录入口，让它打开账号登录网页。'],
  ['选一种自己的登录方式','按图 2 选择 Google、X、Apple、GitHub 或邮箱。已有账号就选原来使用的方式；没有账号，点击底部「注册」并完成网页步骤。'],
  ['登录成功，进入套餐或权限页面','看到 Get Started with Grok Bot 后进入下一步。已有权限时可能直接要求确认应用登录，可查看「回到应用」。']
 ])+image('login');
 case 'plan':return planChoice()+notice('这次选择：'+(state.plan==='pro'?'Premium · US$30/月':state.plan==='included'?'使用已有订阅':'尚未选择'),state.plan==='pro'?'在下图选择 Premium。截图首月优惠为 US$15，之后 US$30/月；付款前核对自己页面上的金额。':state.plan==='included'?'已有 Premium、Super 或 Ultra 时，直接使用同一账号。旧版 Cursor 付费账号或合资格 Grok 订阅，按官方说明登录或关联；权益已生效时无需重复订阅。':'Plus 不包含 Grok Bot。新订阅从 Premium 开始；已有可用订阅时，选择已有权益路线。')+image('plan')+external('查看完整套餐截图',figures.plan.src)+external('核对官方套餐与用量说明',plans);
 case 'card':return (state.plan==='included'?notice('已有权益，先确认账号','如果 Grok Bot 已能使用，直接进入下一步「回到应用」。'):'')+paymentChoice()+(state.payment==='alipay'?rows([
 ['选择「支付宝」','在付款方式中点击「支付宝」，按页面要求填写必要的账单资料。'],
 ['确认今日金额和续费安排','新截图显示首月 US$15、之后 US$30/月。核对自己的实际金额，再点击「同意、订阅并支付」。'],
 ['在支付宝完成支付验证','页面会跳转到支付宝。核对商户、金额及自动扣费授权，确认后返回 Grok，查看订阅结果。']
 ])+image('alipay'):rows([
 ['准备本人银行卡','已有可用卡片可直接填写。没有卡片时，打开下方虚拟卡教程，完成后返回。'],
 ['填写卡片和账单资料','选择「银行卡」，填写本人卡号、有效期、安全码，以及页面要求的国家、地址等账单资料。'],
 ['核对金额，再提交','看清本次金额和之后的续费安排，按当前页面完成验证或付款，最后返回账号核对订阅结果。']
 ])+`<a class="button secondary" href="tutorials.html?guide=payment&from=grokbot">没有卡？查看虚拟卡教程${arrow}</a>`+image('card'));
 case 'initialize':return rows([
  ['返回 Grok Bot 应用，完成登录确认','如果网页提示打开 Grok Bot，允许打开刚安装的应用。看到图 6 的 Sign in to Grok Bot 时，核对中间账号后点击黑色 Sign in；账号不对就点击 sign in with another account。'],
  ['等待初始化，不要反复重新安装','回到应用出现「正在设置 Grok Bot 的电脑」，说明它正在准备运行环境。保持网络连接，等待进入聊天界面，见图 7。'],
  ['进入工作区后再发任务','初始化完成后应看到对话列表和底部消息框。如果长时间停在设置页，先检查网络、退出重开应用，并确认应用与网页使用同一账号。']
 ])+image('authorize')+image('initialize');
 case 'use':return rows([
  ['在消息框发送下面的任务','从底部消息框输入或粘贴任务。先做一个无需外部账号的小任务，方便检查生成结果。'],
  ['等回复，下载生成文件','图 8 中回复提供 pvz.html。点击文件右侧下载图标，找到下载的文件，用浏览器打开并试玩。'],
  ['发现问题，继续在同一对话里说明','告诉它哪一步没反应、需要修改什么，让它迭代文件。代码生成后要实际打开检查；完成一个小任务后，再尝试资料整理、代码或图片任务。']
 ])+`<section class="grokbot-command"><h3>第一次任务，可以这样写</h3><p>${esc(firstTask)}</p><button type="button" class="button secondary" data-grokbot-copy="first">复制示例任务${copyIcon}</button></section>`+image('use')+notice('不用另找 Opus 切换按钮','把目标、材料、输出格式和验收方式说清楚，模型选择由 Grok Bot 处理。使用量可在 Settings → Usage & Billing 查看。')+external('官方模型与用量说明',models);
 }}
 const faqs=[
 ['可以一直指定 Opus 5.5 吗？','不能。官方说明没有手动模型选择器，平台按任务路由，也不显示每次请求的底层模型。'],
 ['Grok Bot 最低选什么套餐？','新订阅最低选 Premium，常规 US$30/月。出现首月半价时，第一个月 US$15，之后 US$30/月；Plus 不包含 Grok Bot。'],
 ['推荐哪种支付方式？','新订阅推荐选择支付宝，按支付宝页面确认金额和自动扣费授权；也可选择银行卡。14 天邀请试用按活动入口的要求完成。'],
 ['能用之前开通 Plus 的乐享卡吗？','站主这次用该卡完成了验证。打开本人卡片详情，把卡号、有效期、安全码和账单资料填入表单。'],
 ['已经有 SuperGrok 或 Cursor Pro，还要再买一次吗？','先用已有 Cursor 账号登录，或从套餐页 Link Grok Account 关联合资格 Grok 订阅。权限有效时不需要重复购买。'],
 ['为什么新旧套餐页面不同？','新版 Premium、Super、Ultra 包含 Grok Bot，直接用同一账号登录。旧版 Cursor 付费套餐及关联订阅仍按官方说明管理。'],
 ['一直停在正在设置电脑怎么办？','先确认网络正常、应用和网页账号一致；退出再打开应用。如果仍停住，记录客户端版本和提示，到交流群一起排查。'],
 ['Grok Bot 能解封我的 Claude 账号吗？','不能。它是另一种使用模型和执行任务的入口，不是 Claude 账号解封工具。原账号限制仍需通过 Claude 官方处理。']
 ];
 document.body.classList.add('grokbot-route');document.title='Grok Bot 安装与使用 · AI 使用指南';
 $('#guide-title').textContent='把 Grok Bot 用起来，一步一步来。';$('#guide-description').textContent='了解 Opus 5.5 与自动选模型，再完成下载、登录、选套餐、选择支付方式和初始化。';
 $('[data-topic="grokbot"]').setAttribute('aria-current','page');
 $('#reading-content').innerHTML=`<section class="grokbot-intro"><h2>先看用途，再照图完成第一次任务</h2><p>Grok Bot 是可以执行任务的智能体。它能自动调用包括 Opus 5.5 在内的后端模型，不需要在 Claude 官网登录。如果你经常遇到 Claude 账号限制，可以了解这条替代使用入口；它不是 Claude 解封方法，也不能手动保证每次都使用 Opus 5.5。</p><p><a class="grokbot-link" href="grok-trial.html">领取 14 天邀请试用，查看图文步骤${arrow}</a></p><p class="grokbot-trial-handoff"><strong>已经通过邀请领取试用？</strong>用同一账号登录，先确认已有权限。权限已生效时直接使用，无需再次领取、购买套餐或绑定银行卡。</p><p class="grokbot-intro-meta">Windows 图解 · 更新于 <time datetime="2026-11-02">2026年11月2日</time></p></section><div class="grokbot-workspace"><aside class="grokbot-sidebar" aria-label="Grok Bot 学习进度"><div class="grokbot-progress-line"><span id="grokbot-progress-copy"></span><strong id="grokbot-percent"></strong></div><progress id="grokbot-progress" max="7" aria-label="Grok Bot 教程完成进度"></progress><nav id="grokbot-nav" aria-label="Grok Bot 教程步骤"></nav><p id="grokbot-storage"></p><button id="grokbot-reset" class="grokbot-link" type="button">重置 Grok Bot 学习进度</button></aside><article id="grokbot-panel" aria-labelledby="grokbot-title"></article></div><dialog id="grokbot-image-dialog" aria-labelledby="grokbot-image-title"><div class="grokbot-dialog-head"><h2 id="grokbot-image-title"></h2><button type="button" class="button secondary" id="grokbot-image-close" aria-label="关闭 Grok Bot 图解">关闭</button></div><div id="grokbot-image-content"></div><p id="grokbot-image-caption"></p></dialog>`;
 $('#help-title').innerHTML='Grok Bot 卡在哪一步，<br>按页面提示一起排查。';
 $('.faq-list').innerHTML=faqs.map(([q,a])=>`<details><summary>${esc(q)}<svg class="icon" aria-hidden="true"><use href="#t-plus"/></svg></summary><p>${esc(a)}</p></details>`).join('');
 $('#faq-search').placeholder='搜索：登录、价格、支付宝、绑卡、初始化';
 function filter(){const q=$('#faq-search').value.trim().toLowerCase();let n=0;$('.faq-list').querySelectorAll('details').forEach(d=>{d.hidden=!!q&&!d.textContent.toLowerCase().includes(q);if(!d.hidden)n++;if(q&&!d.hidden)d.open=true;});$('#faq-count').textContent=q?`找到 ${n} 个相关问题`:`${faqs.length} 个 Grok Bot 常见问题`;$('#faq-empty').hidden=n>0;$('#clear-faq').hidden=!q;}
 function clear(){$('#faq-search').value='';$('.faq-list').querySelectorAll('details').forEach(d=>d.open=false);filter();$('#faq-search').focus();}
 $('#faq-search').oninput=filter;$('#clear-faq').onclick=clear;$('#restore-faq').onclick=clear;filter();
 async function copy(text,label){try{await navigator.clipboard.writeText(text);$('#toast').textContent=label+'已复制';$('#toast').classList.add('visible');setTimeout(()=>$('#toast').classList.remove('visible'),2200);}catch{$('#copy-fallback').hidden=false;$('#copy-text').value=text;$('#copy-text').focus();$('#copy-text').select();}}
 const template=()=>`我遇到的 Grok Bot 问题：\n当前步骤：${steps.find(s=>s.id===state.current).label}\n设备与 Grok Bot 版本：\n页面提示原文：\n已尝试的操作：\n步骤链接：${share()}\n截图请遮挡手机号、邮箱、验证码、卡号和安全码。`;
 function progress(){const active=routeSteps(),n=active.filter(s=>state.done.includes(s.id)).length;$('#grokbot-progress').max=active.length;$('#grokbot-progress').value=n;$('#grokbot-progress-copy').textContent=`已完成 ${n} / ${active.length} 步`;$('#grokbot-percent').textContent=Math.round(n/active.length*100)+'%';$('#grokbot-nav').innerHTML=active.map((s,i)=>`<button type="button" data-grokbot-step="${s.id}" ${s.id===state.current?'aria-current="step"':''}><span>${state.done.includes(s.id)?'<svg class="icon" aria-hidden="true"><use href="#t-check"/></svg>':String(i+1).padStart(2,'0')}</span>${s.label}</button>`).join('');}
 function go(id){if(!routeSteps().some(s=>s.id===id))return;state.current=id;render(true);}
 function render(focus=false){const active=routeSteps(),i=active.findIndex(s=>s.id===state.current),base=active[i],step={...base};const needsChoice=step.id==='plan'&&!state.plan;progress();
  $('#grokbot-panel').innerHTML=`<header class="grokbot-panel-head"><h2 id="grokbot-title" tabindex="-1">${step.title}</h2><span>${String(i+1).padStart(2,'0')} / ${String(active.length).padStart(2,'0')}</span></header><p class="grokbot-goal">${step.goal}</p>${content(step.id)}<div class="grokbot-complete"><label><input type="checkbox" id="grokbot-check" ${needsChoice?'disabled':''} ${state.checks[step.id]?'checked':''}><span>${step.check}</span></label><p>勾选记录会保存；也可以直接点击侧栏查看其他步骤。</p><div class="grokbot-actions"><button type="button" class="button secondary" id="grokbot-prev" ${i===0?'disabled':''}>上一步</button><button type="button" class="button primary" id="grokbot-next" ${!needsChoice&&state.checks[step.id]?'':'disabled'}>${needsChoice?'先选择套餐用途':i===active.length-1?'确认完成，查看记录':'确认完成，进入'+active[i+1].label}${arrow}</button></div><p id="grokbot-finished" role="status" hidden></p></div><div class="grokbot-bottom-links"><button type="button" class="grokbot-link" id="grokbot-copy-step">复制本步链接</button><button type="button" class="grokbot-link" id="grokbot-copy-question">复制提问模板</button></div>`;
  $('#grokbot-check').onchange=event=>{state.checks[step.id]=event.target.checked;if(!event.target.checked)state.done=state.done.filter(id=>id!==step.id);save();progress();$('#grokbot-next').disabled=needsChoice||!event.target.checked;};
  $('#grokbot-prev').onclick=()=>go(active[Math.max(0,i-1)].id);
  $('#grokbot-next').onclick=()=>{if(needsChoice||!state.checks[step.id])return;if(!state.done.includes(step.id))state.done.push(step.id);save();if(i<active.length-1)go(active[i+1].id);else{progress();$('#grokbot-finished').hidden=false;$('#grokbot-finished').textContent=`已记录 ${active.filter(s=>state.done.includes(s.id)).length} / ${active.length} 步。${active.every(s=>state.done.includes(s.id))?'这条教程已完成，可以随时回看。':'还有未确认的步骤，可从侧栏回看。'}`;}};
  document.querySelectorAll('input[name="grokbot-plan"]').forEach(input=>input.onchange=()=>{state.plan=input.value;state.checks.plan=false;state.done=state.done.filter(id=>id!=='plan');render();document.querySelector('input[name="grokbot-plan"]:checked')?.focus({preventScroll:true});});
  document.querySelectorAll('input[name="grokbot-payment"]').forEach(input=>input.onchange=()=>{state.payment=input.value;state.checks.card=false;state.done=state.done.filter(id=>id!=='card');render();document.querySelector('input[name="grokbot-payment"]:checked')?.focus({preventScroll:true});});
  $('#grokbot-copy-step').onclick=()=>copy(share(),'本步链接');$('#grokbot-copy-question').onclick=()=>copy(template(),'提问模板');
  document.querySelectorAll('#grokbot-panel .grokbot-figure').forEach(picture=>{const img=picture.querySelector('image'),button=picture.querySelector('.grokbot-zoom'),failed=picture.querySelector('.grokbot-image-error');img.addEventListener('error',()=>{failed.hidden=false;button.disabled=true;button.querySelector('span').textContent='图解未加载，请点击下面重试';});img.addEventListener('load',()=>{failed.hidden=true;button.disabled=false;button.querySelector('span').textContent='点击放大图解';});picture.querySelector('[data-grokbot-retry]').onclick=event=>{const id=event.currentTarget.dataset.grokbotRetry;button.disabled=false;failed.hidden=true;img.setAttribute('href',figures[id].src+'?retry='+Date.now());button.querySelector('span').textContent='正在重新加载图解…';};});
  $('#question-context').textContent=`当前：Grok Bot / ${step.label}。带上具体页面提示，我们一起排查。`;$('#context-support').href=`support.html?topic=grokbot&step=${step.id}#question-template`;$('#empty-support').href=$('#context-support').href;
  $('#step-announcement').textContent=`Grok Bot 第 ${i+1} 步，共 ${active.length} 步：${step.title}`;
  save();try{history.replaceState(null,'',share());}catch{}
  if(focus){$('#grokbot-title').focus({preventScroll:true});$('#grokbot-panel').scrollIntoView({block:'start',behavior:'instant'});}
 }
 let previousFigure=null;
 document.addEventListener('click',event=>{const step=event.target.closest('[data-grokbot-step]');if(step)go(step.dataset.grokbotStep);const btn=event.target.closest('[data-grokbot-copy]');if(btn){const id=btn.dataset.grokbotCopy;copy(firstTask,'任务示例');}const zoom=event.target.closest('[data-grokbot-figure]');if(zoom){const id=zoom.dataset.grokbotFigure;previousFigure=zoom;$('#grokbot-image-title').textContent=figures[id].title;$('#grokbot-image-content').innerHTML=figure(id,true);$('#grokbot-image-caption').textContent=figures[id].caption;$('#grokbot-image-dialog').showModal();}});
 $('#grokbot-image-close').onclick=()=>$('#grokbot-image-dialog').close();$('#grokbot-image-dialog').addEventListener('close',()=>previousFigure?.focus({preventScroll:true}));
 $('#grokbot-reset').onclick=()=>$('#reset-dialog').showModal();$('#reset-title').textContent='重置 Grok Bot 学习进度？';$('#cancel-reset').onclick=()=>$('#reset-dialog').close();$('#confirm-reset').onclick=()=>{state={version:2,current:'why',plan:null,payment:'alipay',done:[],checks:{}};$('#reset-dialog').close();render(true);};
 $('#copy-question').onclick=()=>copy(template(),'提问模板');$('.menu-toggle').onclick=()=>{const open=$('#top-nav').classList.toggle('open');$('.menu-toggle').setAttribute('aria-expanded',String(open));};
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&$('#top-nav').classList.contains('open')){$('#top-nav').classList.remove('open');$('.menu-toggle').setAttribute('aria-expanded','false');$('.menu-toggle').focus();}});
 window.addEventListener('popstate',()=>{const params=new URLSearchParams(location.search);const id=params.get('step');state.current=routeSteps().some(s=>s.id===id)?id:'why';render(true);});
 render();
})();
