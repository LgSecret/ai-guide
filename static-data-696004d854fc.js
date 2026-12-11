window.RESIDENTIAL_ASSETS = {
  "6": {
    "src": "assets/home-ip/step-6.webp",
    "title": "注册 Webshare",
    "short": "注册入口",
    "caption": "有 Google 账号可选择 Google 登录，新用户也可用邮箱完成注册。"
  },
  "9": {
    "src": "assets/home-ip/step-9.webp",
    "title": "选择 Static Residential",
    "short": "静态住宅入口",
    "caption": "在左侧菜单找到 Static Residential，红框标出产品入口。"
  },
  "12": {
    "src": "assets/home-ip/step-12.webp",
    "title": "Dedicated 独享方案",
    "short": "独享套餐",
    "caption": "原帖示例：Dedicated、Custom 1 个 IP、250 GB，历史月付 3.50 USD。"
  },
  "13": {
    "src": "assets/home-ip/step-13.webp",
    "title": "Dedicated 选择美国",
    "short": "独享地区",
    "caption": "在地区页选中 United States，核对右侧 Summary 后继续。"
  },
  "14": {
    "src": "assets/home-ip/step-14.webp",
    "title": "Private 有限共享方案",
    "short": "共享套餐",
    "caption": "原帖示例：Private、Custom 1 个 IP、250 GB，历史月付 1.50 USD。"
  },
  "15": {
    "src": "assets/home-ip/step-15.webp",
    "title": "Private 选择美国",
    "short": "共享地区",
    "caption": "选择 United States，确认地区数量与自己的方案一致。"
  },
  "16": {
    "src": "assets/home-ip/step-16.webp",
    "title": "核对订单并支付",
    "short": "账单核对",
    "caption": "查看金额和扣费周期，填写本人账单资料；图中金额为历史示例。"
  },
  "18": {
    "src": "assets/home-ip/step-18.webp",
    "title": "找到代理账户信息",
    "short": "获取信息",
    "caption": "红框中的 IP、端口、用户名和密码需要来自同一条记录；截图已遮挡凭据。"
  },
  "20": {
    "src": "assets/home-ip/step-20.webp",
    "title": "打开编辑代理组",
    "short": "编辑代理组",
    "caption": "右键当前订阅，选择编辑代理组。截图中的订阅信息已遮挡。"
  },
  "21": {
    "src": "assets/home-ip/step-21.webp",
    "title": "创建 dialer 代理组",
    "short": "创建 dialer",
    "caption": "填写 dialer 并引入可用入口，先点「添加前置代理组」，再点底部「保存」。"
  },
  "22": {
    "src": "assets/home-ip/step-22.webp",
    "title": "打开编辑节点",
    "short": "编辑节点",
    "caption": "在同一份订阅中右键，选择编辑节点。"
  },
  "23": {
    "src": "assets/home-ip/step-23.webp",
    "title": "添加 SOCKS5 住宅节点",
    "short": "添加节点",
    "caption": "粘贴自己的 socks5:// 链接并添加。旧配图显示 HTTP，仅参考按钮位置；实际节点类型为 socks5，随后绑定 dialer。"
  },
  "24": {
    "src": "assets/home-ip/step-24.webp",
    "title": "绑定 dialer 并保存",
    "short": "高级配置",
    "caption": "住宅节点使用 type: socks5，并在内部加入 dialer-proxy: dialer，字段与 name、server 同级。旧配图的 HTTP 类型请按本页更新；实际凭据已遮挡。"
  },
  "25": {
    "src": "assets/home-ip/step-25.webp",
    "title": "刷新并检查连接",
    "short": "检查连接",
    "caption": "住宅节点出现测试结果后，再确认实际网页出口；约 800ms 为原帖当次记录。"
  },
  "31": {
    "src": "assets/home-ip/step-31.webp",
    "title": "查看检测结果",
    "short": "检测示例",
    "caption": "这是作者当时的检测截图。先核对自己出口 IP、地区与 ASN，再结合实际访问表现查看各项检测。"
  },
  "10": {
    "src": "assets/home-ip/step-10.jpg.webp",
    "title": "进入自定义购买页",
    "short": "Buy Now 入口",
    "caption": "按原始红框点击 Buy Now；进入后把数量改为 1，再核对自己的订单总额。"
  },
  "33": {
    "src": "assets/home-ip/comparison-latest.png.webp",
    "width": 1537,
    "height": 1302,
    "title": "家宽配置前后的完整检测对比",
    "short": "使用前后对照",
    "caption": "作者提供的原始对照图：上方 86% → 24%，下方 30% → 6%，并展示机房与住宅类型、ASN 和适用场景变化。分数是当次检测结果，按同一检测站保存自己的前后对照。",
    "source": "作者新增原图 · 使用前 / 使用后完整对比"
  },
  "40": {
    "src": "assets/home-ip/step-addons.jpg.webp",
    "title": "按需勾选解锁专业功能",
    "short": "专业附加项",
    "caption": "购买时强烈建议勾选高并发，减少并发超限造成的间歇断连；高 IP 信誉和高优先级网络按说明选择。照片中的金额是当时记录。",
    "source": "作者补充截图 · 解锁专业功能"
  },
  "41": {
    "src": "assets/home-ip/chain-hysteria2.jpg.webp",
    "width": 1913,
    "height": 1092,
    "title": "Hysteria2 入口与住宅出口 · 248ms 实测",
    "short": "链式代理实测",
    "caption": "站主使用推荐机场中转，住宅节点显示 248ms（约 250ms）。右侧绿色入口为 Hysteria2，旧图橙色出口显示 HTTP，美国家宽实际按本教程配置为 SOCKS5；无关账户信息已遮挡。",
    "source": "作者新增截图 · 链式代理与延迟实测"
  },
  "42": {
    "src": "assets/home-ip/replace-menu.jpg.webp",
    "width": 1707,
    "height": 951,
    "title": "在代理列表打开 Replace Proxy",
    "short": "更换入口",
    "caption": "点击目标代理右侧三个点，再选择红框中的 Replace Proxy。原图操作标记保留；代理 IP、端口、用户名、密码及带凭据的命令已遮挡。",
    "source": "作者新增截图 · Webshare 更换 IP"
  },
  "43": {
    "src": "assets/home-ip/replace-country.png.webp",
    "width": 1679,
    "height": 858,
    "title": "按 Country 更换美国 IP",
    "short": "按美国地区",
    "caption": "选择 Country → United States，核对 Removing 与 Adding 后再确认更换。原图红圈保留。",
    "source": "作者新增截图 · Webshare 更换 IP"
  },
  "44": {
    "src": "assets/home-ip/replace-asn.png.webp",
    "width": 1677,
    "height": 927,
    "title": "按 ASN 20115 筛选新代理",
    "short": "按 ASN（可选）",
    "caption": "选择 ASN，输入 20115 后点击 Charter Communications Llc (20115) 下拉结果。截图是待选中状态，库存和净度以当前实际结果为准。",
    "source": "作者新增截图 · Webshare 更换 IP"
  }
};
