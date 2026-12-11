// Other tutorial routes keep their existing behavior.
if (!['claude','payment','muse','grokbot','cockpit','geminiproxy','claudemigrate'].includes(new URLSearchParams(location.search).get('guide'))) {
'use strict';
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#t-${name}"/></svg>`;
const invitation = 'https://wap.roogoo.shop/register?inviteCode=d3dk8e';
const steps = [
  {id:'network',short:'网络准备',title:'先选地区，准备对应网络',summary:'根据你的网络情况选择菲律宾区，或选择非低价区订阅（以美区为例）。后续步骤会跟随这个选择。',items:[['从官方入口开始','打开 ChatGPT 官网，确认首页与登录页正常加载。网络连通与服务地区支持是不同条件，需要分别核对。'],['检查已有网络配置','查看设备的网络连接与已安装客户端，确认使用的是自己的有效配置。已有可用环境，不需要为了教程重复购买服务。'],['做一次实际检查','重新打开官网并尝试登录。遇到超时，先检查连接与客户端；页面可用后再继续账号与支付准备。']],link:{text:'打开 ChatGPT 官网',url:'https://chatgpt.com/'},extra:{text:'查看官方支持地区',url:'https://help.openai.com/en/articles/7947663-chatgpt-supported-countries'},note:'网络准备好后，再按后续步骤核对账号地区与支付信息；如果不确定该选哪条路线，随时进交流群问。',complete:'网络可用，继续'},
  {id:'account',short:'注册账号',title:'登录你自己的账号',summary:'使用自己的邮箱与官方支持的登录方式，确认这就是准备订阅的账号。',items:[['在官网完成注册或登录','按页面提示进行邮箱或支持的第三方登录验证。先核对邮箱，避免给另一个账号购买会员。'],['检查当前订阅状态','打开账号设置，确认是否已有会员，以及购买时使用的渠道。已有网页或应用商店订阅，先检查是否仍然有效。'],['保留找回账号的方法','确认邮箱可以收信，并检查账号中的安全设置。密码、验证码与登录凭据由自己保管。']],link:{text:'前往注册 / 登录',url:'https://chatgpt.com/'},extra:{text:'查看官方帮助',url:'https://help.openai.com/'},note:'账号注册、验证与会员管理在官方页面完成，本站不收集你的账号密码。',complete:'已登录，继续'},
  {id:'card',short:'开卡步骤',title:'从注册，到一张可用的卡',summary:'依次完成注册实名、准备 USDT、充值到账和申请卡片。已有卡也请逐项核对自己的账户与余额。',items:[['注册实名','注册 Roogoo，完成本人实名认证。'],['准备 USDT','选择一家交易所的官方教程。'],['充值到账','币种、网络、自己的收款地址一一核对。'],['申请并充值卡片','资产账户到账后，开卡并确认卡内可用 USD 余额。']],link:{text:'打开 ROOGOO',url:invitation,sponsored:true},extra:{text:'官方开卡流程',url:'https://help.roogoo.com/zh-CN/articles/11761257'},note:'截图来自用户提供的虚拟卡教程，账号与支付信息已隐藏。对照图解操作，提交前核对费用；遇到入口变化，可以带截图进交流群询问。',complete:'卡片已可用，继续'},
  {id:'subscribe',short:'订阅付款',title:'核对总金额，确认订阅',summary:'回到准备订阅的账号，看清套餐、结算币种、税费与续费周期，再确认付款。',items:[['选择需要的套餐','从账号内的升级入口进入，核对套餐名称与功能。购买前再检查一次原订阅，避免网页与应用商店重复购买。'],['核对账单与支付信息','填写准确的账单信息，检查付款页面显示的总金额及下一次扣费安排。近四个月菲区 Plus 参考月费为 PHP 982.14，约 104.48 元。'],['完成验证，查看订阅结果','按结账页提示完成付款验证，随后返回账号检查会员状态与账单。若出现错误，保存提示并排查，不反复提交相同付款。']],link:{text:'进入 ChatGPT',url:'https://chatgpt.com/'},extra:{text:'官方币种说明',url:'https://help.openai.com/en/articles/10421635-multicurrency-billing'},note:'近四个月，菲区 Plus 月费 PHP 982.14，约 US$15.64、人民币 104.48 元左右。遇到价格不同或付款问题，保存截图进群，我们一起核对。',complete:'已确认会员开通'},
  {id:'renew',short:'续费管理',title:'把下一次续费，安排清楚',summary:'开通之后，记下扣费日期和管理入口。以后需要续订或取消时，都能快速找到。',items:[['记录下次扣费信息','在原订阅渠道查看日期、套餐和金额，添加到自己的日历。平台上的日期才是实际安排。'],['提前检查支付方式','续费前核对卡片有效性与余额。若需要充值，考虑实际手续费和到账时间，避免临近扣费才处理。'],['按需调整或取消','从购买时使用的平台进入订阅管理，按当前页面操作。完成变更后，查看是否续订以及剩余有效期。']],link:{text:'打开账户管理',url:'https://chatgpt.com/'},extra:{text:'查看常见问题',url:'#faq'},note:'不再续费时，请在原订阅平台取消。冻结、停用或注销支付卡，不等于取消订阅，仍可能触发扣款或拒付费。',complete:'续费安排已确认'},
  {id:'daily',short:'日常使用',title:'接下来，让 AI 成为日常工具',summary:'遇到问题时，按服务状态、网络、登录与订阅的顺序检查，减少无效尝试。',items:[['先查看服务是否异常','发生大范围加载或功能异常时，先查看官方状态页，再检查自己的设备和网络。'],['保留必要的开通记录','自己保存购买渠道、付款收据与续费时间，便于之后核对。向他人分享截图前，遮挡个人与支付信息。'],['提问时提供完整上下文','说明设备、当前步骤、错误提示以及已尝试的操作。下方可以复制提问清单，再向相应平台客服或社群求助。']],link:{text:'查看 OpenAI 服务状态',url:'https://status.openai.com/'},extra:{text:'认识更多 AI 工具',url:'?guide=more'},note:'完成后保存好付款收据与续费日期。日常使用遇到问题，随时带上当前情况到交流群询问。',complete:'完成这条路线'}
];
const routes = {new:steps.map(s=>s.id)};
const paymentBlocks=[
  {title:'先确认，你是否需要一张新卡',paragraphs:['已有适用支付方式时，可以直接使用。虚拟卡是一种备选方案，先确认你准备订阅的商户、实际地区和支付条件，再比较平台产品。','不要仅凭某一张成功截图判断自己的付款一定可行，卡种与商户支持情况应从平台当前说明中核对。']},
  {title:'把开卡成本，分开核对',paragraphs:['分别查看开卡费、最低充值金额、充值手续费、跨币种费用、退款及拒付费用。区分充值总额、卡内可用余额和实际会员支出。','使用邀请码 d3dk8e 注册并开卡，符合平台条件即可获得 1 美元返佣。'],link:{text:'通过邀请链接了解 ROOGOO',url:invitation,sponsored:true}},
  {title:'在平台内完成认证与开卡',paragraphs:['若选择使用，核对注册页面的邀请码为 d3dk8e，按平台当前流程提交真实认证资料。申请时看清认证要求与可选卡种，按页面提示逐项完成。','身份证明、验证码和卡片信息仅提交到对应平台的正式流程，不需要发给本站。开卡之前，先确认自己的资格和费用。']},
  {title:'确认到账，再到官方页面付款',paragraphs:['需要充值时，仔细核对币种、网络、收款地址与金额，并确认实际到账。平台显示的余额足够后，再到目标 AI 服务的官方结账页进行订阅。','如支付失败，保存错误提示并询问平台原因。订阅成功后记录购买渠道、扣费日期与续费管理入口。'],link:{text:'继续 ChatGPT 订阅教程',url:'?guide=chatgpt'}}
];
const claudeBlocks=[
  {title:'登录自己的 Claude 账号',paragraphs:['从 Claude 官方入口注册或登录，确认邮箱就是准备订阅的账号。在账号内先查看现有套餐与购买渠道，避免重复订阅。','按照官方页面确认服务可用性与账号条件，注册和验证均在官方流程内完成。'],link:{text:'打开 Claude 官网',url:'https://claude.ai/'}},
  {title:'选择套餐，核对完整报价',paragraphs:['从账号的套餐或升级入口查看当前可用方案，比较需要的功能和计费周期。付款前一起看清总价、税费与续费安排。','用户反馈中的 Claude Pro 收据为 US$20，可展开对照套餐与账单。若你看到的价格不同，带上购买渠道与截图进群，一起查清差异。'],link:{text:'查看用户提供的记录',url:'index.html#evidence'}},
  {title:'完成付款，返回账号核对',paragraphs:['在官方结账流程中填写真实、准确的支付资料，并完成页面要求的验证。已有适用卡片时，不需要另外申请虚拟卡。','付款后检查账号中的套餐状态，保存收据。若出现错误，先保留提示并查看官方帮助，再联系发卡方核对原因。'],link:{text:'打开 Claude 帮助中心',url:'https://support.claude.com/'}},
  {title:'记下续费日期与管理入口',paragraphs:['订阅完成后，在原购买渠道确认下次扣费日期、周期与金额。未来需要变更或取消时，从同一渠道的订阅管理入口操作。','取消或调整之后，再确认页面显示的会员有效期及是否自动续订。本站的付款截图不会反映你自己的账号状态。'],link:{text:'返回 Claude 管理账号',url:'https://claude.ai/'}}
];
const moreTools=[
  {title:'Claude 迁移到 Codex',subtitle:'备份、导入与项目交接',image:'codex.svg',copy:'按本地记录、网页导出或项目文件选择路线，完成备份、导入、离线归档与验收。',url:'tutorials.html?guide=claudemigrate'},
  {title:'Gemini 反代',subtitle:'Antigravity Manager 接入 Cherry Studio',image:'gemini-color.svg',copy:'按图完成授权、启动本地 API、填写连接信息与实际对话测试。',url:'tutorials.html?guide=geminiproxy'},
  {title:'Cockpit Tools',subtitle:'快速切换 Codex 账号',image:'openai.svg',copy:'按原帖完成安装、添加账号与浏览器授权，点击切换并启动，再到 Codex 核对账号。',url:'tutorials.html?guide=cockpit'},
  {title:'Grok Bot',subtitle:'安装与多模型任务图解',image:'grok.svg',white:true,copy:'了解 Opus 5.5 与自动模型路由，按图完成下载、登录、选套餐、绑卡和初始化。',url:'tutorials.html?guide=grokbot'},
  {title:'如何顺利注册一个外区谷歌账号？',subtitle:'AI扫盲系列',image:'gemini-color.svg',copy:'按原稿读完前期准备、账号注册、扫码和安全设置。',url:'google-account.html'},
  {title:'Google AI Pro 日本学生订阅教程',subtitle:'日本学生 · 720 日元 / 月',image:'gemini-color.svg',copy:'核对在读资格与付款资料，完成 SheerID 验证，再确认 Pro 学生价和续费。',url:'google-pro-jp.html'},
  {title:'强制开启 Gemini 学生优惠资格',subtitle:'无资格排查 · Google Cloud 验证解锁',image:'gemini-color.svg',copy:'点进 Google One 学生优惠提示「无法享受此优惠」时，适用于从未用过 Google Cloud 的账号，6 步手输短链解锁资格。',url:'gemini-student-unlock.html'},
  {title:'SheerID 学生认证材料准备与案例指南',subtitle:'苏城 × 站主共创 · 真实材料三要素',image:'gemini-color.svg',copy:'梳理 SheerID 官方认可的真实在读材料清单、三种常见通过组合（含脱敏样张），以及 IP/邮箱风控排查思路。',url:'sheerid-student-guide.html'},
  {title:'Gemini黑五半价订阅（已结束）',subtitle:'活动公告与原图解',image:'gemini-color.svg',copy:'Google AI Pro 首轮黑五五折已结束。查看活动公告与当时的订阅图解。',url:'gemini-black-friday.html'},
  {title:'google 5×ultra低价区订阅（已失效）',subtitle:'已失效 · 11月16日相关地区涨价',image:'gemini-color.svg',copy:'土耳其区、埃及区均已涨价，原低价方案不再适用；保留历史流程供查阅。',url:'google-ultra.html'},
  {title:'Muse',subtitle:'注册与使用图解',image:'meta-color.svg',copy:'按站主实测过程，使用 ChatGPT Work 云浏览器登录，完成年龄验证、兑换邀请码，再开始第一次对话。',url:'tutorials.html?guide=muse'},
  {title:'Ollama',subtitle:'先从本地模型开始',image:'ollama.svg',white:true,copy:'前往 Ollama 官网，按自己的操作系统查看下载与上手说明。先核对模型所需的设备资源，再选择适合的模型与使用方式；先体验适合自己设备的模型，再决定是否需要额外的付费服务。',url:'https://ollama.com/'}
];

const STORAGE = 'ai-guide-progress-v1';
const routeNames = {new:'Plus 逐步开通指南'};
const topicNames = {chatgpt:'ChatGPT 开通',payment:'虚拟卡准备',claude:'Claude 订阅',more:'更多 AI 教程'};
const topicTitles = {chatgpt:['从选地区，到订阅成功。','每次完成一件事：选地区、登录账号、开卡，再确认订阅。进度自动保存。'],payment:['支付之前，先把准备做好。','看清卡种、费用与到账流程，再决定采用哪种支付方式。'],claude:['开启你的 Claude 订阅。','从自己的账号出发，确认套餐、支付与续费。'],more:['下一站，探索更多 AI。','按需求认识工具，从官方入口了解，再决定是否订阅。']};
const urlParams = new URLSearchParams(location.search);
const requested = urlParams.get('guide');
const topic = Object.hasOwn(topicNames,requested) ? requested : 'chatgpt';
let state={version:6,route:'new',current:'network',done:[],finished:false,confirmed:{}};
const confirmationKeys=[...routes.new.filter(id=>id!=='card'),'card:register','card:buy','card:fund','card:card'];
function clearConfirmations(keys){for(const key of keys)delete state.confirmed[key];}
try {
  const saved=JSON.parse(localStorage.getItem(STORAGE));
  if(saved&&Array.isArray(saved.done)){
    if(saved.version===6){state.done=[...new Set(saved.done.filter(id=>routes.new.includes(id)))];if(saved.confirmed&&typeof saved.confirmed==='object'){for(const key of confirmationKeys)if(typeof saved.confirmed[key]==='boolean')state.confirmed[key]=saved.confirmed[key];}}
    else if(window.GuideV5.hasNetworkChoice()){
      if(saved.done.includes('network'))state.done.push('network');
      if(state.done.includes('network')&&saved.done.includes('account'))state.done.push('account');
    }
    if(!window.GuideV5.hasNetworkChoice()){state.done=state.done.filter(id=>!['network','subscribe','renew','daily'].includes(id));clearConfirmations(['network','subscribe','renew','daily']);}
    if(!window.GuideV5.isCardFinished())state.done=state.done.filter(id=>!['card','subscribe','renew','daily'].includes(id));
    if(window.GuideV5.changedRegionFromURL()){state.done=state.done.filter(id=>!['network','subscribe','renew','daily'].includes(id));clearConfirmations(['network','subscribe','renew','daily']);}
    if(window.GuideV5.changedExchangeFromURL())clearConfirmations(['card:buy','card:fund','card:card','subscribe','renew','daily']);
    state.current=routes.new.includes(saved.current)?saved.current:'network';
    state.finished=saved.version===6&&saved.finished===true&&routes.new.every(id=>state.done.includes(id));
  }
}catch{}
function firstPending(){return routes.new.find(id=>!state.done.includes(id))||'daily';}
function canNavigate(id){return routes.new.includes(id)&&(state.done.includes(id)||id===firstPending());}
if(topic==='chatgpt'){
  let wanted=urlParams.get('step')||state.current;
  if(wanted==='payment')wanted='card';
  state.current=canNavigate(wanted)?wanted:firstPending();
  if(urlParams.has('step'))state.finished=false;
  if(urlParams.get('view')==='complete')state.finished=routes.new.every(id=>state.done.includes(id));
}
const clampedRequest=topic==='chatgpt'&&urlParams.has('step')&&urlParams.get('step')!==state.current&&!(urlParams.get('step')==='payment'&&state.current==='card');
let currentStaticStep='';
let toastTimer;
const escapeHTML=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
$('#guide-title').textContent=topicTitles[topic][0];
$('#guide-description').textContent=topicTitles[topic][1];
if(topic==='chatgpt'&&!$('.intro-price')){const price=document.createElement('p');price.className='intro-price';price.innerHTML='<span>参考价格</span>近四个月菲区 Plus：PHP 982.14 / 月，约 104.48 元';$('#guide-description').after(price);}
document.title=`${topicNames[topic]} · AI使用指南`;
$$('[data-topic]').forEach(a=>{if(a.dataset.topic===topic)a.setAttribute('aria-current','page')});

function toast(message){$('#toast').textContent=message;$('#toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),4200)}
function officialLabel(url){
  const host=new URL(url,location.href).hostname;
  return /(^|\.)(openai\.com|chatgpt\.com|claude\.ai|claude\.com|grok\.com|google\.com|meta\.ai|ollama\.com)$/.test(host)?'官网 · 新窗口':'平台 · 新窗口';
}
function linkMarkup(link,classes='text-link'){
  const external=link.url.startsWith('https:');
  return `<a class="${classes}${external?' external-resource':''}" href="${escapeHTML(link.url)}"${external?` target="_blank" rel="noopener noreferrer${link.sponsored?' sponsored':''}"`:''}><span>${link.text}${external?`<small class="external-note">${officialLabel(link.url)}</small>`:''}</span>${icon(external?'external':'arrow')}</a>`;
}
function stepCatalog(){
  if(topic==='chatgpt')return routes[state.route].map(id=>steps.find(s=>s.id===id));
  if(topic==='payment'||topic==='claude')return (topic==='payment'?paymentBlocks:claudeBlocks).map((s,i)=>({...s,id:`${topic}-${i+1}`,short:s.title}));
  return moreTools.map((s,i)=>({...s,id:`more-${['claudemigrate','geminiproxy','cockpit','grok','googleaccount','googleprojp','studentunlock','sheeridguide','blackfriday','ultra','muse','ollama'][i]}`,short:s.title}));
}
function currentContext(id){
  const catalog=stepCatalog();
  return catalog.find(s=>s.id===(id||(topic==='chatgpt'?state.current:currentStaticStep)))||catalog[0];
}
function shareURL(id){
  const url=new URL('tutorials.html',location.href);
  url.searchParams.set('guide',topic);
  url.searchParams.set('route',topic==='chatgpt'?state.route:'all');
  url.searchParams.set('step',currentContext(id).id);
  if(topic==='chatgpt'&&state.finished&&!id)url.searchParams.set('view','complete');
  if(topic==='chatgpt')window.GuideV5.decorateURL(url,currentContext(id).id);
  return url.href;
}
function supportURL(id){
  const params=new URLSearchParams({topic,step:currentContext(id).id,guide:topic});
  if(topic==='chatgpt'){const url=new URL('support.html',location.href);window.GuideV5.decorateURL(url,currentContext(id).id);for(const [key,value] of url.searchParams)params.set(key,value);}
  return `support.html?${params}#question-template`;
}
function syncURL(id){try{history.replaceState(null,'',shareURL(id))}catch{/* file preview may restrict history */}}
function contextActions(id){
  return `<div class="context-help"><p>卡在这一步？带上「${currentContext(id).short}」的情况，进群提问。</p><div class="context-actions"><a class="text-link" href="${supportURL(id)}">本步交流答疑${icon('arrow')}</a><button class="text-link" data-question-step="${id}">${icon('copy')}复制提问模板</button><button class="text-link" data-copy-step="${id}">${icon('copy')}复制本步链接</button></div></div>`;
}
function updateHelp(){
  const step=currentContext();
  $('#question-context').textContent=`当前：${topicNames[topic]} / ${step.short}。模板会带上这一步的核对项，填写报错后再进群询问。`;
  $('#context-support').href=supportURL();
  $('#empty-support').href=supportURL();
}
function save(){
  try{localStorage.setItem(STORAGE,JSON.stringify(state));if($('#save-label'))$('#save-label').innerHTML='<span class="note-dot"></span>进度已保存在此浏览器'}
  catch{if($('#save-label'))$('#save-label').textContent='此浏览器无法保存；可复制当前步骤链接'}
}
function checklistMarkup(print=false){
  const catalog=stepCatalog();
  const title=topic==='chatgpt'?routeNames[state.route]:topicNames[topic];
  return `${print?`<h1>AI 使用指南 · 路线检查清单</h1><p>${title}</p>`:''}<ul class="checklist-rows">${catalog.map(step=>{
    const done=topic==='chatgpt'&&state.done.includes(step.id);
    const item=step.items?step.items.map(i=>i[0]).join(' / '):step.paragraphs?.[0]||step.copy;
    return `<li><span class="checklist-status${done?' done':''}">${done?'已完成':'待核对'}</span><div><strong>${step.short}</strong><p>${item}</p></div>${!print?`<button class="text-link" data-jump-step="${step.id}" aria-label="查看${escapeHTML(step.short)}"${topic==='chatgpt'&&!canNavigate(step.id)?' disabled':''}>查看${icon('arrow')}</button>`:''}</li>`;
  }).join('')}</ul>${print?'<p class="print-note">这是你的教程核对清单。付款完成后，到账号设置确认会员与续费日期，并保存收据。打印会保留浏览器中的完成记录。</p>':''}`;
}
function renderChecklist(){
  $('#checklist-body').innerHTML=checklistMarkup();
  $('#print-checklist').innerHTML=checklistMarkup(true);
}
function checklistShell(){return `<details class="route-checklist"><summary><span>当前路线，一屏核对</span><span class="checklist-summary-note">展开检查清单${icon('plus')}</span></summary><div id="checklist-body"></div><div class="checklist-footer"><p>完成记录不会因查看或打印清单而改变。</p><button class="button secondary" id="print-route">打印这条路线</button></div></details>`}
function renderProgress(){
  const route=routes.new,count=state.done.length;
  $('#progress-label').textContent=`已完成 ${count} / ${route.length} 步`;
  $('#progress-percent').textContent=Math.round(count/route.length*100)+'%';
  $('#guide-progress').max=route.length;$('#guide-progress').value=count;
  $('#mobile-current').textContent=state.finished?'六个步骤已完成':`当前：${currentContext().short}`;
  $('#mobile-progress').textContent=`${count}/6 完成 · 查看步骤`;
  $('#step-nav').innerHTML=route.map((id,i)=>{const step=steps.find(s=>s.id===id),active=id===state.current&&!state.finished;return `<button class="step-nav-button${active?' active':''}" data-step="${id}"${active?' aria-current="step"':''}${canNavigate(id)?'':' disabled'}><span class="step-nav-num">${state.done.includes(id)?icon('check'):String(i+1).padStart(2,'0')}</span>${step.short}</button>`}).join('');
}
function renderGuide(){
  const route=routes.new,count=state.done.length;
  renderProgress();
  $('#step-content').classList.toggle('completion-content',state.finished);
  if(state.finished){
    $('#step-content').innerHTML=`<div class="completion-symbol">${icon('check')}</div><h2 id="active-step-title" tabindex="-1">六个步骤，已经逐项核对。</h2><p>${window.GuideV5.selectionLabel()}。开卡的四个小步骤也已完成自查。</p><ul class="completion-list">${route.map(id=>`<li>${icon('check')}<span>${steps.find(s=>s.id===id).short}</span><button class="text-link" data-jump-step="${id}">回看</button></li>`).join('')}</ul><div class="completion-actions"><button class="button secondary" data-jump-step="renew">回看续费管理${icon('arrow')}</button><a class="button primary" href="${supportURL('daily')}">有问题，进群询问${icon('arrow')}</a></div><p class="step-note">六步核对记录已保存在此浏览器。接下来到账号设置查看会员与下次扣费日期；有疑问，带上截图进交流群，我们一起核对。</p>`;
  }else{
    const step=currentContext(),index=route.indexOf(step.id),next=steps.find(s=>s.id===route[index+1]);
    const cardNext=step.id==='card'&&window.GuideV5.hasNextChapter();
    const cardBlocked=step.id==='card'&&!window.GuideV5.canConfirmChapter();
    const needsNetwork=step.id==='network'&&!window.GuideV5.hasNetworkChoice();
    const confirmationKey=window.GuideV5.confirmationKey(step.id);
    const confirmed=!cardBlocked&&!needsNetwork&&(state.confirmed[confirmationKey]??(step.id==='card'?window.GuideV5.isChapterDone():state.done.includes(step.id)));
    const hint=cardBlocked?`可先查看本小步；请先完成「${window.GuideV5.pendingChapterLabel()}」的核对，再确认本步。`:needsNetwork?'先选择上方一种情况，再完成对应准备。':confirmed?'本步已勾选，可继续；切换截图或刷新不会清除勾选。':'完成以上核对后勾选，再继续下一步。';
    const label=cardBlocked?`先完成${window.GuideV5.pendingChapterLabel()}`:cardNext?window.GuideV5.nextChapterLabel():next?`确认完成，进入${next.short}`:'完成，查看总结';
    const previous=index>0||(step.id==='card'&&window.GuideV5.hasPreviousChapter());
    $('#step-content').innerHTML=`<div class="step-title-row"><h2 id="active-step-title" tabindex="-1">${step.title}</h2><span class="step-counter">${String(index+1).padStart(2,'0')} / 06</span></div><p class="step-summary">${step.summary}</p>${step.id!=='network'?`<p class="wizard-selection">${window.GuideV5.selectionLabel()}</p>`:''}${window.GuideV5.content(step)||`<ol class="task-list">${step.items.map(([title,copy],i)=>`<li><span class="task-number" aria-hidden="true">${String(i+1).padStart(2,'0')}</span><div><strong>${title}</strong><p>${copy}</p></div></li>`).join('')}</ol><div class="step-resource">${linkMarkup(step.link,'button secondary')}${linkMarkup(step.extra)}</div><p class="step-note">${step.note}</p>`}<div class="wizard-footer"><label class="wizard-confirm"><input type="checkbox" id="confirm-step" aria-describedby="confirmation-hint"${needsNetwork||cardBlocked?' disabled':''}${confirmed?' checked':''}><span>${window.GuideV5.confirmation(step.id)}</span></label><p class="wizard-hint" id="confirmation-hint">${hint}</p><div class="wizard-controls">${previous?`<button type="button" class="wizard-back" id="previous-step">${icon('arrow')}上一步</button>`:'<span></span>'}<button type="button" class="button primary" id="complete-step"${!cardBlocked&&!confirmed?' disabled':''}>${label}${icon('arrow')}</button></div></div><details class="wizard-help"><summary>这一步有疑问？查看提问与分享入口</summary>${contextActions(step.id)}</details>`;
    const onNetworkChange=()=>{const needsReview=state.done.some(id=>['subscribe','renew','daily'].includes(id));state.done=state.done.filter(id=>!['network','subscribe','renew','daily'].includes(id));clearConfirmations(['network','subscribe','renew','daily']);state.current='network';state.finished=false;save();renderGuide();if(needsReview)toast('地区已更改，请重新核对订阅金额与续费安排。');};
    const onCardChange=()=>{state.done=state.done.filter(id=>!['card','subscribe','renew','daily'].includes(id));clearConfirmations(['card:buy','card:fund','card:card','subscribe','renew','daily']);state.current='card';state.finished=false;save();renderGuide();};
    window.GuideV5.bind({refresh:renderGuide,jump:jumpStep,onNetworkChange,onCardChange});
    $('#confirm-step').addEventListener('change',()=>{
      const checked=$('#confirm-step').checked;
      state.confirmed[confirmationKey]=checked;
      if(!checked){
        if(step.id==='card'){
          const revoked=window.GuideV5.revokeChapter();
          clearConfirmations(revoked);
          $('#step-content').querySelectorAll('[data-card-chapter]').forEach(button=>{if(revoked.includes(`card:${button.dataset.cardChapter}`))button.querySelector('.icon')?.remove();});
        }
        const affected=route.slice(index);
        state.done=state.done.filter(id=>!affected.includes(id));
        clearConfirmations(affected.filter(id=>id!=='card'&&id!==step.id));
        state.finished=false;
        renderProgress();renderChecklist();
      }
      $('#complete-step').disabled=!checked;
      $('#confirmation-hint').textContent=checked?'本步已勾选，可继续；切换截图或刷新不会清除勾选。':'完成以上核对后勾选，再继续下一步。';
      save();
    });
    $('#complete-step').addEventListener('click',()=>{
      if(cardBlocked){window.GuideV5.openPendingChapter(renderGuide);toast('请先完成当前小步的核对，再依次继续。');return;}
      if(!$('#confirm-step').checked||!canNavigate(step.id))return;
      state.confirmed[confirmationKey]=true;save();
      if(step.id==='network'&&!window.GuideV5.hasNetworkChoice())return;
      if(cardNext){window.GuideV5.nextChapter(renderGuide);return;}
      if(step.id==='card'&&!window.GuideV5.finishCard())return;
      advance();
    });
    $('#previous-step')?.addEventListener('click',()=>{if(step.id==='card'&&window.GuideV5.previousChapter(renderGuide))return;jumpStep(route[index-1]);});
  }
  $('#step-announcement').textContent=state.finished?'六个步骤已全部完成自查。':`第 ${route.indexOf(state.current)+1} 步，共 6 步：${currentContext().title}。已完成 ${count} 步。`;
  renderChecklist();updateHelp();syncURL();save();
}
function focusStep(id){
  const heading=topic==='chatgpt'?$('#active-step-title'):document.getElementById(`heading-${id||currentStaticStep}`);
  heading?.focus({preventScroll:true});heading?.scrollIntoView({block:'start',behavior:'instant'});
}
function jumpStep(id){
  if(!stepCatalog().some(s=>s.id===id))return;
  if(topic==='chatgpt'){
    if(!canNavigate(id)){toast('请先完成当前步骤的核对，再继续。');return;}
    state.current=id;state.finished=false;save();renderGuide();$('#step-nav-wrap').classList.remove('expanded');$('#toggle-step-nav').setAttribute('aria-expanded','false');
  }else{currentStaticStep=id;updateHelp();syncURL(id);$('#step-announcement').textContent=`当前教程：${topicNames[topic]}，${currentContext(id).title}。`;}
  focusStep(id);
}
function advance(){
  const route=routes.new,index=route.indexOf(state.current);
  if(!state.done.includes(state.current))state.done.push(state.current);
  if(index<route.length-1)state.current=route[index+1];
  else if(route.every(id=>state.done.includes(id)))state.finished=true;
  else state.current=firstPending();
  save();renderGuide();focusStep();
}
function setupGuide(){
  $('#reading-content').innerHTML=`<div class="route-intro"><p>从第一步开始。完成当前核对后继续，已完成步骤可随时回看。</p><span id="save-label" class="save-label"><span class="note-dot"></span>进度保存在此浏览器</span></div>${checklistShell()}<div class="reading-workspace"><aside class="guide-sidebar"><div class="progress-copy"><span id="progress-label"></span><strong id="progress-percent"></strong></div><progress id="guide-progress" value="0" max="6" aria-label="教程完成进度"></progress><button id="toggle-step-nav" class="mobile-step-location" aria-expanded="false" aria-controls="step-nav-wrap"><strong id="mobile-current"></strong><span id="mobile-progress"></span>${icon('plus')}</button><div class="step-nav-wrap" id="step-nav-wrap"><nav id="step-nav" aria-label="教程步骤"></nav><button class="reset-link" id="reset-progress">重新开始这条路线</button></div></aside><article id="step-content" class="step-content" aria-labelledby="active-step-title"></article></div>`;
  $('#step-nav').addEventListener('click',e=>{const b=e.target.closest('[data-step]');if(b&&!b.disabled)jumpStep(b.dataset.step);});
  $('#toggle-step-nav').addEventListener('click',()=>{const open=$('#step-nav-wrap').classList.toggle('expanded');$('#toggle-step-nav').setAttribute('aria-expanded',String(open));});
  $('#reset-progress').addEventListener('click',()=>$('#reset-dialog').showModal());
  $('#confirm-reset').addEventListener('click',()=>{window.GuideV5.reset();state={version:6,route:'new',current:'network',done:[],finished:false,confirmed:{}};save();renderGuide();$('#reset-dialog').close();focusStep();toast('六个步骤已重置，地区选择与交易所偏好保留。');});
  renderGuide();
}
function articleMarkup(blocks,ending){
  return `${checklistShell()}<article class="static-article">${blocks.map((block,i)=>{const id=`${topic}-${i+1}`;return `<section class="article-block" id="${id}" data-context-step="${id}"><span class="article-number" aria-hidden="true">${String(i+1).padStart(2,'0')}</span><div><h2 id="heading-${id}" tabindex="-1">${block.title}</h2>${block.paragraphs.map(p=>`<p>${p}</p>`).join('')}${block.link?linkMarkup(block.link,block.link.sponsored?'button primary':'text-link'):''}${contextActions(id)}</div></section>`}).join('')}<p class="article-callout">${ending}</p></article>`;
}
function questionTemplate(id){
  const step=currentContext(id);
  const checks=step.items?step.items.map(item=>item[0]).join('；'):step.paragraphs?.[0]||step.copy;
  return `我遇到的问题：\n\n教程：${topicNames[topic]}\n${topic==='chatgpt'?`路线：${routeNames[state.route]}\n`:''}当前步骤：${step.short}${topic==='chatgpt'?(step.id==='card'?window.GuideV5.contextLabel():' / '+window.GuideV5.selectionLabel()):''}\n本步核对项：${checks}\n\n设备与系统：\n购买或订阅渠道（网页 / App Store / Google Play）：\n预期结果：\n实际显示的错误提示：\n已经尝试的操作：\n\n步骤链接：${shareURL(step.id)}\n\n请勿填写密码、验证码、完整卡号或身份资料。截图先遮挡个人与支付信息。`;
}
async function copyText(text,message,trigger){
  try{
    if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(text);
    else{
      const field=document.createElement('textarea');field.value=text;field.style.position='fixed';field.style.left='-9999px';document.body.append(field);field.select();const ok=document.execCommand('copy');field.remove();trigger?.focus();if(!ok)throw Error('copy failed');
    }
    $('#copy-fallback').hidden=true;toast(message);
  }catch{
    $('#copy-fallback').hidden=false;$('#copy-text').value=text;$('#copy-text').focus();$('#copy-text').select();$('#copy-fallback').scrollIntoView({block:'center',behavior:'instant'});toast('自动复制不可用，内容已展开，请手动复制。');
  }
}

if(topic==='chatgpt')setupGuide();
else{
  const catalog=stepCatalog();
  currentStaticStep=catalog.some(s=>s.id===urlParams.get('step'))?urlParams.get('step'):catalog[0].id;
  if(topic==='payment')$('#reading-content').innerHTML=articleMarkup(paymentBlocks,'本站教程免费，推荐关系已在链接旁说明。请自行保管账号、认证与支付资料。');
  if(topic==='claude')$('#reading-content').innerHTML=articleMarkup(claudeBlocks,'需要准备支付方式时，可先阅读 <a href="?guide=payment">虚拟卡准备教程</a>，再决定采用哪种方式。');
  if(topic==='more')$('#reading-content').innerHTML=`<p class="more-intro">先辨认“订阅账单”“会员状态”和“资格验证”，再开始操作。下面是各工具的起点与核对事项。</p>${checklistShell()}<div class="tool-directory">${moreTools.map((tool,i)=>{const id=catalog[i].id;return `<article class="tool-row" id="${id}" data-context-step="${id}"><img class="tool-logo${tool.white?' white-logo':''}" src="assets/${tool.image}" alt=""><h2 id="heading-${id}" tabindex="-1">${tool.title}<small>${tool.subtitle}</small></h2><p>${tool.copy}</p>${linkMarkup({text:['Claude 迁移到 Codex','Muse','Grok Bot','Cockpit Tools','Gemini 反代'].includes(tool.title)?('查看 '+tool.title+' 分步教程'):'官方入口',url:tool.url})}${contextActions(id)}</article>`}).join('')}</div>`;
  renderChecklist();updateHelp();syncURL();
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top);if(visible.length){currentStaticStep=visible[0].target.dataset.contextStep;updateHelp();}},{rootMargin:'-18% 0px -50% 0px',threshold:0});
    $$('[data-context-step]').forEach(section=>observer.observe(section));
  }
}
$('#print-route').addEventListener('click',()=>{renderChecklist();window.print()});
$('#cancel-reset').addEventListener('click',()=>$('#reset-dialog').close());
$('.menu-toggle').addEventListener('click',()=>{const open=$('#top-nav').classList.toggle('open');$('.menu-toggle').setAttribute('aria-expanded',String(open));$('.menu-toggle').setAttribute('aria-label',open?'关闭导航':'打开导航')});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#top-nav').classList.contains('open')){$('#top-nav').classList.remove('open');$('.menu-toggle').setAttribute('aria-expanded','false');$('.menu-toggle').setAttribute('aria-label','打开导航');$('.menu-toggle').focus()}});
document.addEventListener('click',e=>{
  const jump=e.target.closest('[data-jump-step]');if(jump)jumpStep(jump.dataset.jumpStep);
  const share=e.target.closest('[data-copy-step]');if(share)copyText(shareURL(share.dataset.copyStep),'本步链接已复制，打开即可直达同一路线和步骤。',share);
  const question=e.target.closest('[data-question-step]');if(question)copyText(questionTemplate(question.dataset.questionStep),'本步提问模板已复制，补充实际情况后再发送。',question);
});
$('#copy-question').addEventListener('click',e=>copyText(questionTemplate(),'本步提问模板已复制，补充实际情况后再发送。',e.currentTarget));

