import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";

const STATUS = {
  live: { live: true, zh: "在线试玩", en: "Play" },
  production: { live: false, zh: "已落地", en: "Shipped" },
  family: { live: false, zh: "家人自用", en: "Private" },
  online: { live: true, zh: "在线使用", en: "Open" },
} as const;

export const DATA = {
  name: { zh: "徐聪", en: "Cong Xu" },
  greetingName: { zh: "徐聪", en: "Cong" },
  initials: "XC",
  url: "https://xuconnor.com",
  location: { zh: "北京", en: "Beijing, China" },
  description: {
        zh: "北航计算机硕士在读，做大模型应用和 Agent，业余自己做小游戏。",
        en: "CS master's student at Beihang University. I work on LLM applications and agents, and make small games on the side.",
      },
  summary: {
        zh: "今年在[字节跳动](/#work)实习，参与搭建了 AIGC 广告视频系统 **VideoFlow**，负责核心架构和生成链路，从方案一路做到上线。再之前在[高德地图](/#work)，用视觉模型和大模型自动生产骑行、步行路线和地铁图文指引。\n\n工作之外，我喜欢和 Coding Agent 一起[做点小东西](/#projects)：有点开就能玩的小游戏，也有给妈妈记菜地的小本子。\n\n本科在重庆大学计算机卓越班，成绩前 10%，保研到北航。拿过国家奖学金、华为奖学金，美赛 Finalist。",
        en: "This year I interned at [ByteDance](/#work), where I helped build **VideoFlow**, an AIGC ad-video system. I owned the core architecture and generation pipeline and saw it through from design to launch. Before that, at [Amap](/#work), I used vision models and LLMs to automate cycling and walking routes and metro guides.\n\nOutside work, I like [making small things](/#projects) with coding agents: games you can play in one click, and a notebook for my mom's vegetable garden.\n\nI studied in the Elite CS Program at Chongqing University and graduated in the top 10%. Honors include the National Scholarship, Huawei Scholarship and MCM Finalist.",
      },
  avatarUrl: "/avatar.jpg",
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
    },
    {
      company: { zh: "字节跳动 · 生活服务", en: "ByteDance · Local Services" },
      href: "https://www.bytedance.com",
      title: { zh: "广告算法实习生", en: "Ads Algorithm Intern" },
      logoUrl: "/logos/bytedance.png",
      start: "2025.09",
      end: "2026.02",
    },
    {
      company: { zh: "阿里巴巴 · 高德地图", en: "Alibaba · Amap" },
      href: "https://www.amap.com",
      title: { zh: "机器学习算法实习生", en: "Machine Learning Intern" },
      logoUrl: "/logos/amap.png",
      start: "2024.09",
      end: "2025.08",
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
      logoUrl: "/logos/cqu.png",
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
        zh: "给短剧做中插广告的视频生成系统。先让多模态大模型读懂剧情，选出合适的短剧，再依次写剧本、画分镜、生成视频、审核，最后直接投放。\n\n我们用 SFT + GRPO 训练了一个质检模型，把 **Badcase 率从 5.3% 降到 1.02%**。",
        en: "A system that generates mid-roll ads for short dramas. Multimodal LLMs read the plot and pick a suitable drama, then the pipeline writes the script, draws the storyboard, generates the video and reviews it, ready to serve.\n\nWe trained a QA model with SFT + GRPO that **cut the badcase rate from 5.3% to 1.02%**.",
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
        zh: "把一张路线截图变成能导航的路线。先用 Mask2Former 分割出轨迹，再用 LightGlue 和高德底图对齐，最后匹配到真实道路上。\n\n累计生成**一万多条高质量路线，生产效率提升约 70%**。",
        en: "Turns a route screenshot into a route you can navigate. Mask2Former segments the track, LightGlue aligns it with the Amap base map, and the result is matched to real roads.\n\n**10K+ high-quality routes generated, about 70% faster.**",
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
        zh: "把满屋子的杂物分好类、装进箱子，一间一间收拾干净。目前有 2 个章节、54 关，还有排行榜可以比一比。",
        en: "Sort the clutter, pack the boxes, and tidy up one room at a time. Two chapters and 54 levels so far, with a leaderboard.",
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
        zh: "一个「往」字里藏着多少个字？选中几笔，拼出一个就算找到。一共 200 关、3,352 个答案，题目由我写的算法自动拆笔画生成，再用人工标注检查质量。",
        en: "How many characters hide inside one? Pick a few strokes and see what they spell. 200 levels and 3,352 answers, generated by my own stroke-splitting algorithm and checked against human labels.",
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
        zh: "开着缆车送小猫小狗回家，看准时机加速、刹车，躲开路上的障碍。300 关都由程序生成，每一关都让机器人先跑通过。",
        en: "Drive a cable car full of cats and dogs, speeding up and braking to dodge what's in the way. All 300 levels are generated, and a bot has to clear each one first.",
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
        zh: "拔毛、挤痘、清黑头，看着一张脸慢慢变干净。花了最多时间调手感：皮肤会跟着手指拉伸，松手再弹回去。",
        en: "Pluck, pop and clear until the face is clean. Most of the work went into the feel: skin stretches with your finger and springs back when you let go.",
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
        zh: "在黑漆漆的画面里转动镜子，把光引到晶石上。全部点亮后，整幅像素画会一格一格亮起来。共 15 关。",
        en: "Turn mirrors in the dark to guide light to the crystals. Light them all and the pixel painting comes alive, tile by tile. 15 levels.",
      },
      technologies: ["TypeScript", "Canvas", "Pixel Art"],
      image: "/projects/light-pixel.webp",
    },
    {
      title: { zh: "今天吃啥呀", en: "What to Eat Today" },
      href: "https://dish.xuconnor.com",
      dates: { zh: "2026.11 – 2026.12", en: "2026.11 – 2026.12" },
      status: STATUS.online,
      description: {
        zh: "不知道吃什么的时候用：看看家里有什么菜能做，或者干脆抽一道。选好以后自动列出买菜清单，还能存成图片。",
        en: "For when you can't decide what to eat: see what you can cook with what's at home, or just draw a dish. It then writes the shopping list, which you can save as an image.",
      },
      technologies: ["JavaScript", "Web", "WeChat Mini Program"],
      image: "/projects/dish-book.webp",
    },
    {
      title: { zh: "菜园本子", en: "Garden Notebook" },
      href: "",
      dates: { zh: "2026.12", en: "2026.12" },
      status: STATUS.family,
      description: {
        zh: "给妈妈做的种菜记录本。菜地画成一张手绘地图，浇水、施肥、收菜点一下就记好，还会提醒这个时节适合种什么。",
        en: "A garden notebook I made for my mom. Her plots become a hand-drawn map, watering and harvests take one tap to log, and it suggests what to plant this season.",
      },
      technologies: ["React", "TypeScript", "Python", "PWA"],
      image: "/projects/mom-garden.webp",
    },
  ],
} as const;
