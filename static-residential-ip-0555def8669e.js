/* The guide stores learning progress only; proxy credentials stay in the current form. */
(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const key = 'residential-ip-guide-v1';
  const steps = [
    {id:'prepare',label:'准备与注册',title:'先备好账号和客户端',goal:'准备一个 Webshare 账号，以及已能正常连接的 Clash Verge Rev。',items:[['确认设备和客户端','图解以 Windows 版 Clash Verge Rev 为例。先确认现有订阅能正常使用；本教程按原帖使用手动 dialer 配置。'],['注册 Webshare','打开 Webshare 官网，使用 Google 账号或邮箱注册。截图中的 Sign up 是新账号入口；已有账号直接登录。'],['找到静态住宅产品','进入 Plans & Pricing，选择 Static Residential。下一步会选择共享程度、数量和美国地区。']],images:[6,9,10],check:'我已登录 Webshare，并准备好可正常连接的 Clash Verge Rev。'},
    {id:'plan',label:'方案与地区',title:'选好一个美国住宅出口',goal:'个人尝试可从 1 个 IP 开始，先核对月付总额，再完成订阅。',items:[['按产品名称选择','Private 是有限共享；Dedicated 是独享。原帖的 Plan 编号有混用，本教程始终按页面上的产品名称区分。'],['设置数量与流量','在 Custom 输入 1 并保存。原帖示例为 250 GB / 月，用量较大时再比较 1,000 GB 的费用。套餐流量由该套餐内的代理共同使用。'],['选择 United States','在地区页明确选中美国，不选 Random。接着向下查看「解锁专业功能」，按下方用途说明选择附加项。'],['核对账单并订阅','先核对 Summary 中的地区、产品、IP 数量、流量、附加项与最终总额，确认月付或年付选项，再使用本人可用卡片和真实账单资料完成支付。已有虚拟卡可直接使用；需要开卡可查看本站虚拟卡教程，完成后回来继续。']],images:[14,15,40,16],check:'我已确认套餐名称、美国地区、数量和扣费周期，并完成自己的订阅。'},
    {id:'credentials',label:'获取代理信息',title:'找到连接所需的四项信息',goal:'在 Proxy List 中对应同一行，记录自己的 IP、端口、用户名和密码。',items:[['打开自己的 Proxy List','进入 Static Residential → Proxy List，确认这条代理状态为 Working，并核对 Country 为 United States。'],['选择直连和账号认证','Connection Method 选择 Direct Connection；Authentication Method 选择 Username/Password。这里的 Direct Connection 是 Webshare 的连接方式名称。'],['保留完整的四项信息','Proxy Address 是 IP，Port 是端口，Username 和 Password 是代理认证信息。下一步会把它们整理成客户端可导入的一行。请保存在自己安全的位置。']],images:[18],check:'我已从同一条代理记录中取得 IP、端口、用户名和密码。'},
    {id:'format',label:'整理节点格式',title:'把四项信息，整理成一行',goal:'使用 SOCKS5 节点格式。可以照模板填写，也可以用本页的本地工具生成。',items:[['确认协议','本教程使用 socks5://；在 Clash 高级配置中对应 type: socks5。Webshare 支持沿用同一条代理的地址、端口、用户名和密码，不要把端口自行改成 1080。'],['给节点一个清楚的名字','例如「美国家宽」。用户名、密码和节点名含 @、#、冒号或空格时，需要 URL 编码；下方工具会自动处理。']],images:[18],check:'我已用自己的信息整理出 SOCKS5 节点链接，或准备好在客户端逐项填写。'},
    {id:'import',label:'导入与配置',title:'把住宅节点加入客户端',goal:'按原帖依次创建 dialer 代理组、添加住宅节点、绑定入口并保存。',images:[20,21,22,23,24],check:'我已保存住宅节点，并完成 dialer 绑定。'},
    {id:'chain',label:'连接代理链',title:'入口在前，住宅出口在后',goal:'让连接经过可用的中转节点，最后从你的美国住宅 IP 访问网站。',images:[25,41],check:'我已选择正确的入口和住宅出口，并确认客户端可以正常连接。'},
    {id:'verify',label:'检测与排查',title:'确认实际访问的出口',goal:'先检查出口 IP 和地区，再逐项查看 ASN、DNS 与 WebRTC 信息。',items:[['核对出口 IP 与地区','打开检测网站，比较看到的公网 IP 是否与 Webshare 分配的代理 IP 一致，地区是否为美国。先确认流量真的走到了住宅节点。'],['查看 ASN 与 IP 类型','记录运营商、ASN 和代理类型。Webshare Static Residential 使用住宅 ISP 分配的 IP，并托管在服务器上；不同检测库可能显示 ISP、住宅或 Hosting 标签。'],['检查 DNS 与 WebRTC','查看是否出现自己真实的公网 IP 或不符合预期的网络信息。WebRTC 仅出现本地私网地址，不等同于公网 IP 泄露。发现异常时，核对浏览器、客户端接管模式与 DNS 设置后复测。'],['保存一次自己的对照结果','在相同浏览器、相同检测网站进行前后对照。原帖中的评分只是当次记录；日常更值得关注的是出口一致、连接可用和实际访问稳定。']],images:[31,33],check:'我已核对出口 IP、美国地区与 ASN，并完成 DNS / WebRTC 检查。'},
    {id:'replace',label:'更换 IP（可选）',title:'净度不满意？更换一个 IP',goal:'检测结果或实际访问不理想时，按需更换住宅 IP；更换后同步更新 Clash，再重新检测。满意当前出口时，了解本部分即可，无需更换。',images:[42,43,44,18],check:'我已了解换 IP 流程；如已更换，我已更新 Clash 四项信息并重新检测。'}
  ];
  const assets = window.RESIDENTIAL_ASSETS;
  let state = {done:[],checks:{},images:{},operations:{},chainLayout:2,plan:'private'};
  let storageAvailable = true;
  let migratedVisualProgress = false;
  try { const v=JSON.parse(localStorage.getItem(key)); if(v&&typeof v==='object') { state.done=Array.isArray(v.done)?v.done.filter(x=>steps.some(s=>s.id===x)):[]; for(const s of steps){state.checks[s.id]=v.checks?.[s.id]===true; if(s.images.includes(Number(v.images?.[s.id])))state.images[s.id]=Number(v.images[s.id]);}if(v.operations&&typeof v.operations==='object')for(const [id,value] of Object.entries(v.operations))if(steps.some(x=>x.id===id)&&Number.isInteger(value)&&value>=0&&value<20)state.operations[id]=value;if(v.chainLayout!==2){state.operations.chain=0;delete state.images.chain;}if(['private','dedicated'].includes(v.plan))state.plan=v.plan;if(v.method==='visual'){migratedVisualProgress=true;for(const id of ['import','chain','verify']){state.checks[id]=false;delete state.operations[id];delete state.images[id];}state.done=state.done.filter(id=>!['import','chain','verify'].includes(id));} } } catch { storageAvailable=false; }
  let current=Math.max(0,steps.findIndex(s=>s.id===new URL(location.href).searchParams.get('step')));
  const save=()=>{try{localStorage.setItem(key,JSON.stringify(state));}catch{storageAvailable=false;$('#save-note').textContent='本次可继续阅读，浏览器未允许保存进度';}};
  const external=(label,url)=>`<a class="ip-link" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label}<svg class="icon" aria-hidden="true"><use href="#t-external"/></svg></a>`;
  const list=items=>`<ol class="ip-tasks">${items.map(([a,b])=>`<li><strong>${a}</strong><p>${b}</p></li>`).join('')}</ol>`;
  const operationData = {
  "prepare": [
    {
      "title": "通过邀请链接注册 Webshare",
      "image": 6,
      "instructions": [
        [
          "先准备好 Clash",
          "本教程以 Windows 的 Clash Verge Rev 为例。先导入你已有的订阅，选一个能正常打开网页的节点；后面会用它作为入口。没有可用入口时，先完成本站网络准备教程，再回来。"
        ],
        [
          "打开 Webshare 注册页",
          "点击下方「通过邀请链接注册 Webshare」。有 Google 账号可点 Google 登录；用邮箱注册则点击 Sign up，按页面填写并完成邮箱验证。已有账号直接登录。"
        ]
      ],
      "result": "进入 Webshare 控制台，左侧可以看到产品菜单。"
    },
    {
      "title": "点击 Static Residential 静态住宅",
      "image": 9,
      "instructions": [
        [
          "找到左侧产品菜单",
          "登录后在左侧找到 Static Residential（静态住宅），点击展开。"
        ],
        [
          "进入静态住宅购买页",
          "按原图红框进入该产品；首次购买时会显示套餐和 Buy Now 入口。不要选择 Rotating Residential（轮换住宅）。"
        ]
      ],
      "result": "页面产品名称为 Static Residential。"
    },
    {
      "title": "点击 Buy Now，进入自定义购买",
      "image": 10,
      "instructions": [
        [
          "点击右上角 Buy Now",
          "按红框点击 Buy Now，进入套餐设置页面。原图中间勾选的 1,000 个 IP 是进入购买流程时的选项，下一步会改成 1 个。"
        ],
        [
          "先进入设置，不直接支付",
          "下一页依次修改方案、数量、流量和地区。最终应该是你自己的单 IP 套餐，不是原图的 270 美元订单。"
        ]
      ],
      "result": "进入可选择 Private / Dedicated、Custom 数量和流量的设置页。"
    }
  ],
  "plan": [
    {
      "title": "选择 Private 或 Dedicated",
      "image": 14,
      "instructions": [
        [
          "低成本尝试：选择 Private",
          "在网页中选择 Private Static Residential（有限共享）。原帖单 IP 示例为 1.50 美元/月。"
        ],
        [
          "需要独享：选择 Dedicated",
          "如果希望这个 IP 单独使用，选择 Dedicated Static Residential。原帖单 IP 示例为 3.50 美元/月。先点击本教程上方相应方案按钮，后续图解会跟着切换。"
        ]
      ],
      "result": "Webshare 选中的产品名称与本教程选择的方案一致。"
    },
    {
      "title": "点击 Custom，把数量改成 1 并 Save",
      "image": 14,
      "instructions": [
        [
          "选择自定义数量",
          "在 IP 数量区域点击 Custom，输入 1。"
        ],
        [
          "保存数量",
          "点击输入框旁的 Save。看右侧 Summary，确认数量已经变成 1 proxy；不要保留默认的大批量数量。"
        ]
      ],
      "result": "订单概括中只包含 1 个代理 IP。"
    },
    {
      "title": "选择套餐流量",
      "image": 14,
      "instructions": [
        [
          "按原帖选择 250 GB",
          "在 Bandwidth / 流量中选择 250 GB，适合先配置一个固定出口尝试。"
        ],
        [
          "需要更多流量再调整",
          "经常下载或持续运行任务时，可以比较 1,000 GB 档位。每次修改后看 Summary 的新总额，再决定。"
        ]
      ],
      "result": "数量为 1，流量是你选定的档位，右侧金额已同步更新。"
    },
    {
      "title": "把地区指定为 United States 美国",
      "image": 15,
      "instructions": [
        [
          "找到地区选择",
          "在国家 / Locations 页面选择 United States（美国）。"
        ],
        [
          "核对地区与数量",
          "不要保留 Random（随机地区）；确认美国地区分配了 1 个 IP，再继续向下设置。"
        ]
      ],
      "result": "Summary 中显示美国地区，数量仍为 1 个 IP。"
    },
    {
      "title": "购买时，强烈建议勾选「高并发」",
      "image": 40,
      "instructions": [
        [
          "优先勾选「高并发 / High Concurrency」",
          "在「解锁专业功能 / Unlock Pro Capabilities」中，本教程强烈建议购买时勾选「高并发」。未开启时，如果同时请求达到套餐的并发上限，可能出现网页间歇打不开、连接中断或请求失败。"
        ],
        [
          "其他附加项再按需要选择",
          "长期登录 AI 账号、且预算允许时，推荐同时加购「高 IP 信誉」，用于筛选低欺诈评分的 IP；「高优先级网络」按实时交互需求选择。"
        ],
        [
          "已有套餐也可以补加",
          "已购买但未勾选高并发，可到 Webshare → Plans & Pricing 编辑当前套餐，添加 High Concurrency。出现 client_connect_high_concurrency (429) 时，也应先检查这一项并减少同时请求。"
        ],
        [
          "选完再核对总额",
          "高并发是付费附加功能，不需要另买一大批 IP。确认已勾选 High Concurrency，再查看 Summary 的当次总额与扣费周期；照片价格是作者当时的记录。"
        ]
      ],
      "result": "高并发已勾选，Summary 包含该项费用；其他附加项按需求核对。"
    },
    {
      "title": "核对月付订单，再绑卡完成购买",
      "image": 16,
      "instructions": [
        [
          "核对 Summary 并继续",
          "确认 Static Residential、Private 或 Dedicated、1 个 IP、美国地区、流量和附加项。选择月付，检查是否开启年付折扣，再点击 Continue。"
        ],
        [
          "填写卡片与账单信息",
          "进入支付页后选择信用卡，填写自己的卡号、有效期、安全码及发卡方提供的账单资料，再核对本次扣款金额。可用之前开 Plus 的乐享卡；还没开卡则点击下方虚拟卡教程。"
        ],
        [
          "完成支付后回控制台",
          "完成页面要求的验证和支付。套餐会按所选周期续费，回到控制台确认订阅已生效。"
        ]
      ],
      "result": "静态住宅订阅已生效，Proxy List 中可以看到分配的代理。"
    }
  ],
  "credentials": [
    {
      "title": "打开 Proxy List，选择账号密码认证",
      "image": 18,
      "instructions": [
        [
          "进入代理列表",
          "左侧点击 Static Residential → Proxy List。"
        ],
        [
          "选择连接和认证方式",
          "Connection Method 选 Direct Connection；Authentication Method 选 Username/Password。这里的 Direct Connection 是 Webshare 产品选项，后面仍会在 Clash 中配置代理链。"
        ],
        [
          "找到自己的美国代理",
          "确认这条记录显示 Working，Country 为 United States。"
        ]
      ],
      "result": "页面能看到这条代理的 Proxy Address、Port、Username 和 Password。"
    },
    {
      "title": "从同一行复制四项信息",
      "image": 18,
      "instructions": [
        [
          "记录代理地址和端口",
          "复制 Proxy Address（IP 地址）以及 Port（端口），不要复制成你现有订阅的入口 IP。"
        ],
        [
          "记录代理用户名和密码",
          "复制同一行的 Username 和 Password。这是代理凭据，不是 Webshare 登录邮箱和登录密码。"
        ],
        [
          "四项放在自己安全的位置",
          "下一步会用这四项组成节点链接。保留原大小写，不加多余空格。图中遮挡处请换成你自己的信息。"
        ]
      ],
      "result": "IP、端口、代理用户名、代理密码都来自同一条美国代理记录。"
    }
  ],
  "format": [
    {
      "title": "把四项信息整理成 SOCKS5 节点链接",
      "image": 18,
      "instructions": [
        [
          "按模板对应填写",
          "格式是 socks5://用户名:密码@代理IP:端口#美国家宽。分别把上一页的 Username、Password、Proxy Address、Port 放进对应位置。"
        ],
        [
          "用上方快捷配置生成并复制",
          "在上方「快捷配置」中填入四项信息，节点名称可保留「美国家宽」。链接会实时生成，点击「复制节点链接」即可。用户名、密码中的特殊字符会自动编码。"
        ],
        [
          "使用 socks5:// 前缀",
          "旧配图中的 HTTP 是历史示例，实际请使用 socks5://。生成的整行只粘贴到自己的 Clash；已有节点可把 type: http 改为 type: socks5，保留自己的地址、端口和认证信息。"
        ]
      ],
      "result": "拿到一整行以 socks5:// 开头的节点链接，下一步导入。"
    }
  ],
  "verify": [
    {
      "title": "打开检测网站，核对 IP、美国地区和 ASN",
      "image": 31,
      "instructions": [
        [
          "打开下方检测入口",
          "推荐先使用 IPSuper 或 IPPure，查看出口、地区、ASN、IP 类型和风险评分；还可用 IPRisk、IPIP0、IPLark 交叉核对。不同检测站分别保存自己的结果。"
        ],
        [
          "比较自己的 Webshare IP",
          "检测到的公网 IP 应与 Proxy List 的代理 IP 一致，地区应为美国。如果仍是入口节点 IP，回到第六步检查当前流量组选中的出口。"
        ],
        [
          "查看 ASN 和 IP 类型",
          "记录运营商、ASN 与住宅 / ISP 标签。不同检测库可能标注不同，先确认出口地址一致。"
        ]
      ],
      "result": "实际出口是自己的美国代理地址，地区、ASN 信息符合预期。"
    },
    {
      "title": "检查 DNS / WebRTC，并保存前后对照",
      "image": 33,
      "instructions": [
        [
          "查看 DNS 和 WebRTC 检测",
          "检查是否出现自己的真实公网 IP 或不符合预期的网络信息。WebRTC 仅显示本地私网地址，不等同于公网 IP 泄露。"
        ],
        [
          "与配置前的网络对比",
          "本页新图完整保留使用前 / 使用后的对照：上方风险评分从 86% 到 24%，下方从 30% 到 6%，IP 类型也从机房变为住宅。两行来自不同检测界面，只在各自网站内进行前后比较。用同一个浏览器、同一个检测站保存自己的前后结果。"
        ],
        [
          "异常时按下方现象排查",
          "仍是旧 IP、节点超时、407 或循环依赖，都可以在本页展开「结果不对？按现象排查」。"
        ]
      ],
      "result": "出口检查完成；自己的对照记录已保存，凭据和截图注意遮挡。"
    }
  ],
  "import": [
    {
      "title": "右键当前订阅 → 编辑代理组",
      "image": 20,
      "instructions": [
        [
          "打开 Clash 的「订阅」",
          "找到当前正在使用、已确认能正常连接的那份订阅配置。"
        ],
        [
          "右键打开菜单",
          "在这份订阅上右键，点击「编辑代理组」。后续编辑节点也要使用同一份订阅。"
        ]
      ],
      "result": "打开有代理组类型、代理组名称和引入代理选项的窗口。"
    },
    {
      "title": "设置手动选择类型，名称填写 dialer",
      "image": 21,
      "instructions": [
        [
          "选择代理组类型",
          "在类型下拉框中选择「手动选择代理」（select）。"
        ],
        [
          "填写代理组名称",
          "名称输入 dialer，全部小写，不要添加空格。高级配置会引用这个完全相同的名字。"
        ]
      ],
      "result": "类型为手动选择，名称为 dialer。此时继续下一操作，先不要关闭窗口。"
    },
    {
      "title": "引入可用入口 → 添加前置代理组 → 保存",
      "image": 21,
      "instructions": [
        [
          "选择引入代理",
          "在「引入代理」中选择已有的可用中转节点，或只包含这些入口的代理组。不要引入「美国家宽」本身，也不要引入会回到它的组。"
        ],
        [
          "先添加，再保存",
          "点击蓝色「添加前置代理组」，确认右侧列表出现 dialer。然后点击窗口底部「保存」。只填写名称而未点击添加，代理组不会建立。"
        ]
      ],
      "result": "代理组列表里已经出现 dialer，保存后回到订阅页。"
    },
    {
      "title": "右键同一份订阅 → 编辑节点",
      "image": 22,
      "instructions": [
        [
          "回到订阅页",
          "找到刚才添加 dialer 的同一份订阅。"
        ],
        [
          "打开编辑节点",
          "右键该订阅，点击「编辑节点」。不要切到另一份未创建 dialer 的配置。"
        ]
      ],
      "result": "打开左侧添加节点、右侧节点列表的编辑窗口。"
    },
    {
      "title": "粘贴链接 → 添加前置代理节点",
      "image": 23,
      "instructions": [
        [
          "粘贴完整 SOCKS5 链接",
          "把第四步生成的整行链接粘贴到左侧顶部输入框。节点名称使用「美国家宽」，便于后续找到。"
        ],
        [
          "点击添加按钮",
          "点击「添加前置代理节点」，确认右侧列表出现「美国家宽」。这里的「前置」是加入配置列表的位置，不是代理链的出口顺序。"
        ]
      ],
      "result": "右侧节点列表出现美国家宽。继续下一操作设置高级配置，先不要只保存就退出。"
    },
    {
      "title": "点击「高级」，找到住宅节点配置",
      "image": 23,
      "instructions": [
        [
          "进入高级编辑",
          "点击窗口右上方「高级」，按原图箭头打开 YAML 节点配置。"
        ],
        [
          "定位自己添加的节点",
          "找到 name 为「美国家宽」的节点，确认 type: socks5，server、port 是自己的 Webshare IP 和端口。已有 HTTP 节点请只将 type 改为 socks5，再核对其他字段。"
        ]
      ],
      "result": "能看到这个节点的 name、server、port、username、password 等字段。"
    },
    {
      "title": "加入 dialer-proxy: 'dialer' 并保存",
      "image": 24,
      "instructions": [
        [
          "在节点内部新增一行",
          "在 name 和 server 之间插入 dialer-proxy: 'dialer'。它要和 name、server、port 保持同级缩进，不要写到最外层，也不要放进 proxy-groups。"
        ],
        [
          "保留原有节点信息",
          "协议应为 type: socks5；保留自己的 IP、端口和认证信息。下方可复制需要新增的那一行；不要用示意配置覆盖自己的完整节点。"
        ],
        [
          "保存配置",
          "点击窗口底部「保存」。如出现 YAML 错误，先检查冒号、单引号和缩进，再保存。"
        ]
      ],
      "result": "住宅节点已保存，并通过 dialer 代理组连接入口。"
    }
  ],
  "chain": [
    {
      "title": "选好中转和住宅出口，一次完成连通测试",
      "image": 25,
      "instructions": [
        [
          "在 dialer 中选择中转入口",
          "打开 Clash「代理」页，找到 dialer，选择能稳定联网、协议标签为 Hysteria2 的中转节点。不要选「美国家宽」本身，也不要选会回到住宅节点的组。"
        ],
        [
          "把浏览器出口选为「美国家宽」",
          "在负责浏览器流量的代理组中选中「美国家宽」。初次检测可暂时切换全局模式，把 GLOBAL 选为美国家宽；检测后恢复规则模式，确认目标网站仍走住宅出口。"
        ],
        [
          "开启系统代理并刷新测试",
          "开启系统代理，点击代理页的延迟测试 / 刷新按钮，查看住宅节点测试结果。需要接管未走系统代理的程序时，再按客户端说明使用 TUN。"
        ],
        [
          "用网页验证连通",
          "打开一个常用网页，能正常加载后进入下一页了解链路顺序，再到第七阶段核对出口。超时或延迟很高时，先单独测试中转入口，再检查住宅节点的 IP、端口和用户名密码。"
        ],
        [
          "依然超时或延迟很高，无法正常使用",
          "如果已经按教程配置，家宽节点依然超时，或者延迟很高、无法正常使用，也可能是用作中转的机场或线路不稳定。先单独测试中转入口，换一条可用的 Hysteria2 线路后复测。"
        ],
        [
          "尝试站主使用的云梯中转",
          "仍不稳定时，可尝试云梯：通过邀请入口注册，复制订阅链接导入 Clash，再把云梯的 Hysteria2 节点设为 dialer 入口，家宽节点继续作为 SOCKS5 出口。站主使用云梯中转后，链式连接家宽实测延迟约 200ms；实际以自己的线路测试为准。<a class=\"ip-link\" href=\"https://go.btcr.cc/register?code=WYBTH7sw\" target=\"_blank\" rel=\"noopener noreferrer\">云梯邀请入口 <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#t-external\"/></svg></a>"
        ]
      ],
      "result": "中转入口、住宅出口都已选好，网页可以正常打开；仍有异常时，按上方建议排查。"
    },
    {
      "title": "链式代理说明：选 Hysteria2 中转，家宽作为出口",
      "image": 41,
      "instructions": [
        [
          "准备云梯的中转节点",
          "站主截图使用的是云梯的中转节点。按需求购买套餐，购买后在「我的首页」复制订阅链接，导入 Clash。<a class=\"ip-link\" href=\"https://go.btcr.cc/register?code=WYBTH7sw\" target=\"_blank\" rel=\"noopener noreferrer\">云梯邀请入口 · 按需求选择套餐 <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#t-external\"/></svg></a>"
        ],
        [
          "选择 Hysteria2 节点",
          "本教程按图选用 Hysteria2 中转。找后缀或协议标签显示 Hysteria2 / HY2 的节点，以实际协议标签为准；如图中美国洛杉矶线路。住宅节点使用前面添加的 SOCKS5「美国家宽」。"
        ],
        [
          "确认入口在前、住宅出口在后",
          "链路顺序为：你的电脑 → Hysteria2 中转入口 → 美国住宅出口 → 目标网站。上一页的手动 dialer 配置已经形成这条代理链，按同样顺序选择即可，无需再重复开启链式面板。"
        ],
        [
          "如果使用图中的链式代理面板",
          "该面板需要 Clash Verge Rev v2.4.5 或更新版本。切换前，回到住宅节点的高级配置，移除手动添加的 dialer-proxy 一行并保存；然后在「代理」页点击右上角「链式代理」，先点 Hysteria2 中转作为入口，再点「美国家宽」作为出口。确认入口在上、出口在下，再启用链路。连接成功后显示图中的「断开」按钮。"
        ],
        [
          "站主实测约 200ms，延迟高先检查入口",
          "站主使用云梯中转、链式连接家宽实测延迟约 200ms；这张历史截图显示的是 248ms。实际延迟会随本地网络、中转线路和节点负载变化。延迟高有可能是中转节点不稳定导致的：先单独测试入口，再换另一个可用 Hysteria2 节点复测；同时检查住宅节点连通、剩余流量和订阅到期时间。"
        ]
      ],
      "result": "能明确区分 Hysteria2 入口与 SOCKS5 住宅出口，链路顺序正确；手动 dialer 与链式面板只启用其中一套。"
    }
  ],
  "replace": [
    {
      "title": "在 Proxy List 打开 Replace Proxy",
      "image": 42,
      "instructions": [
        [
          "先确认确实需要更换",
          "第七部分确认出口 IP 已与 Webshare 一致后，如果净度或实际访问仍不满意，再考虑换 IP。仅延迟高时，先排查中转入口，不必立即更换住宅出口。"
        ],
        [
          "打开这条代理的菜单",
          "回到 Webshare → Static Residential → Proxy List。找到准备更换的那一行，点击右侧 Actions 的三个点，再点击红框内的 Replace Proxy。不要选错其他代理。"
        ],
        [
          "核对本月剩余更换次数",
          "在 Proxy Settings → Replace Proxies 查看剩余次数，按账户当前显示核对额度与费用。下一页只选一种筛选方式：Country 或 ASN。"
        ]
      ],
      "result": "进入 Replace a single proxy 页面，准备为选中的这一条代理分配新 IP。"
    },
    {
      "title": "方式一：Country → United States",
      "image": 43,
      "instructions": [
        [
          "想继续使用美国出口，选择 Country",
          "在 Replace with 中点选 Country，再点国家下拉框，搜索并选择 United States。不要选 Random proxy；不需要指定运营商时，使用这个方式即可。"
        ],
        [
          "检查下方 Confirmation",
          "Removing 应是你准备替换的旧 IP；Adding 应显示 1 proxy from United States。Country 只能筛选国家，不能保证具体城市、运营商或净度。"
        ],
        [
          "确认后点击 Replace",
          "核对替换范围、剩余额度与页面费用后，点击绿色 Replace。若随后出现确认页，再核对摘要并点击 Confirm / Yes, Replace。选择 Country 后，无需再操作下一页的 ASN 方式，直接到「更新 Clash 并复测」。"
        ]
      ],
      "result": "返回 Proxy List，看到新分配的美国代理；旧记录可在 Replaced 标签中查看。"
    },
    {
      "title": "方式二：ASN → 20115（可选）",
      "image": 44,
      "instructions": [
        [
          "想按运营商筛选，改选 ASN",
          "这是 Country 的另一种选择，不是必须再换一次。点选 ASN，在 Select ASN 输入 20115，并点击下拉结果 Charter Communications Llc (20115)。仅输入数字、未选中结果时，不要直接提交。"
        ],
        [
          "确认有库存且符合目标地区",
          "20115 是作者截图中的运营商示例，不保证净度更高。库存数量随时变化；无结果或无库存时，回到上一页按 Country 选择美国。ASN 与 Country 一次只能使用一种筛选，提交前核对页面显示的分配地区。"
        ],
        [
          "核对 Confirmation 后提交",
          "确认 Removing 是旧 IP、Adding 已显示所选 ASN 的新代理，以及账户的更换额度和费用，再点击 Replace；若有二次确认页，核对后确认。截图中 Adding 尚未填充，实际操作时应先选中下拉结果。"
        ]
      ],
      "result": "获得所选 ASN 的新代理；接着确认新记录的 Country 为 United States。"
    },
    {
      "title": "更新 Clash 四项信息，再重新检测",
      "image": 18,
      "instructions": [
        [
          "重新取得同一行的四项信息",
          "回到 Static Residential → Proxy List，确认新代理状态 Working、地区 United States。重新复制 Proxy Address、Port、Username、Password；不要把旧密码、旧端口与新 IP 混用。配图仅示意字段位置，实际内容以自己的新记录为准。"
        ],
        [
          "编辑已有的「美国家宽」节点",
          "在 Clash Verge Rev → 订阅，右键当前配置 → 编辑节点，编辑已有住宅节点的 server、port、username、password 并保存。需要重新生成链接时，可回到第四部分的快捷配置工具；更新已有节点，避免留下同名的旧节点。"
        ],
        [
          "保留原来的入口与出口关系",
          "使用手动方法时保留住宅节点内的 dialer-proxy 和已有 dialer 代理组；使用链式面板时，重新确认 Hysteria2 入口在前、更新后的住宅节点在后。保持所用方式，不要把两套链式配置同时启用。"
        ],
        [
          "重建连接，再用相同网站复测",
          "关闭使用旧出口的网页连接后重新打开，刷新延迟测试；再到第七部分打开 IPSuper 和 IPPure，先确认浏览器出口等于新 IP、地区符合预期，再对照净度与实际访问。换 IP 不保证分数一定改善。"
        ]
      ],
      "result": "Clash 使用新代理信息，浏览器出口与新 IP 一致，并保存自己的复测结果。"
    }
  ]
};
  const operations = step => {
    return operationData[step.id].map(a => ({...a,image:step.id==='plan'&&state.plan==='dedicated'?({14:12,15:13}[a.image]||a.image):a.image}));
  };
  const imageIDs = step => [...new Set(operations(step).map(a=>a.image))];
  const operationIndex = step => {
    const all=operations(step), stored=state.operations[step.id];
    if(Number.isInteger(stored)&&stored<all.length)return stored;
    return Math.max(0,all.findIndex(a=>a.image===state.images[step.id]));
  };
  function operationReader(step){
    const all=operations(step),index=operationIndex(step),a=all[index];
    state.images[step.id]=a.image;
    return `<section class="ip-operation" aria-labelledby="ip-operation-title"><div class="ip-operation-head"><label for="ip-operation-select">当前操作 <strong>${index+1} / ${all.length}</strong></label><select id="ip-operation-select">${all.map((x,i)=>`<option value="${i}" ${i===index?'selected':''}>${i+1}. ${esc(x.title)}</option>`).join('')}</select></div><h3 id="ip-operation-title" tabindex="-1">${esc(a.title)}</h3>${list(a.instructions)}<p class="ip-expected"><strong>完成后应看到</strong>${esc(a.result)}</p></section>`;
  }
  function operationFooter(step){
    const all=operations(step),index=operationIndex(step);
    return `<div class="ip-operation-actions"><button type="button" class="button secondary" id="ip-operation-prev" ${index===0?'disabled':''}>上一个操作</button><button type="button" class="button primary" id="ip-operation-next" ${index===all.length-1?'disabled':''}>下一个操作 <svg class="icon" aria-hidden="true"><use href="#t-arrow"/></svg></button></div><p class="ip-small">${index===all.length-1?'本阶段操作已到最后，完成实际操作后在下方勾选并进入下一阶段。':'点击「下一个操作」，说明和对应图解会一起切换。'}</p>`;
  }
  function selectOperation(index,focus=true){
    const step=steps[current],all=operations(step);if(index<0||index>=all.length)return;
    clearCredentials();state.operations[step.id]=index;state.images[step.id]=all[index].image;save();render();
    if(focus){$('#ip-operation-title').focus({preventScroll:true});$('#ip-operation-head-anchor').scrollIntoView({block:'start',behavior:'instant'});}
    $('#ip-announcement').textContent=`${step.label}，操作 ${index+1} / ${all.length}，${all[index].title}`;
  }
  const sources={webshare:'https://help.webshare.io/en/articles/8625115-what-types-of-static-residential-proxies-do-you-have',direct:'https://help.webshare.io/en/articles/9658114-how-to-connect-through-a-direct-connection',bandwidth:'https://help.webshare.io/en/articles/8370524-how-does-the-bandwidth-limit-work',dialer:'https://wiki.metacubex.one/config/proxies/dialer-proxy/',chain:'https://www.clashverge.dev/guide/proxy_chain.html',socks:'https://wiki.metacubex.one/config/proxies/socks/',protocols:'https://help.webshare.io/en/articles/8375305-understanding-proxy-connection-types-direct-rotating-and-backbone'};
  function extra(step){
    if(step.id==='prepare')return `<div class="ip-note"><strong>本教程会配置什么？</strong><p>配置电脑对外访问时使用的美国静态住宅代理出口，流程为 Webshare → Clash Verge Rev → 出口检测。你可以随时点击左侧步骤先了解全流程，完成操作后再勾选记录。</p></div><div class="ip-links">${external('通过邀请链接注册 Webshare','https://www.webshare.io/?referral_code=8sy0v4r8pgda')} ${external('Clash Verge Rev 官方下载','https://www.clashverge.dev/install.html')}</div>`;
    if(step.id==='plan')return `<div class="ip-plan-details"><p class="ip-small">上面的金额来自作者当时的单 IP 套餐截图，用于帮助理解选项。购买时查看自己 Summary 的当次月付总额；IP 数量、流量和周期都会影响费用。Private 的当前官方说明为最多与另外 0–2 位用户共享。</p><section class="ip-addons" ${operationIndex(step)===4?'':'hidden'} aria-labelledby="ip-addons-title"><h3 id="ip-addons-title">购买时，推荐勾选高并发</h3><p>在「解锁专业功能 / Unlock Pro Capabilities」中，<strong>本教程强烈建议勾选「高并发 / High Concurrency」</strong>。未开启且同时请求达到上限时，可能出现网页间歇打不开、连接中断或请求失败。长期账号使用、预算允许时可同时加购「高 IP 信誉」；「高优先级网络」按需选择。三项均为付费附加功能，勾选后核对总额。</p><dl><div><dt>高并发 · 强烈建议勾选</dt><dd>建议在购买时直接加购，减少同时请求达到上限造成的间歇断连。若看到 <code>client_connect_high_concurrency (429)</code>，先减少同时请求，再到 Plans & Pricing 编辑当前套餐并添加 High Concurrency。它提高的是并发容量，不是单次请求速度。</dd></div><div><dt>高优先级网络 · 繁忙时优先处理</dt><dd>适合需要持续稳定连接的在线会议、实时交互或长时间 AI 工作流。在 Webshare 服务器繁忙时优先处理你的请求，侧重减少排队和波动；不会直接降低物理延迟或提高带宽。</dd></div><div><dt>高 IP 信誉 · 长期账号使用推荐加购</dt><dd>推荐给关注 IP 历史信誉、用于日常账号登录或长期工作环境的用户。Webshare 根据 Scamalytics 筛选新分配的低欺诈评分 IP；这是供应商的 IP 筛选服务，不代表能防止 Claude 封号或 KYC，其他检测网站也可能给出不同评分。</dd></div></dl><p class="ip-small">已有套餐后加「高 IP 信誉」，当前 IP 不会自动重新筛选；可按需手动更换。开启信誉自动更换会改变出口 IP，需要固定地址时先保留手动更换。选好附加项后，再核对右侧 Summary 的总额和扣费周期。</p><div class="ip-links">${external('并发说明','https://help.webshare.io/en/articles/8375281-what-is-concurrency')}${external('网络优先级说明','https://help.webshare.io/en/articles/8375284-high-priority-network')}${external('IP 信誉说明','https://help.webshare.io/en/articles/16957893-understanding-high-ip-reputation-score')}</div></section><div class="ip-links">${external('查看官方方案说明',sources.webshare)}<a class="ip-link" href="tutorials.html?guide=payment">需要虚拟卡？查看开卡教程 <svg class="icon" aria-hidden="true"><use href="#t-arrow"/></svg></a></div></div>`;
    if(step.id==='credentials')return `<div class="ip-note"><strong>截图保留了操作红框，账户信息已遮挡</strong><p>用户名、密码、带认证信息的节点链接，都只留给自己使用。到群里排查时，遮挡这些内容，保留菜单、错误提示与设置名称即可。</p></div>`;
    if(step.id==='format')return `<section class="ip-converter" aria-labelledby="ip-converter-title"><h3 id="ip-converter-title">快捷配置 · 填完直接复制</h3><p>把同一条 Webshare 代理的四项信息填在这里，节点链接会自动生成。本教程统一使用 <strong>SOCKS5</strong>，复制后导入 Clash。</p><form id="node-form" autocomplete="off" novalidate><div class="ip-fields"><label for="node-protocol">协议<select id="node-protocol" name="protocol"><option value="socks5">SOCKS5</option></select></label><label for="node-username">Webshare 用户名<input id="node-username" name="username" required autocomplete="off" spellcheck="false" placeholder="复制 Username"></label><label for="node-password">Webshare 密码<span class="ip-password-field"><input id="node-password" name="password" required type="password" autocomplete="new-password" spellcheck="false" placeholder="复制 Password"><button type="button" id="show-node-password" aria-pressed="false">显示密码</button></span></label><label for="node-host">IP 地址<input id="node-host" name="host" required placeholder="例如 203.0.113.10" spellcheck="false" autocomplete="off" inputmode="decimal"></label><label for="node-port">端口<input id="node-port" name="port" required type="number" min="1" max="65535" placeholder="复制自己的 Port" inputmode="numeric"></label><label class="ip-field-wide" for="node-name">节点名称（可自定义）<input id="node-name" name="name" required value="美国家宽" maxlength="80" autocomplete="off"></label></div><p id="node-error" role="alert"></p><div id="node-result"><label for="node-uri">生成的节点链接</label><div class="ip-node-output"><textarea id="node-uri" rows="2" readonly spellcheck="false" autocomplete="off" placeholder="填完整后，节点链接会出现在这里"></textarea><button class="button primary" type="button" id="copy-node" disabled>复制节点链接</button></div><p class="ip-small" id="node-copy-status" role="status">请填写 IP、端口、用户名和密码。</p></div><div class="ip-links"><button class="button secondary" type="submit">检查配置</button><button class="button secondary" type="button" id="clear-node">清空输入</button></div></form><p class="ip-small">拼接只在当前浏览器内完成，不上传、不保存；离开本步或刷新即清空。生成结果包含代理凭据，请只粘贴到自己的 Clash。</p></section>`;
    if(step.id==='import')return operationIndex(step)===6?`<div class="ip-code-example"><strong>只复制这一行，加入自己的住宅节点</strong><code id="dialer-line">dialer-proxy: 'dialer'</code><button class="button secondary" id="copy-dialer" type="button">复制这一行</button><p id="dialer-copy-status" role="status"></p><p>与 name、server 同级；保留原有节点其他字段。原图「sever」指 server。</p></div>`:'';
    if(step.id==='chain')return `<div class="ip-flow" aria-label="连接顺序"><span>你的电脑</span><b aria-hidden="true">→</b><span>可用中转节点</span><b aria-hidden="true">→</b><span class="ip-exit">美国住宅出口</span><b aria-hidden="true">→</b><span>目标网站</span></div>`;
    if(step.id==='replace')return `<div class="ip-links"><a class="ip-link" href="residential-ip.html?step=format">第四部分 · 用新信息生成节点链接</a><a class="ip-link" href="residential-ip.html?step=verify">第七部分 · 重新检测出口</a>${external('Webshare 官方更换说明','https://help.webshare.io/en/articles/8375639-manual-proxy-replacement')}</div><p class="ip-small">Country 与 ASN 二选一即可。是否有库存、可用更换次数及额外费用，以自己的账户页面为准。</p>`;
    if(step.id==='verify')return `<div class="ip-links">${external('IPSuper · IP 风险与网络属性','https://ipsuper.com/')}${external('IPPure · IP 纯净度与出口','https://ippure.com/')}${external('打开 IP 检测 · IPRisk','https://iprisk.top/')}${external('打开 IP 检测 · IPIP0','https://ipip0.net/')}${external('交叉检测 · IPLark','https://iplark.com/')}</div><details class="ip-troubleshoot"><summary>结果不对？按现象排查</summary><dl><dt>还是原来的 IP / 地区</dt><dd>确认浏览器走系统代理、当前规则命中住宅出口。换一个检测网站交叉查看；只有某个网站地区不同，可能是其地理数据库尚未更新。</dd><dt>节点 Timeout / 无法连接</dt><dd>先检查入口能否单独连接，再核对代理 IP、端口与用户名密码，确认 Webshare 显示 Working、流量未耗尽、套餐未到期。</dd><dt>网页间歇打不开 / 并发超限 429</dt><dd>本教程强烈建议加购高并发。若出现 client_connect_high_concurrency (429)，先减少同时请求，再到 Webshare → Plans & Pricing 编辑当前套餐，添加 High Concurrency 并核对费用；仍无法连接时，继续检查中转入口与住宅节点信息。</dd><dt>提示认证失败 / 407</dt><dd>重新从同一行复制代理用户名密码，确认使用 Username/Password 认证；含特殊字符时回到第四步重新生成编码后的链接。</dd><dt>报循环依赖或代理链错误</dt><dd>检查 dialer 是否选回了住宅节点，入口应选已有可用中转；确认住宅节点内的 dialer-proxy 指向 dialer，避免自引用。</dd><dt>检测分数与原帖不同</dt><dd>对照实际出口、ASN 与网页连接表现。不同数据库各有评分口径；可保存自己的前后结果，遮挡 IP 与凭据后，到群里一起排查。</dd></dl></details><div class="ip-note"><strong>日常使用，记得看流量和续费日期</strong><p>在 Webshare 仪表盘查看月度用量与订阅周期，避免流量用尽或到期导致断连。更换或替换 IP 后，记得同步更新客户端里的代理地址。</p></div>`;
    return '';
  }
  function choices(step){
    if(step.id==='plan')return `<div class="ip-plan-choices" role="group" aria-label="住宅 IP 方案"><button type="button" data-plan="private" aria-pressed="${state.plan==='private'}"><strong>Private · 有限共享</strong><span>原帖示例 US$1.50 / 月</span><small>适合先低成本尝试</small></button><button type="button" data-plan="dedicated" aria-pressed="${state.plan==='dedicated'}"><strong>Dedicated · 独享</strong><span>原帖示例 US$3.50 / 月</span><small>希望单独使用这个 IP</small></button></div>`;
    return '';
  }
  function gallery(step){ const ids=imageIDs(step);const id=ids.includes(state.images[step.id])?state.images[step.id]:ids[0];const a=assets[id];return `<figure class="ip-gallery"><button class="ip-image" type="button" id="ip-enlarge" data-image="${id}" aria-label="放大：${a.title}"><img ${window.GuideImages.attrs(a.src)}  width="${a.width||1600}" height="${a.height||900}" style="aspect-ratio:${a.width||1600}/${a.height||900}" alt="${a.title}，查看操作标注与实测信息" decoding="async"><span id="image-status">点击放大 · 查看原图标注</span></button><figcaption><strong id="image-title">${a.title}</strong><p id="image-caption">${a.caption}</p><small id="image-source">${a.source||`作者原图 · PPT 第 ${id} 页 · 已脱敏`}</small></figcaption><div class="ip-image-tabs" role="group" aria-label="本步图解">${ids.map((n,i)=>`<button type="button" data-image-tab="${n}" aria-pressed="${id===n}">${i+1}. ${assets[n].short}</button>`).join('')}</div></figure>`; }
  function watch(){const b=$('#ip-enlarge'),img=b.querySelector('img'),status=$('#image-status');const settle=()=>{const failed=!img.naturalWidth;b.dataset.failed=String(failed);b.setAttribute('aria-busy','false');status.textContent=failed?'图片加载失败 · 点击重试':'点击放大 · 查看原图标注';};b.setAttribute('aria-busy','true');status.textContent='正在加载图解…';img.onload=settle;img.onerror=settle;if(img.complete)settle();}
  function syncProgress(){
    $('#progress-copy').textContent=`已完成 ${state.done.length} / ${steps.length} 步`;$('#ip-progress').max=steps.length;$('#ip-progress').value=state.done.length;$('#progress-percent').textContent=Math.round(state.done.length/steps.length*100)+'%';
    document.querySelectorAll('[data-step]').forEach(b=>{const i=Number(b.dataset.step);b.querySelector('span').innerHTML=state.done.includes(steps[i].id)?'<svg class="icon" aria-label="已完成"><use href="#t-check"/></svg>':String(i+1).padStart(2,'0');});
    $('#complete-note').textContent=state.done.includes(steps[current].id)?'本步已记录完成，可以重新阅读或继续。':'完成实际操作后勾选，再记录完成。也可直接点侧栏查看其他步骤。';
  }
  function render(){
    const step=steps[current];$('#ip-nav').innerHTML=steps.map((s,i)=>`<button type="button" data-step="${i}" ${i===current?'aria-current="step"':''}><span>${state.done.includes(s.id)?'<svg class="icon" aria-label="已完成"><use href="#t-check"/></svg>':String(i+1).padStart(2,'0')}</span>${s.label}</button>`).join('');
    $('#progress-copy').textContent=`已完成 ${state.done.length} / ${steps.length} 步`;$('#ip-progress').max=steps.length;$('#ip-progress').value=state.done.length;$('#progress-percent').textContent=Math.round(state.done.length/steps.length*100)+'%';
    $('#step-panel').innerHTML=`<div class="ip-title"><h2 id="ip-step-title" tabindex="-1">${step.title}</h2><span>${String(current+1).padStart(2,'0')} / ${String(steps.length).padStart(2,'0')}</span></div><p class="ip-goal">${step.goal}</p>${choices(step)}${step.id==='format'?extra(step):''}<div id="ip-operation-head-anchor"></div><div class="ip-step-grid"><div class="ip-copy">${operationReader(step)}</div>${gallery(step)}</div>${operationFooter(step)}<div class="ip-operation-extra">${step.id==='format'?'':extra(step)}</div><details class="ip-sources"><summary>本步参考与图片来源</summary><p>图解来自作者提供的《如何配置家庭IP》PPT 与帖子，保留红框、箭头和说明；账户及代理凭据已遮挡。截图中的套餐金额、延迟、评分均为作者当时的记录。</p><div class="ip-links">${external('Webshare 产品说明',sources.webshare)}${external('Webshare 直连说明',sources.direct)}${external('流量说明',sources.bandwidth)}${external('Mihomo SOCKS5 节点',sources.socks)}${external('Webshare 协议与端口说明',sources.protocols)}${external('dialer-proxy 用法',sources.dialer)}${step.id==='chain'?external('Clash Verge 链式代理顺序',sources.chain):''}${step.id==='replace'?external('Webshare 手动更换说明','https://help.webshare.io/en/articles/8375639-manual-proxy-replacement'):''}</div></details><div class="ip-completion"><label class="ip-confirm"><input id="ip-confirm" type="checkbox" ${state.checks[step.id]?'checked':''}><span>${step.check}</span></label><p id="complete-note">${state.done.includes(step.id)?'本步已记录完成，可以重新阅读或继续。':'完成实际操作后勾选，再记录完成。也可直接点侧栏查看其他步骤。'}</p><div class="ip-step-actions"><button type="button" class="button secondary" id="ip-prev" ${current===0?'disabled':''}>上一步</button><button type="button" class="button primary" id="ip-next" ${state.checks[step.id]?'':'disabled'}>${current===steps.length-1?'确认完成，查看学习记录':'确认完成，进入'+steps[current+1].label}<svg class="icon" aria-hidden="true"><use href="#t-arrow"/></svg></button></div></div><div class="ip-step-help"><p>卡在「${step.label}」？带上错误提示和已遮挡凭据的截图进群。</p><button type="button" id="copy-ip-question" class="ip-link">复制本步提问模板</button><a class="ip-link" href="support.html">进入答疑交流群 <svg class="icon" aria-hidden="true"><use href="#t-arrow"/></svg></a><p id="question-status" role="status"></p><textarea id="question-fallback" rows="4" readonly hidden aria-label="本步提问模板，请手动复制"></textarea></div>`;
    document.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>navigate(Number(b.dataset.step)));
    document.querySelectorAll('[data-image-tab]').forEach(b=>b.onclick=()=>selectOperation(operations(step).findIndex(a=>a.image===Number(b.dataset.imageTab)),false));
    $('#ip-operation-select').onchange=e=>selectOperation(Number(e.target.value),false);$('#ip-operation-prev').onclick=()=>selectOperation(operationIndex(step)-1);$('#ip-operation-next').onclick=()=>selectOperation(operationIndex(step)+1);
    const copyDialer=$('#copy-dialer');if(copyDialer)copyDialer.onclick=async()=>{try{await navigator.clipboard.writeText("dialer-proxy: 'dialer'");$('#dialer-copy-status').textContent='已复制，粘贴后对齐 name 与 server 的缩进。';}catch{$('#dialer-copy-status').textContent='请手动复制上方这一行，并对齐缩进。';}};
    document.querySelectorAll('[data-plan]').forEach(b=>b.onclick=()=>{if(state.plan===b.dataset.plan)return;state.plan=b.dataset.plan;state.checks.plan=false;state.done=state.done.filter(x=>x!=='plan');state.operations.plan=0;state.images.plan=state.plan==='private'?14:12;save();render();$(`[data-plan="${state.plan}"]`).focus({preventScroll:true});});
    if(step.id==='chain')$('#ip-step-title').innerHTML='<span>入口在前，</span><span>住宅出口在后</span>';
    $('#ip-confirm').onchange=e=>{state.checks[step.id]=e.target.checked;if(!e.target.checked){state.done=state.done.filter(x=>x!==step.id);$('#finished').hidden=true;}save();$('#ip-next').disabled=!e.target.checked;syncProgress();};
    $('#ip-prev').onclick=()=>navigate(current-1);
    $('#ip-next').onclick=()=>{if(!state.checks[step.id])return;if(!state.done.includes(step.id))state.done.push(step.id);save();if(current<steps.length-1)navigate(current+1);else{render();$('#finished').hidden=false;$('#finished').focus();$('#finished').scrollIntoView({block:'center'});}};
    $('#ip-enlarge').onclick=()=>{if($('#ip-enlarge').dataset.failed==='true'){const img=$('#ip-enlarge img');img.src=assets[Number($('#ip-enlarge').dataset.image)].src;watch();return;}const a=assets[Number($('#ip-enlarge').dataset.image)];$('#zoom-title').textContent=a.title;const img=document.createElement('img');img.id='zoom-image';img.width=a.width||1600;img.height=a.height||900;img.alt=a.title;img.src=a.src;$('#zoom-slot').replaceChildren(img);$('#zoom-caption').textContent=a.caption;$('#ip-zoom').showModal();};
    $('#copy-ip-question').onclick=async()=>{const msg=`家宽 IP 配置问题\n当前步骤：${current+1}. ${step.label}\n当前操作：${operations(step)[operationIndex(step)].title}\n客户端版本：\n配置方法：手动 dialer\n错误提示：\n已尝试：\n（请勿附上代理密码、完整节点链接或未遮挡的账户截图）`;try{await navigator.clipboard.writeText(msg);$('#question-status').textContent='提问模板已复制，补充错误提示后即可进群询问。';}catch{$('#question-fallback').hidden=false;$('#question-fallback').value=msg;$('#question-fallback').select();$('#question-status').textContent='请选中下面的模板手动复制。';}};
    if(step.id==='format')bindConverter();watch();$('#finished').hidden=true;
    $('#save-note').textContent=storageAvailable?'学习进度自动保存在此浏览器':'本次可继续阅读，浏览器未允许保存进度';
  }
  function clearCredentials(){
    const form=$('#node-form');if(!form)return;
    form.reset();$('#node-password').type='password';$('#show-node-password').textContent='显示密码';$('#show-node-password').setAttribute('aria-pressed','false');
    $('#node-uri').value='';$('#copy-node').disabled=true;$('#node-error').textContent='';$('#node-copy-status').textContent='请填写 IP、端口、用户名和密码。';
  }
  function bindConverter(){
    const form=$('#node-form');
    // Read explicit input elements, never a named property on the form/collection.
    const text=id=>{const element=form.querySelector('#'+id);return element&&typeof element.value==='string'?element.value:'';};
    const enc=value=>encodeURIComponent(value).replace(/[!'()*]/g,c=>'%'+c.charCodeAt(0).toString(16).toUpperCase());
    const fragment=value=>Array.from(value,c=>/[\p{L}\p{N}\p{M}._~-]/u.test(c)?c:enc(c)).join('');
    function update(showErrors=false){
      const protocol=text('node-protocol'),host=text('node-host').trim(),rawPort=text('node-port').trim(),username=text('node-username'),password=text('node-password'),name=text('node-name').trim();
      let error='';
      if([protocol,host,rawPort,username,password,name].some(value=>value.trim()==='[object Object]'))error='有一项内容不是有效文本。请重新从 Webshare 复制用户名、密码、IP 和端口。';
      else if(!host||!rawPort||!username||!password||!name)error='请填完整 IP、端口、用户名、密码和节点名称。';
      else if(protocol!=='socks5')error='请选择 SOCKS5 协议。';
      else if(!/^(?:\d{1,3}\.){3}\d{1,3}$/.test(host)||!host.split('.').every(n=>Number(n)<=255))error='请填写 Proxy Address 中完整的 IPv4 地址，例如 203.0.113.10。';
      else if(!/^\d{1,5}$/.test(rawPort)||Number(rawPort)<1||Number(rawPort)>65535)error='请填写 1–65535 之间的整数端口。';
      const uri=error?'':`${protocol}://${enc(username)}:${enc(password)}@${host}:${Number(rawPort)}#${fragment(name)}`;
      $('#node-uri').value=uri;$('#copy-node').disabled=!uri;
      $('#node-error').textContent=showErrors?error:'';
      $('#node-copy-status').textContent=uri?'链接已生成，点击复制后粘贴到 Clash。':error;
      return uri;
    }
    form.addEventListener('input',()=>update());form.addEventListener('change',()=>update());
    form.onsubmit=event=>{event.preventDefault();update(true);};
    $('#show-node-password').onclick=()=>{const input=$('#node-password'),show=input.type==='password';input.type=show?'text':'password';$('#show-node-password').textContent=show?'隐藏密码':'显示密码';$('#show-node-password').setAttribute('aria-pressed',String(show));};
    $('#clear-node').onclick=clearCredentials;
    $('#copy-node').onclick=async()=>{
      const uri=update(true);if(!uri)return;
      try{await navigator.clipboard.writeText(uri);$('#node-copy-status').textContent='已复制，粘贴到 Clash 的「编辑节点」输入框即可。';}
      catch{$('#node-uri').focus();$('#node-uri').select();$('#node-copy-status').textContent='浏览器未允许自动复制。请复制已选中的完整链接。';}
    };
    update();
  }
  function navigate(i){if(i<0||i>=steps.length)return;clearCredentials();current=i;const u=new URL(location.href);u.searchParams.set('step',steps[i].id);history.pushState(null,'',u);render();$('#ip-step-title').focus({preventScroll:true});$('#step-panel').scrollIntoView({block:'start',behavior:'instant'});$('#ip-announcement').textContent=`第 ${i+1} 步，${steps[i].label}`;}
  window.addEventListener('popstate',()=>{clearCredentials();current=Math.max(0,steps.findIndex(s=>s.id===new URL(location.href).searchParams.get('step')));render();});
  window.addEventListener('pagehide',clearCredentials);
  $('#close-zoom').onclick=()=>$('#ip-zoom').close();$('#ip-zoom').addEventListener('click',e=>{if(e.target===$('#ip-zoom')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close();}});
  $('#reset-ip').onclick=()=>$('#ip-reset-dialog').showModal();$('#cancel-ip-reset').onclick=()=>$('#ip-reset-dialog').close();$('#confirm-ip-reset').onclick=()=>{clearCredentials();state={done:[],checks:{},images:{},operations:{},chainLayout:2,plan:'private'};save();$('#ip-reset-dialog').close();navigate(0);};
  const menu=$('.menu-toggle');menu.onclick=()=>{const expanded=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(expanded));$('#top-nav').classList.toggle('open',expanded);};
  render();
  if(migratedVisualProgress)save();
})();


// Offer a fixed, same-site return path; never follow a user-supplied redirect URL.
if (new URLSearchParams(location.search).get('from') === 'claude') {
  const back = document.createElement('aside');
  back.className = 'cl-return';
  back.innerHTML = '<div><strong>正在为 Claude 准备网络</strong><p>完成配置后回到 Claude 第二步，原有学习进度会保留。</p></div><a href="tutorials.html?guide=claude&step=architecture">返回 Claude 教程概要 →</a>';
  document.querySelector('main').prepend(back);
}
