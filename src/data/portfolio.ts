/**
 * ============================================================================
 * 个人粒子宇宙作品集 — 统一数据配置文件（后续替换作品只需改这一个文件）
 * ============================================================================
 * 使用方式：
 * 1. 把你的真实图片或视频放进 `portfolio/public/works/` 对应子目录，例如：
 *    `public/works/visual/poster-01.jpg`、`public/works/motion/reel-01.mp4`
 * 2. 在下方 `PORTFOLIO_CONFIG.works` 中修改对应条目的 `title`、`summary`、`sections`，
 *    并把 `cover` 填成 `"./works/visual/poster-01.jpg"`（留空时自动生成本地占位封面）。
 * 3. `featuredInUniverse: true` 的作品会在首页「星河态」以悬浮拍立得卡片出现（建议 6–10 个）。
 * ============================================================================
 */
import { createPlaceholderCover } from './placeholderArt';

export type ModuleId = 'visual' | 'motion' | 'code' | 'strategy';
export type MediaType = 'image' | 'video' | 'interactive' | 'case-study';

export interface WorkSection {
  heading: string;
  body: string;
  bullets?: string[];
  caption?: string;
  image?: string;
}

export interface WorkItem {
  id: string;
  moduleId: ModuleId;
  title: string;
  subtitle: string;
  year: string;
  role: string;
  tools: string[];
  tags: string[];
  featuredInUniverse: boolean;
  cover?: string;
  mediaType: MediaType;
  duration?: string;
  videoUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
  summary: string;
  sections: WorkSection[];
  gallery?: string[];
}

export interface ModuleConfig {
  id: ModuleId;
  name: string;
  enName: string;
  theme: ModuleId;
  accentColor: string;
  secondaryColor: string;
  orbitRadius: number;
  orbitAngle: number;
  orbitSpeed: number;
  tagline: string;
  description: string;
}

export interface PortfolioConfig {
  ownerName: string;
  universeTitle: string;
  tagline: string;
  contactLinks: { label: string; href: string }[];
  genesisCodeLines: string[];
  modules: ModuleConfig[];
  works: WorkItem[];
}

