/* Cockpit Tools tutorial: source PPT figures, local-only reading progress. */
(() => {
 'use strict';
 if(new URLSearchParams(location.search).get('guide')!=='cockpit')return;
 const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const arrow='<svg class="icon" aria-hidden="true"><use href="#t-arrow"/></svg>';
 const repo='https://github.com/jlcodes99/cockpit-tools',releases=repo+'/releases/latest',auth='https://developers.openai.com/codex/auth';
 const ext=(label,url)=>`<a class="cockpit-link" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}${arrow}</a>`;
 const installPrompt='帮我从项目发布页 https://github.com/jlcodes99/cockpit-tools/releases/latest 安装 Cockpit Tools 到 F:\\cockpit-tools。先检查我的 Windows 架构与目录，选择匹配的官方发布安装包或便携包；核对来源，若发布页提供 SHA256 则核对校验值。不要使用第三方下载站，不要覆盖已有账号配置。安装后确认程序能启动，然后停止，把添加账号和浏览器登录授权交给我操作。';
 const figures={
  install:{w:1482,h:1152,view:[165,180,1170,490],title:'图1：让 Codex 协助安装的原帖示例',caption:'截图记录的是 v1.3.47 的安装结果。F:\\cockpit-tools 是站主示例目录，可以改成自己的安装位置。',marks:[[528,192,776,101,'1'],[192,420,1000,190,'2']],legend:['发送安装请求，说明项目地址与目标目录。','检查安装结果与主程序位置。截图中的版本和校验结果属于当时记录。']},
  accounts:{w:1919,h:1200,view:[0,170,1880,440],title:'图2：左侧选 Codex，点击右侧加号',caption:'本图保留 Codex、账号总览与新增按钮的位置；邮箱、用户 ID 和顶部推广信息已遮挡。',marks:[[20,400,265,66,'1'],[1480,428,55,55,'2']],legend:['进入左侧 Codex 账号管理。','点击工具栏「+」，打开添加账号窗口。']},
  authorize:{w:1182,h:1065,view:[35,145,1100,885],title:'图3：OAuth 授权，点击「在浏览器中打开」',caption:'授权链接已遮挡。请使用自己工具窗口新生成的链接，不要复制截图中的地址。',marks:[[65,177,260,61,'1'],[64,830,1040,65,'2'],[65,951,1040,65,'3']],legend:['保持「OAuth 授权」选中。','点击「在浏览器中打开」，在浏览器登录目标账号。','仅当工具没有自动收到回调时，使用窗口自己的手动回调入口。']},
  login:{w:801,h:864,view:[100,75,620,715],title:'图4：选对账号，必要时登录另一个账户',caption:'浏览器可能沿用之前登录的账号。目标账号不在列表中时，点击「登录至另一个账户」。',marks:[[146,249,518,110,'1'],[146,454,518,85,'2']],legend:['核对当前候选账户是不是这次要添加的账号。','若不是，点击「登录至另一个账户」后再继续。']},
  switch:{w:1536,h:978,view:[0,350,1536,620],title:'图5：找到目标账号，点击卡片底部「切换」',caption:'图中绿色三角按钮悬停后显示「切换」。当前账号会带「当前」标记，账号文字已遮挡。',marks:[[306,391,64,40,'1'],[759,879,55,56,'2']],legend:['「当前」标记帮助区分正在使用的账号。','在准备使用的另一张账号卡片底部，点击「切换」按钮。']},
  preview:{w:1365,h:1155,view:[20,10,1325,1130],title:'图6：在启动预览里点击「切换并启动」',caption:'核对目标账号和默认实例。下方「第三方 API 路由」等高级设置不是本篇快速切号所需。',marks:[[43,145,695,108,'1'],[1140,1068,185,65,'2']],legend:['确认预览的是目标账号与准备使用的实例。','点击右下角「切换并启动」。仅点左边「切换」与同时启动客户端是两个动作。']},
  complete:{w:932,h:1023,view:[0,0,932,1023],title:'图7：等待实例启动完成，再回 Codex 核对',caption:'截图显示启动进度 100%，凭据写入与客户端启动步骤完成；邮箱与本机用户名路径已遮挡。',marks:[[22,153,888,80,'1'],[21,783,888,103,'2'],[21,887,888,103,'3']],legend:['等待启动进度完成。','确认实例配置写入完成。','确认 Codex 客户端启动完成，最后到客户端检查实际登录账号。']}
 };
 const steps=[
  {id:'prepare',label:'用途与准备',title:'把要切换的账号，先各自授权一次',goal:'适合在自己有权使用的多个 Codex 账号之间切换，省去反复退出和重新登录的操作。',check:'我已准备好可登录的账号，并保存当前工作。'},
  {id:'install',label:'下载与安装',title:'从项目发布页安装 Cockpit Tools',goal:'以 Windows 为例，选择自己方便的安装位置。已经安装好工具，可以直接进入下一步。',check:'我已打开 Cockpit Tools 主界面。'},
  {id:'add',label:'添加账号',title:'进入 Codex，点击「+」添加账号',goal:'每个准备切换的账号都要先添加。添加账号与切换账号是不同的操作。',check:'我已打开「添加 Codex 账号」窗口。'},
  {id:'authorize',label:'浏览器授权',title:'在浏览器登录目标账号，完成授权',goal:'优先按原帖使用 OAuth 授权。账号登录、验证码及确认授权，由你在自己的电脑上完成。',check:'账号已回到列表，显示的是这次要添加的账号。'},
  {id:'switch',label:'切换并启动',title:'选中目标账号，点击「切换并启动」',goal:'先保存当前文件，等待正在运行的任务结束，再开始切换；启动过程可能重启 Codex。',check:'我已核对目标账号与实例，执行切换并启动。'},
  {id:'verify',label:'核对结果',title:'进度完成后，到 Codex 检查实际账号',goal:'工具提示成功后，再从 Codex 自身的账号菜单核对邮箱或账户信息。',check:'工具与 Codex 显示的目标账号一致，客户端可以正常使用。'},
  {id:'daily',label:'日常管理',title:'下次切换，直接从账号卡片开始',goal:'首次授权完成后，日常只需选目标账号并切换。授权失效时，再为对应账号重新登录。',check:'我已了解日常切换与异常排查的方法。'}
 ];
 const key='cockpit-reading-v1';let state={current:'prepare',done:[],checks:{}},storage=true;
 try{const saved=JSON.parse(localStorage.getItem(key));if(saved&&typeof saved==='object'){if(steps.some(s=>s.id===saved.current))state.current=saved.current;state.done=[...new Set((Array.isArray(saved.done)?saved.done:[]).filter(id=>steps.some(s=>s.id===id)))];for(const s of steps)state.checks[s.id]=saved.checks?.[s.id]===true;}}catch{storage=false;}
 const requested=new URLSearchParams(location.search).get('step');if(steps.some(s=>s.id===requested))state.current=requested;
 const share=()=>new URL(`tutorials.html?guide=cockpit&step=${state.current}`,location.href).href;
 const rows=items=>`<ol class="cockpit-instructions">${items.map(([title,body])=>`<li><h3>${title}</h3><p>${body}</p></li>`).join('')}</ol>`;
 const note=(title,body)=>`<aside class="cockpit-note"><strong>${title}</strong><p>${body}</p></aside>`;
 function figure(id,enlarged=false){const f=figures[id];return `<${enlarged?'div':'button'} class="${enlarged?'cockpit-enlarged':'cockpit-zoom'}" ${enlarged?'':`type="button" data-cockpit-figure="${id}" aria-label="放大图解：${esc(f.title)}"`}><svg class="cockpit-screenshot" viewBox="${f.view.join(' ')}" role="img" aria-label="${esc(f.title)}"><title>${esc(f.title)}</title><image ${window.GuideImages.svg(`assets/cockpit/${id}.webp`,f,enlarged)}/><g class="cockpit-marks" aria-hidden="true">${f.marks.map(([x,y,w,h,n])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"/><circle cx="${x+18}" cy="${y+18}" r="23"/><text x="${x+18}" y="${y+18}">${n}</text>`).join('')}</g></svg>${enlarged?'':'<span>点击放大图解</span>'}</${enlarged?'div':'button'}>`;}
 function image(id){const f=figures[id];return `<figure class="cockpit-figure">${figure(id)}<div class="cockpit-image-error" hidden><p role="status">图解暂未加载，文字步骤仍可阅读。</p><button class="button secondary" type="button" data-cockpit-retry="${id}">重新加载图解</button></div><figcaption><strong>${f.title}</strong><p>${f.caption}</p><ol>${f.legend.map(s=>`<li>${s}</li>`).join('')}</ol></figcaption></figure>`;}
 function content(id){switch(id){
 case 'prepare':return rows([
  ['先理解使用顺序','首次使用：安装工具，逐个添加账号并完成浏览器授权。之后切换：在账号列表选目标账号，点击切换并启动，再回 Codex 核对。'],
  ['准备好现有账号和客户端','确认自己能正常登录每个账号，电脑上已有 Codex 客户端。切换前保存文件，等待当前任务结束。'],
  ['认识工具管理的内容','Cockpit Tools 是第三方账号管理工具，会在本机管理登录状态。切换账号不会把一个账号的订阅、额度或云端数据转给另一个账号。']
 ])+`<div class="cockpit-links">${ext('Cockpit Tools 项目',repo)}${ext('Codex 官方登录说明',auth)}</div>`;
 case 'install':return rows([
  ['方式一：自己从发布页下载','打开项目的 GitHub Releases，选择适合系统与架构的安装包。Windows 普通安装可选 .msi 或 .exe；便携包可选 x64-portable.zip，解压到自己的目录后运行主程序。不要把 Source code 源码压缩包当成安装包。'],
  ['方式二：让 Codex 协助安装','把下面的请求发给本机可操作文件的 Codex。F:\\cockpit-tools 只是示例路径；没有 F 盘就改成实际存在的磁盘。安装完成后，自己接手登录授权。'],
  ['确认工具能打开','启动 Cockpit Tools。安装目录不等于账号数据目录，移动便携程序文件夹也不等于迁移账号配置。Windows 缺少 WebView2 时，按安装提示补齐运行环境。']
 ])+`<div class="cockpit-links">${ext('前往项目发布页下载',releases)}</div><section class="cockpit-command" aria-label="安装请求"><h3>可复制给 Codex 的安装请求</h3><pre>${esc(installPrompt)}</pre><button type="button" class="button secondary" data-cockpit-copy-command>复制安装请求</button></section>`+image('install');
 case 'add':return rows([
  ['打开左侧 Codex','进入 Cockpit Tools 后，点击左侧「Codex」。先确认正在管理 Codex，避免添加到其他平台。'],
  ['点击账号列表工具栏的「+」','图中的加号在右侧工具栏。点击后会出现「添加 Codex 账号」窗口。'],
  ['选择 OAuth 授权','窗口中有 OAuth 授权、Token / JSON、API Key 等选项。本篇按原帖走 OAuth 授权，不需要把 Token 或账号文件复制到本站。']
 ])+image('accounts')+note('每个账号分别添加','添加第一个账号成功后，仍从「+」开始，继续添加另一个账号；不要把同一个浏览器账号重复授权成两条记录。');
 case 'authorize':return rows([
  ['点击「在浏览器中打开」','保持工具里的 OAuth 授权页面打开，点击蓝色按钮。浏览器会进入登录或账号选择界面。'],
  ['确认这次要添加的账号','浏览器可能自动选中上次登录的账户。若不是目标账号，点击「登录至另一个账户」，再按页面提示登录并确认授权。'],
  ['回到工具，检查账号卡片','授权完成后切回 Cockpit Tools，等待账号出现在列表。核对邮箱、账号标识与套餐；确认无误后，再为另一个账号重复添加流程。'],
  ['没有自动回到工具时','如果浏览器没有弹出，可用工具内的复制按钮，把本次生成的授权链接粘贴到浏览器打开。网页授权后仍未完成时，再按窗口的「手动输入回调地址」「我已授权，继续」提示处理；只在自己的工具窗口粘贴。']
 ])+image('authorize')+image('login')+note('授权链接和回调地址不要外发','这类链接可能包含一次性的登录参数。截图里的链接已经遮挡，实际操作请使用自己窗口刚生成的内容。');
 case 'switch':return rows([
  ['确认当前工作已保存','先结束正在运行的任务，保存代码与文档。切换可能停止或重启客户端，避免在任务执行到一半时操作。'],
  ['在目标账号卡片上点「切换」','找到这次准备使用的账号。卡片底部的三角按钮悬停后显示「切换」，点击打开 Codex 启动预览。'],
  ['核对账号和目标实例','预览上方会显示目标账号与实例。普通单客户端使用先保持默认实例，确认不是另一张账号卡片后再继续。'],
  ['点击右下角「切换并启动」','点击后等待程序执行。左边单独的「切换」只做切换操作；跟着本篇使用右边「切换并启动」，让工具一起启动 Codex。']
 ])+image('switch')+image('preview');
 case 'verify':return rows([
  ['等待实例启动完成','看到「实例启动完成」或进度到 100% 后，检查配置写入与客户端启动步骤。还在加载时不要连续重复点击。'],
  ['到 Codex 菜单核对真实账号','打开启动后的 Codex，进入账号菜单，检查邮箱或账户信息是否与目标账号一致。有多个窗口时，核对刚启动的那个窗口。'],
  ['做一次小任务验证','发一条简单的问题，确认客户端能正常回复。套餐与用量以当前账号实际显示为准，工具的缓存显示不能替代客户端核对。'],
  ['仍是原账号时','先排除看错窗口，再检查工具预览的目标实例和应用路径。自定义安装目录或 CODEX_HOME 时要指向同一实例；必要时更新工具，再重新授权对应账号。']
 ])+image('complete')+note('切换完成的两个依据','Cockpit Tools 显示启动流程完成，并且 Codex 自身显示目标账号。两边一致后，再继续原来的工作。');
 case 'daily':return rows([
  ['下次从账号卡片直接切换','已经授权的账号无需每次重新添加。选目标账号，点击切换，再点击切换并启动；授权失效时才重新登录该账号。'],
  ['给账号加清楚的备注','可按个人、工作或用途标记，帮助自己识别账号。截图里显示的套餐和百分比只代表站主当时的状态。'],
  ['遇到更新，先查看项目说明','界面和支持平台会变化。Claude、Antigravity 等各有自己的登录流程，本篇只演示 Codex，不把所有平台都套成相同操作。'],
  ['需要求助时，只分享排查信息','带上工具版本、当前步骤与报错，遮挡邮箱、用户 ID、授权地址和 Token。auth.json 应像密码一样保管，不要贴进群聊或公开仓库。']
 ])+`<div class="cockpit-links">${ext('项目使用说明',repo+'#readme')}${ext('项目问题反馈',repo+'/issues')}${ext('Codex 登录与凭据说明',auth)}</div>`;
 }}
 const faqs=[
  ['已经装好工具，还要重装吗？','不用。直接看添加账号。遇到界面或切换故障时，先记录版本，再到原项目发布页查看更新。'],
  ['为什么浏览器总是选中原来的账号？','浏览器沿用了现有登录状态。点击「登录至另一个账户」，完成目标账号授权，再回工具检查卡片，避免重复添加同一个账号。'],
  ['点了「在浏览器中打开」没有反应？','使用同一授权窗口的复制按钮打开本次生成的链接。不要使用图里的地址；网页授权后工具仍没完成时，再按自己的窗口提示处理回调。'],
  ['添加完账号，是否已经切换了 Codex？','添加只把账号加入工具列表。按本篇还需要点击目标卡片的切换按钮，再在预览里选择切换并启动，最后到客户端核对。'],
  ['「切换」与「切换并启动」有什么区别？','预览里前者只执行切换，后者还启动客户端。本篇使用「切换并启动」，然后检查实际打开的 Codex 账号。'],
  ['显示成功，但 Codex 仍是原账号？','检查是不是看错了旧窗口，预览是否选对账号与实例。自定义应用路径或 CODEX_HOME 时，核对启动和切换使用同一实例；仍不一致再重新授权或到项目 Issues 查同类问题。'],
  ['切换会把订阅、额度和聊天都搬过去吗？','不会把账号权益或云端数据转给另一个账号。旧任务与上下文能否继续，取决于客户端和任务状态；切换前先保存工作。'],
  ['截图中的安装版本是否就是最新版？','不是。原帖截图记录 v1.3.47，本文保留它说明按钮位置。下载时查看项目发布页提供的版本与匹配安装包。']
 ];
 document.body.classList.add('cockpit-route');document.title='Cockpit Tools 快速切换 Codex 账号 · AI 使用指南';
 $('#guide-title').textContent='用 Cockpit Tools，快速切换 Codex 账号';$('#guide-description').textContent='按图完成安装、添加账号、浏览器授权，再切换并启动 Codex。';$('[data-topic="cockpit"]').setAttribute('aria-current','page');
 $('#reading-content').innerHTML=`<section class="cockpit-intro"><h2>多账号切换，减少重复登录</h2><p>几个 Codex 账号轮流使用时，反复退出、登录会打断工作。Cockpit Tools 可以集中管理已授权账号，之后选中目标账号即可切换并启动 Codex，减少重复登录。</p><p class="cockpit-meta">Windows 图解 · 原帖截图 v1.3.47 · 内容核对于 <time datetime="2026-10-16">2026年10月16日</time></p></section><div class="cockpit-workspace"><aside class="cockpit-sidebar" aria-label="Cockpit Tools 学习进度"><div class="cockpit-progress-line"><span id="cockpit-progress-copy"></span><strong id="cockpit-percent"></strong></div><progress id="cockpit-progress" max="7" aria-label="Cockpit Tools 教程完成进度"></progress><nav id="cockpit-nav" aria-label="Cockpit Tools 教程步骤"></nav><p id="cockpit-storage"></p><button id="cockpit-reset" class="cockpit-link" type="button">重置本教程进度</button></aside><article id="cockpit-panel" aria-labelledby="cockpit-title"></article></div><dialog id="cockpit-image-dialog" aria-labelledby="cockpit-image-title"><div class="cockpit-dialog-head"><h2 id="cockpit-image-title"></h2><button class="button secondary" type="button" id="cockpit-image-close" aria-label="关闭 Cockpit Tools 图解">关闭</button></div><div id="cockpit-image-content"></div><p id="cockpit-image-caption"></p></dialog>`;
 $('#help-title').innerHTML='卡在哪一步，<br>带上具体提示一起排查。';$('.faq-list').innerHTML=faqs.map(([q,a])=>`<details><summary>${esc(q)}<svg class="icon" aria-hidden="true"><use href="#t-plus"/></svg></summary><p>${esc(a)}</p></details>`).join('');$('#faq-search').placeholder='搜索：授权、切换、启动、账号';
 function filter(){const q=$('#faq-search').value.trim().toLowerCase();let n=0;$('.faq-list').querySelectorAll('details').forEach(d=>{d.hidden=!!q&&!d.textContent.toLowerCase().includes(q);if(!d.hidden)n++;if(q&&!d.hidden)d.open=true;});$('#faq-count').textContent=q?`找到 ${n} 个相关问题`:`${faqs.length} 个切号常见问题`;$('#faq-empty').hidden=n>0;$('#clear-faq').hidden=!q;}
 function clear(){$('#faq-search').value='';$('.faq-list').querySelectorAll('details').forEach(d=>d.open=false);filter();$('#faq-search').focus();}
 $('#faq-search').oninput=filter;$('#clear-faq').onclick=clear;$('#restore-faq').onclick=clear;filter();
 async function copy(text,label){try{await navigator.clipboard.writeText(text);$('#toast').textContent=label+'已复制';$('#toast').classList.add('visible');setTimeout(()=>$('#toast').classList.remove('visible'),2200);}catch{$('#copy-fallback').hidden=false;$('#copy-text').value=text;$('#copy-text').focus();$('#copy-text').select();}}
 const template=()=>`Cockpit Tools / Codex 切号问题：\n当前步骤：${steps.find(s=>s.id===state.current).label}\n系统与工具版本：\n目标实例 / 自定义目录（不要贴凭据）：\n报错原文：\n已尝试的操作：\n步骤链接：${share()}\n截图请遮挡邮箱、用户 ID、授权链接、Token 和回调地址。`;
 function save(){try{localStorage.setItem(key,JSON.stringify(state));}catch{storage=false;}$('#cockpit-storage').textContent=storage?'学习进度保存在此浏览器':'浏览器未允许保存，本次仍可正常阅读。';}
 function progress(){const n=steps.filter(s=>state.done.includes(s.id)).length;$('#cockpit-progress').value=n;$('#cockpit-progress-copy').textContent=`已完成 ${n} / ${steps.length} 步`;$('#cockpit-percent').textContent=Math.round(n/steps.length*100)+'%';$('#cockpit-nav').innerHTML=steps.map((s,i)=>`<button type="button" data-cockpit-step="${s.id}" ${s.id===state.current?'aria-current="step"':''}><span>${state.done.includes(s.id)?'<svg class="icon" aria-hidden="true"><use href="#t-check"/></svg>':String(i+1).padStart(2,'0')}</span>${s.label}</button>`).join('');}
 function go(id,focus=true){if(!steps.some(s=>s.id===id))return;state.current=id;render(focus);}
 function render(focus=false){const i=steps.findIndex(s=>s.id===state.current),step=steps[i];progress();$('#cockpit-panel').innerHTML=`<header class="cockpit-panel-head"><h2 id="cockpit-title" tabindex="-1">${step.title}</h2><span>${String(i+1).padStart(2,'0')} / 07</span></header><p class="cockpit-goal">${step.goal}</p>${content(step.id)}<div class="cockpit-complete"><label><input id="cockpit-check" type="checkbox" ${state.checks[step.id]?'checked':''}><span>${step.check}</span></label><p>完成实际操作后勾选。也可以直接点侧栏，查看自己需要的步骤。</p><div class="cockpit-actions"><button type="button" class="button secondary" id="cockpit-prev" ${i===0?'disabled':''}>上一步</button><button type="button" class="button primary" id="cockpit-next" ${state.checks[step.id]?'':'disabled'}>${i===steps.length-1?'确认完成，查看记录':'确认完成，进入'+steps[i+1].label}${arrow}</button></div><p id="cockpit-finished" role="status" hidden></p></div><div class="cockpit-links"><button type="button" class="cockpit-link" id="cockpit-copy-step">复制本步链接</button><button type="button" class="cockpit-link" id="cockpit-copy-question">复制提问模板</button></div>`;
  $('#cockpit-check').onchange=e=>{state.checks[step.id]=e.target.checked;if(!e.target.checked)state.done=state.done.filter(id=>id!==step.id);save();progress();$('#cockpit-next').disabled=!e.target.checked;};
  $('#cockpit-prev').onclick=()=>go(steps[Math.max(0,i-1)].id);$('#cockpit-next').onclick=()=>{if(!state.checks[step.id])return;if(!state.done.includes(step.id))state.done.push(step.id);save();if(i<steps.length-1)go(steps[i+1].id);else{progress();$('#cockpit-finished').hidden=false;$('#cockpit-finished').textContent=`已记录 ${state.done.length} / ${steps.length} 步。${state.done.length===steps.length?'教程已完成，可以随时回看。':'还有未确认的步骤，可以从侧栏回看。'}`;}};
  $('#cockpit-copy-step').onclick=()=>copy(share(),'本步链接');$('#cockpit-copy-question').onclick=()=>copy(template(),'提问模板');
  document.querySelectorAll('#cockpit-panel .cockpit-figure').forEach(picture=>{const img=picture.querySelector('image'),button=picture.querySelector('.cockpit-zoom'),error=picture.querySelector('.cockpit-image-error');img.addEventListener('error',()=>{error.hidden=false;button.disabled=true;});img.addEventListener('load',()=>{error.hidden=true;button.disabled=false;});picture.querySelector('[data-cockpit-retry]').onclick=e=>{error.hidden=true;button.disabled=false;img.setAttribute('href','assets/cockpit/'+e.currentTarget.dataset.cockpitRetry+'.webp?retry='+Date.now());};});
  $('#question-context').textContent=`当前：Cockpit Tools / ${step.label}。`;$('#context-support').href=`support.html?topic=cockpit&step=${step.id}#question-template`;$('#empty-support').href=$('#context-support').href;$('#step-announcement').textContent=`第 ${i+1} 步，共 7 步：${step.title}`;save();try{history.replaceState(null,'',share());}catch{}if(focus){$('#cockpit-title').focus({preventScroll:true});$('#cockpit-panel').scrollIntoView({block:'start',behavior:'instant'});}
 }
 let lastFigure=null;document.addEventListener('click',e=>{const step=e.target.closest('[data-cockpit-step]');if(step)go(step.dataset.cockpitStep);if(e.target.closest('[data-cockpit-copy-command]'))copy(installPrompt,'安装请求');const zoom=e.target.closest('[data-cockpit-figure]');if(zoom){const id=zoom.dataset.cockpitFigure;lastFigure=zoom;$('#cockpit-image-title').textContent=figures[id].title;$('#cockpit-image-content').innerHTML=figure(id,true);$('#cockpit-image-caption').textContent=figures[id].caption;$('#cockpit-image-dialog').showModal();}});
 $('#cockpit-image-close').onclick=()=>$('#cockpit-image-dialog').close();$('#cockpit-image-dialog').addEventListener('close',()=>lastFigure?.focus({preventScroll:true}));
 $('#cockpit-reset').onclick=()=>$('#reset-dialog').showModal();$('#reset-title').textContent='重置 Cockpit Tools 学习进度？';$('#cancel-reset').onclick=()=>$('#reset-dialog').close();$('#confirm-reset').onclick=()=>{state={current:'prepare',done:[],checks:{}};$('#reset-dialog').close();render(true);};
 $('#copy-question').onclick=()=>copy(template(),'提问模板');$('.menu-toggle').onclick=()=>{const open=$('#top-nav').classList.toggle('open');$('.menu-toggle').setAttribute('aria-expanded',String(open));};document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#top-nav').classList.contains('open')){$('#top-nav').classList.remove('open');$('.menu-toggle').setAttribute('aria-expanded','false');$('.menu-toggle').focus();}});
 window.addEventListener('popstate',()=>{const id=new URLSearchParams(location.search).get('step');go(steps.some(s=>s.id===id)?id:'prepare');});render();
})();
