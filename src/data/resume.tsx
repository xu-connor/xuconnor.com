import { Icons } from "@/components/icons";
import { Python } from "@/components/ui/svgs/python";
import { Typescript } from "@/components/ui/svgs/typescript";
import { HomeIcon } from "lucide-react";

export const DATA = {
  name: { zh: "徐聪", en: "Cong Xu" },
  greetingName: { zh: "徐聪", en: "Cong" },
  initials: "XC",
  url: "https://xuconnor.com",
  location: { zh: "北京", en: "Beijing, China" },
  description: {
    zh: "北航计算机硕士在读，专注大模型应用与 Agent 算法。喜欢把想法做成能用的东西。",
    en: "CS master's student at Beihang University, working on LLM applications & agents. I like turning ideas into things people can use.",
  },
  summary: {
    zh: "我是徐聪，[北京航空航天大学](/#education)计算机技术硕士在读（2027 届）。本科就读于重庆大学计算机科学与技术（卓越班），以前 10% 的成绩保研。\n\n先后在[字节跳动和高德地图](/#work)实习：在字节参与搭建 AIGC 广告视频生成系统 **VideoFlow**，从方案设计到上线，支撑日均万级素材自动生产；在高德做骑步行轨迹提取和地图图文资料的自动化生产。\n\n业余时间喜欢和 Coding Agent 一起做[小游戏和小程序](/#projects)。曾获国家奖学金、华为奖学金、美国大学生数学建模竞赛 Finalist 等。",
    en: "I'm Cong, a master's student in Computer Technology at [Beihang University](/#education) (class of 2027). I did my bachelor's in Computer Science (Elite Program) at Chongqing University, graduating in the top 10% and recommended for graduate study without exams.\n\nI've interned at [ByteDance and Amap (Alibaba)](/#work). At ByteDance I helped build **VideoFlow**, an AIGC ad-video generation system, from design to production, now producing tens of thousands of ad creatives a day. At Amap I worked on cycling/hiking route extraction and automated map content production.\n\nIn my spare time I build [small games and mini programs](/#projects) together with coding agents. Honors include the National Scholarship, Huawei Scholarship, and MCM Finalist.",
  },
  avatarUrl: "/me.jpg",
  skills: [
    { name: "Python", icon: Python },
    { name: "PyTorch" },
    { name: "LLM / Agent" },
    { name: "SFT · LoRA" },
    { name: "DPO · GRPO" },
    { name: "Multimodal" },
    { name: "Workflow" },
    { name: "TypeScript", icon: Typescript },
    { name: "Cocos Creator" },
    { name: "WeChat Mini Program" },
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
      description: {
        zh: "参与 VideoFlow 项目从方案设计到生产上线的完整建设，负责核心架构设计与生成链路研发，持续迭代服务与算法。系统覆盖剧情、口播、前贴等生成策略，素材 Badcase 率控制在 5% 以内，支撑日均万级自动生产；同广告位下 AIGC 素材较客户自提素材 CTR 提升 8%、完播率提升 12%，生成素材日均广告消耗 20 万元以上。",
        en: "Helped build VideoFlow end to end, from design to production; owned the core architecture and the generation pipeline. Covers story, voice-over and pre-roll strategies with a badcase rate under 5%, producing tens of thousands of creatives per day. Versus advertiser-made creatives in the same slots, AIGC creatives lifted CTR by 8% and completion rate by 12%, driving 200K+ CNY in daily ad spend.",
      },
    },
    {
      company: { zh: "字节跳动 · 生活服务", en: "ByteDance · Local Services" },
      href: "https://www.bytedance.com",
      title: { zh: "广告算法实习生", en: "Ads Algorithm Intern" },
      logoUrl: "/logos/bytedance.png",
      start: "2025.09",
      end: "2026.02",
      description: {
        zh: "参与本地生活广告补贴发券算法优化，负责联合发券候选构建、排序目标融合与预算消耗链路迭代，支撑双十一、双旦大促稳定投放。",
        en: "Optimized coupon-subsidy algorithms for local-services ads: joint coupon candidate generation, ranking objective fusion and budget pacing. Supported stable delivery through the Double 11 and New Year campaigns.",
      },
    },
    {
      company: { zh: "阿里巴巴 · 高德地图", en: "Alibaba · Amap" },
      href: "https://www.amap.com",
      title: { zh: "机器学习算法实习生", en: "Machine Learning Intern" },
      logoUrl: "/logos/amap.png",
      start: "2024.09",
      end: "2025.08",
      description: {
        zh: "参与骑步行轨迹提取、地铁图文引导等算法研发，应用语音识别、目标检测、OCR 与大模型能力，服务于全国 Top 10 城市图文资料生产与自动化审核，显著提升生产效率与审核准确率。",
        en: "Built algorithms for cycling/hiking route extraction and metro visual guidance, combining ASR, object detection, OCR and LLMs to automate map content production and review for China's top 10 cities, significantly improving throughput and review accuracy.",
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
  projects: [
    {
      title: { zh: "VideoFlow：AIGC 广告视频生成系统", en: "VideoFlow: AIGC Ad Video Generation" },
      href: "",
      dates: { zh: "2026.04 – 2026.09", en: "2026.04 – 2026.09" },
      description: {
        zh: "面向短剧中插广告的端到端 AIGC 视频生产引擎：多模态大模型解析剧情，向量召回 + LLM 精排匹配短剧，再经剧本 → 分镜 → 视频生成 → 审核产出可直接投放的素材。用 SFT + GRPO 训练多模态质检模型，Badcase 率由 5.3% 降至 1.02%。",
        en: "An end-to-end AIGC engine for in-drama ad videos: multimodal LLMs parse the plot, vector recall + LLM reranking pick the drama, then script → storyboard → generation → review produce ready-to-serve creatives. A multimodal QA model trained with SFT + GRPO cut the badcase rate from 5.3% to 1.02%.",
      },
      technologies: ["Multimodal LLM", "Workflow", "SFT", "GRPO", "RAG"],
      links: [],
      image: "/projects/videoflow.jpg",
    },
    {
      title: { zh: "骑步行轨迹提取与地图匹配", en: "Route Extraction & Map Matching" },
      href: "",
      dates: { zh: "2024.11 – 2025.02", en: "2024.11 – 2025.02" },
      description: {
        zh: "从第三方平台的轨迹图片中自动生成可导航路线：Mask2Former 语义分割提取轨迹骨架，LightGlue 与高德底图特征匹配并估计几何变换，映射为有序的道路 Link 序列。累计生成高质量路线万余条，生产效率提升约 70%。",
        en: "Turns route images from third-party platforms into navigable routes: Mask2Former segments the track skeleton, LightGlue matches it against Amap base tiles to estimate the geometric transform, and the result maps to an ordered road-link sequence. 10K+ high-quality routes generated, ~70% faster production.",
      },
      technologies: ["Mask2Former", "LightGlue", "Computer Vision", "GIS"],
      links: [],
      image: "/projects/route.jpg",
    },
    {
      title: { zh: "装箱小达人", en: "Tidy Nook" },
      href: "https://tidy.xuconnor.com",
      dates: { zh: "2026.11 – 至今", en: "2026.11 – Present" },
      description: {
        zh: "治愈系整理收纳小游戏：把房间里的杂物分门别类装进箱子，一关一关把家收拾干净。网页版已上线，带全服排行榜。",
        en: "A cozy tidying puzzle game: sort the clutter in each room into the right boxes, level by level. The web version is live with a global leaderboard.",
      },
      technologies: ["Cocos Creator", "TypeScript", "Python", "Nginx"],
      links: [
        {
          type: { zh: "在线试玩", en: "Play" },
          href: "https://tidy.xuconnor.com",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/tidy-nook.jpg",
    },
    {
      title: { zh: "光之像素", en: "Light Pixel" },
      href: "",
      dates: { zh: "2026.11", en: "2026.11" },
      description: {
        zh: "像素风光线反射解谜：在漆黑的小场景里旋转镜子，把光引向沉睡的晶石；全部点亮的那一刻，整幅像素画一格一格亮起来。",
        en: "A pixel-art light-reflection puzzle: rotate mirrors to guide light to sleeping crystals. Light them all and the whole pixel scene lights up, tile by tile.",
      },
      technologies: ["TypeScript", "Canvas", "Pixel Art"],
      links: [],
      image: "/projects/light-pixel.jpg",
    },
    {
      title: { zh: "皮皮美容院", en: "Pimple Pop Spa" },
      href: "",
      dates: { zh: "2026.11 – 至今", en: "2026.11 – Present" },
      description: {
        zh: "解压向微信小游戏：在卡通美容院里亲手拔毛、挤粉刺、清黑头。主打真实触控手感，指尖的移动直接带动皮肤形变与释放。",
        en: "A satisfying WeChat mini game: pluck hairs, pop pimples and clear blackheads in a cartoon spa. Built around tactile touch: your finger's motion drives the skin's deformation and release.",
      },
      technologies: ["Cocos Creator", "TypeScript", "WeChat Mini Game"],
      links: [],
      image: "/projects/pimple-pop-spa.jpg",
    },
    {
      title: { zh: "今天吃啥呀", en: "What to Eat Today" },
      href: "",
      dates: { zh: "2026.11", en: "2026.11" },
      description: {
        zh: "帮你决定“今天吃什么”的微信小程序：找菜、抽菜、点菜单、汇总采购清单，还能把菜单分享给好友。无后端，菜谱随包分发。",
        en: "A WeChat mini program that decides what to eat: browse and draw dishes, build a menu, get a shopping list, and share the menu with friends. Serverless, recipes ship with the app.",
      },
      technologies: ["WeChat Mini Program", "JavaScript", "TDesign"],
      links: [],
      image: "/projects/dish-book.jpg",
    },
  ],
} as const;