export const PORTFOLIO_CONFIG: PortfolioConfig = {
  ownerName: '我的个人宇宙',
  universeTitle: 'WELCOME TO MY UNIVERSE',
  tagline: '交互 · 视觉 · 影像 · 策略 — 探索每一颗正在运转的灵感星体',
  contactLinks: [
    { label: 'Email', href: 'mailto:hello@example.com' },
    { label: 'GitHub', href: 'https://github.com/' },
  ],
  genesisCodeLines: [
    '// universe.js — Portfolio Genesis',
    'const cosmos = new Universe({ seed: 2026 });',
    'const dust = await cosmos.driftStardust();',
    'await dust.rise({ glow: 1.0 });',
    'silver.spiral(cosmos.arms, { count: 9000 });',
    'gold.weave(cosmos.orbits, { rings: 4 });',
    'cyan.ignite(cosmos.nodes);',
    'ruby.pulse(cosmos.nebula);',
    'sky.wake(aurora.borealis);',
    'cosmos.core = pulsar.ignite();',
    'modules.orbit(["视觉星", "影像星", "代码星", "策略星"]);',
    'cosmos.write("WELCOME TO MY UNIVERSE");',
  ],
  modules: [
    {
      id: 'visual',
      name: '视觉星',
      enName: 'VISUAL PLANET',
      theme: 'visual',
      accentColor: '#5b7cff',
      secondaryColor: '#a78bfa',
      orbitRadius: 4.4,
      orbitAngle: 0.35,
      orbitSpeed: 0.056,
      tagline: '品牌视觉、海报排版与平面实验',
      description: '以克制留白与秩序网格记录平面、品牌标识、展览视觉与插画实验。',
    },
    {
      id: 'motion',
      name: '影像星',
      enName: 'MOTION PLANET',
      theme: 'motion',
      accentColor: '#f59e0b',
      secondaryColor: '#fb7185',
      orbitRadius: 6.4,
      orbitAngle: 1.92,
      orbitSpeed: 0.056,
      tagline: '短片剪辑、动态图形与光影叙事',
      description: '聚焦节奏、镜头语言与动态视觉，涵盖宣传片、概念短片与 MG 动效。',
    },
    {
      id: 'code',
      name: '代码星',
      enName: 'CODE & 3D PLANET',
      theme: 'code',
      accentColor: '#38bdf8',
      secondaryColor: '#34d399',
      orbitRadius: 8.4,
      orbitAngle: 3.49,
      orbitSpeed: 0.056,
      tagline: 'WebGL 交互、3D 实验与 AI 应用',
      description: '把代码当作画笔，探索实时粒子、手势交互、空间界面与智能体工作流。',
    },
    {
      id: 'strategy',
      name: '策略星',
      enName: 'STRATEGY PLANET',
      theme: 'strategy',
      accentColor: '#1f7a56',
      secondaryColor: '#65a30d',
      orbitRadius: 10.4,
      orbitAngle: 5.06,
      orbitSpeed: 0.056,
      tagline: '让每一个好想法，都有抵达的路径',
      description: '从市场洞察、受众定位到整合传播与落地执行，完整记录策划思考过程。',
    },
  ],
  works: [
    // ==================== 视觉星 (Visual) ====================
    {
      id: 'visual-ethereal-shard-sword',
      moduleId: 'visual',
      title: '碎星 · 空灵碎晶剑（Ethereal Shard Sword）',
      subtitle: '100 片对称水晶碎刃 · GPU 4 弹射 BVH 实时光追折射与手势互动',
      year: '2026',
      role: '三维造型 / 光追着色器 / 实时交互开发',
      tools: ['Three.js', 'three-mesh-bvh', 'GLSL', 'Blender Cycles', 'MediaPipe Hands'],
      tags: ['3D视觉', '实时光追', '水晶渲染', '手势交互'],
      featuredInUniverse: true,
      cover: './works/visual/ethereal-shard-sword-cover.jpg',
      mediaType: 'interactive',
      duration: '00:10',
      videoUrl: './works/visual/suixing-snowpeak-cinema-4k.mp4',
      liveUrl: 'https://ljr545.github.io/ethereal-shard-sword/',
      repoUrl: 'https://github.com/ljr545/ethereal-shard-sword',
      summary:
        '基于 Three.js、three-mesh-bvh GPU 4 弹射光线追踪折射着色器、MediaPipe Hands 与无头 Blender Cycles 4K 渲染管线打造的 3D 水晶碎刃长剑：100 片严格对称的纯净高透石英碎刃搭配珠宝棚 HDR 与黑曜暗穹背景，可随单手手势张合化作星云或合拢闪光成剑，并支持 111 零件拆解与 .glb 导出。',
      sections: [
        {
          heading: '精密几何与 100 片对称碎刃结构',
          body: '上下等宽纤细直刃搭配外凸两段折角上剑尖、尖对尖悬空八面体剑柄，以及单侧弧线上 6 片切线外指的浮晶护手；100 片碎刃（1 上剑尖 + 6 中脊菱晶 + 1 下剑尖 + 46 对镜像碎刃）严格零缝隙拼合。',
          bullets: [
            '完全合拢瞬间触发斜裂纹高光闪烁与星芒光爆特效',
            '通过纯数学 / SAT 防碰撞预验算与 BVH 三维质检保障零件无穿插',
          ],
          image: './works/visual/ethereal-shard-sword-hero45.jpg',
          caption: '45° 英雄视图（Cycles 256 采样 4K 渲染）',
        },
        {
          heading: 'GPU 4 弹射 BVH 实时光追折射与离线 4K 光学渲染',
          body: '网页端基于 three-mesh-bvh 实现 GPU 4 弹射实时光线追踪水晶折射着色器，结合柯西色散、Beer-Lambert 物理吸光、珠宝棚 HDR 天穹与黑曜深空背景，实现无彩虹伪影的纯净透视折射质感；离线渲染同步采用 Cycles OPTIX 256 采样 / 24 弹射 / 内部冰裂细节。',
          bullets: [
            '实时网页版已同步最新纯净透视石英折射与黑曜暗穹背景（点击上方「在线体验 ↗」直达）',
            '支持一键切换「Blender 100 片拆解」检视全部 111 个独立零件编号',
          ],
          image: './works/visual/ethereal-shard-sword-macro.jpg',
          caption: '晶体切面与内部冰裂微距细节',
        },
        {
          heading: '本地离线手势互动与 3D 模型导出',
          body: '接入本地加载的 MediaPipe 单手手势识别（不上传任何画面），五指张开即可将长剑分解为缓慢旋转的水晶星云，握拳合拢成剑；支持鼠标与滑块完整兜底，以及按当前姿态一键导出纯净 .glb 模型。',
        },
      ],
      gallery: [
        './works/visual/ethereal-shard-sword-hero45.jpg',
        './works/visual/ethereal-shard-sword-macro.jpg',
        './works/visual/suixing-snowpeak-cover.jpg',
      ],
    },
    {
      id: 'visual-suixing-cinema',
      moduleId: 'visual',
      title: '碎星 · 日照金山 4K 电影概念短片',
      subtitle: 'Blender 5.3 Cycles 光学色散 · 魔刀千刃式碎刃拉链归位与定制音效',
      year: '2026',
      role: '三维动画 / 镜头语言 / 渲染与声音设计',
      tools: ['Blender 5.3 Cycles', 'OptiX', 'Python', 'FFmpeg', '实录拟音'],
      tags: ['3D视觉', '概念短片', '水晶渲染', '4K视频'],
      featuredInUniverse: true,
      cover: './works/visual/suixing-snowpeak-cover.jpg',
      mediaType: 'video',
      duration: '00:10',
      videoUrl: './works/visual/suixing-snowpeak-cinema-4k.mp4',
      liveUrl: 'https://ljr545.github.io/ethereal-shard-sword/',
      repoUrl: 'https://github.com/ljr545/ethereal-shard-sword',
      summary:
        '以自制「碎星剑」原模型置入 8K 日照金山雪峰实景环境，通过 Blender 5.3 Cycles 原生柯西色散、微倒角切面与 6 段电影运镜，完整演绎百片晶刃 3D 涡流散裂、剑柄至剑尖依次磁吸归位与清脆冷钢晶鸣的 10 秒 4K 概念短片。',
      sections: [
        {
          heading: '光学色散材质与雪峰实景融合',
          body: '保留 100 片对称水晶碎刃的真实几何倒角与内裂层，使用 Blender 5.3 Principled BSDF 物理色散与分级 Beer-Lambert 透光衰减，让日照金山的暖金峰脊与冷蓝高空在晶面内部产生真实虹彩折射。',
          bullets: [
            '原生 4K（3840×2160）24fps Cycles OptiX 渲染，网页版采用 H.264 High 4K 精压 faststart 直播',
            '6 片浮晶护手随镜头节奏微幅悬浮呼吸，增强近景微距纵深感',
          ],
          image: './works/visual/suixing-snowpeak-dispersion.jpg',
          caption: '微距镜头下的晶体切面虹彩与雪山虚化背景',
        },
        {
          heading: '六段电影运镜与魔刀式依次归位',
          body: '结合二阶弹簧阻尼跟焦与自然手持呼吸，串联低机位仰拍、78mm 倾斜微距、崩裂甩镜、S 弯穿行、剑柄到剑尖的拉链式逐片合拢与升格摇臂收尾，并按每一片碎刃的精确落位帧同步定制实录晶钢拟音与剑鸣。',
          bullets: [
            '3 股 3D Curl-Noise 涡流轨迹避免散裂阶段机械感',
            '归位阶段 100 片晶刃按剑柄至剑尖次序逐片磁吸锁合，尾帧清亮剑鸣收束',
          ],
          image: './works/visual/suixing-snowpeak-finale.jpg',
          caption: '百片晶刃归位成剑后的日照金山定格画面',
        },
      ],
      gallery: [
        './works/visual/suixing-snowpeak-cover.jpg',
        './works/visual/suixing-snowpeak-dispersion.jpg',
        './works/visual/suixing-snowpeak-finale.jpg',
      ],
    },
    {
      id: 'visual-atlas-poster',
      moduleId: 'visual',
      title: '山海风物 · 地域视觉提取系列',
      subtitle: '文化符号重构与展陈海报系统（占位作品）',
      year: '2026',
      role: '主视觉设计 / 版式排版',
      tools: ['Figma', 'Illustrator', 'Photoshop'],
      tags: ['海报设计', '品牌系统', '文化视觉'],
      featuredInUniverse: false,
      mediaType: 'image',
      summary:
        '围绕山川、气候与在地手工艺提炼高辨识度色板与几何纹样，构建适用于展览海报、导视与文创包装的统一视觉语言。',
      sections: [
        {
          heading: '元素提取与色彩体系',
          body: '从风、云、织物与建筑屋檐中提取 4 组低饱和高质感主色，以模块化的网格比例建立跨媒介一致的排版秩序。',
          bullets: [
            '主海报采用非对称留白，突出标题节奏与层次对比',
            '图形元素支持单色丝印、烫银与动态延展',
          ],
        },
        {
          heading: '多场景延展应用',
          body: '将同一套图形骨架延展至折页手册、门票、环保帆布袋与社媒九宫格封面，降低后期制作成本。',
        },
      ],
    },
    {
      id: 'visual-type-lab',
      moduleId: 'visual',
      title: '静谧几何 · 中英文字体排印实验',
      subtitle: '独立出版物与网格系统研究（占位作品）',
      year: '2025',
      role: '平面设计师',
      tools: ['InDesign', 'Figma'],
      tags: ['字体排版', '画册', '极简'],
      featuredInUniverse: false,
      mediaType: 'image',
      summary:
        '探索中文黑体与无衬线西文混排时的字重平衡、行距呼吸感及多栏编排，形成一套高可读性的长文与作品集画册规范。',
      sections: [
        {
          heading: '排版节奏与留白比例',
          body: '通过 12 栏基础网格与 1.618 标题阶梯，使长段阅读文本与大尺寸摄影插图在同一版面中保持松弛感。',
        },
        {
          heading: '纸张触感与装帧设想',
          body: '选用微涂布特种纸搭配裸脊锁线装帧，让跨页大图完整摊平，强化实体翻阅体验。',
        },
      ],
    },
    {
      id: 'visual-brand-capsule',
      moduleId: 'visual',
      title: '云雾茶室 · 新中式轻饮包装识别',
      subtitle: '品牌标志、杯套与礼盒结构设计（占位作品）',
      year: '2025',
      role: '品牌视觉设计',
      tools: ['Illustrator', 'Blender', 'Photoshop'],
      tags: ['包装设计', '品牌系统'],
      featuredInUniverse: false,
      mediaType: 'image',
      summary:
        '以晨雾缭绕的山形线条作为视觉核心，结合环保模切结构打造轻量级礼盒与门店视觉触点。',
      sections: [
        {
          heading: '识别符号与包装结构',
          body: '减少过度烫金堆砌，通过压凹纹理与色彩腰封区分不同茶底风味，一眼即可完成货架识别。',
        },
        {
          heading: '落地规范交付',
          body: '整理刀版图、专色潘通色号与门店物料清单，确保线下打样色差可控。',
        },
      ],
    },

    // ==================== 影像星 (Motion) ====================
    {
      id: 'motion-city-nocturne',
      moduleId: 'motion',
      title: '夜行频谱 · 城市光影概念短片',
      subtitle: '实拍剪辑与声画节拍实验（占位作品）',
      year: '2026',
      role: '导演 / 剪辑 / 调色',
      tools: ['Premiere Pro', 'DaVinci Resolve', 'After Effects'],
      tags: ['概念短片', '调色', '剪辑'],
      featuredInUniverse: true,
      mediaType: 'video',
      duration: '01:48',
      summary:
        '记录午夜轨道交通、霓虹雨夜与静谧天台之间的情绪切换，通过青橙反差调色与合成器节奏构建沉浸式城市片段。',
      sections: [
        {
          heading: '分镜结构与节奏曲线',
          body: '全片分为「入夜」「穿行」「静默」三幕，前半段以快速跳切呼应城市脉冲，尾声转为长镜头沉淀情绪。',
          bullets: [
            '前期拍摄统一采用 24fps 1/50 快门保留自然动态模糊',
            '替换真实视频时只需在 portfolio.ts 填入 videoUrl 即可直接播放',
          ],
        },
        {
          heading: '色彩与声音设计',
          body: '在 DaVinci 中压低暗部噪点并保留高光青绿晕染，叠加环境列车声与低频合成铺底增强临场感。',
        },
      ],
    },
    {
      id: 'motion-kinetic-reel',
      moduleId: 'motion',
      title: 'KINETIC 2026 · 动态图形作品混剪',
      subtitle: '品牌片头、字效与 3D 动态视觉集锦（占位作品）',
      year: '2026',
      role: '动态设计师',
      tools: ['After Effects', 'Cinema 4D', 'Blender'],
      tags: ['MG动效', '片头设计', '3D动态'],
      featuredInUniverse: true,
      mediaType: 'video',
      duration: '01:12',
      summary:
        '精选过去一年完成的 UI 动效演绎、文字动力学转场与产品三维光影短片，展示不同情绪下的运动曲线控制。',
      sections: [
        {
          heading: '运动曲线与转场衔接',
          body: '所有镜头衔接均基于图形运动方向与速度曲线匹配，避免生硬淡入淡出，保持一气呵成的观看体验。',
        },
        {
          heading: '可复用动效资产库',
          body: '将高频文字出场与几何遮罩封装为工程模板，大幅缩短商业项目交付周期。',
        },
      ],
    },
    {
      id: 'motion-product-film',
      moduleId: 'motion',
      title: '极光声学 · 硬件产品发布概念片',
      subtitle: '三维打光与材质微距镜头演绎（占位作品）',
      year: '2025',
      role: '三维动态 / 灯光渲染',
      tools: ['Blender', 'DaVinci Resolve'],
      tags: ['产品短片', '三维渲染'],
      featuredInUniverse: false,
      mediaType: 'video',
      duration: '00:56',
      summary:
        '通过极简暗场边缘光勾勒金属与玻璃倒角细节，配合微距推轨镜头突出产品工艺质感。',
      sections: [
        {
          heading: '暗场三点布光方案',
          body: '使用大面积柔光条作为轮廓高光，克制正面补光，让金属拉丝与哑光漆面形成清晰材质层次。',
        },
        {
          heading: '镜头语言与信息克制',
          body: '每 6 秒只传达一个核心卖点，辅以极简无衬线字幕与轻声效提示。',
        },
      ],
    },

    // ==================== 代码星 (Code & 3D) ====================
    {
      id: 'code-particle-cosmos',
      moduleId: 'code',
      title: '粒子宇宙 · WebGL 与手势空间作品集',
      subtitle: 'Three.js 自定义着色器 + MediaPipe 离线手势（占位作品）',
      year: '2026',
      role: '创意编程 / 全栈前端',
      tools: ['TypeScript', 'Three.js', 'GLSL', 'MediaPipe'],
      tags: ['WebGL', '手势交互', '创意编程'],
      featuredInUniverse: true,
      mediaType: 'interactive',
      liveUrl: '#/',
      repoUrl: 'https://github.com/',
      summary:
        '以近万颗 GPU 粒子构建可聚散旋转的数字星系，融合逐行代码生成仪式、极光着色器、主星超新星彩蛋与本地离线手势追踪。',
      sections: [
        {
          heading: '着色器与状态插值架构',
          body: '单份 BufferGeometry 同时承载星系态、星河态与微型星系群多套目标坐标，通过统一 Uniform 插值实现 60fps 丝滑变形。',
          bullets: [
            '手势识别完全在浏览器本地 WASM 运行，无需上传画面到任何服务器',
            '捏合卡片时自动锁定星河展开度，避免误触发握拳聚拢',
          ],
        },
        {
          heading: '数据驱动与静态部署',
          body: '全部作品数据与模块配置抽离至单一 TypeScript 文件，纯静态打包即可部署至 GitHub Pages 或 Vercel。',
        },
      ],
    },
    {
      id: 'code-ai-workflow-studio',
      moduleId: 'code',
      title: '灵感智能体 · 个人创作辅助工作台',
      subtitle: '多步骤 Prompt 编排与可视化灵感卡片（占位作品）',
      year: '2026',
      role: '产品设计与前端开发',
      tools: ['TypeScript', 'Vite', 'AI Agent API'],
      tags: ['AI Agent', '效率工具', 'Web应用'],
      featuredInUniverse: true,
      mediaType: 'interactive',
      liveUrl: 'https://example.com/',
      repoUrl: 'https://github.com/',
      summary:
        '把选题拆解、风格参考整理与文案结构化封装成轻量工作台，帮助创作者在几分钟内完成从灵感到原型验证。',
      sections: [
        {
          heading: '交互设计与状态管理',
          body: '以卡片流代替冗长对话窗口，每个步骤支持单独重试、版本对比与一键导出 Markdown。',
        },
        {
          heading: '性能与可维护性',
          body: '采用零重型框架的模块化架构，首屏加载迅速，便于后续接入任意模型接口。',
        },
      ],
    },
    {
      id: 'code-shader-garden',
      moduleId: 'code',
      title: '极光流体 · GLSL 实时视觉实验集',
      subtitle: '噪声场、菲涅尔光晕与音频响应画面（占位作品）',
      year: '2025',
      role: '图形编程实验',
      tools: ['GLSL', 'Three.js', 'Web Audio API'],
      tags: ['Shader', '生成艺术', '音频可视化'],
      featuredInUniverse: false,
      mediaType: 'interactive',
      repoUrl: 'https://github.com/',
      summary:
        '收集 12 组基于分形布朗运动（FBM）与域翘曲的实时片段着色器，支持鼠标扰动与麦克风频谱驱动。',
      sections: [
        {
          heading: '算法与视觉调优',
          body: '在 3 层倍频噪声间引入时间相位偏移与色散映射，在集成显卡上同样维持高帧率流畅渲染。',
        },
        {
          heading: '应用场景探索',
          body: '已直接应用于个人主页背景、演出视觉背景与交互式海报原型。',
        },
      ],
    },

    // ==================== 策略星 (Strategy) ====================
    {
      id: 'strategy-brand-rejuvenation',
      moduleId: 'strategy',
      title: '新声代计划 · 国民品牌年轻化整合营销案',
      subtitle: '从市场洞察、PEST 分析到 IP 周边落地全案（占位作品）',
      year: '2026',
      role: '策略策划 / 创意统筹',
      tools: ['竞品调研', '用户访谈', '整合营销'],
      tags: ['品牌焕新', '整合营销', 'IP策划'],
      featuredInUniverse: true,
      mediaType: 'case-study',
      summary:
        '针对传统品牌在 Z 世代群体中认知老化的问题，重构「轻陪伴、日常化」沟通语境，串联线上互动、IP 表情包与线下快闪。',
      sections: [
        {
          heading: '市场背景与 PEST 分析',
          body: '年轻消费群体更关注情绪价值与便携场景，传统功能导向的硬广转化率持续走低，亟需通过轻量化社交话题破圈。',
          bullets: [
            '核心人群：18–28 岁高校学生与职场新人，高频熬夜/用嗓/社交分享',
            '机会切口：从“应急备品”升级为“桌面日常情绪搭子”',
          ],
        },
        {
          heading: '核心战略与传播主张',
          body: '提出更具松弛感与参与感的年度沟通口号，围绕「声音表达」打造 UGC 挑战赛与联名礼盒，形成自发二次传播。',
        },
        {
          heading: '创意落地与 IP 延展',
          body: '设计高亲和力品牌小角色，延展至日常聊天表情包、联名贴纸、工位立牌等低成本高留存周边物料。',
        },
        {
          heading: '执行节奏与复盘指标',
          body: '按预热造势—爆发破圈—长尾沉淀三阶段排期，设立曝光、互动率、私域沉淀与转化率四维复盘模型。',
        },
      ],
    },
    {
      id: 'strategy-content-growth',
      moduleId: 'strategy',
      title: '零到一增长 · 独立创作者内容矩阵手册',
      subtitle: '定位拆解、选题漏斗与多平台分发方法论（占位作品）',
      year: '2025',
      role: '内容策略 / 运营策划',
      tools: ['数据分析', '选题模型', '内容运营'],
      tags: ['内容增长', '方法论', '自媒体'],
      featuredInUniverse: true,
      mediaType: 'case-study',
      summary:
        '沉淀一套适合技术与设计类创作者的爆款选题结构：前 3 秒视觉钩子、中段可复现价值点与评论区互动机制设计。',
      sections: [
        {
          heading: '受众痛点与定位校准',
          body: '将抽象的专业能力翻译成“看得见的成品效果”，用可视化演示替代枯燥参数讲解，大幅提升完播率与收藏率。',
        },
        {
          heading: '选题漏斗与复盘模板',
          body: '建立「热点借势 30% + 干货教程 40% + 作品展示 30%」的稳定内容配比，每周复盘留存曲线与评论高频提问。',
        },
        {
          heading: '跨平台一鱼多吃',
          body: '一条核心作品同步拆分为短视频展示、图文拆解笔记与可交互在线 Demo，沉淀长期个人品牌资产。',
        },
      ],
    },
    {
      id: 'strategy-exhibition-plan',
      moduleId: 'strategy',
      title: '微光漫游 · 线下沉浸式体验展策展方案',
      subtitle: '空间动线、互动装置与传播裂变设计（占位作品）',
      year: '2025',
      role: '策展策划',
      tools: ['空间动线', '体验设计', '预算排期'],
      tags: ['线下活动', '策展方案'],
      featuredInUniverse: false,
      mediaType: 'case-study',
      summary:
        '围绕「入场仪式—核心互动—打卡留念—衍生带走」四段式动线设计小型快闪展览，兼顾预算可控与社交出片率。',
      sections: [
        {
          heading: '空间动线与情绪节奏',
          body: '入口采用低照度过渡走廊隔离外部喧嚣，中庭设置主交互粒子投影墙形成视觉高潮，出口衔接打卡墙与纪念明信片。',
        },
        {
          heading: '执行保障与风险预案',
          body: '列出搭建物料清单、人流限流阈值、设备冗余备份与现场应急指引，确保落地执行稳妥可控。',
        },
      ],
    },
  ],
};

export function getModuleById(id: string): ModuleConfig | undefined {
  return PORTFOLIO_CONFIG.modules.find((m) => m.id === id);
}

export function getWorksByModule(id: ModuleId): WorkItem[] {
  return PORTFOLIO_CONFIG.works.filter((w) => w.moduleId === id);
}

export function getWorkById(workId: string): WorkItem | undefined {
  return PORTFOLIO_CONFIG.works.find((w) => w.id === workId);
}

export function getFeaturedWorks(): WorkItem[] {
  return PORTFOLIO_CONFIG.works.filter((w) => w.featuredInUniverse);
}

export function resolveWorkCover(work: WorkItem): string {
  if (work.cover && work.cover.trim().length > 0) {
    return work.cover;
  }
  const mod = getModuleById(work.moduleId);
  return createPlaceholderCover({
    seed: work.id,
    title: work.title,
    subtitle: work.subtitle,
    badge: mod ? `${mod.name} · ${work.year}` : work.year,
    accentColor: mod?.accentColor ?? '#38bdf8',
    secondaryColor: mod?.secondaryColor ?? '#a78bfa',
    theme: work.moduleId,
  });
}
