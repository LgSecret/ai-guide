/* Contextual Plus guide: progressive detail, real source screenshots. */
(() => {
 'use strict';
 if(['claude','payment','muse','grokbot','cockpit','geminiproxy','claudemigrate'].includes(new URLSearchParams(location.search).get('guide')))return;
 const data=window.PLUS_GUIDE_DATA;
 const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const chapters=['register','buy','fund','card'];
 const labels=['注册实名','准备 USDT','充值到账','申请卡片'];
 const networkChoices=['ph-ready','ph-need','us'];
 let prefs={version:6,riskQuizVersion:1,network:null,exchange:'binance',chapter:'register',done:[],images:{},actions:{},subscribeAction:0};
 try {const v=JSON.parse(localStorage.getItem('ai-guide-details-v5'));if(v?.version===6){if(v.riskQuizVersion!==1&&Number.isInteger(v.actions?.card)&&v.actions.card>=2)v.actions.card++;if(networkChoices.includes(v.network))prefs.network=v.network;if(data.exchanges.some(x=>x.id===v.exchange))prefs.exchange=v.exchange;if(Array.isArray(v.done)){for(const id of chapters){if(v.done.includes(id))prefs.done.push(id);else break;}}if(chapters.includes(v.chapter))prefs.chapter=v.chapter;if(v.images&&typeof v.images==='object'&&!Array.isArray(v.images))prefs.images=v.images;if(v.actions&&typeof v.actions==='object'&&!Array.isArray(v.actions))prefs.actions=v.actions;if(Number.isInteger(v.subscribeAction)&&v.subscribeAction>=0&&v.subscribeAction<6)prefs.subscribeAction=v.subscribeAction;}}catch{}
 const frontier=()=>{const n=chapters.findIndex(id=>!prefs.done.includes(id));return n<0?3:n;};
 const canVisit=id=>chapters.indexOf(id)>=0&&chapters.indexOf(id)<=frontier();
 const query=new URLSearchParams(location.search);
 let changedRegion=false,changedExchange=false;
 if(networkChoices.includes(query.get('network'))&&query.get('network')!==prefs.network){prefs.network=query.get('network');changedRegion=true;}
 // The detailed card route consistently uses Binance, including old saved selections.
 prefs.exchange='binance';
 if(chapters.includes(query.get('chapter')))prefs.chapter=query.get('chapter');
 const requestedAction=Number(query.get('action'))-1;const requestedStep=data.paymentGuide?.find(s=>s.id===prefs.chapter);if(Number.isInteger(requestedAction)&&requestedAction>=0&&requestedAction<(requestedStep?.items.length||0))prefs.actions[prefs.chapter]=requestedAction;
 const requestedSubscribe=Number(query.get('subaction'))-1;if(Number.isInteger(requestedSubscribe)&&requestedSubscribe>=0&&requestedSubscribe<6)prefs.subscribeAction=requestedSubscribe;
 const save=()=>{try{localStorage.setItem('ai-guide-details-v5',JSON.stringify(prefs));}catch{}};
 save();
 const region=()=>prefs.network==='us'?'非低价区订阅 · 以美区为例':prefs.network?'菲律宾区订阅 · PHP 结算':'先选择订阅地区';
 const link=(title,url,sponsored=false)=>`<a class="guide-link" href="${e(url)}" target="_blank" rel="noopener noreferrer${sponsored?' sponsored':''}">${e(title)}<svg class="icon" aria-hidden="true"><use href="#t-external"/></svg></a>`;
 const source=keys=>`<details class="guide-references"><summary>官方说明与截图来源</summary><p class="guide-source">${keys.filter(key=>key!=='referral').map(key=>link(data.sources[key].title,data.sources[key].url)).join(' · ')}</p><p class="guide-small">图解来自本站虚拟卡教程 PDF / PPT，已遮挡个人资料。对照图解找到操作入口，提交前核对页面上的金额与资料；卡住时可以带当前步骤进群询问。</p></details>`;
 const tasks=items=>`<ol class="guide-actions-list">${items.map((text,i)=>`<li><span>${i+1}</span><p>${e(text)}</p></li>`).join('')}</ol>`;
 function gallery(ids,key){
  const images=ids.map(id=>data.assets.find(a=>a.id===id));
  const chosen=images.find(a=>a.id===prefs.images[key])||images[0];
  return `<figure class="guide-gallery">${ids.some(id=>id.startsWith('c2c')||id==='withdraw-network')?'<p class="image-platform-note">下方为币安 / Roogoo 界面示例。使用 OKX 或 Gate 时，请打开左侧对应的官方教程。</p>':''}<button class="guide-main-image" data-enlarge="${chosen.id}" aria-label="放大：${e(chosen.title)}"><img ${window.GuideImages.attrs(chosen.src)}  width="${chosen.width}" height="${chosen.height}" alt="${e(chosen.title)}" decoding="async"><span role="status">点击放大图片</span></button><figcaption><strong>${e(chosen.title)}</strong><p>${e(chosen.caption)}</p><small>虚拟卡教程 · 第 ${chosen.sourceSlide} 页 · 已脱敏</small></figcaption>${images.length>1?`<div class="guide-image-picks" role="group" aria-label="本步骤操作截图">${images.map((a,i)=>`<button type="button" data-guide-image="${a.id}" data-gallery="${key}" aria-pressed="${a.id===chosen.id}">${i+1}. ${e(a.title)}</button>`).join('')}</div>`:''}</figure>`;
 }
 const pill=(title,url,variant='',sponsored=false)=>`<a class="tg-pill${variant?' '+variant:''}" href="${e(url)}" target="_blank" rel="noopener noreferrer${sponsored?' sponsored':''}">${e(title)}<svg class="icon" aria-hidden="true"><use href="#t-external"/></svg></a>`;
 const benefit=()=>`<aside class="invite-benefit" aria-label="邀请码开卡返现"><div class="tg-invite-head"><span class="tg-badge">返现福利</span><strong>符合条件，开卡返现 1 USD</strong></div><p class="tg-invite-desc">注册时填写邀请码 <code class="tg-code-chip">d3dk8e</code>，按平台当前要求完成开卡即可享受返现。</p><div class="tg-action-bar">${pill('前往注册（已带邀请码）',data.registration.url,'is-solid',true)}<button type="button" class="tg-pill is-butter" data-copy-invite>复制邀请码 d3dk8e</button>${pill('1 USD 返现说明',data.sources.aiSubscription.url)}</div></aside>`;
 function exchanges(mode){const selected=data.exchanges.find(x=>x.id===prefs.exchange);return `${mode==='buy'?'<div class="exchange-recommend"><span class="tg-badge">推荐路线</span><strong>推荐币安 Binance</strong><p>本教程以币安和 BSC（BEP20）网络演示。BSC 属于手续费较低的网络，提现前看清手续费；已有其他交易所账号，也可选择对应教程。</p></div>':''}<div class="exchange-switch" role="group" aria-label="选择你使用的交易所">${data.exchanges.map(x=>`<button type="button" data-exchange="${x.id}" aria-pressed="${x.id===selected.id}">${x.name}${x.id==='binance'?' · 推荐':''}</button>`).join('')}</div><div class="exchange-resource"><strong>${selected.name} · ${mode==='buy'?'购币':'充值'}指南</strong><div class="tg-action-bar">${pill('打开对应官方图文教程',mode==='buy'?selected.buyUrl:selected.depositUrl)}</div></div>`;}
 function network(){
  const choices=[['ph-ready','已有可用的菲律宾网络环境','检查连接后，按菲律宾区路线继续','省钱推荐 · 约 104 元/月'],['ph-need','无可用的菲律宾网络环境','先准备菲律宾环境，再继续','需先配菲区节点'],['us','非低价区订阅（以美区为例）','也可使用其他受支持地区，按当地币种与价格结算','标准方案 · US$20/月']];
  let body='<p class="network-prompt">先选与你实际情况一致的一项，下方会显示对应操作。</p>';
  if(prefs.network==='ph-need')body=`<div class="network-offer"><div class="network-offer-copy"><span class="tg-badge">网络配置</span><h3>先把菲律宾网络准备好</h3><p>打开推荐网络服务，<strong>按自己的使用需求购买套餐</strong>。需要开通菲区 Plus 时，选择包含菲律宾节点的套餐。</p><div class="tg-action-bar">${pill('查看推荐网络与套餐','https://go.btcr.cc/register?code=WYBTH7sw','is-solid',true)}</div><p class="guide-small">打开此链接，需要先连接可用的外网环境。</p></div><ol class="network-path"><li><b>注册并按需求购买套餐</b><span>打开链接，注册账号，选择适合自己的套餐并完成购买。</span></li><li><b>在「我的首页」复制订阅链接</b><span>购买后进入「我的首页」，复制自己的订阅链接；在 Clash 的「订阅」页面粘贴链接并导入。</span></li><li><b>苹果设备按视频教程配置</b><span>iPhone 或 Mac 用户，打开服务内的「IOS苹果手机/MAC电脑视频教程」，选择对应设备的视频，按步骤安装客户端并导入订阅。</span></li><li><b>选择菲律宾节点并测试</b><span>更新订阅后，选择菲律宾节点并连接；打开 ChatGPT，确认页面可以正常加载，再继续开通教程。</span></li></ol></div>`;
  if(prefs.network==='ph-ready')body=`<div class="guide-ready"><span class="tg-badge">环境自查</span><h3>检查你的菲律宾环境</h3>${tasks(['在自己的客户端中确认菲律宾节点可用，并检查实际连接地区。','打开 ChatGPT 官网，确认首页与登录页面可以正常加载。','结账时核对 PHP 币种与总金额；如果看到的价格不同，保存截图，到交流群一起排查。'])}<div class="tg-action-bar">${pill('打开 ChatGPT 检查','https://chatgpt.com/','is-solid')}</div></div>`;
  if(prefs.network==='us')body=`<div class="region-standard"><span class="tg-badge">标准方案</span><h3>非低价区订阅（以美区为例）</h3><p class="standard-price">US$20<span> / 月（美区示例）</span></p><p>以下以美区美元结算为例，其他受支持地区也可按实际情况订阅。使用对应地区的网络，并核对当地币种、价格和支付条件。</p><div class="tg-action-bar">${pill('打开 ChatGPT 检查访问','https://chatgpt.com/','is-solid')}${pill('查看 Plus 官方价格','https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus')}</div></div>`;
  const price=prefs.network==='ph-ready'||prefs.network==='ph-need'?`<div class="region-standard region-ph-price"><span class="tg-badge">参考月费</span><h3>菲律宾区 Plus · 近四个月价格参考</h3><p class="standard-price">982.14<span> PHP / 月</span></p><p class="price-equivalent"><span>约 US$15.64</span><span>人民币 104.48 元左右</span></p><p>过去四个月整理的菲区 Plus 订阅价格为 PHP 982.14 / 月。按这份价格记录折算，比美区 US$20 / 月约省 US$4.36。</p><div class="tg-action-bar"><a class="tg-pill" href="index.html#evidence">查看用户订阅与账单记录<svg class="icon" aria-hidden="true"><use href="#t-arrow"/></svg></a></div></div>`:'';
  return `<div class="guide-choice network-choices" role="group" aria-label="选择网络与订阅地区">${choices.map(([id,title,description,tag])=>`<button type="button" data-network="${id}" aria-pressed="${prefs.network===id}"><span class="tg-choice-tag">${tag}</span><strong>${title}</strong><span class="tg-choice-desc">${description}</span></button>`).join('')}</div>${price}${phBudget()}<div class="region-explanation"><div class="tg-card-head"><span class="tg-badge">定价解析</span><h3>为什么选择菲律宾区？</h3></div><p>菲律宾区使用 PHP 本地定价，过去几个月折算后的 Plus 月费低于美区标准方案，差价来自地区定价与汇率换算。选择这条路线，先准备可用的菲律宾网络，再按教程核对账号、结算币种与支付信息。</p><p>付款前看清本次结账金额；遇到币种或价格与教程不同，带上截图进交流群，我们一起核对。</p><div class="tg-action-bar">${pill('查看官方币种说明','https://help.openai.com/en/articles/10421635-multicurrency-billing')}</div></div>${body}`;
 }


 function phBudget(mode='first'){
  if(!['ph-ready','ph-need'].includes(prefs.network))return '';
  const renew=mode==='renew';
  const title=renew?'续费前按账单补足余额':'乐享Ⅱ卡开卡要准备多少钱？';
  const copy=renew?'进入乐享Ⅱ卡的「充值」，按下次账单、每月 0.50 USD 管理费、交易手续费和当前余额补足差额。后续充值 1 USD 起。':'申请乐享Ⅱ卡（美国 Visa）时，首充 10 USD 计入可用余额，另外预存 10 USD 拒付保证金。每月管理费 0.50 USD，从交易所提币时另计提币费。';
  const amount=renew?'':'<p class="gpt-budget-amount">US$20<span> / 首充与保证金合计</span></p>';
  return `<aside class="gpt-ph-budget" aria-label="菲律宾区充值建议"><div class="tg-card-head"><span class="tg-badge">${renew?'续费提醒':'开卡预算'}</span><h3>${title}</h3></div>${amount}<p>${copy}</p><p class="guide-small">付款前把结账总额、手续费和扣款后需保留的卡内余额一起算进去。</p></aside>`;
 }
 function cardOperations(){
  const base=data.paymentGuide.find(s=>s.id===prefs.chapter),items=base.items.map(x=>[...x]);
  return {...base,items};
 }
 function operationIndex(step){const value=prefs.actions[step.id];return Number.isInteger(value)&&value>=0&&value<step.items.length?value:0;}
 function card(){
  const step=cardOperations(),idx=operationIndex(step),item=step.items[idx],asset=data.assets.find(a=>a.id===item[2]),current=chapters.indexOf(prefs.chapter);
  if(asset) prefs.images[prefs.chapter]=asset.id;
  else delete prefs.images[prefs.chapter];
  const invite=prefs.chapter==='register'?benefit():'';
  const picture=!asset||item[2]==='risk-knowledge'?'':`<figure class="guide-gallery ${asset.width/asset.height>1.3?'pay-wide':''}"><button class="guide-main-image" type="button" data-enlarge="${asset.id}" aria-label="放大：${e(asset.title)}"><img ${window.GuideImages.attrs(asset.src)}  width="${asset.width}" height="${asset.height}" alt="${e(asset.title)}" decoding="async"><span role="status">点击放大图片</span></button><figcaption><strong>${e(asset.title)}</strong><p>${e(asset.caption)}</p><small>操作图解 · 保留原始框线与箭头</small></figcaption></figure>`;
  return `<div class="gpt-card-detail">${invite}<div class="card-stage-nav" role="group" aria-label="开卡的四个小步骤">${chapters.map((id,i)=>`<button type="button" data-card-chapter="${id}" aria-pressed="${id===prefs.chapter}"><span>${i+1}</span>${labels[i]}${prefs.done.includes(id)?'<svg class="icon" aria-hidden="true"><use href="#t-check"/></svg>':''}</button>`).join('')}</div><p class="chapter-position">开卡第 ${current+1} / 4 小步 · 按顺序完成每个操作，再勾选继续</p><h3 id="card-chapter-heading" tabindex="-1">${step.title}</h3>${prefs.chapter==='buy'||prefs.chapter==='card'?phBudget():''}<div class="pay-action-picker"><label for="gpt-card-action">当前操作 <strong>${idx+1} / ${step.items.length}</strong></label><select id="gpt-card-action">${step.items.map((x,j)=>`<option value="${j}" ${j===idx?'selected':''}>${j+1}. ${e(x[3]||x[0])}</option>`).join('')}</select></div><div class="pay-step-layout"><section class="pay-operation"><h3 id="gpt-operation-title" tabindex="-1">${e(item[0])}</h3><ol class="pay-click-list">${item[1].split('\n').map(line=>`<li>${e(line)}</li>`).join('')}</ol></section>${picture}</div>${item[2]==='risk-knowledge'?window.CardExtras.quiz():''}<div class="pay-action-controls"><button class="button secondary" type="button" data-gpt-action="${idx-1}" ${idx===0?'disabled':''}>上一个操作</button><button class="button primary" type="button" data-gpt-action="${idx+1}" ${idx===step.items.length-1?'disabled':''}>${idx===step.items.length-1?'本小步操作已到最后':'下一个操作'}<svg class="icon" aria-hidden="true"><use href="#t-arrow"/></svg></button></div><p class="pay-action-hint">${idx===step.items.length-1?'完成这一组实际操作后，勾选下方确认，再进入下一个小步。':'点击「下一个操作」继续。'}</p>${prefs.chapter==='buy'?`<div class="gpt-binance-links tg-action-bar">${pill('币安官方下载',data.exchanges.find(x=>x.id==='binance').downloadUrl)}${pill('币安购币教程',data.exchanges.find(x=>x.id==='binance').buyUrl)}</div>`:''}${source(step.refs)}</div>`;
 }
 function renew(step){return `${window.CardExtras.cancellation()}${phBudget('renew')}<ol class="task-list">${step.items.map(([title,copy],i)=>`<li><span class="task-number" aria-hidden="true">${String(i+1).padStart(2,'0')}</span><div><strong>${e(title)}</strong><p>${e(i===1&&['ph-ready','ph-need'].includes(prefs.network)?'续费前打开乐享Ⅱ卡的「充值」，按账单金额和卡片费用补足余额。若资产账户余额不足，先转入 USDT，再充值到卡里。':copy)}</p></div></li>`).join('')}</ol><div class="step-resource tg-action-bar">${pill(step.link.text,step.link.url,'is-solid')}<a class="tg-pill" href="${e(step.extra.url)}">${e(step.extra.text)}<svg class="icon" aria-hidden="true"><use href="#t-arrow"/></svg></a></div><p class="step-note">${e(step.note)}</p>`;}
 function subscribeStandard(){const us=prefs.network==='us';return `<div class="subscription-route"><div class="tg-card-head"><span class="tg-badge">${us?'美区标准':'菲区方案'}</span><h3>${us?'非低价区订阅（以美区为例）':'菲律宾区订阅'}</h3></div><p class="subscription-price">${us?'US$20<span> / 月（美区示例）</span>':'982.14<span> PHP / 月 · 近四个月参考</span>'}</p><p>${us?'以下以美区 Plus 每月 20 美元为例。其他受支持地区可按当地价格订阅，付款前核对账号地区、结算币种、账单资料与含税总额。':'近四个月菲区 Plus 为 PHP 982.14 / 月，折算约 US$15.64、人民币 104.48 元左右。连接已确认的菲律宾环境，查看账号是否显示 PHP 结算，再核对本次金额。'}</p><div class="tg-action-bar"><button class="tg-pill" type="button" data-change-region>回到第一步更改地区选择</button></div></div>${phBudget()}${tasks(['登录刚才确认的 ChatGPT 账号，从升级入口选择 Plus，核对月付周期。',us?'确认结账币种为 USD，核对 20 美元基础价、税费及最终总金额。':'确认页面显示 PHP 本地报价；若币种或报价不同，先保存截图，到交流群一起核对账号与支付信息。','按发卡方要求填写本人账单信息与卡片资料，确认可用余额足够后，由自己完成官方支付验证。','付款后回到账号核对 Plus 状态，保存收据、下次扣费日期与原购买渠道。'])}<div class="tg-action-bar">${pill('进入 ChatGPT 订阅','https://chatgpt.com/','is-solid')}${pill('Plus 官方说明','https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus')}</div><p class="guide-small">付款后记得保存收据；遇到开通或扣款问题，可带当前步骤与截图进交流群询问。</p>${window.CardExtras.cancellation()}`;}

 const billingFields=[['country','国家或地区',true],['street','地址第 1 行',true],['city','城市',true],['state','州／地区（如适用）',false],['zip','邮政编码（如适用）',false]];
 const billingDraft=Object.fromEntries(billingFields.map(([id])=>[id,'']));
 function billingPanel(){return `<section class="gpt-billing" aria-labelledby="billing-title"><h3 id="billing-title">填写自己的账单地址</h3><p>按发卡方记录和付款页要求填写国家或地区与地址。州和邮编按付款页要求填写。</p><div class="billing-fields">${billingFields.map(([id,label])=>`<div class="billing-field"><label for="billing-${id}">${label}</label><div><input id="billing-${id}" data-billing="${id}" value="${e(billingDraft[id])}" autocomplete="off" spellcheck="false" maxlength="160"><button type="button" data-copy-billing="${id}" aria-label="复制${label}">复制</button></div></div>`).join('')}</div><button type="button" class="button secondary" data-copy-billing="all">复制完整地址<svg class="icon" aria-hidden="true"><use href="#t-copy"/></svg></button><p class="billing-status" role="status" aria-live="polite"></p><div class="billing-manual" hidden><label for="billing-copy-text">未能自动复制，请长按或选中下面的文字复制</label><textarea id="billing-copy-text" readonly rows="5"></textarea></div></section>`;}
 const subscriptionActions=[
  ['连接菲律宾节点，开启全局代理与 TUN','在自己的网络客户端中选择菲律宾节点，并连接。\n电脑使用 Clash Verge 时，先把代理模式切换为「全局」，再到设置开启「虚拟网卡 / TUN」；按系统提示授予所需权限。\n手机使用客户端的全局 / 全流量模式，允许建立 VPN 连接；没有独立 TUN 开关的客户端，使用它提供的 VPN 接管方式。\n打开 IP 检测页面，确认出口地区是 Philippines，再打开 ChatGPT 网页并登录。','', '菲律宾网络'],
  ['点击升级，选择 Plus 开始订阅','进入 ChatGPT 网页，点击「升级套餐」或账号菜单中的升级入口。\n在「个人」套餐中找到 Plus。图中 Plus 显示 PHP 1,100 / 月（含增值税），不要点 Go 或 Pro。\n点击 Plus 栏里的「开始订阅」，进入付款页面。','gpt-plus-1100','升级 Plus'],
  ['填写卡片信息与账单地址','如果使用乐享Ⅱ卡，打开 Roogoo 的卡片详情，查看自己的卡号、有效期和安全码。\n在 ChatGPT 付款页逐项填写：卡号、有效期（月 / 年）、安全码。\n账单资料按本人信息和发卡方记录填写。截图用于对照结账位置与金额。\n邮箱填写自己的收据邮箱。卡片资料只填写在官方付款页，不要发到群里。','gpt-checkout-982','卡片与账单地址'],
  ['查看右侧明细，确认最终付款金额','保持菲律宾节点连接，查看付款页右侧的金额明细。\n这份实付截图显示：月付订阅 PHP 982.14、税费（0%）PHP 0.00、今日应付 PHP 982.14。升级页的 PHP 1,100 与结账页的 PHP 982.14 是两个页面的展示值。\n检查币种为 PHP、套餐为 Plus 月付、卡内余额能覆盖本次扣费和卡片费用。若本次金额与图中不同，先带截图进交流群核对，再继续付款。','gpt-checkout-982','核对 PHP 982.14'],
  ['点击订阅，回到账号确认 Plus 开通','核对卡片、账单资料和今日应付金额后，点击付款页的「订阅」。\n若付款页出现验证提示，按页面步骤完成验证，等待付款结果。\n付款成功后回到 ChatGPT，打开账号或套餐设置，确认当前套餐为 Plus；保存邮箱收据与下次扣费日期。\n不想下个月自动扣费，可查看下一个「取消自动续费」可选操作；也可直接勾选完成，进入续费管理。','','完成付款'],
   ['取消自动续费（可选）','确认 Plus 已开通后，按下面的设置 → 账单 → 取消套餐操作。想继续自动续费可跳过，不影响本教程的完成确认。','','取消自动续费（可选）']
 ];
 function subscribe(){
  if(prefs.network==='us')return subscribeStandard();
  const idx=prefs.subscribeAction,item=subscriptionActions[idx],a=data.assets.find(a=>a.id===item[2]);
  const picture=a?`<figure class="guide-gallery ${a.width/a.height>1.3?'pay-wide':''}"><button class="guide-main-image" type="button" data-enlarge="${a.id}" aria-label="放大：${e(a.title)}"><img src="${a.src}" width="${a.width}" height="${a.height}" alt="${e(a.title)}" decoding="async"><span role="status">点击放大图片</span></button><figcaption><strong>${e(a.title)}</strong><p>${e(a.caption)}</p><small>实付操作截图 · 已遮挡个人与卡片信息</small></figcaption></figure>`:'';
  return `<div class="gpt-subscription"><div class="subscription-route"><div class="tg-card-head"><span class="tg-badge">菲区结账</span><h3>菲律宾区 Plus 订阅付款</h3></div><p>按顺序完成网络设置、选择 Plus、填写卡片与账单地址，再核对金额并付款。</p><div class="tg-action-bar"><button class="tg-pill" type="button" data-change-region>回到第一步更改地区选择</button></div></div>${phBudget()}<div class="pay-action-picker"><label for="gpt-subscribe-action">当前操作 <strong>${idx+1} / ${subscriptionActions.length}</strong></label><select id="gpt-subscribe-action">${subscriptionActions.map((x,j)=>`<option value="${j}" ${j===idx?'selected':''}>${j+1}. ${e(x[3])}</option>`).join('')}</select></div><div class="pay-step-layout"><section class="pay-operation"><h3 id="gpt-subscribe-title" tabindex="-1">${e(item[0])}</h3><ol class="pay-click-list">${item[1].split('\n').map(line=>`<li>${e(line)}</li>`).join('')}</ol>${idx===0?`<div class="tg-action-bar">${pill('检测当前出口 IP','https://ipinfo.io/')}</div>`:''}</section>${picture}</div>${idx===2?billingPanel():''}${idx===5?window.CardExtras.cancellation():''}<div class="pay-action-controls"><button class="button secondary" type="button" data-subscribe-action="${idx-1}" ${idx===0?'disabled':''}>上一个操作</button><button class="button primary" type="button" data-subscribe-action="${idx+1}" ${idx===subscriptionActions.length-1?'disabled':''}>${idx===subscriptionActions.length-1?'付款操作已到最后':'下一个操作'}<svg class="icon" aria-hidden="true"><use href="#t-arrow"/></svg></button></div><p class="pay-action-hint">完成当前操作，再点击「下一个操作」。截图可点击放大查看。</p><div class="tg-action-bar">${pill('打开 ChatGPT 网页','https://chatgpt.com/','is-solid')}</div><details class="guide-references"><summary>价格截图与官方说明</summary><p class="guide-small">PHP 1,100 和 PHP 982.14 对应本站提供的升级页与实付截图。最终金额显示在付款页右侧的「今日应付」。</p><div class="tg-action-bar">${pill('官方结算币种说明','https://help.openai.com/en/articles/10421635-multicurrency-billing')}</div></details></div>`;
 }

 function daily(step){
  const us=prefs.network==='us';
  return `<section class="daily-network" aria-labelledby="daily-network-title"><div class="tg-card-head"><span class="tg-badge">日常网络</span><h3 id="daily-network-title">${us?'日常使用，选择稳定的受支持地区网络':'订阅完成后，不必一直连接菲律宾节点'}</h3></div><p>${us?'你选择的是非低价区订阅，教程以美区为例。日常使用时，选择稳定、可用的受支持地区网络。':'菲区订阅日常使用可以选择其他受支持地区的 IP，例如美国区。'}日常聊天与订阅结算分开看；账号仍需符合平台的地区与使用条件。</p><div class="daily-region-notes"><div><strong>日常聊天、使用 AI</strong><p>选择稳定、可用的受支持地区网络，优先保证连接质量。</p></div><div><strong>订阅、续费与账单</strong><p>继续按本人账号和原购买渠道核对币种、价格与支付条件。</p></div></div><div class="tg-action-bar">${pill('查看官方支持地区','https://help.openai.com/en/articles/7947663-chatgpt-supported-countries')}</div></section><section class="daily-recommend" aria-labelledby="daily-recommend-title"><div><div class="tg-card-head"><span class="tg-badge">稳定推荐</span><h3 id="daily-recommend-title">想长期稳定使用 AI？</h3></div><p>作者推荐这款日常网络服务：美区稳定 IP，参考延迟约 <strong>150ms</strong>，节点全天在线，适合重视连接稳定性、希望减少使用中途超时的 AI 用户。</p><p class="guide-small">约 150ms 为作者推荐线路的参考延迟，连接表现会随所在地与节点变化。如果使用中频繁超时，带上客户端、节点和错误提示进群，一起排查。</p></div><div class="daily-recommend-action"><a class="button primary" href="https://go.btcr.cc/register?code=WYBTH7sw" target="_blank" rel="noopener noreferrer sponsored">查看推荐网络<svg class="icon" aria-hidden="true"><use href="#t-external"/></svg></a><p>打开此链接，需要先连接可用的外网环境。</p></div></section><ol class="task-list">${step.items.map(([title,copy],i)=>`<li><span class="task-number" aria-hidden="true">${String(i+1).padStart(2,'0')}</span><div><strong>${e(title)}</strong><p>${e(copy)}</p></div></li>`).join('')}</ol><div class="step-resource tg-action-bar">${pill(step.link.text,step.link.url,'is-solid')}<a class="tg-pill" href="${e(step.extra.url)}">${e(step.extra.text)}<svg class="icon" aria-hidden="true"><use href="#t-arrow"/></svg></a></div><p class="step-note">${e(step.note)}</p>`;
 }

 // Keep the gallery and confirmation input mounted when only a screenshot changes.
 function watchImage(button){
  const img=button.querySelector('img'),status=button.querySelector('span');
  const settle=failed=>{button.classList.remove('image-loading');button.classList.toggle('image-failed',failed);button.setAttribute('aria-busy','false');button.setAttribute('aria-label',(failed?'重新加载：':'放大：')+img.alt);status.textContent=failed?'图片加载失败，点击重试':'点击放大图片';};
  button.classList.add('image-loading');button.classList.remove('image-failed');button.setAttribute('aria-busy','true');status.textContent='正在加载截图…';
  img.onload=()=>settle(false);img.onerror=()=>settle(true);
  if(img.complete)settle(!img.naturalWidth);
 }
 function switchImage(button,asset){
  const figure=button.closest('.guide-gallery'),img=button.querySelector('img');
  button.dataset.enlarge=asset.id;button.setAttribute('aria-label','放大：'+asset.title);
  img.alt=asset.title;img.width=asset.width;img.height=asset.height;window.GuideImages.set(img,asset.src);
  figure.querySelector('figcaption strong').textContent=asset.title;
  figure.querySelector('figcaption p').textContent=asset.caption;
  figure.querySelector('figcaption small').textContent=`虚拟卡教程 · 第 ${asset.sourceSlide} 页 · 已脱敏`;
  figure.querySelectorAll('[data-guide-image]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.guideImage===asset.id)));
  watchImage(button);
 }
 const warmedImages=new Set();
 function warmGallery(root){
  const connection=navigator.connection;
  if(connection?.saveData||/2g/.test(connection?.effectiveType||''))return;
  const gallery=root.querySelector('.guide-gallery');
  const remaining=[...root.querySelectorAll('[data-guide-image][aria-pressed="false"]')].slice(0,1).map(b=>data.assets.find(a=>a.id===b.dataset.guideImage));
  if(!remaining.length)return;
  const warm=()=>{if(!gallery?.isConnected||document.hidden)return;remaining.forEach(a=>{if(!a||warmedImages.has(a.src))return;warmedImages.add(a.src);const img=new Image();img.decoding='async';img.fetchPriority='low';img.src=window.GuideImages.preview(a.src);});};
  const current=gallery?.querySelector('img');const queue=()=>{if(window.requestIdleCallback)window.requestIdleCallback(warm,{timeout:2500});else setTimeout(warm,500);};if(current&&!current.complete)current.addEventListener('load',queue,{once:true});else queue();
 }
 function bind({refresh,jump,onNetworkChange,onCardChange}){
  const root=document.getElementById('step-content');
  const changeAction=index=>{const step=cardOperations();if(!Number.isInteger(index)||index<0||index>=step.items.length)return;prefs.actions[prefs.chapter]=index;save();refresh();document.getElementById('gpt-operation-title')?.focus({preventScroll:true});document.getElementById('gpt-card-action')?.scrollIntoView({block:'start',behavior:'instant'});};
  const changeSubscription=index=>{if(!Number.isInteger(index)||index<0||index>=subscriptionActions.length)return;prefs.subscribeAction=index;save();refresh();document.getElementById('gpt-subscribe-title')?.focus({preventScroll:true});document.getElementById('gpt-subscribe-action')?.scrollIntoView({block:'start',behavior:'instant'});};
  root.querySelectorAll('[data-subscribe-action]').forEach(b=>b.onclick=()=>changeSubscription(Number(b.dataset.subscribeAction)));
  root.querySelector('#gpt-subscribe-action')?.addEventListener('change',event=>changeSubscription(Number(event.target.value)));
  root.querySelectorAll('[data-billing]').forEach(input=>input.addEventListener('input',()=>{billingDraft[input.dataset.billing]=input.value;root.querySelector('.billing-status').textContent='';}));
  root.querySelectorAll('[data-copy-billing]').forEach(b=>b.onclick=async()=>{
   const id=b.dataset.copyBilling,status=root.querySelector('.billing-status'),manual=root.querySelector('.billing-manual');
   const fields=id==='all'?billingFields:billingFields.filter(x=>x[0]===id);
   const missing=fields.find(([key,,required])=>(id!=='all'||required)&&!billingDraft[key].trim());
   manual.hidden=true;
   if(missing){status.textContent='请先填写'+missing[1]+'，再复制。';root.querySelector('#billing-'+missing[0]).focus();return;}
   const text=fields.map(([key])=>billingDraft[key].trim()).filter(Boolean).join('\n');
   try{await navigator.clipboard.writeText(text);status.textContent=id==='all'?'完整账单地址已复制。':fields[0][1]+'已复制。';}
   catch{manual.hidden=false;const area=manual.querySelector('textarea');area.value=text;area.focus();area.select();status.textContent='浏览器未允许自动复制，请手动复制已选中的文字。';}
  });
  root.querySelectorAll('[data-gpt-action]').forEach(b=>b.onclick=()=>changeAction(Number(b.dataset.gptAction)));
  root.querySelector('#gpt-card-action')?.addEventListener('change',event=>changeAction(Number(event.target.value)));
  root.querySelectorAll('[data-network]').forEach(b=>b.onclick=()=>{if(prefs.network!==b.dataset.network){prefs.network=b.dataset.network;save();onNetworkChange();}root.querySelector(`[data-network="${prefs.network}"]`)?.focus({preventScroll:true});});
  root.querySelectorAll('[data-card-chapter]').forEach(b=>b.onclick=()=>{if(prefs.chapter===b.dataset.cardChapter)return;prefs.chapter=b.dataset.cardChapter;save();refresh();document.getElementById('card-chapter-heading')?.focus({preventScroll:true});document.querySelector('.card-stage-nav')?.scrollIntoView({block:'start',behavior:'instant'});});
  root.querySelectorAll('[data-exchange]').forEach(b=>b.onclick=()=>{if(prefs.exchange!==b.dataset.exchange){prefs.exchange=b.dataset.exchange;prefs.done=prefs.done.filter(id=>id==='register');if(!canVisit(prefs.chapter))prefs.chapter=chapters[frontier()];save();onCardChange();}root.querySelector(`[data-exchange="${prefs.exchange}"]`)?.focus({preventScroll:true});});
  root.querySelectorAll('[data-guide-image]').forEach(b=>b.onclick=()=>{const asset=data.assets.find(a=>a.id===b.dataset.guideImage),button=b.closest('.guide-gallery').querySelector('[data-enlarge]');if(button.dataset.enlarge===asset.id&&!button.classList.contains('image-failed'))return;prefs.images[b.dataset.gallery]=asset.id;save();switchImage(button,asset);});
  root.querySelector('[data-change-region]')?.addEventListener('click',()=>jump('network'));
  root.querySelectorAll('[data-enlarge]').forEach(b=>{watchImage(b);b.onclick=()=>{const a=data.assets.find(a=>a.id===b.dataset.enlarge);if(b.classList.contains('image-failed')){b.querySelector('img').src=a.src;watchImage(b);return;}document.getElementById('guide-image-title').textContent=a.title;const image=document.getElementById('guide-image-full');image.src=a.src;image.alt=a.title;image.width=a.width;image.height=a.height;document.getElementById('guide-image-caption').textContent=a.caption;document.getElementById('guide-image-dialog').showModal();};});
  warmGallery(root);
  root.querySelectorAll('[data-copy-invite]').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText('d3dk8e');b.classList.add('is-copied');b.textContent='已复制 d3dk8e ✓';}catch{b.textContent='请手动复制：d3dk8e';}});
 }
 document.getElementById('close-guide-image').onclick=()=>document.getElementById('guide-image-dialog').close();
 document.getElementById('guide-image-dialog').addEventListener('click',event=>{if(event.target.id==='guide-image-dialog'){const r=event.target.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)event.target.close();}});
 window.GuideV5={
 hasNetworkChoice:()=>networkChoices.includes(prefs.network),
 changedRegionFromURL:()=>changedRegion,
 changedExchangeFromURL:()=>changedExchange,
 confirmationKey:id=>id==='card'?`card:${prefs.chapter}`:id,
 isChapterDone:()=>prefs.done.includes(prefs.chapter),
 canConfirmChapter:()=>canVisit(prefs.chapter),
 pendingChapterLabel:()=>labels[frontier()],
 openPendingChapter(refresh){prefs.chapter=chapters[frontier()];save();refresh();document.getElementById('card-chapter-heading')?.focus({preventScroll:true});document.querySelector('.card-stage-nav')?.scrollIntoView({block:'start',behavior:'instant'});},
 revokeChapter(){const affected=chapters.slice(chapters.indexOf(prefs.chapter));prefs.done=prefs.done.filter(id=>!affected.includes(id));save();return affected.map(id=>`card:${id}`);},
 selectionLabel:region,
 reset(){prefs.chapter='register';prefs.done=[];prefs.images={};prefs.actions={};prefs.subscribeAction=0;save();},
 decorateURL(url,id){url.searchParams.delete('subaction');if(id==='subscribe'&&prefs.network!=='us')url.searchParams.set('subaction',String(prefs.subscribeAction+1));if(prefs.network)url.searchParams.set('network',prefs.network);if(id==='card'){url.searchParams.set('chapter',prefs.chapter);url.searchParams.set('exchange',prefs.exchange);url.searchParams.set('action',String(operationIndex(cardOperations())+1));}},
 contextLabel(){return ` / ${region()} / ${labels[chapters.indexOf(prefs.chapter)]} / ${data.exchanges.find(x=>x.id===prefs.exchange).name} / 操作 ${(prefs.actions[prefs.chapter]||0)+1}`;},
 hasNextChapter(){return chapters.indexOf(prefs.chapter)<3;},
 cardCanComplete:()=>chapters.slice(0,3).every(id=>prefs.done.includes(id)),
 isCardFinished:()=>chapters.every(id=>prefs.done.includes(id)),
 nextChapterLabel(){return '确认完成，进入'+labels[chapters.indexOf(prefs.chapter)+1];},
 nextChapter(refresh){if(!canVisit(prefs.chapter)||chapters.indexOf(prefs.chapter)>=chapters.length-1)return;if(!prefs.done.includes(prefs.chapter))prefs.done.push(prefs.chapter);prefs.chapter=chapters[chapters.indexOf(prefs.chapter)+1];save();refresh();document.getElementById('card-chapter-heading')?.focus({preventScroll:true});document.querySelector('.card-stage-nav')?.scrollIntoView({block:'start',behavior:'instant'});},
 previousChapter(refresh){const i=chapters.indexOf(prefs.chapter);if(i>0){prefs.chapter=chapters[i-1];save();refresh();document.getElementById('card-chapter-heading')?.focus({preventScroll:true});document.querySelector('.card-stage-nav')?.scrollIntoView({block:'start',behavior:'instant'});return true;}return false;},
 hasPreviousChapter:()=>chapters.indexOf(prefs.chapter)>0,
 finishCard(){if(!chapters.slice(0,3).every(id=>prefs.done.includes(id)))return false;if(!prefs.done.includes('card'))prefs.done.push('card');save();return true;},
 confirmation(id){if(id==='card')return {register:'我已完成 Roogoo 注册，并在自己的页面确认实名通过。',buy:'我已在所选交易所确认 USDT 可用，并预留提币费用。',fund:'我已在自己的 Roogoo 资产账户确认 USDT 实际到账。',card:'我已在自己的卡片页确认卡片可用，USD 余额足够支付订阅。'}[prefs.chapter];return {network:prefs.network==='us'?'我已选择非低价区订阅，并确认对应地区网络可用。':'我已确认菲律宾环境可用，了解后续需核对实际地区报价。',account:'我已登录准备订阅的账号，并检查现有订阅状态。',subscribe:'我已在官方账号确认 Plus 开通，并保存收据。',renew:'我已确认下次扣费时间和续费 / 取消入口。',daily:'我已知道日常检查方法，并保存自己的开通记录。'}[id];},
 content:step=>step.id==='network'?network():step.id==='card'?card():step.id==='subscribe'?subscribe():step.id==='daily'?daily(step):step.id==='renew'?renew(step):'',bind};
})();
