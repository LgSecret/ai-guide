(() => {
  'use strict';

  const EDITION = "personal";
  const EGG_ICON = "assets/eggs/egg-personal.svg";
  const CARDS = [
  {
    "id": "egg-01",
    "no": 1,
    "year": "1950",
    "era": "启蒙与基石",
    "title": "图灵测试的诞生",
    "text": "1950 年 10 月，艾伦·图灵发表论文《计算机器与智能》，提出著名的「模仿游戏」（后称图灵测试），发出了人工智能史上最具影响力的提问：「机器能思考吗？」",
    "speaker": "站主",
    "role": "站主知识档案",
    "avatar": "assets/about/avatar-256.webp"
  },
  {
    "id": "egg-02",
    "no": 2,
    "year": "1956",
    "era": "启蒙与基石",
    "title": "「人工智能」正式命名",
    "text": "1956 年夏天，约翰·麦卡锡、马文·明斯基等学者在美国达特茅斯学院召开研讨会，首次正式提出「Artificial Intelligence（人工智能）」这一术语，这一年被公认为 AI 元年。",
    "speaker": "站主",
    "role": "站主知识档案",
    "avatar": "assets/about/avatar-256.webp"
  },
  {
    "id": "egg-03",
    "no": 3,
    "year": "1986",
    "era": "启蒙与基石",
    "title": "反向传播点亮神经网络",
    "text": "1986 年 10 月，鲁梅尔哈特、杰弗里·辛顿与罗纳德·威廉姆斯在《Nature》发表里程碑论文，让反向传播算法在多层神经网络训练中大放异彩，为现代深度学习奠定数学基石。",
    "speaker": "站主",
    "role": "站主知识档案",
    "avatar": "assets/about/avatar-256.webp"
  },
  {
    "id": "egg-04",
    "no": 4,
    "year": "2012",
    "era": "启蒙与基石",
    "title": "AlexNet 引爆深度学习",
    "text": "2012 年 9 月，亚历克斯·克里热夫斯基、伊利亚·苏茨克维与辛顿凭借 AlexNet 在 ImageNet 图像识别大赛中断层夺冠，首次证明了 GPU 算力训练深度神经网络的惊人威力。",
    "speaker": "站主",
    "role": "站主知识档案",
    "avatar": "assets/about/avatar-256.webp"
  },
  {
    "id": "egg-05",
    "no": 5,
    "year": "2016",
    "era": "启蒙与基石",
    "title": "AlphaGo 震撼围棋界",
    "text": "2016 年 3 月，DeepMind 打造的 AlphaGo 在首尔以 4:1 战胜围棋世界冠军李世石。其中第 2 局第 37 手「神之一手」彻底改写了人类对 AI 创造力的想象。",
    "speaker": "站主",
    "role": "站主知识档案",
    "avatar": "assets/about/avatar-256.webp"
  },
  {
    "id": "egg-06",
    "no": 6,
    "year": "2017",
    "era": "启蒙与基石",
    "title": "Transformer 横空出世",
    "text": "2017 年 6 月 12 日，Google 研究团队发表传奇论文《Attention Is All You Need》，提出纯注意力机制的 Transformer 架构，直接催生了今天几乎所有大语言模型。",
    "speaker": "站主",
    "role": "站主知识档案",
    "avatar": "assets/about/avatar-256.webp"
  },
  {
    "id": "egg-07",
    "no": 7,
    "year": "2015–2018",
    "era": "OpenAI 纪元",
    "title": "OpenAI 成立与初代 GPT-1",
    "text": "OpenAI 成立于 2015 年 12 月 11 日，最初定位为非营利 AI 研究机构；2018 年 6 月 11 日，团队发布了第一代生成式预训练模型 GPT-1，参数量约 1.17 亿，开启了 GPT 传奇时代。",
    "speaker": "站主",
    "role": "站主知识档案",
    "avatar": "assets/about/avatar-256.webp"
  },
  {
    "id": "egg-08",
    "no": 8,
    "year": "2019",
    "era": "OpenAI 纪元",
    "title": "曾暂缓开源的 GPT-2",
    "text": "2019 年 2 月 14 日，OpenAI 公布 15 亿参数的 GPT-2，当时因担心被滥用于批量制造虚假新闻而分阶段谨慎开源，直到同年 11 月才放出完整版，引发全球首次 AI 安全大讨论。",
    "speaker": "站主",
    "role": "站主知识档案",
    "avatar": "assets/about/avatar-256.webp"
  },
  {
    "id": "egg-09",
    "no": 9,
    "year": "2020",
    "era": "OpenAI 纪元",
    "title": "GPT-3 展现「涌现能力」",
    "text": "2020 年 5 月 28 日，OpenAI 发表 GPT-3 论文，将模型规模推升至 1750 亿参数。人们惊讶地发现：无需重新微调，只要在提示词里举几个例子，AI 就能举一反三完成翻译与写代码。",
    "speaker": "站主",
    "role": "站主知识档案",
    "avatar": "assets/about/avatar-256.webp"
  },
  {
    "id": "egg-10",
    "no": 10,
    "year": "2022",
    "era": "OpenAI 纪元",
    "title": "ChatGPT 5 天破百万用户",
    "text": "2022 年 11 月 30 日，OpenAI 以「研究预览版」形式低调上线 ChatGPT。仅用 5 天注册用户便突破 100 万，2 个月月活破亿，成为人类历史上增长最快的消费级互联网应用。",
    "speaker": "站主",
    "role": "站主知识档案",
    "avatar": "assets/about/avatar-256.webp"
  },
  {
    "id": "egg-11",
    "no": 11,
    "year": "2023",
    "era": "OpenAI 纪元",
    "title": "GPT-4 迈入多模态时代",
    "text": "2023 年 3 月 14 日，OpenAI 正式发布 GPT-4，不仅在律师资格考试等人类基准测试中跃升至前 10% 水平，还首次展现了直接「看懂」图片并把手绘草图变成网页的能力。",
    "speaker": "站主",
    "role": "站主知识档案",
    "avatar": "assets/about/avatar-256.webp"
  },
  {
    "id": "egg-12",
    "no": 12,
    "year": "2020",
    "era": "OpenAI 纪元",
    "title": "改写信仰的 Scaling Law",
    "text": "2020 年 1 月，OpenAI 团队发表神经语言模型尺度定律（Scaling Laws）论文，揭示同步扩大算力、数据与参数规模就能让模型性能沿平滑幂律曲线持续提升，直接引爆全球算力竞赛。",
    "speaker": "站主",
    "role": "站主知识档案",
    "avatar": "assets/about/avatar-256.webp"
  },
  {
    "id": "egg-13",
    "no": 13,
    "year": "2021",
    "era": "Anthropic & Claude",
    "title": "Anthropic 与「宪法 AI」",
    "text": "2021 年，前 OpenAI 研究副总裁达里奥·阿莫迪与丹妮拉·阿莫迪兄妹带队创立 Anthropic，并提出「Constitutional AI（宪法 AI）」对齐方法，让模型依照公开原则自我纠偏。",
    "speaker": "站主",
    "role": "站主知识档案",
    "avatar": "assets/about/avatar-256.webp"
  },
  {
    "id": "egg-14",
    "no": 14,
    "year": "2023",
    "era": "Anthropic & Claude",
    "title": "Claude 致敬信息论之父",
    "text": "Anthropic 将旗下大模型命名为「Claude」，正是为了致敬 20 世纪最伟大的数学家、信息论奠基人克劳德·香农（Claude Shannon）——「比特（Bit）」一词便因他的论文传遍世界。",
    "speaker": "站主",
    "role": "站主知识档案",
    "avatar": "assets/about/avatar-256.webp"
  },
  {
    "id": "egg-15",
    "no": 15,
    "year": "2023",
    "era": "Anthropic & Claude",
    "title": "率先突破 100K 超长上下文",
    "text": "2023 年 5 月，Anthropic 宣布将 Claude 的上下文窗口一口气扩充至 100K Token（约 7.5 万英文词），首次让普通用户能把一整本《了不起的盖茨比》直接丢给 AI 在一分钟内读完。",
    "speaker": "站主",
    "role": "站主知识档案",
    "avatar": "assets/about/avatar-256.webp"
  },
  {
    "id": "egg-16",
    "no": 16,
    "year": "2024",
    "era": "Anthropic & Claude",
    "title": "Claude 3 的诗意三重命名",
    "text": "2024 年 3 月 4 日发布的 Claude 3 系列采用极具文艺气息的分级命名：Haiku（俳句，极速轻巧）、Sonnet（十四行诗，均衡主力）、Opus（巨著，旗舰深度），从此成为行业经典。",
    "speaker": "站主",
    "role": "站主知识档案",
    "avatar": "assets/about/avatar-256.webp"
  },
  {
    "id": "egg-17",
    "no": 17,
    "year": "2024",
    "era": "Anthropic & Claude",
    "title": "Artifacts 革新 AI 交互画布",
    "text": "2024 年 6 月，Anthropic 随 Claude 3.5 Sonnet 推出 Artifacts 实时侧边画布，让代码、流程图、SVG 与互动组件不再只是纯文本，而是边生成边可视化运行，引发全行业效仿。",
    "speaker": "站主",
    "role": "站主知识档案",
    "avatar": "assets/about/avatar-256.webp"
  },
  {
    "id": "egg-18",
    "no": 18,
    "year": "2024",
    "era": "Anthropic & Claude",
    "title": "MCP：AI 世界的「USB-C」",
    "text": "2024 年 11 月，Anthropic 开源了模型上下文协议（Model Context Protocol，简称 MCP），就像统一硬件接口的 USB-C 一样，让各类 AI 助手能用一套标准安全连接本地文件与工具。",
    "speaker": "站主",
    "role": "站主知识档案",
    "avatar": "assets/about/avatar-256.webp"
  },
  {
    "id": "egg-19",
    "no": 19,
    "year": "2013",
    "era": "Google & DeepMind",
    "title": "Word2Vec 赋予词语几何意义",
    "text": "2013 年，Google 研究员米科洛夫团队提出 Word2Vec，把词语映射到高维向量空间，诞生了著名的语义算式：「国王 - 男人 + 女人 ≈ 王后」，计算机第一次真正理解了词义关联。",
    "speaker": "站主",
    "role": "站主知识档案",
    "avatar": "assets/about/avatar-256.webp"
  },
  {
    "id": "egg-20",
    "no": 20,
    "year": "2016",
    "era": "Google & DeepMind",
    "title": "专为 AI 打造的 TPU 芯片",
    "text": "2016 年 Google I/O 大会上，Google 首次公开自研张量处理单元（TPU）。正是 TPU 在幕后为 AlphaGo 提供澎湃算力，也开启了科技巨头自研专用 AI 芯片的新时代。",
    "speaker": "站主",
    "role": "站主知识档案",
    "avatar": "assets/about/avatar-256.webp"
  },
  {
    "id": "egg-21",
    "no": 21,
    "year": "2020–2024",
    "era": "Google & DeepMind",
    "title": "AlphaFold 摘得诺贝尔奖",
    "text": "DeepMind 研发的 AlphaFold2 在 2020 年精准预测蛋白质三维结构，攻克困扰生命科学界半个世纪的难题；2024 年，其核心缔造者哈萨比斯与约翰·江珀荣膺诺贝尔化学奖。",
    "speaker": "站主",
    "role": "站主知识档案",
    "avatar": "assets/about/avatar-256.webp"
  },
  {
    "id": "egg-22",
    "no": 22,
    "year": "2023",
    "era": "Google & DeepMind",
    "title": "Google DeepMind 强强合体",
    "text": "2023 年 4 月 20 日，Google 将旗下两大传奇实验室 Google Brain 与 DeepMind 正式合并为 Google DeepMind，集结全员算力与顶尖学者，全力冲刺原生多模态大模型时代。",
    "speaker": "站主",
    "role": "站主知识档案",
    "avatar": "assets/about/avatar-256.webp"
  },
  {
    "id": "egg-23",
    "no": 23,
    "year": "2023",
    "era": "Google & DeepMind",
    "title": "Gemini 1.0 原生多模态",
    "text": "2023 年 12 月 6 日，Google 正式发布 Gemini 1.0，提供 Ultra、Pro、Nano 三档规格。它从预训练第一天起就同时学习文字、代码、图像、音频与视频，而非后期拼接外挂模块。",
    "speaker": "站主",
    "role": "站主知识档案",
    "avatar": "assets/about/avatar-256.webp"
  },
  {
    "id": "egg-24",
    "no": 24,
    "year": "2024",
    "era": "Google & DeepMind",
    "title": "百万 Token 上下文里程碑",
    "text": "2024 年 2 月，Google 推出 Gemini 1.5 Pro，将上下文窗口推进至 100 万甚至 200 万 Token，能够一口气吞下 1 小时视频、11 小时音频或数万行完整代码库并精准定位细节。",
    "speaker": "站主",
    "role": "站主知识档案",
    "avatar": "assets/about/avatar-256.webp"
  },
  {
    "id": "egg-25",
    "no": 25,
    "year": "2023",
    "era": "开源与冷知识",
    "title": "Grok 名字出自科幻经典",
    "text": "2023 年 7 月埃隆·马斯克创立 xAI，同年 11 月推出 Grok。这个奇特的词出自 1961 年海因莱因的科幻名著《异乡异客》，原意是「如同饮水般彻底、直觉地融会贯通」。",
    "speaker": "站主",
    "role": "站主知识档案",
    "avatar": "assets/about/avatar-256.webp"
  },
  {
    "id": "egg-26",
    "no": 26,
    "year": "2023",
    "era": "开源与冷知识",
    "title": "LLaMA 点燃本地 AI 浪潮",
    "text": "2023 年 2 月，Meta 发布 LLaMA 开源研究模型，随后激发全球开发者在笔记本电脑甚至手机上本地运行大模型的狂潮，催生了 Ollama、llama.cpp 等无数明星开源项目。",
    "speaker": "站主",
    "role": "站主知识档案",
    "avatar": "assets/about/avatar-256.webp"
  },
  {
    "id": "egg-27",
    "no": 27,
    "year": "2025",
    "era": "开源与冷知识",
    "title": "DeepSeek-R1 开源推理破圈",
    "text": "2025 年 1 月 20 日，国产团队深度求索开源推理模型 DeepSeek-R1，展示出媲美顶尖闭源模型的深度思考链能力，并大幅拉低推理与部署门槛，在全球开发者社区引发刷屏级轰动。",
    "speaker": "站主",
    "role": "站主知识档案",
    "avatar": "assets/about/avatar-256.webp"
  },
  {
    "id": "egg-28",
    "no": 28,
    "year": "2022",
    "era": "开源与冷知识",
    "title": "扩散模型如何「去噪作画」",
    "text": "Midjourney、Stable Diffusion 等 AI 绘画工具背后的核心叫扩散模型（Diffusion）：它先学着把清晰照片一步步加噪变成纯雪花，再反过来逐步「去噪雕刻」，从随机噪点里变出杰作。",
    "speaker": "站主",
    "role": "站主知识档案",
    "avatar": "assets/about/avatar-256.webp"
  },
  {
    "id": "egg-29",
    "no": 29,
    "year": "技术原理",
    "era": "开源与冷知识",
    "title": "AI 读的不是「字」而是 Token",
    "text": "大模型阅读文本时并不会逐字拆解，而是用分词器切成名为「Token」的碎片。通常 1 个英文单词约占 1.3 个 Token，常见汉字约 1~2 个 Token，这就是不同语言计费差异的秘密。",
    "speaker": "站主",
    "role": "站主知识档案",
    "avatar": "assets/about/avatar-256.webp"
  },
  {
    "id": "egg-30",
    "no": 30,
    "year": "趣味彩蛋",
    "era": "开源与冷知识",
    "title": "为什么 AI 曾数不清 strawberry？",
    "text": "早期大模型经常把「strawberry」里的 r 数成 2 个，罪魁祸首正是分词机制！在模型眼里这个词被打包成几个编号整数，它看不到单个字母，直到深度推理链普及后才彻底破除魔咒。",
    "speaker": "站主",
    "role": "站主知识档案",
    "avatar": "assets/about/avatar-256.webp"
  }
];
  const TOTAL = CARDS.length;
  const EGG_KEY = 'ai-guide-eggs-v1';
  const CARD_MAP = new Map(CARDS.map(c => [c.id, c]));

  const RX78_CREST_SVG = `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M32 6L52 15V34C52 46.5 43.2 54.8 32 59C20.8 54.8 12 46.5 12 34V15L32 6Z" fill="#1553CC" stroke="#0F1B33" stroke-width="2.2"/>
    <path d="M32 11.5L47 18.2V33.6C47 43.2 40.4 49.8 32 53.2C23.6 49.8 17 43.2 17 33.6V18.2L32 11.5Z" fill="#F4F7FC"/>
    <path d="M32 34L8 16L13.5 26.5L32 39.5L50.5 26.5L56 16L32 34Z" fill="#F5B800" stroke="#9C6D00" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M27 24H37L35.2 35.5H28.8L27 24Z" fill="#E02438"/>
    <circle cx="32" cy="18.5" r="2.8" fill="#00C4FF"/>
    <path d="M25 43.5H39L36.5 48H27.5L25 43.5Z" fill="#1553CC"/>
  </svg>`;

  const ICONS = {
    light: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>',
    dark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.7 13A8.9 8.9 0 0 1 11 3.3 9 9 0 1 0 20.7 13Z"/></svg>',
    mecha: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 14 3.2 6.8 6 11.6 12 16.5 18 11.6 20.8 6.8Z"/><path d="M12 5v9M8.5 18h7"/></svg>',
    lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    codex: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/><path d="m12 7 1.1 2.4 2.4 1.1-2.4 1.1L12 14l-1.1-2.4L8.5 10.5l2.4-1.1Z"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  };

  /* ---------- Persistent Progress Store ---------- */

  function readStore() {
    try {
      const raw = localStorage.getItem(EGG_KEY);
      if (!raw) return { found: [], unlocked: false };
      const data = JSON.parse(raw);
      const found = Array.isArray(data?.found)
        ? [...new Set(data.found.filter(id => CARD_MAP.has(id)))]
        : [];
      const unlocked = data?.unlocked === true || found.length >= TOTAL;
      return { found, unlocked };
    } catch (_) {
      return { found: [], unlocked: false };
    }
  }

  function writeStore(state) {
    const clean = {
      found: [...new Set(state.found.filter(id => CARD_MAP.has(id)))],
      unlocked: state.unlocked === true || state.found.length >= TOTAL,
    };
    try {
      localStorage.setItem(EGG_KEY, JSON.stringify(clean));
    } catch (_) {}
    return clean;
  }

  let store = readStore();

  function isFound(id) {
    return store.found.includes(id);
  }

  function isUnlocked() {
    return store.unlocked || store.found.length >= TOTAL;
  }

  function getCurrentTheme() {
    if (window.__AI_GUIDE_THEME__) return window.__AI_GUIDE_THEME__.get();
    return document.documentElement.dataset.theme || 'light';
  }

  function setTheme(mode, playBootFx = false) {
    if (mode === 'mecha' && !isUnlocked()) return false;
    const prev = getCurrentTheme();
    if (window.__AI_GUIDE_THEME__) {
      window.__AI_GUIDE_THEME__.set(mode, true);
    } else {
      document.documentElement.dataset.theme = mode;
      try { localStorage.setItem('ai-guide-theme', mode); } catch (_) {}
    }
    if (mode === 'mecha' && (playBootFx || prev !== 'mecha')) {
      playMechaBootFX();
    }
    syncSliderUI();
    return true;
  }

  /* ---------- RX-78-2 Launch Sequence 2.0, Live Hangar Stage & Celebration ---------- */

  const BLUEPRINT_SVG = (() => {
    let ticks = '';
    for (let deg = 0; deg < 360; deg += 5) {
      const major = deg % 30 === 0;
      const mid = deg % 15 === 0;
      const r1 = major ? 344 : mid ? 352 : 358;
      const r2 = 368;
      const rad = (deg * Math.PI) / 180;
      const x1 = (400 + r1 * Math.cos(rad)).toFixed(1);
      const y1 = (400 + r1 * Math.sin(rad)).toFixed(1);
      const x2 = (400 + r2 * Math.cos(rad)).toFixed(1);
      const y2 = (400 + r2 * Math.sin(rad)).toFixed(1);
      const stroke = major ? (deg % 90 === 0 ? 'rgba(224,36,56,0.45)' : 'rgba(21,83,204,0.36)') : 'rgba(21,83,204,0.18)';
      const sw = major ? 2 : 1;
      ticks += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"/>`;
    }
    return `<svg class="rx-blueprint-svg" viewBox="0 0 800 800" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g class="rx-ring-outer">
        <circle cx="400" cy="400" r="368" stroke="rgba(21,83,204,0.16)" stroke-width="1.2"/>
        <circle cx="400" cy="400" r="338" stroke="rgba(21,83,204,0.12)" stroke-width="1" stroke-dasharray="6 10"/>
        ${ticks}
      </g>
      <g class="rx-ring-mid">
        <circle cx="400" cy="400" r="286" stroke="rgba(21,83,204,0.22)" stroke-width="1.5" stroke-dasharray="90 36 18 24"/>
        <path d="M 400 100 A 300 300 0 0 1 659 250" stroke="rgba(21,83,204,0.36)" stroke-width="3" stroke-linecap="round"/>
        <path d="M 659 550 A 300 300 0 0 1 400 700" stroke="rgba(224,36,56,0.32)" stroke-width="3" stroke-linecap="round"/>
        <path d="M 141 550 A 300 300 0 0 1 141 250" stroke="rgba(230,166,0,0.38)" stroke-width="3" stroke-linecap="round"/>
      </g>
      <g class="rx-ring-inner">
        <circle cx="400" cy="400" r="212" stroke="rgba(0,184,255,0.2)" stroke-width="1.2" stroke-dasharray="3 9"/>
        <circle cx="400" cy="400" r="142" stroke="rgba(21,83,204,0.14)" stroke-width="1"/>
      </g>
      <line x1="20" y1="400" x2="780" y2="400" stroke="rgba(21,83,204,0.09)" stroke-width="1" stroke-dasharray="4 8"/>
      <line x1="400" y1="20" x2="400" y2="780" stroke="rgba(21,83,204,0.09)" stroke-width="1" stroke-dasharray="4 8"/>
    </svg>`;
  })();

  let mechaRuntime = null;

  function spawnTargetLockRipple(x, y) {
    if (getCurrentTheme() !== 'mecha') return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ripple = document.createElement('div');
    ripple.className = 'rx-lock-ripple';
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.innerHTML = '<span class="rx-lock-ring"></span><span class="rx-lock-brackets"></span><span class="rx-lock-core"></span>';
    document.body.append(ripple);
    setTimeout(() => ripple.remove(), 550);
  }

  function mountMechaStage() {
    if (mechaRuntime || getCurrentTheme() !== 'mecha') return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Live Hangar Background Stage
    const stage = document.createElement('div');
    stage.id = 'rx-mecha-stage';
    stage.className = 'rx-mecha-stage';
    stage.setAttribute('aria-hidden', 'true');
    stage.innerHTML = `
      <div class="rx-ambient-beam"></div>
      <div class="rx-blueprint-hub">
        <div class="rx-radar-sweep"></div>
        ${BLUEPRINT_SVG}
      </div>
      <canvas class="rx-particle-canvas"></canvas>
    `;
    document.body.prepend(stage);

    // 2. Top Tri-Color Scroll Energy Charge Bar
    const scrollBar = document.createElement('div');
    scrollBar.className = 'rx-scroll-bar';
    scrollBar.setAttribute('aria-hidden', 'true');
    scrollBar.innerHTML = '<div class="rx-scroll-fill"></div>';
    document.body.append(scrollBar);
    const scrollFill = scrollBar.firstElementChild;

    // 3. Left & Right Viewport Mechanical HUD Telemetry Rails
    const railLeft = document.createElement('div');
    railLeft.className = 'rx-hud-rail is-left';
    railLeft.setAttribute('aria-hidden', 'true');
    railLeft.innerHTML = '<span class="rx-hud-led"></span><div class="rx-hud-ticks"></div><span class="rx-hud-tag">RX-78-2 // E.F.S.F.</span>';

    const railRight = document.createElement('div');
    railRight.className = 'rx-hud-rail is-right';
    railRight.setAttribute('aria-hidden', 'true');
    railRight.innerHTML = '<span class="rx-hud-tag is-red" data-rx-alt>ALT 000%</span><div class="rx-hud-ticks"></div><span class="rx-hud-led"></span>';
    document.body.append(railLeft, railRight);

    const leftTicks = railLeft.querySelector('.rx-hud-ticks');
    const rightTicks = railRight.querySelector('.rx-hud-ticks');
    const altReadout = railRight.querySelector('[data-rx-alt]');

    // 4. Homepage Hero Internal Telemetry Strip
    let heroStrip = null;
    const heroPanel = document.querySelector('.hero-panel');
    if (heroPanel && !heroPanel.querySelector('.rx-hero-telemetry')) {
      heroStrip = document.createElement('div');
      heroStrip.className = 'rx-hero-telemetry';
      heroStrip.setAttribute('aria-hidden', 'true');
      heroStrip.innerHTML = `
        <span class="rx-tele-left">
          <span class="rx-tri-blocks"><i></i><span></span><span></span><span></span></span>
          <span>RX-78-AI // VER.KA ARMOR</span>
        </span>
        <span class="rx-tele-right">
          <span>SYS: NORMAL</span>
          <span class="rx-tele-wave"><i></i><i></i><i></i><i></i><i></i></span>
        </span>
      `;
      // Remove accidental extra <i> inside tri-blocks
      heroStrip.querySelector('.rx-tri-blocks i')?.remove();
      heroPanel.prepend(heroStrip);
    }

    // 5. Scroll-Linked Telemetry & Energy Progress Update
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const y = window.scrollY || 0;
      const pct = Math.max(0, Math.min(100, (y / maxScroll) * 100));
      scrollFill.style.width = `${pct.toFixed(1)}%`;
      const tickShift = -(y * 0.25) % 50;
      leftTicks.style.backgroundPosition = `left ${tickShift}px, left ${tickShift}px`;
      rightTicks.style.backgroundPosition = `right ${tickShift}px, right ${tickShift}px`;
      altReadout.textContent = `ALT ${String(Math.round(pct)).padStart(3, '0')}%`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // 6. Click Target-Lock Ripple
    const onPointerDown = event => {
      if (event.button !== 0) return;
      if (event.target.closest('input, textarea, select, [data-ts-track]')) return;
      spawnTargetLockRipple(event.clientX, event.clientY);
    };
    document.addEventListener('pointerdown', onPointerDown, { passive: true });

    // 7. 60fps Minovsky Particle & Telemetry Streak Canvas with Mouse Parallax
    const canvas = stage.querySelector('.rx-particle-canvas');
    const ctx = canvas.getContext('2d');
    const blueprintHub = stage.querySelector('.rx-blueprint-hub');
    let rafId = 0;
    let width = 0;
    let height = 0;
    let mx = 0;
    let my = 0;
    let pmx = 0;
    let pmy = 0;

    const palette = [
      'rgba(21, 83, 204, 0.55)',
      'rgba(0, 184, 255, 0.6)',
      'rgba(224, 36, 56, 0.45)',
      'rgba(230, 166, 0, 0.55)',
    ];

    const particles = Array.from({ length: 42 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vy: 0.00018 + Math.random() * 0.00034,
      vx: (Math.random() - 0.5) * 0.00012,
      r: 1.4 + Math.random() * 2.4,
      phase: Math.random() * Math.PI * 2,
      color: palette[Math.floor(Math.random() * palette.length)],
      diamond: Math.random() > 0.45,
    }));

    const streaks = Array.from({ length: 5 }, () => ({
      x: Math.random(),
      y: Math.random(),
      len: 70 + Math.random() * 110,
      speed: 0.0014 + Math.random() * 0.0018,
      color: Math.random() > 0.35 ? 'rgba(0, 184, 255, 0.24)' : 'rgba(224, 36, 56, 0.18)',
    }));

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    const onMouseMove = event => {
      mx = (event.clientX / Math.max(1, width) - 0.5) * 2;
      my = (event.clientY / Math.max(1, height) - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const renderFrame = now => {
      if (document.hidden) {
        rafId = requestAnimationFrame(renderFrame);
        return;
      }
      ctx.clearRect(0, 0, width, height);

      pmx += (mx - pmx) * 0.04;
      pmy += (my - pmy) * 0.04;
      if (!reduced && blueprintHub) {
        blueprintHub.style.transform = `translate(calc(-50% + ${(pmx * -14).toFixed(1)}px), calc(-50% + ${(pmy * -10).toFixed(1)}px))`;
      }

      // Delicate diagonal energy streaks
      ctx.lineWidth = 1.25;
      for (const s of streaks) {
        if (!reduced) {
          s.x += s.speed;
          s.y -= s.speed * 0.42;
          if (s.x > 1.2 || s.y < -0.2) {
            s.x = -0.15;
            s.y = 0.25 + Math.random() * 0.85;
          }
        }
        const sx = s.x * width;
        const sy = s.y * height;
        const grad = ctx.createLinearGradient(sx, sy, sx - s.len, sy + s.len * 0.42);
        grad.addColorStop(0, s.color);
        grad.addColorStop(1, 'rgba(0, 184, 255, 0)');
        ctx.strokeStyle = grad;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx - s.len, sy + s.len * 0.42);
        ctx.stroke();
      }

      // Luminous Minovsky micro-particles
      for (const p of particles) {
        if (!reduced) {
          p.y -= p.vy;
          p.x += p.vx + Math.sin(now * 0.0008 + p.phase) * 0.00008;
          if (p.y < -0.05) { p.y = 1.05; p.x = Math.random(); }
          if (p.x < -0.05) p.x = 1.05;
          if (p.x > 1.05) p.x = -0.05;
        }
        const px = p.x * width + pmx * 16;
        const py = p.y * height + pmy * 12;
        const pulse = 0.65 + 0.35 * Math.sin(now * 0.0022 + p.phase);
        ctx.save();
        ctx.globalAlpha = pulse;
        ctx.fillStyle = p.color;
        if (p.diamond) {
          ctx.translate(px, py);
          ctx.rotate(Math.PI / 4);
          ctx.fillRect(-p.r, -p.r, p.r * 2, p.r * 2);
        } else {
          ctx.beginPath();
          ctx.arc(px, py, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (!reduced) rafId = requestAnimationFrame(renderFrame);
    };
    rafId = requestAnimationFrame(renderFrame);

    mechaRuntime = {
      destroy() {
        cancelAnimationFrame(rafId);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', resizeCanvas);
        window.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('pointerdown', onPointerDown);
        stage.remove();
        scrollBar.remove();
        railLeft.remove();
        railRight.remove();
        heroStrip?.remove();
        mechaRuntime = null;
      },
    };
  }

  function syncMechaStage() {
    if (getCurrentTheme() === 'mecha') mountMechaStage();
    else if (mechaRuntime) mechaRuntime.destroy();
  }

  function playMechaBootFX() {
    document.querySelectorAll('.mecha-boot-overlay').forEach(el => el.remove());
    const overlay = document.createElement('div');
    overlay.className = 'mecha-boot-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = `
      <div class="rx-shutter is-left"></div>
      <div class="rx-shutter is-right"></div>
      <div class="mecha-boot-scan"></div>
      <div class="mecha-boot-frame">
        <span class="mecha-boot-corner tl"></span>
        <span class="mecha-boot-corner tr"></span>
        <span class="mecha-boot-corner bl"></span>
        <span class="mecha-boot-corner br"></span>
        <div class="mecha-boot-crest">${RX78_CREST_SVG}</div>
        <div class="mecha-boot-code">E.F.S.F. // RX-78-2 VER.KA</div>
        <div class="mecha-boot-title">GUNDAM ARMOR ONLINE</div>
        <div class="mecha-boot-bar"><span></span></div>
      </div>
    `;
    document.body.append(overlay);
    setTimeout(() => overlay.remove(), 1560);
  }

  function promoteTopLayer(el) {
    if (!el || typeof el.showPopover !== 'function') return;
    try { el.hidePopover(); } catch (_) {}
    try { el.showPopover(); } catch (_) {}
  }

  function burstCelebrationParticles(originX, originY, intense = false) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = document.createElement('canvas');
    canvas.className = 'ke-confetti-canvas';
    canvas.setAttribute('popover', 'manual');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    document.body.append(canvas);
    promoteTopLayer(canvas);

    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    const colors = intense
      ? ['#1553cc', '#e02438', '#ffd000', '#00c4ff', '#ffffff']
      : (EDITION === 'cocreate' ? ['#e5c06f', '#1e3a7b', '#fde68a', '#ffffff'] : ['#4840d4', '#22d3ee', '#a855f7', '#facc15']);

    const count = intense ? 85 : 28;
    const particles = Array.from({ length: count }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = (intense ? 4.5 : 2.6) + Math.random() * (intense ? 7.5 : 4.2);
      return {
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (intense ? 3.5 : 2),
        size: (intense ? 4 : 3) + Math.random() * 4,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.24,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        shape: Math.random() > 0.45 ? 'rect' : 'diamond',
      };
    });

    const start = performance.now();
    const duration = intense ? 1750 : 880;

    function frame(now) {
      const elapsed = now - start;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      let alive = false;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.16;
        p.vx *= 0.986;
        p.rot += p.vrot;
        p.alpha = Math.max(0, 1 - elapsed / duration);
        if (p.alpha <= 0) continue;
        alive = true;
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.shape === 'diamond') {
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.lineTo(p.size * 0.7, 0);
          ctx.lineTo(0, p.size);
          ctx.lineTo(-p.size * 0.7, 0);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        }
        ctx.restore();
      }
      if (alive && elapsed < duration) requestAnimationFrame(frame);
      else canvas.remove();
    }
    requestAnimationFrame(frame);
  }

  /* ---------- Minecraft-Style Top-Center Achievement Toast ---------- */

  let toastHost = null;

  function ensureToastHost() {
    if (!toastHost) {
      toastHost = document.createElement('div');
      toastHost.className = 'mc-toast-host';
      toastHost.setAttribute('popover', 'manual');
      toastHost.setAttribute('aria-live', 'polite');
      document.body.append(toastHost);
    }
    promoteTopLayer(toastHost);
    return toastHost;
  }

  function showAchievementToast({ eyebrow, title, sub, kind = 'normal', count, onAction, actionLabel }) {
    const host = ensureToastHost();
    const pct = Math.min(100, Math.round((count / TOTAL) * 100));

    const el = document.createElement('div');
    el.className = 'mc-toast' + (kind === 'final' ? ' is-final' : kind === 'milestone' ? ' is-milestone' : '');
    el.setAttribute('role', 'status');

    const badgeHtml = kind === 'final'
      ? RX78_CREST_SVG
      : `<img src="${EGG_ICON}" alt="" width="36" height="36">`;

    el.innerHTML = `
      <div class="mc-toast-badge">${badgeHtml}</div>
      <div class="mc-toast-copy">
        <div class="mc-toast-eyebrow"></div>
        <div class="mc-toast-title"></div>
        ${sub ? '<div class="mc-toast-sub"></div>' : ''}
      </div>
      ${actionLabel
        ? `<button type="button" class="mc-toast-cta"></button>`
        : `<button type="button" class="mc-toast-close" aria-label="关闭提示">${ICONS.close}</button>`}
      <div class="mc-toast-bar"><span style="width: ${pct}%"></span></div>
    `;

    el.querySelector('.mc-toast-eyebrow').textContent = eyebrow;
    el.querySelector('.mc-toast-title').textContent = title;
    if (sub) el.querySelector('.mc-toast-sub').textContent = sub;

    let timer = null;
    const dismiss = () => {
      clearTimeout(timer);
      el.classList.remove('is-visible');
      setTimeout(() => el.remove(), 340);
    };

    if (actionLabel) {
      const cta = el.querySelector('.mc-toast-cta');
      cta.textContent = actionLabel;
      cta.addEventListener('click', () => {
        dismiss();
        if (onAction) onAction();
      });
    } else {
      el.querySelector('.mc-toast-close').addEventListener('click', dismiss);
    }

    host.append(el);
    requestAnimationFrame(() => el.classList.add('is-visible'));

    const holdMs = 3000;
    const arm = () => {
      clearTimeout(timer);
      timer = setTimeout(dismiss, holdMs);
    };
    el.addEventListener('mouseenter', () => clearTimeout(timer));
    el.addEventListener('mouseleave', arm);
    arm();
  }

  /* ---------- Knowledge Card Modal & 30-Card Codex Modal ---------- */

  let cardDialog = null;
  let codexDialog = null;

  function ensureCardDialog() {
    if (cardDialog) return cardDialog;
    cardDialog = document.createElement('dialog');
    cardDialog.className = 'ke-dialog ke-card-dialog';
    cardDialog.setAttribute('aria-labelledby', 'ke-card-title');
    cardDialog.innerHTML = `
      <div class="ke-card-ribbon"></div>
      <div class="ke-card-top">
        <div class="ke-card-badges">
          <span class="ke-num-badge" data-ke-no></span>
          <span class="ke-era-badge" data-ke-era></span>
        </div>
        <button type="button" class="ke-close-btn" data-ke-close aria-label="关闭知识卡片">${ICONS.close}</button>
      </div>
      <div class="ke-card-body">
        <div class="ke-speaker">
          <img class="ke-speaker-avatar" data-ke-avatar src="" alt="" width="56" height="56">
          <div class="ke-speaker-meta">
            <div class="ke-speaker-row">
              <strong class="ke-speaker-name" data-ke-speaker></strong>
              <span class="ke-speaker-role" data-ke-role></span>
            </div>
            <div class="ke-speaker-sub" data-ke-sub></div>
          </div>
        </div>
        <h3 id="ke-card-title" class="ke-fact-title" data-ke-title></h3>
        <p class="ke-fact-text" data-ke-text></p>
        <div class="ke-progress-box" data-ke-progbox>
          <div class="ke-progress-top">
            <span data-ke-proglabel></span>
            <strong data-ke-progcount></strong>
          </div>
          <div class="ke-progress-rail"><span data-ke-progbar style="width:0%"></span></div>
        </div>
      </div>
      <div class="ke-card-foot">
        <button type="button" class="ke-btn ke-btn-secondary" data-ke-open-codex>知识图鉴</button>
        <div class="ke-card-foot-right">
          <button type="button" class="ke-btn ke-btn-mecha" data-ke-equip hidden>立即换装 RX-78 →</button>
          <button type="button" class="ke-btn ke-btn-primary" data-ke-ok>收下知识</button>
        </div>
      </div>
    `;
    document.body.append(cardDialog);

    const close = () => cardDialog.close();
    cardDialog.querySelector('[data-ke-close]').addEventListener('click', close);
    cardDialog.querySelector('[data-ke-ok]').addEventListener('click', close);
    cardDialog.addEventListener('click', event => {
      if (event.target === cardDialog) close();
    });
    cardDialog.querySelector('[data-ke-open-codex]').addEventListener('click', () => {
      close();
      openCodexModal();
    });
    cardDialog.querySelector('[data-ke-equip]').addEventListener('click', () => {
      close();
      setTheme('mecha', true);
    });
    return cardDialog;
  }

  function openKnowledgeCard(card, justUnlockedAll = false) {
    const dlg = ensureCardDialog();
    const count = store.found.length;
    const unlocked = isUnlocked();
    const pct = Math.round((count / TOTAL) * 100);

    dlg.querySelector('.ke-card-ribbon').classList.toggle('is-complete', unlocked);
    dlg.querySelector('[data-ke-no]').textContent = `NO.${String(card.no).padStart(2, '0')} / ${TOTAL}`;
    dlg.querySelector('[data-ke-era]').textContent = `${card.era} · ${card.year}`;

    const avatar = dlg.querySelector('[data-ke-avatar]');
    avatar.src = card.avatar;
    avatar.alt = `${card.speaker}的头像`;
    dlg.querySelector('[data-ke-speaker]').textContent = card.speaker;
    dlg.querySelector('[data-ke-role]').textContent = card.role;
    dlg.querySelector('[data-ke-sub]').textContent = EDITION === 'cocreate'
      ? '共创知识彩蛋 · 已永久收录至你的图鉴'
      : '站主藏匿的 AI 历史彩蛋 · 已永久收录至图鉴';

    dlg.querySelector('[data-ke-title]').textContent = card.title;

    const textEl = dlg.querySelector('[data-ke-text]');
    textEl.replaceChildren();
    if (EDITION === 'cocreate') {
      const lead = document.createElement('span');
      lead.className = 'ke-lead';
      lead.textContent = `我是${card.speaker}，`;
      textEl.append(lead, document.createTextNode(card.text));
    } else {
      textEl.textContent = card.text;
    }

    const progBox = dlg.querySelector('[data-ke-progbox]');
    progBox.classList.toggle('is-unlocked', unlocked);
    dlg.querySelector('[data-ke-proglabel]').textContent = unlocked
      ? '🏆 全部 30 张知识彩蛋已集齐！RX-78 机甲主题已解锁'
      : `再发现 ${TOTAL - count} 个隐藏彩蛋，解锁 RX-78 机甲主题`;
    dlg.querySelector('[data-ke-progcount]').textContent = `${count} / ${TOTAL}`;
    dlg.querySelector('[data-ke-progbar]').style.width = `${pct}%`;

    const equipBtn = dlg.querySelector('[data-ke-equip]');
    const okBtn = dlg.querySelector('[data-ke-ok]');
    const showEquip = unlocked && (justUnlockedAll || getCurrentTheme() !== 'mecha');
    equipBtn.hidden = !showEquip;
    okBtn.textContent = showEquip ? '稍后换装' : '收下知识';
    okBtn.className = showEquip ? 'ke-btn ke-btn-secondary' : 'ke-btn ke-btn-primary';

    if (!dlg.open) dlg.showModal();
    if (toastHost && toastHost.children.length) promoteTopLayer(toastHost);
  }

  function ensureCodexDialog() {
    if (codexDialog) return codexDialog;
    codexDialog = document.createElement('dialog');
    codexDialog.className = 'ke-dialog ke-codex-dialog';
    codexDialog.setAttribute('aria-labelledby', 'ke-codex-title');
    codexDialog.innerHTML = `
      <div class="ke-card-ribbon"></div>
      <div class="ke-codex-head">
        <div>
          <h2 id="ke-codex-title">AI 知识彩蛋图鉴</h2>
          <p data-codex-subtitle></p>
        </div>
        <button type="button" class="ke-close-btn" data-codex-close aria-label="关闭图鉴">${ICONS.close}</button>
      </div>
      <div class="ke-codex-body">
        <div class="ke-progress-box" data-codex-progbox>
          <div class="ke-progress-top">
            <span data-codex-proglabel></span>
            <strong data-codex-progcount></strong>
          </div>
          <div class="ke-progress-rail"><span data-codex-progbar style="width:0%"></span></div>
        </div>
        <div class="ke-codex-grid" data-codex-grid></div>
        <p class="ke-codex-tip">未发现的彩蛋会随机藏匿在全站各个页面的角落，逛逛首页、教程页、求教程页或答疑页即可偶遇它们。</p>
      </div>
      <div class="ke-card-foot">
        <button type="button" class="ke-btn ke-btn-mecha" data-codex-equip hidden>切换至 RX-78 机甲主题 →</button>
        <div class="ke-card-foot-right">
          <button type="button" class="ke-btn ke-btn-secondary" data-codex-done>关闭图鉴</button>
        </div>
      </div>
    `;
    document.body.append(codexDialog);

    const close = () => codexDialog.close();
    codexDialog.querySelector('[data-codex-close]').addEventListener('click', close);
    codexDialog.querySelector('[data-codex-done]').addEventListener('click', close);
    codexDialog.addEventListener('click', event => {
      if (event.target === codexDialog) close();
    });
    codexDialog.querySelector('[data-codex-equip]').addEventListener('click', () => {
      close();
      setTheme('mecha', true);
    });
    return codexDialog;
  }

  function openCodexModal() {
    const dlg = ensureCodexDialog();
    const count = store.found.length;
    const unlocked = isUnlocked();
    const pct = Math.round((count / TOTAL) * 100);

    dlg.querySelector('.ke-card-ribbon').classList.toggle('is-complete', unlocked);
    dlg.querySelector('[data-codex-subtitle]').textContent = EDITION === 'cocreate'
      ? '由 29 位共创伙伴与站主共同讲述的 30 段 AI 历史与冷知识'
      : '散落在全站角落的 30 段 AI 历史与趣闻，集齐解锁隐藏机甲皮肤';

    const progBox = dlg.querySelector('[data-codex-progbox]');
    progBox.classList.toggle('is-unlocked', unlocked);
    dlg.querySelector('[data-codex-proglabel]').textContent = unlocked
      ? '🏆 全图鉴收集达成 · 可随时在顶部主题滑块切换到 RX-78 机甲主题'
      : `收集进度：还差 ${TOTAL - count} 个知识彩蛋即可解锁 RX-78 机甲主题`;
    dlg.querySelector('[data-codex-progcount]').textContent = `${count} / ${TOTAL}`;
    dlg.querySelector('[data-codex-progbar]').style.width = `${pct}%`;

    const grid = dlg.querySelector('[data-codex-grid]');
    const frag = document.createDocumentFragment();
    for (const card of CARDS) {
      const found = isFound(card.id);
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'ke-codex-tile' + (found ? '' : ' is-locked');
      tile.disabled = !found;

      if (found) {
        tile.innerHTML = `
          <img class="ke-codex-thumb" src="${card.avatar}" alt="" width="38" height="38" loading="lazy">
          <div class="ke-codex-tile-info">
            <div class="ke-codex-tile-no">NO.${String(card.no).padStart(2, '0')} · ${card.year}</div>
            <div class="ke-codex-tile-title"></div>
            <div class="ke-codex-tile-sub"></div>
          </div>
        `;
        tile.querySelector('.ke-codex-tile-title').textContent = card.title;
        tile.querySelector('.ke-codex-tile-sub').textContent = EDITION === 'cocreate' ? `共创 · ${card.speaker}` : card.era;
        tile.addEventListener('click', () => {
          dlg.close();
          openKnowledgeCard(card, false);
        });
      } else {
        tile.innerHTML = `
          <div class="ke-codex-thumb" aria-hidden="true">?</div>
          <div class="ke-codex-tile-info">
            <div class="ke-codex-tile-no">NO.${String(card.no).padStart(2, '0')}</div>
            <div class="ke-codex-tile-title">尚未发现的彩蛋</div>
            <div class="ke-codex-tile-sub"></div>
          </div>
        `;
        tile.querySelector('.ke-codex-tile-sub').textContent = `${card.era} · 等待探索`;
      }
      frag.append(tile);
    }
    grid.replaceChildren(frag);

    const equipBtn = dlg.querySelector('[data-codex-equip]');
    equipBtn.hidden = !(unlocked && getCurrentTheme() !== 'mecha');

    if (!dlg.open) dlg.showModal();
  }

  /* ---------- 3-Stop Starfield Theme Slider Popover (Image 2 Style) ---------- */

  let sliderPop = null;
  let sliderAnchor = null;
  let sliderLockTimer = null;

  const MODES = ['light', 'dark', 'mecha'];

  function modeToStopIndex(mode) {
    if (mode === 'mecha' && isUnlocked()) return 2;
    return mode === 'dark' ? 1 : 0;
  }

  function ensureSliderPopover() {
    if (sliderPop) return sliderPop;
    sliderPop = document.createElement('div');
    sliderPop.className = 'theme-slider-pop';
    sliderPop.setAttribute('role', 'dialog');
    sliderPop.setAttribute('aria-label', '切换外观主题');
    sliderPop.innerHTML = `
      <div class="ts-head">
        <div class="ts-mode-icon" data-ts-icon></div>
        <div class="ts-title-col">
          <div class="ts-tier-name" data-ts-name>晴昼</div>
          <div><button type="button" class="ts-tier-sub" data-ts-sub></button></div>
        </div>
        <button type="button" class="ts-codex-btn" data-ts-codex title="查看 AI 知识彩蛋图鉴" aria-label="查看 AI 知识彩蛋图鉴">
          ${ICONS.codex}
          <span class="ts-codex-pill" data-ts-count>0/30</span>
        </button>
      </div>

      <div class="ts-track" data-ts-track role="slider" tabindex="0" aria-label="外观主题档位" aria-valuemin="0" aria-valuemax="2" aria-valuenow="0">
        <div class="ts-fill" data-ts-fill data-mode="light"></div>
        <div class="ts-lock-zone" data-ts-lock-zone>${ICONS.lock}</div>
        <div class="ts-thumb" data-ts-thumb></div>
      </div>

      <div class="ts-stops">
        <button type="button" class="ts-stop-btn" data-ts-stop="0">☀ 白天</button>
        <button type="button" class="ts-stop-btn" data-ts-stop="1">☾ 黑夜</button>
        <button type="button" class="ts-stop-btn" data-ts-stop="2" data-ts-stop-mecha>🔒 机甲</button>
      </div>

      <div class="ts-lock-msg" data-ts-lock-msg hidden></div>
    `;
    document.body.append(sliderPop);

    const track = sliderPop.querySelector('[data-ts-track]');
    const fill = sliderPop.querySelector('[data-ts-fill]');
    const thumb = sliderPop.querySelector('[data-ts-thumb]');

    function showLockedFeedback() {
      const remaining = Math.max(0, TOTAL - store.found.length);
      const msg = sliderPop.querySelector('[data-ts-lock-msg]');
      msg.hidden = false;
      msg.innerHTML = `机甲主题尚未解锁，还差 <strong>${remaining}</strong> 个知识彩蛋（当前 ${store.found.length}/${TOTAL}）`;
      track.classList.remove('is-shaking');
      void track.offsetWidth;
      track.classList.add('is-shaking');
      clearTimeout(sliderLockTimer);
      sliderLockTimer = setTimeout(() => { msg.hidden = true; }, 3800);
    }

    function applyStop(idx) {
      if (idx === 2 && !isUnlocked()) {
        showLockedFeedback();
        syncSliderUI();
        return;
      }
      sliderPop.querySelector('[data-ts-lock-msg]').hidden = true;
      setTheme(MODES[idx], idx === 2);
    }

    function setVisualRatio(ratio, visualMode) {
      const rect = track.getBoundingClientRect();
      const trackW = rect.width || 268;
      const thumbSize = 34;
      const pad = 3;
      const maxLeft = Math.max(1, trackW - thumbSize - pad * 2);
      const leftPx = pad + maxLeft * Math.max(0, Math.min(1, ratio));
      thumb.style.left = `${leftPx}px`;
      fill.style.width = `${Math.min(trackW, leftPx + thumbSize + 2)}px`;
      if (visualMode) fill.dataset.mode = visualMode;
    }

    // Pointer Drag + Tap on Track
    let dragging = false;
    let activePointer = null;

    function ratioFromClientX(clientX) {
      const rect = track.getBoundingClientRect();
      const pad = 20;
      return Math.max(0, Math.min(1, (clientX - rect.left - pad) / Math.max(1, rect.width - pad * 2)));
    }

    function stopIndexFromRatio(r) {
      if (r < 0.34) return 0;
      if (r < 0.72) return 1;
      return 2;
    }

    track.addEventListener('pointerdown', event => {
      dragging = true;
      activePointer = event.pointerId;
      track.classList.add('is-dragging');
      track.setPointerCapture(event.pointerId);
      const r = ratioFromClientX(event.clientX);
      const clampedR = !isUnlocked() && r > 0.68 ? 0.68 + (r - 0.68) * 0.18 : r;
      const previewIdx = stopIndexFromRatio(r);
      setVisualRatio(clampedR, previewIdx === 2 && isUnlocked() ? 'mecha' : (previewIdx >= 1 ? 'dark' : 'light'));
    });

    track.addEventListener('pointermove', event => {
      if (!dragging || event.pointerId !== activePointer) return;
      const r = ratioFromClientX(event.clientX);
      const clampedR = !isUnlocked() && r > 0.68 ? 0.68 + (r - 0.68) * 0.18 : r;
      const previewIdx = stopIndexFromRatio(r);
      setVisualRatio(clampedR, previewIdx === 2 && isUnlocked() ? 'mecha' : (previewIdx >= 1 ? 'dark' : 'light'));
    });

    function finishDrag(event) {
      if (!dragging || event.pointerId !== activePointer) return;
      dragging = false;
      track.classList.remove('is-dragging');
      try { track.releasePointerCapture(event.pointerId); } catch (_) {}
      const r = ratioFromClientX(event.clientX);
      applyStop(stopIndexFromRatio(r));
    }
    track.addEventListener('pointerup', finishDrag);
    track.addEventListener('pointercancel', finishDrag);

    track.addEventListener('keydown', event => {
      const cur = modeToStopIndex(getCurrentTheme());
      if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
        event.preventDefault();
        applyStop(Math.min(2, cur + 1));
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
        event.preventDefault();
        applyStop(Math.max(0, cur - 1));
      }
    });

    sliderPop.querySelectorAll('[data-ts-stop]').forEach(btn => {
      btn.addEventListener('click', () => applyStop(Number(btn.dataset.tsStop)));
    });

    sliderPop.querySelector('[data-ts-codex]').addEventListener('click', () => {
      closeSliderPopover();
      openCodexModal();
    });

    sliderPop.querySelector('[data-ts-sub]').addEventListener('click', () => {
      closeSliderPopover();
      openCodexModal();
    });

    sliderPop._setVisualRatio = setVisualRatio;
    return sliderPop;
  }

  function syncSliderUI() {
    if (!sliderPop) return;
    const mode = getCurrentTheme();
    const unlocked = isUnlocked();
    const count = store.found.length;
    const stopIdx = modeToStopIndex(mode);

    const iconEl = sliderPop.querySelector('[data-ts-icon]');
    const nameEl = sliderPop.querySelector('[data-ts-name]');
    const subEl = sliderPop.querySelector('[data-ts-sub]');
    const countEl = sliderPop.querySelector('[data-ts-count]');
    const lockZone = sliderPop.querySelector('[data-ts-lock-zone]');
    const mechaBtn = sliderPop.querySelector('[data-ts-stop-mecha]');
    const track = sliderPop.querySelector('[data-ts-track]');

    countEl.textContent = `${count}/${TOTAL}`;
    lockZone.hidden = unlocked;

    if (mode === 'mecha' && unlocked) {
      iconEl.innerHTML = ICONS.mecha;
      nameEl.dataset.mode = 'mecha';
      nameEl.textContent = 'RX-78 机甲';
      subEl.textContent = '元祖高达涂装 · 查看图鉴 ›';
    } else if (mode === 'dark') {
      iconEl.innerHTML = ICONS.dark;
      nameEl.dataset.mode = 'dark';
      nameEl.textContent = '星夜';
      subEl.textContent = unlocked
        ? '深邃夜间模式 · RX-78 已解锁 ›'
        : `已收集 ${count}/${TOTAL} 彩蛋 · 查看图鉴 ›`;
    } else {
      iconEl.innerHTML = ICONS.light;
      nameEl.dataset.mode = 'light';
      nameEl.textContent = '晴昼';
      subEl.textContent = unlocked
        ? '明亮日间模式 · RX-78 已解锁 ›'
        : `已收集 ${count}/${TOTAL} 彩蛋 · 查看图鉴 ›`;
    }

    mechaBtn.textContent = unlocked ? '⚡ RX-78' : '🔒 机甲';
    mechaBtn.classList.toggle('is-locked', !unlocked);

    sliderPop.querySelectorAll('[data-ts-stop]').forEach(btn => {
      btn.classList.toggle('is-active', Number(btn.dataset.tsStop) === stopIdx);
    });

    track.setAttribute('aria-valuenow', String(stopIdx));
    track.setAttribute('aria-valuetext', mode === 'mecha' ? 'RX-78 机甲主题' : mode === 'dark' ? '黑夜模式' : '白天模式');

    const ratio = stopIdx === 0 ? 0 : stopIdx === 1 ? 0.5 : 1;
    if (sliderPop._setVisualRatio) {
      sliderPop._setVisualRatio(ratio, mode);
    }
  }

  function positionSliderPopover() {
    if (!sliderPop || !sliderAnchor) return;
    const rect = sliderAnchor.getBoundingClientRect();
    const popW = Math.min(326, window.innerWidth - 24);
    const desiredLeft = rect.right - popW;
    const clampedLeft = Math.max(12, Math.min(window.innerWidth - popW - 12, desiredLeft));
    const top = Math.min(window.innerHeight - 210, rect.bottom + 10);
    sliderPop.style.left = `${Math.round(clampedLeft)}px`;
    sliderPop.style.top = `${Math.max(12, Math.round(top))}px`;
  }

  function openSliderPopover(anchor) {
    ensureSliderPopover();
    sliderAnchor = anchor;
    sliderPop.querySelector('[data-ts-lock-msg]').hidden = true;
    positionSliderPopover();
    sliderPop.classList.add('is-open');
    anchor.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => syncSliderUI());
  }

  function closeSliderPopover() {
    if (!sliderPop || !sliderPop.classList.contains('is-open')) return;
    sliderPop.classList.remove('is-open');
    sliderAnchor?.setAttribute('aria-expanded', 'false');
  }

  function bindThemeToggleButtons() {
    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      if (btn.dataset.sliderBound === '1') return;
      btn.dataset.sliderBound = '1';
      btn.addEventListener('click', event => {
        event.stopPropagation();
        const isOpen = sliderPop && sliderPop.classList.contains('is-open') && sliderAnchor === btn;
        if (isOpen) closeSliderPopover();
        else openSliderPopover(btn);
      });
    });

    document.addEventListener('click', event => {
      if (!sliderPop || !sliderPop.classList.contains('is-open')) return;
      if (sliderPop.contains(event.target) || event.target.closest('[data-theme-toggle]')) return;
      closeSliderPopover();
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && sliderPop && sliderPop.classList.contains('is-open')) {
        closeSliderPopover();
        sliderAnchor?.focus({ preventScroll: true });
      }
    });

    window.addEventListener('resize', () => {
      if (sliderPop?.classList.contains('is-open')) {
        positionSliderPopover();
        syncSliderUI();
      }
    });

    document.addEventListener('guide:theme-change', () => {
      syncSliderUI();
      syncMechaStage();
    });
  }

  /* ---------- Hidden Easter Egg Dynamic Roaming Spawner ---------- */

  const ANCHOR_RULES = [
    { sel: '.hero-panel', poses: ['pose-tr', 'pose-br', 'pose-bl'] },
    { sel: '.requests-hero', poses: ['pose-tl'] },
    { sel: '.request-card', poses: ['pose-tr', 'pose-br'] },
    { sel: '.tutorial-intro', poses: ['pose-tr'] },
    { sel: '.step-content', poses: ['pose-tr', 'pose-br'] },
    { sel: '.route-choices', poses: ['pose-tr', 'pose-br'] },
    { sel: '.guide-sidebar', poses: ['pose-bl', 'pose-br'] },
    { sel: '.support-intro', poses: ['pose-tr'] },
    { sel: '.support-teaser', poses: ['pose-tr', 'pose-br'] },
    { sel: '.stories-heading', poses: ['pose-tl', 'pose-tr'] },
    { sel: '.section-intro', poses: ['pose-tr'] },
    { sel: '.group-card', poses: ['pose-tr', 'pose-br'] },
    { sel: '.about-card', poses: ['pose-tr', 'pose-br'] },
    { sel: '.next-chapter', poses: ['pose-tr', 'pose-br'] },
    { sel: '.help-section', poses: ['pose-tr', 'pose-br'] },
    { sel: '.article-block', poses: ['pose-tr', 'pose-br'] },
    { sel: '.tool-row', poses: ['pose-tr', 'pose-br'] },
    { sel: '.evidence-bottom', poses: ['pose-tr', 'pose-br'] },
    { sel: '.template-panel', poses: ['pose-tr', 'pose-br'] },
    { sel: '.faq-list', poses: ['pose-tr', 'pose-br'] },
  ];

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function findSafeAnchors() {
    const seen = new Set();
    const candidates = [];
    for (const rule of ANCHOR_RULES) {
      document.querySelectorAll(rule.sel).forEach(el => {
        if (seen.has(el)) return;
        seen.add(el);
        if (el.hidden || el.offsetParent === null) return;
        if (el.querySelector('[data-peek]')) return; // Never collide with original mystery peek buddy!
        const rect = el.getBoundingClientRect();
        if (rect.width < 220 || rect.height < 42) return;
        const style = getComputedStyle(el);
        if (style.overflow === 'hidden' || style.overflowX === 'hidden' || style.overflowY === 'hidden') return;
        candidates.push({ el, poses: rule.poses });
      });
    }
    return candidates;
  }

  function collectEgg(card, buttonEl) {
    if (isFound(card.id)) return; // Strictly once-only!

    const rect = buttonEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    store = writeStore({
      found: [...store.found, card.id],
      unlocked: store.unlocked || (store.found.length + 1 >= TOTAL),
    });

    const count = store.found.length;
    const justUnlockedAll = count === TOTAL;

    buttonEl.classList.add('is-collected');
    setTimeout(() => buttonEl.remove(), 360);

    if (window.__AI_GUIDE_THEME__) window.__AI_GUIDE_THEME__.refreshButtons();
    syncSliderUI();

    openKnowledgeCard(card, justUnlockedAll);
    burstCelebrationParticles(cx, cy, false);

    if (justUnlockedAll) {
      burstCelebrationParticles(window.innerWidth / 2, 70, true);
      showAchievementToast({
        eyebrow: `🏆 终极成就解锁 · ${TOTAL} / ${TOTAL} 全收集`,
        title: '元祖高达 RX-78 机甲主题已解锁！',
        sub: '点击右侧按钮或顶部主题滑块第 3 档立即换装',
        kind: 'final',
        count,
        actionLabel: '立即换装 →',
        onAction: () => {
          cardDialog?.close();
          setTheme('mecha', true);
        },
      });
    } else if (count === 10 || count === 20) {
      showAchievementToast({
        eyebrow: `★ 阶段成就达成 · 进度 ${count} / ${TOTAL}`,
        title: EDITION === 'cocreate' ? `${card.speaker} · ${card.title}` : card.title,
        sub: `距离解锁 RX-78 机甲主题还差 ${TOTAL - count} 个知识彩蛋`,
        kind: 'milestone',
        count,
      });
    } else {
      showAchievementToast({
        eyebrow: `✦ 知识彩蛋已发现 · 进度 ${count} / ${TOTAL}`,
        title: EDITION === 'cocreate' ? `${card.speaker} · ${card.title}` : card.title,
        sub: `已永久收录至知识图鉴（剩余 ${TOTAL - count} 个待探索）`,
        kind: 'normal',
        count,
      });
    }
  }

  function clearSpawnedEggs() {
    document.querySelectorAll('.ke-spot').forEach(el => el.remove());
  }

  function spawnPageEggs() {
    clearSpawnedEggs();
    const remaining = CARDS.filter(c => !isFound(c.id));
    if (remaining.length === 0) return;

    const anchors = shuffle(findSafeAnchors());
    if (!anchors.length) return;

    const desiredCount = Math.min(remaining.length, anchors.length, remaining.length <= 3 ? remaining.length : 3);
    const chosenEggs = shuffle(remaining).slice(0, desiredCount);

    chosenEggs.forEach((card, idx) => {
      const { el: anchor, poses } = anchors[idx];
      if (getComputedStyle(anchor).position === 'static') {
        anchor.classList.add('ke-anchor');
      }
      const pose = poses[(idx + Math.floor(Math.random() * poses.length)) % poses.length];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `ke-spot ${pose}`;
      btn.dataset.eggId = card.id;
      btn.dataset.edition = EDITION;
      btn.style.setProperty('--ke-delay', `${(idx * 1.9).toFixed(1)}s`);
      btn.setAttribute('aria-label', '发现一枚隐藏的 AI 知识彩蛋，点击查看');
      btn.title = '这里藏着一枚 AI 知识彩蛋，点点看！';
      btn.innerHTML = `<img src="${EGG_ICON}" alt="" width="44" height="50" decoding="async">`;
      btn.addEventListener('click', event => {
        event.stopPropagation();
        collectEgg(card, btn);
      });
      anchor.append(btn);
    });
  }

  /* ---------- Cross-Tab Storage Sync & Owner Dev Helper ---------- */

  window.addEventListener('storage', event => {
    if (event.key === EGG_KEY || event.key === null) {
      store = readStore();
      document.querySelectorAll('.ke-spot').forEach(el => {
        if (isFound(el.dataset.eggId)) el.remove();
      });
      syncSliderUI();
    }
  });

  const localPreview = ['127.0.0.1', 'localhost'].includes(location.hostname);
  if (localPreview) {
    window.AI_GUIDE_EGGS = {
      edition: EDITION,
      status: () => ({
        edition: EDITION,
        foundCount: store.found.length,
        total: TOTAL,
        unlocked: isUnlocked(),
        theme: getCurrentTheme(),
      }),
      openCodex: () => openCodexModal(),
      unlockAlmostAll: () => {
        const first29 = CARDS.slice(0, TOTAL - 1).map(c => c.id);
        store = writeStore({ found: first29, unlocked: false });
        spawnPageEggs();
        syncSliderUI();
        return `已设置进度为 ${TOTAL - 1}/${TOTAL}，点击页面上最后 1 枚彩蛋即可体验 30/30 终极解锁仪式！`;
      },
      unlockAll: () => {
        store = writeStore({ found: CARDS.map(c => c.id), unlocked: true });
        clearSpawnedEggs();
        syncSliderUI();
        return '已解锁全部 30 枚知识彩蛋与 RX-78 机甲主题！';
      },
      reset: () => {
        store = writeStore({ found: [], unlocked: false });
        setTheme('light', false);
        spawnPageEggs();
        syncSliderUI();
        return '已重置彩蛋进度为 0/30。';
      },
    };
  }

  function applyLocalPreviewParam() {
    if (!localPreview) return;
    const params = new URLSearchParams(location.search);
    const demo = params.get('egg_demo');
    if (!demo) return;
    if (demo === 'reset') {
      store = writeStore({ found: [], unlocked: false });
      setTheme('light', false);
    } else if (demo === '29') {
      store = writeStore({ found: CARDS.slice(0, TOTAL - 1).map(c => c.id), unlocked: false });
      setTheme('light', false);
    } else if (demo === '30') {
      store = writeStore({ found: CARDS.map(c => c.id), unlocked: true });
    }
    params.delete('egg_demo');
    const clean = location.pathname + (params.toString() ? '?' + params.toString() : '') + location.hash;
    try { history.replaceState(null, '', clean); } catch (_) {}
  }

  function init() {
    applyLocalPreviewParam();
    bindThemeToggleButtons();
    syncMechaStage();
    spawnPageEggs();

    // For dynamically rendered feeds (like tutorial-requests), re-balance spawns once cards appear
    const feed = document.querySelector('#request-list');
    if (feed && !feed.children.length) {
      const obs = new MutationObserver(() => {
        if (feed.querySelector('.request-card')) {
          obs.disconnect();
          spawnPageEggs();
        }
      });
      obs.observe(feed, { childList: true });
      setTimeout(() => obs.disconnect(), 8000);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
