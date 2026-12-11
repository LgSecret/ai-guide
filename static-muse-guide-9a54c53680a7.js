/* Muse: source screenshots, user-controlled sign-in and a separate learning record. */
(() => {
 'use strict';
 if(new URLSearchParams(location.search).get('guide')!=='muse')return;
 const $=selector=>document.querySelector(selector);
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const arrow='<svg class="icon" aria-hidden="true"><use href="#t-arrow"/></svg>';
 const copyIcon='<svg class="icon" aria-hidden="true"><use href="#t-copy"/></svg>';
 const inviteCode='LZKLC4',join='https://muse.ai/join';
 const command='打开 https://muse.ai，找到注册或登录入口。进入登录页面后立即暂停，将浏览器控制权交给我。不要自行填写任何账号信息，等我完成登录后再继续执行后续任务。';
 const firstTask='请用中文介绍你能帮我做哪些事情。然后把我今天需要完成的事情整理成待办清单。先问我具体任务，不要自行访问我的账号或执行外部操作。';
 const official='https://learn.chatgpt.com/docs/browser';
 const external=(label,url,cls='muse-link')=>`<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}${arrow}</a>`;
 const figures={
  waitlist:{src:'assets/muse/waitlist.jpg.webp',w:1178,h:1420,view:[0,420,1178,820],title:'看到「你已加入等候名单」时，先认清当前状态',caption:'图中提示 Muse 尚未在当前识别的国家或地区开放。这是等候名单页面，还没有进入 Muse 工作区。',marks:[[65,720,1045,270,'1']],legend:['查看地区提示；「已加入」指加入等候名单。']},
  work:{src:'assets/muse/work.png.webp',w:1985,h:1386,view:[140,80,1845,1290],title:'发送命令后，点击「打开云浏览器」',caption:'先在 ChatGPT Work 中发送复制好的命令。待任务暂停在登录页后，点击按钮打开云浏览器。',marks:[[545,120,800,150,'1'],[180,530,280,80,'2'],[180,1195,1150,170,'3']],legend:['粘贴本页命令，要求在登录页暂停。','点击「打开云浏览器」。','使用 Work 模式；图中输入区显示 ChatGPT Work。']},
  login:{src:'assets/muse/login.png.webp',w:1986,h:1374,view:[770,245,1180,870],title:'在云浏览器的 Muse 页面里，自己完成登录',caption:'确认地址栏为 muse.ai，再在「登录或创建账户」表单中输入自己的手机号或邮箱，点击「继续」。',marks:[[1170,705,380,140,'1']],legend:['手机号或邮箱 →「继续」；验证码由自己填写。']},
  age:{src:'assets/muse/age-safe.png.webp',x:1340,y:290,w:1180,h:840,view:[1340,290,1180,840],title:'进入「验证年龄」后，按表单填写卡片信息',caption:'截图只聚焦右侧 Muse 验证页面。站主本次用此前充值 Plus 的乐享卡完成了年龄验证。',marks:[[1750,535,360,70,'1'],[1750,615,360,240,'2'],[1750,890,360,48,'3']],legend:['阅读 1 美元验证款及退款时间说明。','填写本人卡号、有效期、安全码和账单信息。','检查无误后，由自己点击「确认」。']},
  ready:{src:'assets/muse/ready.png.webp',w:2549,h:1403,view:[0,0,2549,1403],title:'出现聊天工作区，开始和 Muse 对话',caption:'图中已经出现 Muse 的欢迎对话、消息输入框，以及右侧「已连接」状态。名字选项只是示例，可以自行命名。',marks:[[2200,250,190,95,'1'],[520,1290,1100,95,'2'],[28,1330,52,60,'3']],legend:['检查 Muse「已连接」状态。','在底部「消息」框输入第一条任务。','左下角菜单用于查找设置等入口。']},
  'invite-settings':{src:'assets/muse/invite-settings.png.webp',w:1269,h:960,view:[36,40,1210,890],title:'图 1：设置 → 通用 → 兑现邀请码',caption:'进入 Muse「设置」后，选择左侧「通用」，再点击右侧带礼物图标的「兑现邀请码」。',marks:[[72,129,288,49,'1'],[421,540,791,86,'2']],legend:['点击左侧「通用」。','点击右侧「兑现邀请码」。']},
  'invite-redeem':{src:'assets/muse/invite-redeem.png.webp',w:753,h:824,view:[0,0,753,824],title:'图 2：输入邀请码，点击「确认」',caption:'复制上方的邀请码，填入六个输入格。检查代码完整后，点击底部「确认」。',marks:[[14,328,725,60,'1'],[112,423,537,90,'2'],[45,691,671,70,'3']],legend:['在加入后的 48 小时内兑换，双方各得 10 亿 Muse 词元。','点击上方「复制邀请码」，填写六位邀请码。','填写完毕后点击「确认」，查看兑换结果。']}
 };
 const steps=[
  {id:'prepare',label:'选择当前情况',title:'先登录 Muse，再选择你看到的页面',goal:'先在自己的浏览器中注册或登录 muse.ai。能直接进入年龄认证，就直接绑卡验证；只有登录后仍提示地区未开放，才需要查看云浏览器方法。',check:'我已登录 Muse，并确认当前页面属于上面选中的情况。'},
  {id:'work',label:'打开云浏览器',title:'切换到 Work，复制命令并发送',goal:'把打开网站交给 ChatGPT；登录信息由自己填写。邀请码先保存在这里，注册完成后再到 Muse 设置兑换。',check:'我已发送命令，并找到打开云浏览器的入口。'},
  {id:'login',label:'自己完成登录',title:'打开云浏览器，登录自己的 Muse 账号',goal:'在 Muse 页面中完成登录，观察下一页是年龄验证、等候名单，还是聊天工作区。',check:'我已自己完成登录，并确认登录后的页面状态。'},
  {id:'verify',label:'完成年龄验证',title:'使用本人卡片，完成年龄验证',goal:'站主这次登录后进入了年龄验证页，并用此前充值 Plus 的虚拟卡通过验证。已有可用卡片可以从这里继续。',check:'我已完成官方要求的年龄验证，或确认账号无需此步。'},
  {id:'invite',label:'兑换邀请码',title:'加入后的 48 小时内，兑换邀请码',goal:'邀请码是在加入 Muse 后到「设置」中兑换的；打开注册链接本身不会自动填写邀请码。',check:'我已在 Muse 设置中提交邀请码，并查看兑换结果。'},
  {id:'use',label:'开始使用 Muse',title:'确认进入工作区，发送第一条任务',goal:'先完成欢迎对话，再试一条简单的中文任务，确认输入和回复都正常。',check:'我已进入 Muse 工作区，发送任务并看到回复。'}
 ];
 const key='muse-reading-v1';let storage=true,state={current:'prepare',route:null,done:[],checks:{}};
 try{const old=JSON.parse(localStorage.getItem(key));if(old&&typeof old==='object'){if(steps.some(s=>s.id===old.current))state.current=old.current;if(['direct','cloud'].includes(old.route))state.route=old.route;state.done=[...new Set((Array.isArray(old.done)?old.done:[]).filter(id=>steps.some(s=>s.id===id)))];for(const s of steps)state.checks[s.id]=old.checks?.[s.id]===true;}}catch{storage=false;}
 const query=new URLSearchParams(location.search);if(['direct','cloud'].includes(query.get('route')))state.route=query.get('route');
 const routeSteps=()=>state.route==='direct'?steps.filter(s=>!['work','login'].includes(s.id)):steps;
 const asked=query.get('step');if(routeSteps().some(s=>s.id===asked))state.current=asked;if(!routeSteps().some(s=>s.id===state.current))state.current='prepare';
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(state));}catch{storage=false;}$('#muse-storage').textContent=storage?'学习进度保存在此浏览器':'浏览器未允许保存；本次仍可正常阅读。';};
 const share=()=>new URL(`tutorials.html?guide=muse&step=${state.current}${state.route?'&route='+state.route:''}`,location.href).href;
 const rows=items=>`<ol class="muse-instructions">${items.map(([title,body])=>`<li><h3>${title}</h3><p>${body}</p></li>`).join('')}</ol>`;
 const notice=(title,body)=>`<aside class="muse-note"><strong>${title}</strong><p>${body}</p></aside>`;
 function figure(id,zoom=false){const f=figures[id],box=f.view.join(' ');return `<${zoom?'div':'button'} ${zoom?'class="muse-enlarged"':'type="button" class="muse-zoom" data-muse-figure="'+id+'" aria-label="放大图解：'+esc(f.title)+'"'}><svg class="muse-screenshot" viewBox="${box}" role="img" aria-label="${esc(f.title)}"><title>${esc(f.title)}</title><image ${window.GuideImages.svg(f.src,f,zoom)}/><g class="muse-marks" aria-hidden="true">${f.marks.map(([x,y,w,h,n])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"/><circle cx="${x+15}" cy="${y+15}" r="23"/><text x="${x+15}" y="${y+15}">${n}</text>`).join('')}</g></svg>${zoom?'':'<span>点击放大图解</span>'}</${zoom?'div':'button'}>`;}
 function image(id){const f=figures[id];return `<figure class="muse-figure">${figure(id)}<div class="muse-image-error" hidden><p role="status">图解暂未加载。文字步骤仍可阅读；点击重试加载原图。</p><button type="button" class="button secondary" data-muse-retry="${id}">重新加载图解</button></div><figcaption><strong>${f.title}</strong><p>${f.caption}</p><ol class="muse-legend">${f.legend.map(line=>`<li>${line}</li>`).join('')}</ol></figcaption></figure>`;}
 const invite=()=>`<section class="muse-invite" aria-label="Muse 邀请信息"><div><h3>加入后，记得兑换 10 亿词元</h3><p>加入后的 <strong>48 小时内</strong>，在 Muse「设置」兑现邀请码。按这份邀请说明，你和邀请人可分别获得 <strong>10 亿个 Muse 词元</strong>。</p><p class="muse-code"><code>${inviteCode}</code><button type="button" class="button secondary" data-muse-copy="${inviteCode}" aria-label="复制邀请码 ${inviteCode}">复制邀请码${copyIcon}</button></p>${external('Muse 加入入口',join)}<p class="muse-small">这里先复制代码；完成登录和年龄验证后，再到「兑换邀请码」这一步操作。</p></div></section>`;
 function routeChoice(){return `<fieldset class="muse-route-choice"><legend>登录后，你看到哪一种情况？</legend><div class="muse-route-options"><label><input type="radio" name="muse-route" value="direct" ${state.route==='direct'?'checked':''}><span><strong>已进入「验证年龄」页面</strong><span>没有地区未开放提示。直接用本人卡片完成验证，无需再到 GPT 云电脑登录。</span></span></label><label><input type="radio" name="muse-route" value="cloud" ${state.route==='cloud'?'checked':''}><span><strong>仍提示「地区未开放 / 等候名单」</strong><span>已经注册并登录，但被地区提示挡住。继续查看 ChatGPT Work 云浏览器实测方法。</span></span></label></div></fieldset>`;}
 function content(id){switch(id){
  case 'prepare':return external('先打开 Muse，注册或登录',join)+routeChoice()+(state.route==='direct'?notice('直接绑卡验证即可','你已经能进入年龄认证页面，接下来直接在当前 Muse 页面填写本人卡片信息并验证。确认此步后，教程会跳过云浏览器的两个步骤。')+invite()+image('age'):state.route==='cloud'?rows([
   ['确认是登录后的地区提示','已经在 muse.ai 完成注册或登录，但页面仍显示「地区未开放」或「你已加入等候名单」，才按这条路线继续。'],
   ['准备网页版 ChatGPT 的 Work 模式','用浏览器打开 chatgpt.com，登录后确认能进入 Work 并使用云浏览器。本教程在网页版操作，不要使用 ChatGPT App。OpenAI 官方说明：云浏览器在远程电脑中运行，与自己设备的浏览器分开；可用性取决于套餐、地区与工作区。'],
   ['准备自己的登录方式和本人卡片','准备能接收验证码的手机号或邮箱。已有此前用于 Plus 的乐享卡，可以先查看卡号、有效期、安全码、账单资料和美元余额。']
  ])+notice('先看清地区提示','网络出口可能影响地区识别，但等候名单提示本身不能证明是 IP 不干净，也可能与实际开放地区有关。云浏览器并非固定的美国住宅 IP 服务；若账号仍被要求等候，保留提示并等待官方开放。')+external('OpenAI 官方云浏览器说明',official)+image('waitlist'):'<p class="muse-route-prompt" role="status">先选与你当前页面一致的一项，下方会显示对应说明和截图。</p>');
  case 'work':return notice('请使用网页版 ChatGPT 的 Work 模式','用浏览器打开 chatgpt.com，登录后进入 Work 模式，再按下面的步骤操作。本教程请在网页版完成，不要在 ChatGPT App 中操作。')+external('打开网页版 ChatGPT','https://chatgpt.com/')+invite()+rows([
   ['在网页版 ChatGPT 中选择 Work','在浏览器中登录 ChatGPT，新建一个对话，将模式切换为 Work。截图里输入框显示「使用 ChatGPT Work」；这里是 Work，不是 Word 文档模式。'],
   ['复制下面的命令，粘贴并发送','点击「复制打开命令」，粘贴到 ChatGPT 输入框并发送。如出现访问 muse.ai 的请求，核对域名后允许本次访问。'],
   ['等任务暂停在登录页，再打开云浏览器','看到「已进入登录或创建账户页面，并暂停操作」一类回复后，点击「打开云浏览器」。出现接管按钮时，按提示接管。']
  ])+`<section class="muse-command" aria-labelledby="muse-command-title"><h3 id="muse-command-title">发送给 ChatGPT 的完整命令</h3><p>${esc(command)}</p><button type="button" class="button primary" data-muse-copy="command">复制打开命令${copyIcon}</button></section>`+image('work');
  case 'login':return rows([
   ['先确认右侧打开的是 Muse','点击「打开云浏览器」后，查看地址栏是否为 muse.ai。应看到「登录或创建账户」、手机号或邮箱输入框与「继续」按钮。'],
   ['自己输入手机号或邮箱，点击「继续」','在页面里填写自己的信息，按提示接收并输入验证码；出现密码或其他登录步骤时，也在安全登录表单或接管页面中自行完成。不要把密码、验证码发送到 ChatGPT 对话。'],
   ['按登录后的页面继续','出现「验证年龄」就进入下一步；已经进入聊天工作区，可直接查看第 5 步兑换邀请码。若仍是等候名单，保存提示，到交流群一起核对。']
  ])+image('login')+notice('本次实测的变化','站主提供的截图中，使用这条云浏览器路线登录后，下一页直接出现年龄验证，没有继续停在地区等候名单。');
  case 'verify':return rows([
   ['打开自己已有的虚拟卡详情','进入 Roogoo，打开之前充值 Plus 的乐享卡，查看卡号、有效期（月 / 年）与安全码。没有卡片时，先从下面的入口完成虚拟卡教程，再返回此步。'],
   ['按顺序填写年龄验证表单','先填写卡号，再填写 MM/YY 和安全码；国家或地区、邮编按自己的卡片账单资料填写。截图选择了英国，这是站主当时的界面，不能拿它替代你自己的账单地区。'],
   ['阅读验证款说明，再自己点击「确认」','图中提示扣除 US$1.00，并在 5–7 个工作日内退回。这笔是年龄验证款，不是 Muse 月费。确认余额可用、表单信息正确后，由自己提交；若出现银行验证，按页面要求完成。'],
   ['等待结果，确认进入 Muse','验证通过后应进入欢迎对话或聊天工作区。站主此次使用此前开通 Plus 的虚拟卡完成了验证；操作后查看自己的页面结果和卡片交易记录。']
  ])+`<div class="muse-resource"><a class="button secondary" href="tutorials.html?guide=payment&from=muse">还没有卡？查看详细虚拟卡教程${arrow}</a><p>大众版开卡教程继续使用原有店铺密令入口；完成后回到 Muse 的年龄验证步骤。</p></div>`+image('age');
  case 'invite':return invite()+rows([
   ['打开 Muse「设置」，选择「通用」','在 Muse 左下角菜单或账户入口打开「设置 / Settings」，点击左侧「通用」，再点击右侧带礼物图标的「兑现邀请码」，位置见图 1。不要在 ChatGPT 设置中寻找邀请码。'],
   ['填写六位邀请码','复制上方的邀请码，粘贴到弹窗的第一个输入格。也可以手动输入这六位字符。输入位置见图 2。'],
   ['点击「确认」，查看兑换结果','在加入后的 48 小时内完成兑换，你和邀请人各得 10 亿 Muse 词元。填写完整后，点击弹窗底部「确认」，查看成功提示和词元余额；若提示已兑换或过期，按页面提示处理。']
  ])+image('invite-settings')+image('invite-redeem')+notice('邀请码与注册链接是两步','从 https://muse.ai/join 加入后，到 Muse 设置中兑换上方的邀请码。');
  case 'use':return rows([
   ['完成欢迎对话，给智能体起个名字','进入后先阅读 Muse 的欢迎消息。页面询问名字时，可选系统建议，也可以输入自己喜欢的称呼。'],
   ['检查连接状态，发送一条简单任务','图中右侧显示「已连接」，底部有「消息」输入框。把下面的示例粘贴到消息框，发送后等待 Muse 回复。'],
   ['先从待办和文字整理开始','试着让 Muse 整理今天的计划、解释一段材料或起草文字；需要连接外部账号时，先看清授权范围和具体动作，再决定是否授权。']
  ])+`<section class="muse-command"><h3>第一条任务，可以这样写</h3><p>${esc(firstTask)}</p><button type="button" class="button secondary" data-muse-copy="first">复制第一条任务${copyIcon}</button></section>`+image('ready')+external('打开 Muse',join);
 }}
 const faqs=[
 ['没有 Work 或打开云浏览器的按钮，怎么办？','先用浏览器打开 chatgpt.com，登录并选择 Work，再让它执行本页的网页任务。本教程使用网页版，请不要在 ChatGPT App 中操作。云浏览器及网页登录能力取决于套餐、开放进度与工作区；查看本页链接的 OpenAI 官方说明。不要把本机浏览器窗口当成云浏览器。'],
 ['为什么还是显示地区未开放或等候名单？','这次教程记录的是站主成功进入年龄验证的过程。网络出口、实际开放范围和账号状态都可能影响页面；保留完整提示，到交流群说明当前步骤。没有获准使用时，等待 Muse 正式开放。'],
 ['1 美元是注册费或会员费吗？','本教程截图中是年龄验证款，页面写明 US$1.00 会在 5–7 个工作日内退回。查看自己的验证页面与卡片记录；它不是 Muse 会员订阅账单。'],
 ['可以用此前开通 Plus 的虚拟卡吗？','站主本次用同一张此前充值 Plus 的乐享卡完成了年龄验证。按步骤打开本人卡片详情，填写自己的卡片和账单资料，再由自己确认验证。'],
 ['邀请码什么时候填，在哪里填？','加入 Muse 后的 48 小时内，在 Muse 的设置中兑换上方的邀请码。'],
 ['词元没增加，应该先检查什么？','先看邀请码提交结果，核对邀请码是否输入完整、是否在 48 小时内，以及页面是否提示已经兑换或名额用完。保存不含账号隐私的结果截图，再到群里说明情况。'],
 ['密码、验证码和卡号要发给 ChatGPT 吗？','不用。在安全登录表单或自己接管的 Muse 页面中输入。复制的命令已经要求任务在登录页暂停；本教程也不收集账号或卡片信息。']
 ];
 document.body.classList.add('muse-route');document.title='Muse 注册与使用 · AI 使用指南';
 $('#guide-title').textContent='从注册，到第一次使用 Muse。';$('#guide-description').textContent='先看登录后的页面，再选择直接绑卡验证或云浏览器路线，最后兑换邀请码并开始使用。';
 $('[data-topic="muse"]').setAttribute('aria-current','page');
 $('#reading-content').innerHTML=`<section class="muse-intro"><h2>登录后，按你看到的页面继续</h2><p>本教程的云浏览器方法，针对已经在 muse.ai 注册并登录、但仍提示「当前地区不可用」或「你已加入等候名单」的用户。如果已经能直接进入年龄认证页，就在当前页面绑卡验证，无需再去 GPT 云电脑登录。先在第一步二选一，后续步骤会跟随你的情况切换。</p><p class="muse-intro-meta">站主实测图解 · 内容更新于 <time datetime="2026-10-13">2026年10月13日</time></p></section><div class="muse-workspace"><aside class="muse-sidebar" aria-label="Muse 学习进度"><div class="muse-progress-line"><span id="muse-progress-copy"></span><strong id="muse-percent"></strong></div><progress id="muse-progress" max="6" aria-label="Muse 教程完成进度"></progress><nav id="muse-nav" aria-label="Muse 教程步骤"></nav><p id="muse-storage"></p><button id="muse-reset" class="muse-link" type="button">重置 Muse 学习进度</button></aside><article id="muse-panel" aria-labelledby="muse-title"></article></div><dialog id="muse-image-dialog" aria-labelledby="muse-image-title"><div class="muse-dialog-head"><h2 id="muse-image-title"></h2><button type="button" class="button secondary" id="muse-image-close" aria-label="关闭 Muse 图解">关闭</button></div><div id="muse-image-content"></div><p id="muse-image-caption"></p></dialog>`;
 $('#help-title').innerHTML='Muse 注册卡住了，<br>按当前步骤一起核对。';
 $('.faq-list').innerHTML=faqs.map(([q,a])=>`<details><summary>${esc(q)}<svg class="icon" aria-hidden="true"><use href="#t-plus"/></svg></summary><p>${esc(a)}</p></details>`).join('');
 $('#faq-search').placeholder='搜索：地区、Work、年龄验证、邀请码';
 function filter(){const q=$('#faq-search').value.trim().toLowerCase();let n=0;$('.faq-list').querySelectorAll('details').forEach(d=>{d.hidden=!!q&&!d.textContent.toLowerCase().includes(q);if(!d.hidden)n++;if(q&&!d.hidden)d.open=true;});$('#faq-count').textContent=q?`找到 ${n} 个相关问题`:`${faqs.length} 个 Muse 常见问题`;$('#faq-empty').hidden=n>0;$('#clear-faq').hidden=!q;}
 function clear(){$('#faq-search').value='';$('.faq-list').querySelectorAll('details').forEach(d=>d.open=false);filter();$('#faq-search').focus();}
 $('#faq-search').oninput=filter;$('#clear-faq').onclick=clear;$('#restore-faq').onclick=clear;filter();
 async function copy(text,label){try{await navigator.clipboard.writeText(text);$('#toast').textContent=label+'已复制';$('#toast').classList.add('visible');setTimeout(()=>$('#toast').classList.remove('visible'),2200);}catch{$('#copy-fallback').hidden=false;$('#copy-text').value=text;$('#copy-text').focus();$('#copy-text').select();}}
 const template=()=>`我遇到的 Muse 问题：\n当前步骤：${steps.find(s=>s.id===state.current).label}\n设备与 ChatGPT 模式：\n页面提示原文：\n已尝试的操作：\n步骤链接：${share()}\n截图请遮挡手机号、邮箱、验证码、卡号和安全码。`;
 function progress(){const active=routeSteps(),n=active.filter(s=>state.done.includes(s.id)).length;$('#muse-progress').max=active.length;$('#muse-progress').value=n;$('#muse-progress-copy').textContent=`已完成 ${n} / ${active.length} 步`;$('#muse-percent').textContent=Math.round(n/active.length*100)+'%';$('#muse-nav').innerHTML=active.map((s,i)=>`<button type="button" data-muse-step="${s.id}" ${s.id===state.current?'aria-current="step"':''}><span>${state.done.includes(s.id)?'<svg class="icon" aria-hidden="true"><use href="#t-check"/></svg>':String(i+1).padStart(2,'0')}</span>${s.label}</button>`).join('');}
 function go(id){if(!routeSteps().some(s=>s.id===id))return;state.current=id;render(true);}
 function render(focus=false){const active=routeSteps(),i=active.findIndex(s=>s.id===state.current),base=active[i],step={...base};if(step.id==='verify'&&state.route==='direct')step.goal='直接在你当前打开的 Muse 年龄认证页填写本人卡片资料，验证后继续登录，无需再进入 GPT 云电脑。';const needsChoice=step.id==='prepare'&&!state.route;progress();
  $('#muse-panel').innerHTML=`<header class="muse-panel-head"><h2 id="muse-title" tabindex="-1">${step.title}</h2><span>${String(i+1).padStart(2,'0')} / ${String(active.length).padStart(2,'0')}</span></header><p class="muse-goal">${step.goal}</p>${content(step.id)}<div class="muse-complete"><label><input type="checkbox" id="muse-check" ${needsChoice?'disabled':''} ${state.checks[step.id]?'checked':''}><span>${step.check}</span></label><p>勾选记录会保存；也可以直接点击侧栏查看其他步骤。</p><div class="muse-actions"><button type="button" class="button secondary" id="muse-prev" ${i===0?'disabled':''}>上一步</button><button type="button" class="button primary" id="muse-next" ${!needsChoice&&state.checks[step.id]?'':'disabled'}>${needsChoice?'先选择上面的情况':i===active.length-1?'确认完成，查看记录':step.id==='prepare'?(state.route==='direct'?'确认情况，直接进行年龄验证':'确认情况，查看云浏览器方法'):'确认完成，进入'+active[i+1].label.replace(/^完成/,'')}${arrow}</button></div><p id="muse-finished" role="status" hidden></p></div><div class="muse-bottom-links"><button type="button" class="muse-link" id="muse-copy-step">复制本步链接</button><button type="button" class="muse-link" id="muse-copy-question">复制提问模板</button></div>`;
  $('#muse-check').onchange=event=>{state.checks[step.id]=event.target.checked;if(!event.target.checked)state.done=state.done.filter(id=>id!==step.id);save();progress();$('#muse-next').disabled=needsChoice||!event.target.checked;};
  $('#muse-prev').onclick=()=>go(active[Math.max(0,i-1)].id);
  $('#muse-next').onclick=()=>{if(needsChoice||!state.checks[step.id])return;if(!state.done.includes(step.id))state.done.push(step.id);save();if(i<active.length-1)go(active[i+1].id);else{progress();$('#muse-finished').hidden=false;$('#muse-finished').textContent=`已记录 ${active.filter(s=>state.done.includes(s.id)).length} / ${active.length} 步。${active.every(s=>state.done.includes(s.id))?'这条教程已完成，可以随时回看。':'还有未确认的步骤，可从侧栏回看。'}`;}};
  document.querySelectorAll('input[name="muse-route"]').forEach(input=>input.onchange=()=>{if(!['direct','cloud'].includes(input.value))return;state.route=input.value;render();document.querySelector('input[name="muse-route"]:checked')?.focus({preventScroll:true});});
  $('#muse-copy-step').onclick=()=>copy(share(),'本步链接');$('#muse-copy-question').onclick=()=>copy(template(),'提问模板');
  document.querySelectorAll('#muse-panel .muse-figure').forEach(picture=>{const img=picture.querySelector('image'),button=picture.querySelector('.muse-zoom'),failed=picture.querySelector('.muse-image-error');img.addEventListener('error',()=>{failed.hidden=false;button.disabled=true;button.querySelector('span').textContent='图解未加载，请点击下面重试';});img.addEventListener('load',()=>{failed.hidden=true;button.disabled=false;button.querySelector('span').textContent='点击放大图解';});picture.querySelector('[data-muse-retry]').onclick=event=>{const id=event.currentTarget.dataset.museRetry;button.disabled=false;failed.hidden=true;img.setAttribute('href',figures[id].src+'?retry='+Date.now());button.querySelector('span').textContent='正在重新加载图解…';};});
  $('#question-context').textContent=`当前：Muse / ${step.label}。带上具体页面提示，我们一起排查。`;$('#context-support').href=`support.html?topic=muse&step=${step.id}#question-template`;$('#empty-support').href=$('#context-support').href;
  $('#step-announcement').textContent=`Muse 第 ${i+1} 步，共 ${active.length} 步：${step.title}`;
  save();try{history.replaceState(null,'',share());}catch{}
  if(focus){$('#muse-title').focus({preventScroll:true});$('#muse-panel').scrollIntoView({block:'start',behavior:'instant'});}
 }
 let previousFigure=null;
 document.addEventListener('click',event=>{const step=event.target.closest('[data-muse-step]');if(step)go(step.dataset.museStep);const btn=event.target.closest('[data-muse-copy]');if(btn){const id=btn.dataset.museCopy;if(id===inviteCode)copy(id,'邀请码 '+id);else if(id==='command')copy(command,'打开命令');else if(id==='first')copy(firstTask,'任务示例');}const zoom=event.target.closest('[data-muse-figure]');if(zoom){const id=zoom.dataset.museFigure;previousFigure=zoom;$('#muse-image-title').textContent=figures[id].title;$('#muse-image-content').innerHTML=figure(id,true);$('#muse-image-caption').textContent=figures[id].caption;$('#muse-image-dialog').showModal();}});
 $('#muse-image-close').onclick=()=>$('#muse-image-dialog').close();$('#muse-image-dialog').addEventListener('close',()=>previousFigure?.focus({preventScroll:true}));
 $('#muse-reset').onclick=()=>$('#reset-dialog').showModal();$('#reset-title').textContent='重置 Muse 学习进度？';$('#cancel-reset').onclick=()=>$('#reset-dialog').close();$('#confirm-reset').onclick=()=>{state={current:'prepare',route:null,done:[],checks:{}};$('#reset-dialog').close();render(true);};
 $('#copy-question').onclick=()=>copy(template(),'提问模板');$('.menu-toggle').onclick=()=>{const open=$('#top-nav').classList.toggle('open');$('.menu-toggle').setAttribute('aria-expanded',String(open));};
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&$('#top-nav').classList.contains('open')){$('#top-nav').classList.remove('open');$('.menu-toggle').setAttribute('aria-expanded','false');$('.menu-toggle').focus();}});
 window.addEventListener('popstate',()=>{const params=new URLSearchParams(location.search);state.route=['direct','cloud'].includes(params.get('route'))?params.get('route'):null;const id=params.get('step');state.current=routeSteps().some(s=>s.id===id)?id:'prepare';render(true);});
 render();
})();
