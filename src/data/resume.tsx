import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";

const STATUS = {
  live: { live: true, zh: "在线试玩", en: "Play" },
  production: { live: false, zh: "已落地", en: "Shipped" },
  family: { live: false, zh: "家人自用", en: "Private" },
  beta: { live: false, zh: "开发完成", en: "Built" },
} as const;

export const DATA = {
  name: { zh: "徐聪", en: "Cong Xu" },
  greetingName: { zh: "徐聪", en: "Cong" },
  initials: "XC",
  url: "https://xuconnor.com",
  location: { zh: "北京", en: "Beijing, China" },
  description: {
    zh: "做大模型应用与 Agent 算法，也把自己的想法做成能玩、能用的产品。北航计算机硕士在读，2027 届。",
    en: "I work on LLM applications and agents, and turn my own ideas into things people can play and use. CS master's student at Beihang University, class of 2027.",
  },
  summary: {
    zh: "我关心的是怎么让大模型在真实业务里稳定产出。在[字节跳动](/#work)，我参与把 AIGC 广告视频系统 **VideoFlow** 从方案做到上线，负责核心架构和生成链路；在[高德地图](/#work)，我用视觉和大模型算法把路线、图文资料的生产自动化。\n\n业余时间，我和 Coding Agent 搭档，独立做[小游戏和小工具](/#projects)：从玩法、美术到上线部署都自己来，有给大家玩的，也有专门给妈妈做的。\n\n本科就读于重庆大学计算机卓越班，以前 10% 的成绩保研北航。曾获国家奖学金、华为奖学金、美国大学生数学建模竞赛 Finalist。",
    en: "I care about making LLMs deliver reliably in real products. At [ByteDance](/#work) I helped take **VideoFlow**, an AIGC ad-video system, from design to production, owning the core architecture and generation pipeline. At [Amap](/#work) I used vision models and LLMs to automate route and map-content production.\n\nIn my spare time I pair with coding agents to build [small games and tools](/#projects) on my own, from gameplay and art to deployment. Some are for everyone, and one is just for my mom.\n\nI did my bachelor's in the Elite CS Program at Chongqing University, graduating in the top 10%. Honors include the National Scholarship, Huawei Scholarship and MCM Finalist.",
  },
  stats: [
    { value: { zh: "万级", en: "10K+" }, label: { zh: "日均自动生产广告素材", en: "ad creatives produced daily" } },
    { value: { zh: "+8%", en: "+8%" }, label: { zh: "AIGC 素材点击率提升", en: "CTR lift from AIGC creatives" } },
    { value: { zh: "1.02%", en: "1.02%" }, label: { zh: "素材 Badcase 率，原为 5.3%", en: "badcase rate, down from 5.3%" } },
    { value: { zh: "5 款", en: "5" }, label: { zh: "可在线玩的小游戏", en: "games playable online" } },
  ],
  avatarUrl: "/me.jpg",
  skills: [
    {
      group: { zh: "大模型", en: "LLM" },
      items: ["LLM / Agent", "Multimodal", "RAG", "Workflow", "SFT · LoRA", "DPO · GRPO"],
    },
    {
      group: { zh: "算法", en: "ML" },
      items: ["Python", "PyTorch", "Computer Vision", "OCR"],
    },
    {
      group: { zh: "产品开发", en: "Product" },
      items: ["TypeScript", "React", "Cocos Creator", "WeChat Mini Program", "Nginx"],
    },
  ],
  navbar: [{ href: "/", icon: HomeIcon, label: { zh: "首页", en: "Home" } }],
  contact: {
    email: "xuconnor3@gmail.com",
    wechat: "15330556587",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/xu-connor",
        icon: Icons.github,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/xclovehsy",
        icon: Icons.x,
        navbar: true,
      },
      email: {
        name: "Email",
        url: "mailto:xuconnor3@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: { zh: "字节跳动 · 中国交易与广告", en: "ByteDance · Commerce & Ads" },
      href: "https://www.bytedance.com",
      title: { zh: "大模型应用算法实习生", en: "LLM Application Algorithm Intern" },
      logoUrl: "/logos/bytedance.png",
      start: "2026.03",
      end: "2026.09",
      highlights: {
        zh: [
          "参与 AIGC 广告视频系统 VideoFlow 从方案设计到上线的完整建设，负责核心架构设计与生成链路研发",
          "覆盖剧情、口播、前贴等生成策略，支撑日均万级素材自动生产，Badcase 率控制在 5% 以内",
          "同广告位下，AIGC 素材比客户自提素材 CTR 高 8%、完播率高 12%，日均广告消耗 20 万元以上",
        ],
        en: [
          "Helped build VideoFlow, an AIGC ad-video system, from design to production; owned the core architecture and generation pipeline",
          "Covers story, voice-over and pre-roll strategies, producing 10K+ creatives a day with a badcase rate under 5%",
          "Versus advertiser-made creatives in the same slots: CTR +8%, completion rate +12%, with 200K+ CNY in daily ad spend",
        ],
      },
    },
    {
      company: { zh: "字节跳动 · 生活服务", en: "ByteDance · Local Services" },
      href: "https://www.bytedance.com",
      title: { zh: "广告算法实习生", en: "Ads Algorithm Intern" },
      logoUrl: "/logos/bytedance.png",
      start: "2025.09",
      end: "2026.02",
      highlights: {
        zh: [
          "优化本地生活广告的补贴发券算法，负责联合发券的候选构建、排序目标融合与预算消耗链路",
          "支撑双十一、双旦大促稳定投放",
        ],
        en: [
          "Optimized coupon-subsidy algorithms for local-services ads: joint candidate generation, ranking objective fusion and budget pacing",
          "Supported stable delivery through the Double 11 and New Year campaigns",
        ],
      },
    },
    {
      company: { zh: "阿里巴巴 · 高德地图", en: "Alibaba · Amap" },
      href: "https://www.amap.com",
      title: { zh: "机器学习算法实习生", en: "Machine Learning Intern" },
      logoUrl: "/logos/amap.png",
      start: "2024.09",
      end: "2025.08",
      highlights: {
        zh: [
          "研发骑步行轨迹提取、地铁图文引导等算法，综合运用语音识别、目标检测、OCR 与大模型",
          "服务全国 Top 10 城市的图文资料生产与自动化审核，提升生产效率与审核准确率",
        ],
        en: [
          "Built algorithms for cycling/hiking route extraction and metro visual guidance, combining ASR, object detection, OCR and LLMs",
          "Automated map content production and review for China's top 10 cities, improving throughput and review accuracy",
        ],
      },
    },
  ],
  education: [
    {
      school: { zh: "北京航空航天大学", en: "Beihang University" },
      href: "https://www.buaa.edu.cn",
      degree: { zh: "计算机技术 · 硕士", en: "M.Eng. in Computer Technology" },
      logoUrl: "/logos/buaa.png",
      start: "2024.09",
      end: "2027.06",
    },
    {
      school: { zh: "重庆大学", en: "Chongqing University" },
      href: "https://www.cqu.edu.cn",
      degree: {
        zh: "计算机科学与技术（卓越班）· 本科",
        en: "B.Eng. in Computer Science (Elite Program)",
      },
      logoUrl: "",
      start: "2019.09",
      end: "2024.06",
    },
  ],
  workProjects: [
    {
      title: { zh: "VideoFlow：AIGC 广告视频生成系统", en: "VideoFlow: AIGC Ad Video Generation" },
      href: "",
      dates: { zh: "2026.04 – 2026.09", en: "2026.04 – 2026.09" },
      status: STATUS.production,
      description: {
        zh: "面向短剧中插广告的端到端视频生产引擎。多模态大模型读懂剧情，向量召回加 LLM 精排选出短剧，再经剧本、分镜、视频生成、审核，产出可直接投放的素材。\n\n用 SFT + GRPO 训练多模态质检模型，**Badcase 率从 5.3% 降到 1.02%**。",
        en: "An end-to-end engine for in-drama ad videos. Multimodal LLMs read the plot, vector recall plus LLM reranking pick the drama, then script, storyboard, generation and review produce ready-to-serve creatives.\n\nA multimodal QA model trained with SFT + GRPO **cut the badcase rate from 5.3% to 1.02%**.",
      },
      technologies: ["Multimodal LLM", "Workflow", "SFT", "GRPO", "RAG"],
      image: "/projects/videoflow.webp",
    },
    {
      title: { zh: "骑步行轨迹提取与地图匹配", en: "Route Extraction & Map Matching" },
      href: "",
      dates: { zh: "2024.11 – 2025.02", en: "2024.11 – 2025.02" },
      status: STATUS.production,
      description: {
        zh: "把第三方平台的轨迹图片变成可导航路线。Mask2Former 分割出轨迹骨架，LightGlue 与高德底图匹配并估计几何变换，再映射成有序的道路序列。\n\n累计生成**万余条高质量路线，生产效率提升约 70%**。",
        en: "Turns route images from third-party platforms into navigable routes. Mask2Former segments the track, LightGlue matches it to Amap tiles and estimates the transform, and the result maps to an ordered road sequence.\n\n**10K+ high-quality routes generated, about 70% faster production.**",
      },
      technologies: ["Mask2Former", "LightGlue", "Computer Vision", "GIS"],
      image: "/projects/route.webp",
    },
  ],
  projects: [
    {
      title: { zh: "装箱小达人", en: "Tidy Nook" },
      href: "https://tidy.xuconnor.com",
      dates: { zh: "2026.11 – 至今", en: "2026.11 – Present" },
      status: STATUS.live,
      description: {
        zh: "治愈系收纳游戏：把满屋杂物分门别类装进箱子，一关一关把房间收拾干净。已有 2 个章节、54 关，带排行榜。",
        en: "A cozy tidying puzzle: sort the clutter into the right boxes and clean up room by room. Two chapters, 54 levels and a leaderboard.",
      },
      technologies: ["Cocos Creator", "TypeScript", "Python"],
      image: "/projects/tidy-nook.webp",
    },
    {
      title: { zh: "寻字", en: "Hanzi Hunt" },
      href: "https://hanzi.xuconnor.com",
      dates: { zh: "2026.12", en: "2026.12" },
      status: STATUS.live,
      description: {
        zh: "一个「往」字里能拆出多少个字？划选笔画，找出藏在里面的汉字。共 200 关、3,352 个答案，由自研算法按笔画自动出题，并用人工标注评估质量。",
        en: "How many characters hide inside one? Select strokes to find them all. 200 levels and 3,352 answers, generated stroke by stroke with my own pipeline and evaluated against human labels.",
      },
      technologies: ["React", "TypeScript", "Python", "SVG"],
      image: "/projects/hanzi-hunt.webp",
    },
    {
      title: { zh: "萌宠云端缆车", en: "Pet Skyride" },
      href: "https://skyride.xuconnor.com",
      dates: { zh: "2026.12 – 至今", en: "2026.12 – Present" },
      status: STATUS.live,
      description: {
        zh: "像素风闯关游戏：控制缆车的快慢，躲开障碍，把小猫小狗平安送到终点。300 关由程序生成，并由机器人自动试玩，确认能通关。",
        en: "A pixel-art ride: control the cable car's speed, dodge obstacles and bring the pets home safely. 300 generated levels, each play-tested by a bot to make sure it can be cleared.",
      },
      technologies: ["Cocos Creator", "TypeScript", "Pixel Art"],
      image: "/projects/pet-skyride.webp",
    },
    {
      title: { zh: "皮皮解压屋", en: "Pipi Pop" },
      href: "https://pipi.xuconnor.com",
      dates: { zh: "2026.11 – 至今", en: "2026.11 – Present" },
      status: STATUS.live,
      description: {
        zh: "解压小游戏：拔毛、挤痘、清黑头，把一张脸清理干净。重点打磨触控手感，皮肤会跟着手指拉伸、回弹。",
        en: "A stress-relief game: pluck, pop and clear until the face is clean. Built around touch, with skin that stretches and springs back under your finger.",
      },
      technologies: ["Cocos Creator", "TypeScript", "Shader"],
      image: "/projects/pimple-pop-spa.webp",
    },
    {
      title: { zh: "光之像素", en: "Light Pixel" },
      href: "https://light.xuconnor.com",
      dates: { zh: "2026.11", en: "2026.11" },
      status: STATUS.live,
      description: {
        zh: "像素风光线解谜：在漆黑的场景里转动镜子，把光引向沉睡的晶石。共 15 关，全部点亮时，整幅像素画会一格一格亮起来。",
        en: "A pixel-art light puzzle: rotate mirrors in the dark to guide light to sleeping crystals across 15 levels. Light them all and the whole scene comes alive, tile by tile.",
      },
      technologies: ["TypeScript", "Canvas", "Pixel Art"],
      image: "/projects/light-pixel.webp",
    },
    {
      title: { zh: "菜园本子", en: "Garden Notebook" },
      href: "",
      dates: { zh: "2026.12", en: "2026.12" },
      status: STATUS.family,
      description: {
        zh: "专门给妈妈做的种菜记录本：手绘菜地图，点一下就能记浇水、施肥和收成，还会按农时提示当季适合种什么。手机和平板数据同步。",
        en: "A gardening journal made just for my mom: a hand-drawn plot map, one-tap logs for watering, feeding and harvests, and seasonal planting hints. Syncs between phone and tablet.",
      },
      technologies: ["React", "TypeScript", "Python", "PWA"],
      image: "/projects/mom-garden.webp",
    },
    {
      title: { zh: "今天吃啥呀", en: "What to Eat Today" },
      href: "",
      dates: { zh: "2026.11 – 2026.12", en: "2026.11 – 2026.12" },
      status: STATUS.beta,
      description: {
        zh: "帮你决定今天吃什么：按家里现有的食材找菜，选不出来就抽一抽，定好菜单后自动汇总买菜清单，还能导出成图片。",
        en: "Decides what to eat today: find dishes by what's in your fridge, draw one at random, then get a combined shopping list you can export as an image.",
      },
      technologies: ["WeChat Mini Program", "JavaScript"],
      image: "/projects/dish-book.webp",
    },
  ],
} as const;
