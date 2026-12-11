/* Source-backed reading aids; no quiz answers or billing changes are submitted by this site. */
(() => {
  'use strict';
  const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const source = {
    enjoyII:['乐享Ⅱ卡规则','https://help.roogoo.com/zh-CN/articles/14644643-%E4%B9%90%E4%BA%AB%E2%85%B0%E2%85%B0%E5%8D%A1-enjoy-%E2%85%B0%E2%85%B0-card-%E4%BB%8B%E7%BB%8D-%E8%B4%B9%E7%94%A8%E5%92%8C%E8%A7%84%E5%88%99'],
    use:['消费与防拒付指南','https://help.roogoo.com/zh-CN/articles/12266296'],
    close:['停用与销卡说明','https://help.roogoo.com/zh-CN/articles/12265411-roogoo-card-用户停用-启用卡片-销卡说明'],
    bill:['账单常见问题','https://help.roogoo.com/zh-CN/articles/13348997-账单常见问题汇总'],
    safe:['禁用行为说明','https://help.roogoo.com/en/articles/11720746-prohibited-conduct-categories-and-blacklist-continuously-updated'],
    kyc:['实名认证要求','https://help.roogoo.com/zh-CN/articles/12266432-roogoo-card-是否需要实名认证-kyc'],
    app:['官网卡片状态说明','https://wap.roogoo.cloud/']
  };
  const questions = [
    {title:'关于注销卡片的理解正确的是',answers:'BCDE',options:['免费卡销卡没有任何费用','销卡后继续授权或订阅扣费仍可能欠费，银行保留追偿权利','连续 5 次拒付会被销卡','负余额超过 72 小时未补足，或继续授权造成拒付，会触发销卡','长期不使用或冻结超过 30 天，银行可能注销卡片'],why:'免费申领卡片通常有销卡费；注销卡片不会解除商户订阅。待销卡时应按 Roogoo 的状态提示处理余额和后续授权。',refs:['enjoyII','close','safe'],height:2658,rows:[[760,934],[969,1186],[1220,1395],[1429,1709],[1743,1960]]},
    {title:'关于订阅服务理解正确的是',answers:'ADE',options:['扣款失败后，商家或支付平台可能连续多日重试','销卡后不需要解绑或取消订阅，也不会造成损失','扣款失败，商家就会取消订阅且不再扣款','注销卡片前后，要解绑支付平台并取消相关订阅','订阅周期扣费时，要确保卡片余额足够'],why:'订阅由商家管理，扣费失败并不等于停订。停用、冻结或销卡以后，商家再次扣款仍可能产生拒付费。',refs:['use','enjoyII'],height:2644,rows:[[746,964],[998,1215],[1249,1467],[1501,1718],[1752,1970]]},
    {title:'关于卡片被冻结理解正确的是',answers:'ABCDE',options:['过多的 0 USD 授权可能触发冻结','余额过低会触发冻结','触发银行风控会被冻结','多次支付失败会被冻结','有效期或 CVV 多次输入错误，银行可能冻结卡片'],why:'冻结原因不只一种。余额、零元授权、支付失败和卡片资料错误，都应先核对原因，停止反复重试。',refs:['use','enjoyII','safe'],height:2632,rows:[[733,908],[942,1117],[1152,1326],[1361,1535],[1570,1787]]},
    {title:'关于支付账单理解错误的是',answers:'C',wrong:true,options:['结算中表示银行与商家正在处理清算','付款余额要预留手续费、跨境费及汇率变化等支出','退款实时到账，而且没有退款费用','退款应向发起扣款的商家或支付平台申请'],why:'本题选错误项。退款需要银行清算，乐享Ⅱ卡规则列有退款费。A、B、D 不应勾选。',refs:['bill','enjoyII'],height:2626,rows:[[728,1008],[1042,1321],[1355,1530],[1565,1782]]},
    {title:'关于拒付及拒付费的理解正确的是',answers:'BCDE',options:['拒付费由用户承担，但联系客服可以退费','消费前预留 3%—5% 余量，不需要的订阅及时取消','连续 3 次拒付会暂停或冻结，连续 5 次可能销卡','销卡后仍可能有拒付费，应解绑并取消订阅','余额不足、冻结、停用、销卡或卡片信息错误等自身原因造成支付失败，可能产生银行拒付费'],why:'拒付费由用户承担。连续拒付可能触发暂停或销卡，实际处理以 Roogoo 当前规则和卡片状态为准。',refs:['use','enjoyII','app'],height:2632,rows:[[734,952],[986,1265],[1299,1517],[1551,1830],[1864,2206]]},
    {title:'对于卡片信息和资产安全理解正确的是',answers:'C',options:['只要不分享 CVV，卡号和有效期可以分享','可以绑他人账号，代充代购赚取利润','卡号、有效期、CVV 不分享给任何人，包括亲友','可以把卡借给亲友绑卡、订阅或验证'],why:'本题只有 C 符合规则。卡片资料需要保密，不能借卡、买卖卡片账户或允许第三方使用。',refs:['safe'],height:2632,rows:[[734,951],[985,1203],[1237,1454],[1489,1706]]},
    {title:'关于实名认证和持卡人认证理解错误的是',answers:'CD',wrong:true,options:['一个自然人只能认证一个账号','照片清晰完整、无反光，不自行加水印或遮挡关键信息','身份证认证一个账号后，还能用护照认证另一个账号','可以使用他人的信息认证'],why:'本题选错误项。不同证件也属于同一个自然人，只能认证一个账号；必须使用本人证件并完成实时人脸扫描。',refs:['kyc'],height:2592,rows:[[693,868],[902,1182],[1216,1434],[1468,1643]]}
  ];
  const link = key => `<a href="${esc(source[key][1])}" target="_blank" rel="noopener noreferrer">${source[key][0]}</a>`;
  const letters = q => q.answers.split('').join('、');
  function photo(index,full=false) {
    const q=questions[index],x=30,y=575,w=1212,h=q.rows.at(-1)[1]+35-y;
    const marks=q.answers.split('').map(letter=>{const row=q.rows[letter.charCodeAt(0)-65];return `<span class="card-risk-box" style="left:${(46-x)/w*100}%;top:${(row[0]-y-5)/h*100}%;width:${1180/w*100}%;height:${(row[1]-row[0]+10)/h*100}%"></span>`;}).join('');
    return `<span class="card-risk-photo" style="aspect-ratio:${w}/${h}"><img ${window.GuideImages.attrs(`assets/card-risk/question-${index+1}.jpg.webp`,full)}  width="1272" height="${q.height}" alt="第 ${index+1} 题，${q.wrong?'选择错误项':'选择正确项'}，方框标出 ${letters(q)}。" style="width:${1272/w*100}%;left:${-x/w*100}%;top:${-y/h*100}%" decoding="async">${marks}</span>`;
  }
  function question(index=0) {
    const q=questions[index];
    return `<div class="card-risk-picker"><label>查看题目 <select data-risk-select aria-label="选择风险知识题">${questions.map((v,i)=>`<option value="${i}" ${index===i?'selected':''}>第 ${i+1} 题 · ${v.title}</option>`).join('')}</select></label><span role="status" aria-live="polite">${index+1} / 7</span></div>
      <div class="card-risk-layout"><div><h4 tabindex="-1" data-risk-heading>${q.title}</h4><p class="card-risk-answer">${q.wrong?'选择错误项':'选择正确项'} · 参考选择 <strong>${letters(q)}</strong></p><ul class="card-risk-options">${q.answers.split('').map(l=>`<li><b>${l}</b><span>${q.options[l.charCodeAt(0)-65]}</span></li>`).join('')}</ul><p>${q.why}</p><p class="card-extra-sources">依据：${q.refs.map(link).join(' · ')}</p></div><figure class="card-risk-figure"><button type="button" class="card-extra-image" data-extra-image="${index}" aria-label="放大第 ${index+1} 题的答案标注">${photo(index)}<span class="card-extra-open">放大题图与方框</span></button><figcaption>方框标出本题应选项；按题干区分“正确”与“错误”。</figcaption></figure></div>
      <div class="card-risk-controls"><button class="button secondary" type="button" data-risk-question="${index-1}" ${index===0?'disabled':''}>上一题</button><button class="button secondary" type="button" data-risk-question="${index+1}" ${index===6?'disabled':''}>下一题</button></div>`;
  }
  function quiz() {
    return `<section class="card-risk-guide" aria-label="开卡风险知识测试图解"><p>申请前会出现风险知识测试。先理解用卡规则，再在 Roogoo 页面勾选并提交。下面按本次 7 道题整理，<strong>第 4、7 题选错误项，第 6 题仅选 C</strong>。</p><div data-risk-view>${question()}</div><p class="card-extra-footnote">核对日期：2026年11月1日。题目或顺序变化时按题干和当前规则判断。</p></section>`;
  }
  function cancellation() {
    return `<section class="gpt-cancel-guide" aria-labelledby="gpt-cancel-title"><h3 id="gpt-cancel-title">取消自动续费（可选）</h3><p>已确认 Plus 开通，只想用当前这一个账单周期，可以取消下期续费。想继续按月订阅，直接跳过这一步。</p><ol class="gpt-cancel-steps"><li><strong>打开设置</strong><p>点 ChatGPT 账号菜单 → <b>设置</b>。</p><img src="assets/card-risk/cancel-settings.png" width="540" height="80" alt="账号菜单中的设置入口已用红框标出。" loading="lazy" decoding="async"></li><li><strong>进入账单</strong><p>在设置左侧选择 <b>账单</b>。</p><img src="assets/card-risk/cancel-billing.png" width="545" height="80" alt="设置列表中的账单入口已用红框标出。" loading="lazy" decoding="async"></li><li><strong>取消套餐，完成确认</strong><p>滑到账单页底部，在 <b>取消套餐</b> 中点击同名按钮，按后续页面确认，直到看到取消状态或到期日。</p><a href="assets/card-risk/cancel-plan.png.webp" target="_blank" rel="noopener noreferrer" aria-label="打开取消套餐入口原图"><img src="assets/card-risk/cancel-plan.png.webp" width="1180" height="148" alt="账单页面底部红框中的取消套餐按钮；提示当前周期结束前仍有访问权限。" loading="lazy" decoding="async"></a><p class="card-extra-sources"><a href="assets/card-risk/cancel-plan.png.webp" target="_blank" rel="noopener noreferrer">放大取消套餐入口</a></p></li></ol><p class="card-extra-footnote">至少在下次扣费前 24 小时取消。普通取消后，Plus 通常可用到当前周期结束；取消续费不会自动退款。若通过 Apple 或 Google Play 订阅，应回原商店取消。停用或销掉银行卡不能代替取消订阅。</p><p class="card-extra-sources"><a href="https://help.openai.com/en/articles/7232927-canceling-your-chatgpt-subscription" target="_blank" rel="noopener noreferrer">OpenAI 官方取消订阅说明</a></p></section>`;
  }
  const data=window.PLUS_GUIDE_DATA;
  if(Array.isArray(data?.paymentGuide)) {
    const step=data.paymentGuide.find(s=>s.id==='card');
    if(step&&!step.items.some(i=>i[2]==='risk-knowledge')) {
      step.items.splice(2,0,['先完成风险知识测试，再继续申请','先看清题干是选择正确项还是错误项。\n如果申请页要求测试，按 Roogoo 当前题干完成，再继续申请乐享Ⅱ卡。','risk-knowledge','风险知识测试']);
      step.goal='账户有 USDT 后，先了解风险规则，再完成申请和充卡。';
      data.assets.push({id:'risk-knowledge',src:'assets/card-risk/question-1.jpg.webp',width:1272,height:2658,title:'开卡风险知识测试',caption:'按题干和当前规则理解后，再在 Roogoo 完成测试。'});
    }
  }
  window.CardExtras={quiz,cancellation};
  document.addEventListener('change',event=>{if(event.target.matches('[data-risk-select]'))changeQuestion(event.target,Number(event.target.value));});
  function changeQuestion(trigger,index) {
    if(!Number.isInteger(index)||index<0||index>=questions.length)return;
    const view=trigger.closest('[data-risk-view]');if(!view)return;
    view.innerHTML=question(index);const heading=view.querySelector('[data-risk-heading]');heading.focus({preventScroll:true});view.scrollIntoView({block:'start',behavior:'instant'});
  }
  let dialog,returnFocus;
  document.addEventListener('click',event=>{
    const nav=event.target.closest('[data-risk-question]');if(nav){changeQuestion(nav,Number(nav.dataset.riskQuestion));return;}
    const image=event.target.closest('[data-extra-image]');if(!image)return;
    const index=Number(image.dataset.extraImage);if(!questions[index])return;
    returnFocus=image;
    if(!dialog){dialog=document.createElement('dialog');dialog.className='card-extra-dialog';dialog.innerHTML='<div class="card-extra-dialog-head"><h2 id="card-extra-dialog-title">风险知识题图</h2><button class="button secondary" type="button" data-extra-size aria-pressed="false">放大阅读</button><button class="button secondary" type="button" data-extra-close>关闭</button></div><div class="card-extra-dialog-scroll"><div class="card-extra-dialog-picture"></div></div>';dialog.setAttribute('aria-labelledby','card-extra-dialog-title');document.body.append(dialog);dialog.querySelector('[data-extra-close]').onclick=()=>dialog.close();dialog.querySelector('[data-extra-size]').onclick=event=>{const large=dialog.classList.toggle('is-large');event.currentTarget.setAttribute('aria-pressed',String(large));event.currentTarget.textContent=large?'适应窗口':'放大阅读';};dialog.addEventListener('close',()=>returnFocus?.focus({preventScroll:true}));}
    dialog.classList.remove('is-large');dialog.querySelector('[data-extra-size]').setAttribute('aria-pressed','false');dialog.querySelector('[data-extra-size]').textContent='放大阅读';dialog.querySelector('#card-extra-dialog-title').textContent=`第 ${index+1} 题 · ${questions[index].wrong?'选错误项':'选正确项'} · ${letters(questions[index])}`;dialog.querySelector('.card-extra-dialog-picture').innerHTML=photo(index,true);dialog.showModal();dialog.querySelector('[data-extra-close]').focus();
  });
})();
