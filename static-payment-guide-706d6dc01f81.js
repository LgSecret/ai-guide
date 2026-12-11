(() => {
'use strict';
const pageQuery=new URLSearchParams(location.search);
if(pageQuery.get('guide')!=='payment')return;
const $=selector=>document.querySelector(selector);
const paymentTile=$('[data-topic="payment"]');
const maintenance=paymentTile?.dataset.status==='maintenance';
const continued=pageQuery.get('continue')==='1';
const icon='<svg class="icon" aria-hidden="true"><use href="#t-arrow"/></svg>';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ext=(label,url,cls='cl-link')=>`<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}${icon}</a>`;
const rules='https://help.roogoo.com/zh-CN/articles/14644643-%E4%B9%90%E4%BA%AB%E2%85%B0%E2%85%B0%E5%8D%A1-enjoy-%E2%85%B0%E2%85%B0-card-%E4%BB%8B%E7%BB%8D-%E8%B4%B9%E7%94%A8%E5%92%8C%E8%A7%84%E5%88%99';
const cmbMastercard='https://market.cmbchina.com/MPage/online/240426153313155/wsdbznpc/index.html';
const legacy={'payment-1':'cost','payment-2':'cost','payment-3':'register','payment-4':'checkout'};
const asked=pageQuery.get('step');
const askedStep=Object.hasOwn(legacy,asked)?legacy[asked]:asked;
const askedAction=pageQuery.get('action');

function paymentUrl({optIn=false,step=askedStep,action=askedAction,hash=''}={}){
  const params=new URLSearchParams({guide:'payment'});
  if(optIn)params.set('continue','1');
  if(step)params.set('step',step);
  if(action)params.set('action',action);
  return `?${params}${hash}`;
}

paymentTile?.setAttribute('aria-current','page');
if(maintenance&&!continued){
  document.title='虚拟卡准备 · AI 使用指南';
  $('#guide-title').textContent='虚拟卡准备';
  $('#guide-description').hidden=true;
  $('.intro-side').hidden=true;
  $('#faq').hidden=true;
  $('#print-checklist').hidden=true;
  $('#reading-content').innerHTML=`
    <section id="pay-tutorial" class="pay-maintenance" aria-labelledby="pay-maintenance-title">
      <h2 id="pay-maintenance-title">正在维护</h2>
      <p>原乐享卡在11月25日13:05分从申请列表中下架。新上架的乐享Ⅱ卡每月收取 0.50 美元管理费，开卡还需预存 10 美元保证金，性价比不太高了。可以考虑办理<a class="pay-maintenance-link" href="${esc(cmbMastercard)}" target="_blank" rel="noopener noreferrer">招商银行万事达卡</a>。</p>
      <a class="button primary" href="${esc(paymentUrl({optIn:true,hash:'#pay-tutorial'}))}">太麻烦了我还是要办这个虚拟卡${icon}</a>
    </section>`;
  return;
}

const data=window.PLUS_GUIDE_DATA||{}, access=window.ShopAccess;
const allowed=(!access||access.authorized)&&Array.isArray(data.paymentGuide)&&data.paymentGuide.length===6;
const steps=allowed?data.paymentGuide:[],assets=data.assets||[];
if(allowed){
  const cardNumAsset={id:'pay-card-number-entry',src:'assets/payment-v2/card-number-entry.webp',width:600,height:1024,title:'查看卡号入口：卡片 → 卡号',caption:'打开 Roogoo 底部「卡片」页，点击卡片下方的眼睛图标「卡号」，即可查看完整卡号、有效期和安全码（CVV）。',credit:'Roogoo 卡片页面 · 已遮挡个人卡号'};
  if(!assets.some(a=>a.id===cardNumAsset.id))assets.push(cardNumAsset);
  const ck=steps.find(s=>s.id==='checkout');
  if(ck&&Array.isArray(ck.items)){
    if(ck.items[1]){ck.items[1]=['查看卡号，填写卡片与账单信息','在 Roogoo 底部点击「卡片」，再点击卡片下方的眼睛图标「卡号」（见右侧图解），即可查看自己的卡号、有效期和安全码（CVV）。\n回到目标平台的付款页，依次填写乐享Ⅱ卡的卡号、有效期、安全码和持卡人姓名。\n按自己的真实资料及发卡方要求填写账单地址，若出现身份或卡片验证，按付款页面提示完成。','pay-card-number-entry','填写卡片并付款'];}
    if(ck.items[3]){ck.items[3]=['续费前补余额；不再续费务必提前手动取消','续费日期前查看乐享Ⅱ卡内可用余额。确认需要续费时，提前按前面的买币、提币和卡片充值操作补足余额。\n不再续费时，务必提前进入原商户网页或原应用商店（App Store / Google Play）的订阅管理，手动点击取消自动续订。\n取消后确认页面显示的到期日期，并截图保留取消记录。',null,'管理续费'];}
    if(Array.isArray(ck.images)&&!ck.images.includes('pay-card-number-entry'))ck.images.push('pay-card-number-entry');
  }
}
const key='payment-reading-v1-'+(access?(window.SHOP_ACCESS_STATE?.identity||'locked'):'personal');
let state={riskQuizVersion:1,current:'cost',done:[],checks:{},images:{},actions:{}},storage=true;
try{const old=JSON.parse(localStorage.getItem(key));if(old){if(old.riskQuizVersion!==1&&Number.isInteger(old.actions?.card)&&old.actions.card>=2)old.actions.card++;if(steps.some(s=>s.id===old.current))state.current=old.current;state.done=[...new Set((Array.isArray(old.done)?old.done:[]).filter(id=>steps.some(s=>s.id===id)))];for(const s of steps){state.checks[s.id]=old.checks?.[s.id]===true;state.actions[s.id]=Number.isInteger(old.actions?.[s.id])&&old.actions[s.id]>=0&&old.actions[s.id]<s.items.length?old.actions[s.id]:0;state.images[s.id]=s.images.includes(old.images?.[s.id])?old.images[s.id]:s.images[0];}}}catch{storage=false;}
if(steps.some(s=>s.id===askedStep))state.current=askedStep;
const requestedAction=Number(askedAction)-1;if(Number.isInteger(requestedAction)&&requestedAction>=0&&requestedAction<(steps.find(s=>s.id===state.current)?.items.length||0))state.actions[state.current]=requestedAction;
document.body.classList.add('payment-route');document.title='乐享Ⅱ卡开卡教程 · AI 使用指南';
$('#guide-title').textContent='乐享Ⅱ卡开卡教程';$('#guide-description').textContent='了解乐享Ⅱ卡的首充、保证金与费用，再按步骤注册、充值和开卡。';
$('#reading-content').innerHTML=`<section class="pay-intro" aria-labelledby="pay-use-title"><div class="tg-card-head"><span class="tg-badge">卡片概览</span><h2 id="pay-use-title">这张虚拟卡，可以用在哪些地方？</h2></div><p>乐享Ⅱ卡（Enjoy II Card）是美国发行的 Visa 虚拟卡，使用美元结算。</p><div class="pay-use-list"><article><span class="tg-card-num">01 · 订阅</span><h3>AI 与在线服务订阅</h3><div><p>可以用于接收此类 Visa 虚拟卡的线上订阅。付款前先核对商户支持的卡种和账单金额。</p><div class="tg-action-bar"><a class="tg-pill" href="index.html#evidence">查看站主与群友的付款记录${icon}</a></div></div></article><article><span class="tg-card-num">02 · 消费</span><h3>线上购物与其他会员</h3><div><p>可在接受此卡的商户线上消费。账单币种、费用与金额请在支付前核对。</p></div></article><article><span class="tg-card-num">03 · 验证</span><h3>需要卡片验证的付款</h3><div><p>付款时如果出现身份或账单地址验证，按商户和发卡方提示填写和确认。</p></div></article></div><div class="pay-intro-foot"><div class="tg-spec-strip"><span>美国 Visa</span><span>首充 10 USD 起</span><span>拒付保证金 10 USD</span><span>管理费 0.50 USD/月</span></div>${ext('乐享Ⅱ卡官方规则',rules,'tg-pill')}</div><div class="tg-action-bar"><a class="button primary" href="#pay-tutorial">${allowed?'开始六步开卡教程':access?'验证店铺，继续开卡教程':'查看开卡教程'}${icon}</a>${maintenance?`<a id="pay-maintenance" class="tg-pill" href="${esc(paymentUrl())}">返回维护说明</a>`:''}</div></section><section id="pay-tutorial" class="pay-tutorial" aria-label="虚拟卡分步教程">${allowed?`<div class="cl-workspace"><aside class="cl-sidebar"><div class="cl-progress-line"><span id="pay-progress-copy"></span><strong id="pay-percent"></strong></div><progress id="pay-progress" max="6" aria-label="虚拟卡教程进度"></progress><nav id="pay-nav" aria-label="虚拟卡教程步骤"></nav><p id="pay-storage"></p><button class="cl-link" type="button" id="pay-reset">重置本教程进度</button></aside><article id="pay-panel" aria-labelledby="pay-title"></article></div>`:access?access.renderGate():'<p role="alert">教程资料未加载，请刷新页面重试。</p>'}</section>`;
const faqs=[['卡里有 USDT 就能直接付款吗？','交易所 USDT、Roogoo 资产账户 USDT、卡内 USD 是三个位置。最终付款使用卡内美元余额，需要到卡片页确认。'],['最低首充就是完整订阅费用吗？','首次充值 10 USD 起，另需单独预存 10 USD 拒付保证金。订阅付款使用卡内美元余额。'],['充币收款和卡片充值，应该先点哪个？','先在首页点充币收款 → 链上充币，取得 USDT 收款地址。币安转账到账后，再进入卡片申请或已有乐享Ⅱ卡的充值页面，将 USDT 充成卡内美元余额。'],['教程里的地址、汇率和手续费能照填吗？','不要照填截图中的收款地址、个人资料或账单地址。网络、手续费、汇率及到账金额以自己的实际操作页面核对。'],['充值到了资产账户，卡片为什么还没钱？','先查看资金是否确实到账，再进入卡片的充值页面，把资产账户 USDT 转入卡内 USD。保留订单便于查询，不要反复重复操作。'],['不再续费，冻结卡片就行了吗？','先到商户或原应用商店取消订阅。冻结、停用或销卡不能替代取消自动扣款，仍可能产生失败授权及相关费用。']];
$('#help-title').innerHTML='开卡与充值有疑问，<br>按当前步骤一起核对。';$('.faq-list').innerHTML=faqs.map(([q,a])=>`<details><summary>${q}<svg class="icon" aria-hidden="true"><use href="#t-plus"/></svg></summary><p>${a}</p></details>`).join('');
$('#faq-search').placeholder='搜索：USDT、充值、手续费、币安';
function filter(){const q=$('#faq-search').value.trim().toLowerCase();let n=0;$('.faq-list').querySelectorAll('details').forEach(d=>{d.hidden=!!q&&!d.textContent.toLowerCase().includes(q);if(!d.hidden)n++;if(q&&!d.hidden)d.open=true;});$('#faq-count').textContent=q?`找到 ${n} 个相关问题`:`${faqs.length} 个开卡常见问题`;$('#faq-empty').hidden=n>0;$('#clear-faq').hidden=!q;}
function clear(){$('#faq-search').value='';$('.faq-list').querySelectorAll('details').forEach(d=>d.open=false);filter();$('#faq-search').focus();}
$('#faq-search').oninput=filter;$('#clear-faq').onclick=clear;$('#restore-faq').onclick=clear;filter();
async function copy(text){try{await navigator.clipboard.writeText(text);$('#toast').textContent='已复制';$('#toast').classList.add('visible');setTimeout(()=>$('#toast').classList.remove('visible'),2000);}catch{$('#copy-fallback').hidden=false;$('#copy-text').value=text;$('#copy-text').focus();$('#copy-text').select();}}
function template(){const s=steps.find(s=>s.id===state.current);return `虚拟卡准备 / ${s?.label||'店铺验证'}${s?.actions?' / '+s.items[actionIndex(s)][0]:''}\n问题及错误原文：\n当前步骤：\n设备与系统：\n已经尝试的操作：\n截图请遮挡卡号、验证码、证件及账户信息。`;}
$('#copy-question').onclick=()=>copy(template());
$('.menu-toggle').onclick=()=>{const open=$('#top-nav').classList.toggle('open');$('.menu-toggle').setAttribute('aria-expanded',String(open));};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#top-nav').classList.contains('open')){$('#top-nav').classList.remove('open');$('.menu-toggle').setAttribute('aria-expanded','false');$('.menu-toggle').focus();}});
$('#close-guide-image').onclick=()=>$('#guide-image-dialog').close();
function save(){try{localStorage.setItem(key,JSON.stringify(state));}catch{storage=false;}$('#pay-storage').textContent=storage?'进度自动保存在此浏览器':'浏览器暂不能保存进度，可复制步骤链接。';}
function source(step){return `<details class="cl-details"><summary>图解与官方规则</summary><p>图中框线和箭头用于标记操作位置。截图上的旧金额与费用仅作界面参考。</p><div class="cl-citations">${step.refs.filter(id=>data.sources[id]).map(id=>ext(data.sources[id].title,data.sources[id].url)).join('')}</div></details>`;}
function imageId(step){
  if(step.actions)return step.items[actionIndex(step)][2];
  return step.images.includes(state.images[step.id])?state.images[step.id]:step.images[0];
}
const imageCredit = '操作图解 · 原始框线与箭头 · 已遮挡账号信息';
function imageMarks(asset) {
  return (asset.marks || []).map(([left, top, width, height]) =>
    `<span class="pay-image-mark" aria-hidden="true" style="left:${Number(left)}%;top:${Number(top)}%;width:${Number(width)}%;height:${Number(height)}%"></span>`
  ).join('');
}
function figure(asset, primary, tabs = '') {
  const marks=imageMarks(asset);
  const image=`<img ${window.GuideImages.attrs(asset.src)} width="${asset.width}" height="${asset.height}" alt="${esc(asset.title)}" decoding="async">`;
  const preview=marks?`<span class="pay-image-frame" style="--pay-image-ratio:${asset.width/asset.height}">${image}${marks}</span>`:image;
  return `<figure class="pay-gallery${asset.width/asset.height>1.3?' pay-wide':''}">
    <button type="button" ${primary?'id="pay-zoom" ':''}class="pay-image" data-pay-zoom="${esc(asset.id)}" aria-label="放大：${esc(asset.title)}">
      ${preview}<span ${primary?'id="pay-image-status" ':''}data-pay-image-status>点击放大图解</span>
    </button>
    <figcaption><strong${primary?' id="pay-image-title"':''}>${esc(asset.title)}</strong><p${primary?' id="pay-image-caption"':''}>${esc(asset.caption)}</p><small${primary?' id="pay-image-source"':''}>${esc(asset.credit || imageCredit)}</small></figcaption>
    ${tabs}
  </figure>`;
}
function gallery(step) {
  const id=imageId(step);
  if(id==='risk-knowledge')return '';
  const primary=assets.find(asset=>asset.id===id);
  const secondaryId=step.actions?step.items[actionIndex(step)][4]:null;
  const secondary=secondaryId!==id?assets.find(asset=>asset.id===secondaryId):undefined;
  if(!primary)return secondary?figure(secondary,true):'';
  if(secondary) {
    const layout=step.id==='checkout'?' pay-gallery-pair':'';
    return `<div class="pay-gallery-group${layout}">${figure(primary,true)}${figure(secondary,false)}</div>`;
  }
  const tabs=`<div class="pay-image-tabs" role="group" aria-label="本步图解" ${step.actions||step.images.length<2?'hidden':''}>${step.images.map((image,i)=>`<button type="button" data-pay-image="${esc(image)}" aria-pressed="${id===image}">${i+1}. ${esc(assets.find(asset=>asset.id===image)?.title||'图解')}</button>`).join('')}</div>`;
  return figure(primary,true,tabs);
}
function watchImage(button) {
  const image=button.querySelector('img');
  const status=button.querySelector('[data-pay-image-status]');
  const update=failed=>{
    button.dataset.failed=String(failed);
    status.textContent=failed?'图片暂未加载，点击重试':'点击放大图解';
  };
  image.onerror=()=>update(true);
  image.onload=()=>update(false);
  if(image.complete)update(image.naturalWidth===0);
}
function openImage(button) {
  const asset=assets.find(image=>image.id===button.dataset.payZoom);
  if(!asset)return;
  if(button.dataset.failed==='true'){
    window.GuideImages.set(button.querySelector('img'),asset.src);
    return;
  }
  const image=$('#guide-image-full');
  const frame=image.closest('.pay-image-frame');
  if(frame)frame.replaceWith(image);
  image.src=asset.src;
  image.alt=asset.title;
  image.width=asset.width;
  image.height=asset.height;
  const marks=imageMarks(asset);
  if(marks){
    const overlay=document.createElement('div');
    overlay.className='pay-image-frame';
    overlay.style.setProperty('--pay-image-ratio',asset.width/asset.height);
    overlay.innerHTML=marks;
    image.before(overlay);
    overlay.prepend(image);
  }
  $('#guide-image-title').textContent=asset.title;
  $('#guide-image-caption').textContent=asset.caption;
  $('#guide-image-dialog').showModal();
}
function extra(step){if(step.id==='register'){if(access)return access.channelBar();return `<aside class="pay-invite"><div class="tg-invite-head"><span class="tg-badge">返现福利</span><strong>使用邀请码开卡返 1 美元</strong></div><p class="tg-invite-desc">注册时填写邀请码 <code class="tg-code-chip">${esc(data.registration.code)}</code> · 按平台当前返现条件领取。</p><div class="tg-action-bar">${ext('前往注册（已带邀请码）',data.registration.url,'tg-pill is-solid')}<button type="button" class="tg-pill is-butter" data-pay-copy-invite="${esc(data.registration.code)}">复制邀请码 ${esc(data.registration.code)}</button></div></aside>`;}if(step.id==='buy'){const e=data.exchanges.find(e=>e.id==='binance');return e?`<aside class="pay-binance"><div class="tg-card-head"><span class="tg-badge">推荐路线</span><strong>推荐币安 · BSC 低手续费充值路线</strong></div><p>本教程按币安依次操作：注册 → 实名 → 设置验证器 → C2C 买 USDT → BSC 提币。</p><div class="tg-action-bar">${ext('币安官方下载',e.downloadUrl,'tg-pill')}${ext('币安购币图解',e.buyUrl,'tg-pill')}</div></aside>`:'';}if(step.id==='checkout')return `<div class="cl-links tg-action-bar"><a class="button primary" href="tutorials.html?guide=chatgpt">继续 ChatGPT 订阅${icon}</a><a class="button secondary" href="tutorials.html?guide=claude">继续 Claude 教程${icon}</a></div>`;return '';}
function progress(){$('#pay-progress-copy').textContent=`已完成 ${state.done.length} / 6 步`;$('#pay-percent').textContent=Math.round(state.done.length/6*100)+'%';$('#pay-progress').value=state.done.length;$('#pay-nav').innerHTML=steps.map((s,i)=>`<button type="button" data-pay-step="${s.id}" ${state.current===s.id?'aria-current="step"':''}><span>${state.done.includes(s.id)?'<svg class="icon" aria-label="已完成"><use href="#t-check"/></svg>':String(i+1).padStart(2,'0')}</span>${s.label}</button>`).join('');}
function actionIndex(s){return Number.isInteger(state.actions[s.id])&&state.actions[s.id]>=0&&state.actions[s.id]<s.items.length?state.actions[s.id]:0;}
function actionControls(s){if(!s.actions)return '';const a=actionIndex(s);return `<div class="pay-action-picker"><label for="pay-action-select">当前操作 <strong>${a+1} / ${s.items.length}</strong></label><select id="pay-action-select">${s.items.map((x,j)=>`<option value="${j}" ${j===a?'selected':''}>${j+1}. ${esc(x[3]||x[0])}</option>`).join('')}</select></div>`;}
function renewWarning(s){if(s.id!=='checkout'||actionIndex(s)!==3)return '';return `<aside class="pay-renew-warning" aria-label="海外自动续费重要提醒"><div class="pay-warn-head"><span class="pay-warn-badge">重要提醒</span><strong>海外支付生态与国内不同，不用的自动续费务必及时关闭！</strong></div><ul class="pay-warn-list"><li><strong>不要靠「留空余额 / 不充值 / 冻卡」来挡扣款：</strong>国内微信、支付宝余额不足通常只会扣款失败、不会额外罚钱；但海外 Visa / Mastercard 虚拟卡绑了自动续费后，到期商户仍会自动发起扣款。</li><li><strong>卡内余额不足会造成拒付并产生手续费：</strong>余额不够触发扣款失败属于交易<strong>拒付（Decline）</strong>，发卡平台会按规则收取<strong>拒付手续费</strong>。</li><li><strong>多次拒付会导致卡片被风控冻结：</strong>反复拒付不仅白扣手续费，还会触发发卡行风控，导致<strong>卡片被风控冻结甚至停用</strong>。确定不再续费，请第一时间去原订阅渠道手动关闭自动续费。</li></ul></aside>`;}
function instructions(s){if(!s.actions)return `<ol class="cl-instructions">${s.items.map(([a,b])=>`<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol>`;const a=actionIndex(s),item=s.items[a];return `<section class="pay-operation" aria-labelledby="pay-operation-title"><h3 id="pay-operation-title" tabindex="-1">${item[0]}</h3><ol class="pay-click-list">${item[1].split('\n').map(line=>`<li>${line}</li>`).join('')}</ol></section>${renewWarning(s)}`;}
function operationNavigation(s){if(!s.actions)return '';const a=actionIndex(s);return `<div class="pay-action-controls"><button class="button secondary" type="button" data-pay-action="${a-1}" ${a===0?'disabled':''}>上一个操作</button><button class="button primary" type="button" data-pay-action="${a+1}" ${a===s.items.length-1?'disabled':''}>${a===s.items.length-1?'本步操作已到最后':'下一个操作'}${icon}</button></div><p class="pay-action-hint">${a===s.items.length-1?'完成这一组操作后，勾选下方确认，再进入下一步。':'看完当前操作，点击「下一个操作」继续。'}</p>`;}
function setAction(index,focus=true){const s=steps.find(x=>x.id===state.current);if(!s?.actions||!Number.isInteger(index)||index<0||index>=s.items.length)return;state.actions[s.id]=index;state.images[s.id]=s.items[index][2];render();if(focus){$('#pay-operation-title').focus({preventScroll:true});$('#pay-action-select').scrollIntoView({block:'start',behavior:'instant'});}$('#step-announcement').textContent=`${s.label}，操作 ${index+1}：${s.items[index][0]}`;}
function render(focus=false){const i=steps.findIndex(x=>x.id===state.current),s=steps[i];if(s.actions)state.images[s.id]=s.items[actionIndex(s)][2];progress();$('#pay-panel').innerHTML=`<header class="cl-panel-head"><h2 id="pay-title" tabindex="-1">${s.title}</h2><span>${String(i+1).padStart(2,'0')} / 06</span></header><p class="cl-goal">${s.goal}</p>${s.id==='register'?extra(s):''}${actionControls(s)}<div class="pay-step-layout"><div>${instructions(s)}</div>${gallery(s)}</div>${s.id==='card'&&s.items[actionIndex(s)][2]==='risk-knowledge'?window.CardExtras.quiz():''}${s.note ? `<aside class="cl-note"><p>${s.note}</p></aside>` : ''}${operationNavigation(s)}${s.id!=='register'?extra(s):''}${source(s)}<div class="cl-complete"><label><input type="checkbox" id="pay-check" ${state.checks[s.id]?'checked':''}><span>${s.check}</span></label><p>完成实际操作后勾选，再进入下一步。勾选与操作位置都会自动保存。</p><div class="cl-actions"><button class="button secondary" id="pay-prev" ${i===0?'disabled':''}>上一步</button><button class="button primary" id="pay-next" ${state.checks[s.id]?'':'disabled'}>${i===5?'确认完成':'确认完成，进入'+steps[i+1].label}${icon}</button></div><p id="pay-finished" role="status" hidden></p></div><div class="cl-links cl-bottom-links"><button type="button" class="cl-link" id="pay-copy">复制当前操作链接</button></div>`;
if(s.actions)$('#pay-action-select').onchange=e=>setAction(Number(e.target.value));
$('#pay-check').onchange=e=>{state.checks[s.id]=e.target.checked;if(!e.target.checked)state.done=state.done.filter(id=>id!==s.id);save();progress();$('#pay-next').disabled=!e.target.checked;};$('#pay-prev').onclick=()=>go(steps[Math.max(0,i-1)].id);$('#pay-next').onclick=()=>{if(!state.checks[s.id])return;if(!state.done.includes(s.id))state.done.push(s.id);save();if(i<5)go(steps[i+1].id);else{progress();$('#pay-finished').hidden=false;$('#pay-finished').textContent=`已记录 ${state.done.length} / 6 步，可随时回来查阅。`;}};$('#pay-copy').onclick=()=>copy(new URL(paymentUrl({step:s.id,action:s.actions?actionIndex(s)+1:null}),location.href).href);
$('#question-context').textContent=`当前：虚拟卡准备 / ${s.label}${s.actions?' / '+s.items[actionIndex(s)][0]:''}`;$('#context-support').href=`support.html?topic=payment&step=${s.id}#question-template`;$('#empty-support').href=$('#context-support').href;access?.bind($('#pay-panel'));document.querySelectorAll('[data-pay-zoom]').forEach(watchImage);save();const position={step:s.id,action:s.actions?actionIndex(s)+1:null};if(maintenance)$('#pay-maintenance').href=paymentUrl(position);history.replaceState(null,'',paymentUrl({...position,optIn:continued,hash:location.hash}));if(focus){$('#pay-title').focus({preventScroll:true});$('#pay-panel').scrollIntoView({block:'start',behavior:'instant'});$('#step-announcement').textContent=s.label;}}
function go(id){if(!allowed||!steps.some(x=>x.id===id))return;state.current=id;render(true);}
document.addEventListener('click',event=>{
  const copyInvite=event.target.closest('[data-pay-copy-invite]');
  if(copyInvite){const code=copyInvite.dataset.payCopyInvite;copy(code);copyInvite.classList.add('is-copied');copyInvite.textContent='已复制 '+code+' ✓';return;}
  const action=event.target.closest('[data-pay-action]');
  if(action){setAction(Number(action.dataset.payAction));return;}
  const nav=event.target.closest('[data-pay-step]');
  if(nav){go(nav.dataset.payStep);return;}
  const tab=event.target.closest('[data-pay-image]');
  if(tab){
    const step=steps.find(item=>item.id===state.current);
    const image=tab.dataset.payImage;
    if(!step?.images.includes(image))return;
    if(step.actions){setAction(step.items.findIndex(item=>item[2]===image));return;}
    state.images[step.id]=image;
    tab.closest('.pay-gallery').outerHTML=gallery(step);
    watchImage($('#pay-zoom'));
    document.querySelectorAll('[data-pay-image]').forEach(button=>{
      if(button.dataset.payImage===image)button.focus({preventScroll:true});
    });
    save();
    return;
  }
  const zoom=event.target.closest('[data-pay-zoom]');
  if(zoom)openImage(zoom);
});
if(allowed){$('#pay-reset').onclick=()=>$('#reset-dialog').showModal();$('#reset-title').textContent='重置虚拟卡教程进度？';$('#cancel-reset').onclick=()=>$('#reset-dialog').close();$('#confirm-reset').onclick=()=>{state={riskQuizVersion:1,current:'cost',done:[],checks:{},images:{},actions:{}};$('#reset-dialog').close();render(true);};window.addEventListener('popstate',()=>{const q=new URLSearchParams(location.search),id=q.get('step'),a=Number(q.get('action'))-1;const s=steps.find(x=>x.id===id);if(s&&Number.isInteger(a)&&a>=0&&a<s.items.length)state.actions[id]=a;go(id);});render();}else{const gate=$('#pay-tutorial .shop-gate');if(gate){gate.querySelector(':scope > p').textContent='使用场景可以直接阅读。验证店铺名称或密令后，即可查看完整的六步开卡图解，并匹配专属邀请链接。';gate.querySelector('.shop-unlock-scope').innerHTML='<strong>验证后继续</strong><span>注册实名</span><span>准备 USDT</span><span>充值开卡</span><span>付款与续费</span>';}access?.bind($('#pay-tutorial'));$('#question-context').textContent=access?'先查看使用场景，验证店铺名称或密令后继续开卡图解。':'教程资料暂未加载，请刷新页面后重试。';$('#context-support').href='support.html?topic=payment';$('#empty-support').href=$('#context-support').href;}
})();