const faqItems=$$('.faq-list details');
const faqAliases=['价格 104.48 104 106 费用 金额 报价 汇率','手机 app store google play 重复 苹果 安卓','支付 失败 拒付 余额 错误 信用卡','返现 返佣 邀请码 推荐 roogoo'];
function filterFaq(){
  const query=$('#faq-search').value.trim().toLocaleLowerCase();
  let count=0;
  faqItems.forEach((item,i)=>{const match=!query||(`${item.textContent} ${faqAliases[i]}`).toLocaleLowerCase().includes(query);item.hidden=!match;if(match)count++;if(query&&match)item.open=true});
  $('#faq-count').textContent=query?`找到 ${count} 个相关问题`:`${faqItems.length} 个常见问题`;
  $('#faq-empty').hidden=count>0;$('#clear-faq').hidden=!query;
}
function clearFaq(){$('#faq-search').value='';faqItems.forEach(item=>item.open=false);filterFaq();$('#faq-search').focus()}
$('#faq-search').addEventListener('input',filterFaq);
$('#clear-faq').addEventListener('click',clearFaq);$('#restore-faq').addEventListener('click',clearFaq);
$$('a[target="_blank"]').forEach(a=>{a.rel=[...new Set(`${a.rel} noopener noreferrer`.split(/\s+/).filter(Boolean))].join(' ');if(!a.querySelector('.external-note')){const note=document.createElement('small');note.className='external-note inline';note.textContent=`（${officialLabel(a.href)}）`;a.append(note)}});
if(urlParams.has('step'))requestAnimationFrame(()=>focusStep(currentStaticStep));

if(clampedRequest)toast('先完成当前步骤，再继续；已完成的步骤可以回看。');

}
