(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();class qg{ctx=null;masterGain=null;padOscillators=[];lfoOsc=null;enabled=!1;isEnabled(){return this.enabled}toggle(){return this.enabled?(this.disable(),!1):(this.enable(),this.enabled)}enable(){if(typeof window>"u")return;const e=window.AudioContext||window.webkitAudioContext;if(e){if(this.ctx||(this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=1e-4,this.masterGain.connect(this.ctx.destination),this.setupAmbientPad()),this.ctx.state==="suspended"&&this.ctx.resume(),this.masterGain&&this.ctx){const n=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(n),this.masterGain.gain.setTargetAtTime(.055,n,.45)}this.enabled=!0,this.playChime("module")}}disable(){if(this.enabled=!1,this.masterGain&&this.ctx){const e=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(e),this.masterGain.gain.setTargetAtTime(1e-4,e,.2)}}setupAmbientPad(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.value=540,e.Q.value=.7;const n=this.ctx.createGain();n.gain.value=.42,e.connect(n),n.connect(this.masterGain);const i=[146.83,220,293.66,369.99];for(const a of i){const o=this.ctx.createOscillator();o.type=a<200?"sine":"triangle",o.frequency.value=a,o.detune.value=(Math.random()-.5)*6;const l=this.ctx.createGain();l.gain.value=a<200?.32:.16,o.connect(l),l.connect(e),o.start(),this.padOscillators.push(o)}const s=this.ctx.createOscillator();s.type="sine",s.frequency.value=.11;const r=this.ctx.createGain();r.gain.value=140,s.connect(r),r.connect(e.frequency),s.start(),this.lfoOsc=s}playChime(e){if(!this.enabled||!this.ctx||!this.masterGain)return;const n=this.ctx.currentTime;(e==="star"?[587.33,880,1174.66,1479.98]:e==="card"?[659.25,987.77]:[523.25,783.99]).forEach((s,r)=>{if(!this.ctx||!this.masterGain)return;const a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="sine",a.frequency.value=s;const l=n+r*.065,c=e==="star"?1.15:.55;o.gain.setValueAtTime(1e-4,l),o.gain.exponentialRampToValueAtTime(e==="star"?.34:.24,l+.025),o.gain.exponentialRampToValueAtTime(1e-4,l+c),a.connect(o),o.connect(this.masterGain),a.start(l),a.stop(l+c+.05)})}dispose(){this.enabled=!1;for(const e of this.padOscillators)try{e.stop(),e.disconnect()}catch{}if(this.padOscillators=[],this.lfoOsc){try{this.lfoOsc.stop(),this.lfoOsc.disconnect()}catch{}this.lfoOsc=null}this.ctx&&(this.ctx.close(),this.ctx=null,this.masterGain=null)}}function Nl(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function jg(t){let e=2166136261;for(let n=0;n<t.length;n++)e^=t.charCodeAt(n),e=Math.imul(e,16777619);return Math.abs(e)}function $g(t){const e=jg(t.seed),n=240+e%360,i=140+(e>>4)%200,s=e%40-20,r=Nl(t.title),a=Nl(t.subtitle),o=Nl(t.badge),l=t.theme==="visual"||t.theme==="strategy",c=t.theme==="visual"?"#eef2fc":t.theme==="strategy"?"#f2f6ee":t.theme==="motion"?"#0b0e17":"#08111f",h=t.theme==="visual"?"#dbe4f8":t.theme==="strategy"?"#e1ecd8":t.theme==="motion"?"#171c2b":"#0f1f36",u=l?"#141a29":"#f4f7ff",f=l?"rgba(20, 26, 41, 0.62)":"rgba(226, 236, 255, 0.68)",p=l?"rgba(20, 26, 41, 0.07)":"rgba(226, 236, 255, 0.08)";let g="";t.theme==="visual"?g=`
      <circle cx="${n}" cy="${i}" r="148" fill="${t.accentColor}" opacity="0.22" />
      <circle cx="${n+95}" cy="${i+58}" r="102" fill="${t.secondaryColor}" opacity="0.28" />
      <rect x="440" y="96" width="230" height="310" rx="18" fill="none" stroke="${t.accentColor}" stroke-width="2" transform="rotate(${s} 555 251)" opacity="0.6" />
      <line x1="88" y1="360" x2="712" y2="360" stroke="${u}" stroke-opacity="0.16" />
    `:t.theme==="motion"?g=`
      <ellipse cx="${n}" cy="${i}" rx="230" ry="118" fill="${t.accentColor}" opacity="0.22" />
      <rect x="74" y="68" width="652" height="364" rx="12" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="1.5" />
      <circle cx="400" cy="240" r="54" fill="rgba(255,255,255,0.1)" stroke="${t.accentColor}" stroke-width="2" />
      <polygon points="388,218 426,240 388,262" fill="${t.accentColor}" />
      <line x1="112" y1="398" x2="688" y2="398" stroke="rgba(255,255,255,0.22)" stroke-width="3" stroke-linecap="round" />
      <line x1="112" y1="398" x2="360" y2="398" stroke="${t.accentColor}" stroke-width="3" stroke-linecap="round" />
    `:t.theme==="code"?g=`
      <circle cx="${n}" cy="${i}" r="165" fill="${t.accentColor}" opacity="0.16" />
      <circle cx="${n-90}" cy="${i+70}" r="115" fill="${t.secondaryColor}" opacity="0.16" />
      <g stroke="${t.accentColor}" stroke-opacity="0.4" fill="none" stroke-width="1.5">
        <ellipse cx="480" cy="230" rx="190" ry="64" transform="rotate(-18 480 230)" />
        <ellipse cx="480" cy="230" rx="140" ry="48" transform="rotate(24 480 230)" stroke="${t.secondaryColor}" />
        <circle cx="480" cy="230" r="14" fill="${t.accentColor}" />
      </g>
    `:g=`
      <rect x="460" y="72" width="260" height="356" rx="22" fill="${t.accentColor}" opacity="0.12" />
      <circle cx="590" cy="192" r="78" fill="${t.secondaryColor}" opacity="0.22" />
      <rect x="498" y="302" width="184" height="16" rx="8" fill="${t.accentColor}" opacity="0.34" />
      <rect x="498" y="334" width="132" height="12" rx="6" fill="${t.accentColor}" opacity="0.22" />
      <rect x="498" y="362" width="156" height="12" rx="6" fill="${t.accentColor}" opacity="0.18" />
    `;const v=`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c}" />
      <stop offset="100%" stop-color="${h}" />
    </linearGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="${p}" stroke-width="1" />
    </pattern>
  </defs>
  <rect width="800" height="500" fill="url(#bg)" />
  <rect width="800" height="500" fill="url(#grid)" />
  ${g}
  <g font-family="-apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif">
    <rect x="60" y="54" width="164" height="34" rx="17" fill="${t.accentColor}" fill-opacity="0.16" stroke="${t.accentColor}" stroke-opacity="0.45" />
    <text x="142" y="76" text-anchor="middle" font-size="14" font-weight="600" fill="${t.accentColor}" letter-spacing="1.5">${o}</text>
    <text x="60" y="396" font-size="34" font-weight="700" fill="${u}">${r}</text>
    <text x="60" y="434" font-size="18" fill="${f}">${a}</text>
  </g>
</svg>`;return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(v)}`}function cd(t){const e=document.createElement("canvas");e.width=512,e.height=620;const n=e.getContext("2d");if(!n)return e;n.fillStyle="#dfe5f0",n.fillRect(0,0,e.width,e.height),n.strokeStyle="rgba(15, 23, 42, 0.14)",n.lineWidth=4,n.strokeRect(2,2,e.width-4,e.height-4);const i=28,s=28,r=e.width-i*2,a=446;if(n.save(),n.beginPath(),n.rect(i,s,r,a),n.clip(),t.image&&t.image.naturalWidth>0&&t.image.naturalHeight>0){const c=Math.max(r/t.image.naturalWidth,a/t.image.naturalHeight),h=t.image.naturalWidth*c,u=t.image.naturalHeight*c,f=i+(r-h)*.5,p=s+(a-u)*.5;n.drawImage(t.image,f,p,h,u)}else{const c=n.createLinearGradient(i,s,i+r,s+a);c.addColorStop(0,"#0f172a"),c.addColorStop(1,"#1e293b"),n.fillStyle=c,n.fillRect(i,s,r,a)}n.restore(),n.fillStyle=t.accentColor,n.beginPath(),n.arc(i+10,518,7,0,Math.PI*2),n.fill(),n.font="600 18px -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif",n.fillStyle="#475569",n.fillText(t.badge,i+26,524),n.font="700 26px -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif",n.fillStyle="#0f172a";const o=t.title.length>16?`${t.title.slice(0,15)}…`:t.title;n.fillText(o,i,566),n.font="400 17px -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif",n.fillStyle="#64748b";const l=t.subtitle.length>26?`${t.subtitle.slice(0,25)}…`:t.subtitle;return n.fillText(l,i,595),e}const ss={ownerName:"我的个人宇宙",universeTitle:"WELCOME TO MY UNIVERSE",tagline:"交互 · 视觉 · 影像 · 策略 — 探索每一颗正在运转的灵感星体",contactLinks:[{label:"Email",href:"mailto:hello@example.com"},{label:"GitHub",href:"https://github.com/"}],genesisCodeLines:["// universe.js — Portfolio Genesis","const cosmos = new Universe({ seed: 2026 });","const dust = await cosmos.driftStardust();","await dust.rise({ glow: 1.0 });","silver.spiral(cosmos.arms, { count: 9000 });","gold.weave(cosmos.orbits, { rings: 4 });","cyan.ignite(cosmos.nodes);","ruby.pulse(cosmos.nebula);","sky.wake(aurora.borealis);","cosmos.core = pulsar.ignite();",'modules.orbit(["视觉星", "影像星", "代码星", "策略星"]);','cosmos.write("WELCOME TO MY UNIVERSE");'],modules:[{id:"visual",name:"视觉星",enName:"VISUAL PLANET",theme:"visual",accentColor:"#5b7cff",secondaryColor:"#a78bfa",orbitRadius:4.4,orbitAngle:.35,orbitSpeed:.056,tagline:"品牌视觉、海报排版与平面实验",description:"以克制留白与秩序网格记录平面、品牌标识、展览视觉与插画实验。"},{id:"motion",name:"影像星",enName:"MOTION PLANET",theme:"motion",accentColor:"#f59e0b",secondaryColor:"#fb7185",orbitRadius:6.4,orbitAngle:1.92,orbitSpeed:.056,tagline:"短片剪辑、动态图形与光影叙事",description:"聚焦节奏、镜头语言与动态视觉，涵盖宣传片、概念短片与 MG 动效。"},{id:"code",name:"代码星",enName:"CODE & 3D PLANET",theme:"code",accentColor:"#38bdf8",secondaryColor:"#34d399",orbitRadius:8.4,orbitAngle:3.49,orbitSpeed:.056,tagline:"WebGL 交互、3D 实验与 AI 应用",description:"把代码当作画笔，探索实时粒子、手势交互、空间界面与智能体工作流。"},{id:"strategy",name:"策略星",enName:"STRATEGY PLANET",theme:"strategy",accentColor:"#1f7a56",secondaryColor:"#65a30d",orbitRadius:10.4,orbitAngle:5.06,orbitSpeed:.056,tagline:"让每一个好想法，都有抵达的路径",description:"从市场洞察、受众定位到整合传播与落地执行，完整记录策划思考过程。"}],works:[{id:"visual-ethereal-shard-sword",moduleId:"visual",title:"碎星 · 空灵碎晶剑（Ethereal Shard Sword）",subtitle:"100 片对称水晶碎刃 · GPU 4 弹射 BVH 实时光追折射与手势互动",year:"2026",role:"三维造型 / 光追着色器 / 实时交互开发",tools:["Three.js","three-mesh-bvh","GLSL","Blender Cycles","MediaPipe Hands"],tags:["3D视觉","实时光追","水晶渲染","手势交互"],featuredInUniverse:!0,cover:"./works/visual/ethereal-shard-sword-cover.jpg",mediaType:"interactive",duration:"00:10",videoUrl:"./works/visual/suixing-snowpeak-cinema-4k.mp4",liveUrl:"https://ljr545.github.io/ethereal-shard-sword/",repoUrl:"https://github.com/ljr545/ethereal-shard-sword",summary:"基于 Three.js、three-mesh-bvh GPU 4 弹射光线追踪折射着色器、MediaPipe Hands 与无头 Blender Cycles 4K 渲染管线打造的 3D 水晶碎刃长剑：100 片严格对称的纯净高透石英碎刃搭配珠宝棚 HDR 与黑曜暗穹背景，可随单手手势张合化作星云或合拢闪光成剑，并支持 111 零件拆解与 .glb 导出。",sections:[{heading:"精密几何与 100 片对称碎刃结构",body:"上下等宽纤细直刃搭配外凸两段折角上剑尖、尖对尖悬空八面体剑柄，以及单侧弧线上 6 片切线外指的浮晶护手；100 片碎刃（1 上剑尖 + 6 中脊菱晶 + 1 下剑尖 + 46 对镜像碎刃）严格零缝隙拼合。",bullets:["完全合拢瞬间触发斜裂纹高光闪烁与星芒光爆特效","通过纯数学 / SAT 防碰撞预验算与 BVH 三维质检保障零件无穿插"],image:"./works/visual/ethereal-shard-sword-hero45.jpg",caption:"45° 英雄视图（Cycles 256 采样 4K 渲染）"},{heading:"GPU 4 弹射 BVH 实时光追折射与离线 4K 光学渲染",body:"网页端基于 three-mesh-bvh 实现 GPU 4 弹射实时光线追踪水晶折射着色器，结合柯西色散、Beer-Lambert 物理吸光、珠宝棚 HDR 天穹与黑曜深空背景，实现无彩虹伪影的纯净透视折射质感；离线渲染同步采用 Cycles OPTIX 256 采样 / 24 弹射 / 内部冰裂细节。",bullets:["实时网页版已同步最新纯净透视石英折射与黑曜暗穹背景（点击上方「在线体验 ↗」直达）","支持一键切换「Blender 100 片拆解」检视全部 111 个独立零件编号"],image:"./works/visual/ethereal-shard-sword-macro.jpg",caption:"晶体切面与内部冰裂微距细节"},{heading:"本地离线手势互动与 3D 模型导出",body:"接入本地加载的 MediaPipe 单手手势识别（不上传任何画面），五指张开即可将长剑分解为缓慢旋转的水晶星云，握拳合拢成剑；支持鼠标与滑块完整兜底，以及按当前姿态一键导出纯净 .glb 模型。"}],gallery:["./works/visual/ethereal-shard-sword-hero45.jpg","./works/visual/ethereal-shard-sword-macro.jpg","./works/visual/suixing-snowpeak-cover.jpg"]},{id:"visual-suixing-cinema",moduleId:"visual",title:"碎星 · 日照金山 4K 电影概念短片",subtitle:"Blender 5.3 Cycles 光学色散 · 魔刀千刃式碎刃拉链归位与定制音效",year:"2026",role:"三维动画 / 镜头语言 / 渲染与声音设计",tools:["Blender 5.3 Cycles","OptiX","Python","FFmpeg","实录拟音"],tags:["3D视觉","概念短片","水晶渲染","4K视频"],featuredInUniverse:!0,cover:"./works/visual/suixing-snowpeak-cover.jpg",mediaType:"video",duration:"00:10",videoUrl:"./works/visual/suixing-snowpeak-cinema-4k.mp4",liveUrl:"https://ljr545.github.io/ethereal-shard-sword/",repoUrl:"https://github.com/ljr545/ethereal-shard-sword",summary:"以自制「碎星剑」原模型置入 8K 日照金山雪峰实景环境，通过 Blender 5.3 Cycles 原生柯西色散、微倒角切面与 6 段电影运镜，完整演绎百片晶刃 3D 涡流散裂、剑柄至剑尖依次磁吸归位与清脆冷钢晶鸣的 10 秒 4K 概念短片。",sections:[{heading:"光学色散材质与雪峰实景融合",body:"保留 100 片对称水晶碎刃的真实几何倒角与内裂层，使用 Blender 5.3 Principled BSDF 物理色散与分级 Beer-Lambert 透光衰减，让日照金山的暖金峰脊与冷蓝高空在晶面内部产生真实虹彩折射。",bullets:["原生 4K（3840×2160）24fps Cycles OptiX 渲染，网页版采用 H.264 High 4K 精压 faststart 直播","6 片浮晶护手随镜头节奏微幅悬浮呼吸，增强近景微距纵深感"],image:"./works/visual/suixing-snowpeak-dispersion.jpg",caption:"微距镜头下的晶体切面虹彩与雪山虚化背景"},{heading:"六段电影运镜与魔刀式依次归位",body:"结合二阶弹簧阻尼跟焦与自然手持呼吸，串联低机位仰拍、78mm 倾斜微距、崩裂甩镜、S 弯穿行、剑柄到剑尖的拉链式逐片合拢与升格摇臂收尾，并按每一片碎刃的精确落位帧同步定制实录晶钢拟音与剑鸣。",bullets:["3 股 3D Curl-Noise 涡流轨迹避免散裂阶段机械感","归位阶段 100 片晶刃按剑柄至剑尖次序逐片磁吸锁合，尾帧清亮剑鸣收束"],image:"./works/visual/suixing-snowpeak-finale.jpg",caption:"百片晶刃归位成剑后的日照金山定格画面"}],gallery:["./works/visual/suixing-snowpeak-cover.jpg","./works/visual/suixing-snowpeak-dispersion.jpg","./works/visual/suixing-snowpeak-finale.jpg"]},{id:"visual-atlas-poster",moduleId:"visual",title:"山海风物 · 地域视觉提取系列",subtitle:"文化符号重构与展陈海报系统（占位作品）",year:"2026",role:"主视觉设计 / 版式排版",tools:["Figma","Illustrator","Photoshop"],tags:["海报设计","品牌系统","文化视觉"],featuredInUniverse:!1,mediaType:"image",summary:"围绕山川、气候与在地手工艺提炼高辨识度色板与几何纹样，构建适用于展览海报、导视与文创包装的统一视觉语言。",sections:[{heading:"元素提取与色彩体系",body:"从风、云、织物与建筑屋檐中提取 4 组低饱和高质感主色，以模块化的网格比例建立跨媒介一致的排版秩序。",bullets:["主海报采用非对称留白，突出标题节奏与层次对比","图形元素支持单色丝印、烫银与动态延展"]},{heading:"多场景延展应用",body:"将同一套图形骨架延展至折页手册、门票、环保帆布袋与社媒九宫格封面，降低后期制作成本。"}]},{id:"visual-type-lab",moduleId:"visual",title:"静谧几何 · 中英文字体排印实验",subtitle:"独立出版物与网格系统研究（占位作品）",year:"2025",role:"平面设计师",tools:["InDesign","Figma"],tags:["字体排版","画册","极简"],featuredInUniverse:!1,mediaType:"image",summary:"探索中文黑体与无衬线西文混排时的字重平衡、行距呼吸感及多栏编排，形成一套高可读性的长文与作品集画册规范。",sections:[{heading:"排版节奏与留白比例",body:"通过 12 栏基础网格与 1.618 标题阶梯，使长段阅读文本与大尺寸摄影插图在同一版面中保持松弛感。"},{heading:"纸张触感与装帧设想",body:"选用微涂布特种纸搭配裸脊锁线装帧，让跨页大图完整摊平，强化实体翻阅体验。"}]},{id:"visual-brand-capsule",moduleId:"visual",title:"云雾茶室 · 新中式轻饮包装识别",subtitle:"品牌标志、杯套与礼盒结构设计（占位作品）",year:"2025",role:"品牌视觉设计",tools:["Illustrator","Blender","Photoshop"],tags:["包装设计","品牌系统"],featuredInUniverse:!1,mediaType:"image",summary:"以晨雾缭绕的山形线条作为视觉核心，结合环保模切结构打造轻量级礼盒与门店视觉触点。",sections:[{heading:"识别符号与包装结构",body:"减少过度烫金堆砌，通过压凹纹理与色彩腰封区分不同茶底风味，一眼即可完成货架识别。"},{heading:"落地规范交付",body:"整理刀版图、专色潘通色号与门店物料清单，确保线下打样色差可控。"}]},{id:"motion-city-nocturne",moduleId:"motion",title:"夜行频谱 · 城市光影概念短片",subtitle:"实拍剪辑与声画节拍实验（占位作品）",year:"2026",role:"导演 / 剪辑 / 调色",tools:["Premiere Pro","DaVinci Resolve","After Effects"],tags:["概念短片","调色","剪辑"],featuredInUniverse:!0,mediaType:"video",duration:"01:48",summary:"记录午夜轨道交通、霓虹雨夜与静谧天台之间的情绪切换，通过青橙反差调色与合成器节奏构建沉浸式城市片段。",sections:[{heading:"分镜结构与节奏曲线",body:"全片分为「入夜」「穿行」「静默」三幕，前半段以快速跳切呼应城市脉冲，尾声转为长镜头沉淀情绪。",bullets:["前期拍摄统一采用 24fps 1/50 快门保留自然动态模糊","替换真实视频时只需在 portfolio.ts 填入 videoUrl 即可直接播放"]},{heading:"色彩与声音设计",body:"在 DaVinci 中压低暗部噪点并保留高光青绿晕染，叠加环境列车声与低频合成铺底增强临场感。"}]},{id:"motion-kinetic-reel",moduleId:"motion",title:"KINETIC 2026 · 动态图形作品混剪",subtitle:"品牌片头、字效与 3D 动态视觉集锦（占位作品）",year:"2026",role:"动态设计师",tools:["After Effects","Cinema 4D","Blender"],tags:["MG动效","片头设计","3D动态"],featuredInUniverse:!0,mediaType:"video",duration:"01:12",summary:"精选过去一年完成的 UI 动效演绎、文字动力学转场与产品三维光影短片，展示不同情绪下的运动曲线控制。",sections:[{heading:"运动曲线与转场衔接",body:"所有镜头衔接均基于图形运动方向与速度曲线匹配，避免生硬淡入淡出，保持一气呵成的观看体验。"},{heading:"可复用动效资产库",body:"将高频文字出场与几何遮罩封装为工程模板，大幅缩短商业项目交付周期。"}]},{id:"motion-product-film",moduleId:"motion",title:"极光声学 · 硬件产品发布概念片",subtitle:"三维打光与材质微距镜头演绎（占位作品）",year:"2025",role:"三维动态 / 灯光渲染",tools:["Blender","DaVinci Resolve"],tags:["产品短片","三维渲染"],featuredInUniverse:!1,mediaType:"video",duration:"00:56",summary:"通过极简暗场边缘光勾勒金属与玻璃倒角细节，配合微距推轨镜头突出产品工艺质感。",sections:[{heading:"暗场三点布光方案",body:"使用大面积柔光条作为轮廓高光，克制正面补光，让金属拉丝与哑光漆面形成清晰材质层次。"},{heading:"镜头语言与信息克制",body:"每 6 秒只传达一个核心卖点，辅以极简无衬线字幕与轻声效提示。"}]},{id:"code-particle-cosmos",moduleId:"code",title:"粒子宇宙 · WebGL 与手势空间作品集",subtitle:"Three.js 自定义着色器 + MediaPipe 离线手势（占位作品）",year:"2026",role:"创意编程 / 全栈前端",tools:["TypeScript","Three.js","GLSL","MediaPipe"],tags:["WebGL","手势交互","创意编程"],featuredInUniverse:!0,mediaType:"interactive",liveUrl:"#/",repoUrl:"https://github.com/",summary:"以近万颗 GPU 粒子构建可聚散旋转的数字星系，融合逐行代码生成仪式、极光着色器、主星超新星彩蛋与本地离线手势追踪。",sections:[{heading:"着色器与状态插值架构",body:"单份 BufferGeometry 同时承载星系态、星河态与微型星系群多套目标坐标，通过统一 Uniform 插值实现 60fps 丝滑变形。",bullets:["手势识别完全在浏览器本地 WASM 运行，无需上传画面到任何服务器","捏合卡片时自动锁定星河展开度，避免误触发握拳聚拢"]},{heading:"数据驱动与静态部署",body:"全部作品数据与模块配置抽离至单一 TypeScript 文件，纯静态打包即可部署至 GitHub Pages 或 Vercel。"}]},{id:"code-ai-workflow-studio",moduleId:"code",title:"灵感智能体 · 个人创作辅助工作台",subtitle:"多步骤 Prompt 编排与可视化灵感卡片（占位作品）",year:"2026",role:"产品设计与前端开发",tools:["TypeScript","Vite","AI Agent API"],tags:["AI Agent","效率工具","Web应用"],featuredInUniverse:!0,mediaType:"interactive",liveUrl:"https://example.com/",repoUrl:"https://github.com/",summary:"把选题拆解、风格参考整理与文案结构化封装成轻量工作台，帮助创作者在几分钟内完成从灵感到原型验证。",sections:[{heading:"交互设计与状态管理",body:"以卡片流代替冗长对话窗口，每个步骤支持单独重试、版本对比与一键导出 Markdown。"},{heading:"性能与可维护性",body:"采用零重型框架的模块化架构，首屏加载迅速，便于后续接入任意模型接口。"}]},{id:"code-shader-garden",moduleId:"code",title:"极光流体 · GLSL 实时视觉实验集",subtitle:"噪声场、菲涅尔光晕与音频响应画面（占位作品）",year:"2025",role:"图形编程实验",tools:["GLSL","Three.js","Web Audio API"],tags:["Shader","生成艺术","音频可视化"],featuredInUniverse:!1,mediaType:"interactive",repoUrl:"https://github.com/",summary:"收集 12 组基于分形布朗运动（FBM）与域翘曲的实时片段着色器，支持鼠标扰动与麦克风频谱驱动。",sections:[{heading:"算法与视觉调优",body:"在 3 层倍频噪声间引入时间相位偏移与色散映射，在集成显卡上同样维持高帧率流畅渲染。"},{heading:"应用场景探索",body:"已直接应用于个人主页背景、演出视觉背景与交互式海报原型。"}]},{id:"strategy-brand-rejuvenation",moduleId:"strategy",title:"新声代计划 · 国民品牌年轻化整合营销案",subtitle:"从市场洞察、PEST 分析到 IP 周边落地全案（占位作品）",year:"2026",role:"策略策划 / 创意统筹",tools:["竞品调研","用户访谈","整合营销"],tags:["品牌焕新","整合营销","IP策划"],featuredInUniverse:!0,mediaType:"case-study",summary:"针对传统品牌在 Z 世代群体中认知老化的问题，重构「轻陪伴、日常化」沟通语境，串联线上互动、IP 表情包与线下快闪。",sections:[{heading:"市场背景与 PEST 分析",body:"年轻消费群体更关注情绪价值与便携场景，传统功能导向的硬广转化率持续走低，亟需通过轻量化社交话题破圈。",bullets:["核心人群：18–28 岁高校学生与职场新人，高频熬夜/用嗓/社交分享","机会切口：从“应急备品”升级为“桌面日常情绪搭子”"]},{heading:"核心战略与传播主张",body:"提出更具松弛感与参与感的年度沟通口号，围绕「声音表达」打造 UGC 挑战赛与联名礼盒，形成自发二次传播。"},{heading:"创意落地与 IP 延展",body:"设计高亲和力品牌小角色，延展至日常聊天表情包、联名贴纸、工位立牌等低成本高留存周边物料。"},{heading:"执行节奏与复盘指标",body:"按预热造势—爆发破圈—长尾沉淀三阶段排期，设立曝光、互动率、私域沉淀与转化率四维复盘模型。"}]},{id:"strategy-content-growth",moduleId:"strategy",title:"零到一增长 · 独立创作者内容矩阵手册",subtitle:"定位拆解、选题漏斗与多平台分发方法论（占位作品）",year:"2025",role:"内容策略 / 运营策划",tools:["数据分析","选题模型","内容运营"],tags:["内容增长","方法论","自媒体"],featuredInUniverse:!0,mediaType:"case-study",summary:"沉淀一套适合技术与设计类创作者的爆款选题结构：前 3 秒视觉钩子、中段可复现价值点与评论区互动机制设计。",sections:[{heading:"受众痛点与定位校准",body:"将抽象的专业能力翻译成“看得见的成品效果”，用可视化演示替代枯燥参数讲解，大幅提升完播率与收藏率。"},{heading:"选题漏斗与复盘模板",body:"建立「热点借势 30% + 干货教程 40% + 作品展示 30%」的稳定内容配比，每周复盘留存曲线与评论高频提问。"},{heading:"跨平台一鱼多吃",body:"一条核心作品同步拆分为短视频展示、图文拆解笔记与可交互在线 Demo，沉淀长期个人品牌资产。"}]},{id:"strategy-exhibition-plan",moduleId:"strategy",title:"微光漫游 · 线下沉浸式体验展策展方案",subtitle:"空间动线、互动装置与传播裂变设计（占位作品）",year:"2025",role:"策展策划",tools:["空间动线","体验设计","预算排期"],tags:["线下活动","策展方案"],featuredInUniverse:!1,mediaType:"case-study",summary:"围绕「入场仪式—核心互动—打卡留念—衍生带走」四段式动线设计小型快闪展览，兼顾预算可控与社交出片率。",sections:[{heading:"空间动线与情绪节奏",body:"入口采用低照度过渡走廊隔离外部喧嚣，中庭设置主交互粒子投影墙形成视觉高潮，出口衔接打卡墙与纪念明信片。"},{heading:"执行保障与风险预案",body:"列出搭建物料清单、人流限流阈值、设备冗余备份与现场应急指引，确保落地执行稳妥可控。"}]}]};function wa(t){return ss.modules.find(e=>e.id===t)}function hd(t){return ss.works.filter(e=>e.moduleId===t)}function Bp(t){return ss.works.find(e=>e.id===t)}function Kg(){return ss.works.filter(t=>t.featuredInUniverse)}function bc(t){if(t.cover&&t.cover.trim().length>0)return t.cover;const e=wa(t.moduleId);return $g({seed:t.id,title:t.title,subtitle:t.subtitle,badge:e?`${e.name} · ${t.year}`:t.year,accentColor:e?.accentColor??"#38bdf8",secondaryColor:e?.secondaryColor??"#a78bfa",theme:t.moduleId})}const Aa=0,Zg=4,Jg=8,gr=9,Tc=[4,8,12,16,20],ud=.95,Qg=2.05,e_=.34,t_=.46,n_=.45,i_=5.6,s_=7.2,r_=5,dd=3,fd=.85,pd=.36,a_=1.65,o_=.72;function gs(t,e,n){return Math.min(n,Math.max(e,t))}function ya(t){return t!==void 0&&Number.isFinite(t.x)&&Number.isFinite(t.y)&&Number.isFinite(t.z)}function Oh(t){if(!t||t.length<21||!ya(t[Aa])||!ya(t[gr]))return!1;for(const e of Tc)if(!ya(t[e]))return!1;return!0}function md(t){return Number.isFinite(t)&&t>0?t:0}function Ka(t,e){return 1-Math.exp(-t*e)}function kp(t){const e=t[Aa],n=t[gr];return Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z)}function l_(t){if(!Oh(t))return 0;const e=kp(t);if(e<1e-6)return 0;const n=t[Aa],i=t[gr],s=(n.x+i.x)*.5,r=(n.y+i.y)*.5,a=(n.z+i.z)*.5;let o=0;for(const u of Tc){const f=t[u];o+=Math.hypot(f.x-s,f.y-r,f.z-a)}const h=(o/Tc.length/e-ud)/(Qg-ud);return gs(h,0,1)}function c_(t){if(!Oh(t))return Number.POSITIVE_INFINITY;const e=kp(t);if(e<1e-6)return Number.POSITIVE_INFINITY;const n=t[Zg],i=t[Jg];return Math.hypot(n.x-i.x,n.y-i.y,n.z-i.z)/e}function h_(t){if(!t||t.length<=gr||!ya(t[Aa])||!ya(t[gr]))return{x:.5,y:.5};const e=t[Aa],n=t[gr];return{x:(e.x+n.x)*.5,y:(e.y+n.y)*.5}}function gd(t,e){return e?"捏住作品":t<.14?"聚成星系":t>.72?"散成星河":"聚散过渡"}class u_{disperse=0;targetDisperse=0;rotX=0;rotY=0;isPinching=!1;cursorX=.5;cursorY=.5;hasHand=!1;modeLabel="待机";updateFromLandmarks(e,n){const i=md(n);if(Oh(e)){this.hasHand=!0;const s=h_(e);this.cursorX=gs(1-s.x,0,1),this.cursorY=gs(s.y,0,1);const r=c_(e);this.isPinching?r>t_&&(this.isPinching=!1):this.disperse>=n_&&r<e_&&(this.isPinching=!0),this.isPinching?this.targetDisperse=this.disperse:(this.targetDisperse=l_(e),this.stepDisperse(i));const a=gs((.5-s.x)*a_,-fd,fd),o=gs((s.y-.5)*o_,-pd,pd),l=Ka(r_,i);this.rotY+=(a-this.rotY)*l,this.rotX+=(o-this.rotX)*l,this.modeLabel=gd(this.disperse,this.isPinching)}else{this.hasHand&&(this.targetDisperse=this.disperse),this.hasHand=!1,this.isPinching=!1;const s=Ka(dd,i);this.rotY+=(0-this.rotY)*s,this.rotX+=(0-this.rotX)*s,this.stepDisperse(i),this.modeLabel="待机"}return this.getState()}updateManual(e,n){const i=md(n);this.hasHand=!1,this.isPinching=!1,Number.isFinite(e)&&(this.targetDisperse=gs(e,0,1));const s=Ka(dd,i);return this.rotY+=(0-this.rotY)*s,this.rotX+=(0-this.rotX)*s,this.stepDisperse(i),this.modeLabel=gd(this.disperse,!1),this.getState()}getState(){return{disperse:this.disperse,targetDisperse:this.targetDisperse,rotX:this.rotX,rotY:this.rotY,isPinching:this.isPinching,cursorX:this.cursorX,cursorY:this.cursorY,hasHand:this.hasHand,modeLabel:this.modeLabel}}stepDisperse(e){const n=this.targetDisperse<this.disperse?s_:i_,i=Ka(n,e);this.disperse=gs(this.disperse+(this.targetDisperse-this.disperse)*i,0,1)}}var br=typeof self<"u"?self:{};function zp(t,e){e:{for(var n=["CLOSURE_FLAGS"],i=br,s=0;s<n.length;s++)if((i=i[n[s]])==null){n=null;break e}n=i}return(t=n&&n[t])!=null?t:e}function cs(){throw Error("Invalid UTF8")}function _d(t,e){return e=String.fromCharCode.apply(null,e),t==null?e:t+e}let Za,Fl;const d_=typeof TextDecoder<"u";let f_;const p_=typeof TextEncoder<"u";function Gp(t){if(p_)t=(f_||=new TextEncoder).encode(t);else{let n=0;const i=new Uint8Array(3*t.length);for(let s=0;s<t.length;s++){var e=t.charCodeAt(s);if(e<128)i[n++]=e;else{if(e<2048)i[n++]=e>>6|192;else{if(e>=55296&&e<=57343){if(e<=56319&&s<t.length){const r=t.charCodeAt(++s);if(r>=56320&&r<=57343){e=1024*(e-55296)+r-56320+65536,i[n++]=e>>18|240,i[n++]=e>>12&63|128,i[n++]=e>>6&63|128,i[n++]=63&e|128;continue}s--}e=65533}i[n++]=e>>12|224,i[n++]=e>>6&63|128}i[n++]=63&e|128}}t=n===i.length?i:i.subarray(0,n)}return t}function Vp(t){br.setTimeout((()=>{throw t}),0)}var wc,m_=zp(610401301,!1),vd=zp(748402147,!0);function xd(){var t=br.navigator;return t&&(t=t.userAgent)?t:""}const yd=br.navigator;function ol(t){return ol[" "](t),t}wc=yd&&yd.userAgentData||null,ol[" "]=function(){};const Hp={};let _a=null;function g_(t){const e=t.length;let n=3*e/4;n%3?n=Math.floor(n):"=.".indexOf(t[e-1])!=-1&&(n="=.".indexOf(t[e-2])!=-1?n-2:n-1);const i=new Uint8Array(n);let s=0;return(function(r,a){function o(c){for(;l<r.length;){const h=r.charAt(l++),u=_a[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}Wp();let l=0;for(;;){const c=o(-1),h=o(0),u=o(64),f=o(64);if(f===64&&c===-1)break;a(c<<2|h>>4),u!=64&&(a(h<<4&240|u>>2),f!=64&&a(u<<6&192|f))}})(t,(function(r){i[s++]=r})),s!==n?i.subarray(0,s):i}function Wp(){if(!_a){_a={};var t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),e=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){const i=t.concat(e[n].split(""));Hp[n]=i;for(let s=0;s<i.length;s++){const r=i[s];_a[r]===void 0&&(_a[r]=s)}}}}var __=typeof Uint8Array<"u",Xp=!(!(m_&&wc&&wc.brands.length>0)&&(xd().indexOf("Trident")!=-1||xd().indexOf("MSIE")!=-1))&&typeof btoa=="function";const Md=/[-_.]/g,v_={"-":"+",_:"/",".":"="};function x_(t){return v_[t]||""}function Yp(t){if(!Xp)return g_(t);t=Md.test(t)?t.replace(Md,x_):t,t=atob(t);const e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}function Bh(t){return __&&t!=null&&t instanceof Uint8Array}var Tr={};function Ls(){return y_||=new ui(null,Tr)}function kh(t){qp(Tr);var e=t.g;return(e=e==null||Bh(e)?e:typeof e=="string"?Yp(e):null)==null?e:t.g=e}var ui=class{h(){return new Uint8Array(kh(this)||0)}constructor(t,e){if(qp(e),this.g=t,t!=null&&t.length===0)throw Error("ByteString should be constructed with non-empty values")}};let y_,M_;function qp(t){if(t!==Tr)throw Error("illegal external caller")}function jp(t,e){t.__closure__error__context__984382||(t.__closure__error__context__984382={}),t.__closure__error__context__984382.severity=e}function Ac(t){return jp(t=Error(t),"warning"),t}function wr(t,e){if(t!=null){var n=M_??={},i=n[t]||0;i>=e||(n[t]=i+1,jp(t=Error(),"incident"),Vp(t))}}function Hr(){return typeof BigInt=="function"}var Wr=typeof Symbol=="function"&&typeof Symbol()=="symbol";function pi(t,e,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&t?Symbol.for(t):t!=null?Symbol(t):Symbol():e}var S_=pi("jas",void 0,!0),Sd=pi(void 0,"0di"),ra=pi(void 0,"1oa"),En=pi(void 0,Symbol()),E_=pi(void 0,"0ub"),b_=pi(void 0,"0ubs"),Cc=pi(void 0,"0ubsb"),T_=pi(void 0,"0actk"),Ar=pi("m_m","Pa",!0),Ed=pi();const $p={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},Kp=Object.defineProperties,ve=Wr?S_:"Ga";var Ns;const bd=[];function Ba(t,e){Wr||ve in t||Kp(t,$p),t[ve]|=e}function Vt(t,e){Wr||ve in t||Kp(t,$p),t[ve]=e}function ka(t){return Ba(t,34),t}function Ca(t){return Ba(t,8192),t}Vt(bd,7),Ns=Object.freeze(bd);var Cr={};function wn(t,e){return e===void 0?t.h!==Ds&&!!(2&(0|t.v[ve])):!!(2&e)&&t.h!==Ds}const Ds={};function zh(t,e){if(t!=null){if(typeof t=="string")t=t?new ui(t,Tr):Ls();else if(t.constructor!==ui)if(Bh(t))t=t.length?new ui(new Uint8Array(t),Tr):Ls();else{if(!e)throw Error();t=void 0}}return t}class Td{constructor(e,n,i){this.g=e,this.h=n,this.l=i}next(){const e=this.g.next();return e.done||(e.value=this.h.call(this.l,e.value)),e}[Symbol.iterator](){return this}}var w_=Object.freeze({});function Zp(t,e,n){const i=128&e?0:-1,s=t.length;var r;(r=!!s)&&(r=(r=t[s-1])!=null&&typeof r=="object"&&r.constructor===Object);const a=s+(r?-1:0);for(e=128&e?1:0;e<a;e++)n(e-i,t[e]);if(r){t=t[s-1];for(const o in t)!isNaN(o)&&n(+o,t[o])}}var Jp={};function Xr(t){return 128&t?Jp:void 0}function ll(t){return t.Na=!0,t}var A_=ll((t=>typeof t=="number")),wd=ll((t=>typeof t=="string")),C_=ll((t=>typeof t=="boolean")),cl=typeof br.BigInt=="function"&&typeof br.BigInt(0)=="bigint";function bn(t){var e=t;if(wd(e)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(e))throw Error(String(e))}else if(A_(e)&&!Number.isSafeInteger(e))throw Error(String(e));return cl?BigInt(t):t=C_(t)?t?"1":"0":wd(t)?t.trim()||"0":String(t)}var Rc=ll((t=>cl?t>=P_&&t<=D_:t[0]==="-"?Ad(t,R_):Ad(t,L_)));const R_=Number.MIN_SAFE_INTEGER.toString(),P_=cl?BigInt(Number.MIN_SAFE_INTEGER):void 0,L_=Number.MAX_SAFE_INTEGER.toString(),D_=cl?BigInt(Number.MAX_SAFE_INTEGER):void 0;function Ad(t,e){if(t.length>e.length)return!1;if(t.length<e.length||t===e)return!0;for(let n=0;n<t.length;n++){const i=t[n],s=e[n];if(i>s)return!1;if(i<s)return!0}}const I_=typeof Uint8Array.prototype.slice=="function";let U_,yt=0,Ut=0;function Cd(t){const e=t>>>0;yt=e,Ut=(t-e)/4294967296>>>0}function Rr(t){if(t<0){Cd(-t);const[e,n]=Hh(yt,Ut);yt=e>>>0,Ut=n>>>0}else Cd(t)}function Gh(t){const e=U_||=new DataView(new ArrayBuffer(8));e.setFloat32(0,+t,!0),Ut=0,yt=e.getUint32(0,!0)}function Qp(t,e){const n=4294967296*e+(t>>>0);return Number.isSafeInteger(n)?n:Ra(t,e)}function N_(t,e){return bn(Hr()?BigInt.asUintN(64,(BigInt(e>>>0)<<BigInt(32))+BigInt(t>>>0)):Ra(t,e))}function em(t,e){return Hr()?bn(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(e))<<BigInt(32))+BigInt.asUintN(32,BigInt(t)))):bn(Vh(t,e))}function Ra(t,e){if(t>>>=0,(e>>>=0)<=2097151)var n=""+(4294967296*e+t);else Hr()?n=""+(BigInt(e)<<BigInt(32)|BigInt(t)):(t=(16777215&t)+6777216*(n=16777215&(t>>>24|e<<8))+6710656*(e=e>>16&65535),n+=8147497*e,e*=2,t>=1e7&&(n+=t/1e7>>>0,t%=1e7),n>=1e7&&(e+=n/1e7>>>0,n%=1e7),n=e+Rd(n)+Rd(t));return n}function Rd(t){return t=String(t),"0000000".slice(t.length)+t}function Vh(t,e){if(2147483648&e)if(Hr())t=""+(BigInt(0|e)<<BigInt(32)|BigInt(t>>>0));else{const[n,i]=Hh(t,e);t="-"+Ra(n,i)}else t=Ra(t,e);return t}function hl(t){if(t.length<16)Rr(Number(t));else if(Hr())t=BigInt(t),yt=Number(t&BigInt(4294967295))>>>0,Ut=Number(t>>BigInt(32)&BigInt(4294967295));else{const e=+(t[0]==="-");Ut=yt=0;const n=t.length;for(let i=e,s=(n-e)%6+e;s<=n;i=s,s+=6){const r=Number(t.slice(i,s));Ut*=1e6,yt=1e6*yt+r,yt>=4294967296&&(Ut+=Math.trunc(yt/4294967296),Ut>>>=0,yt>>>=0)}if(e){const[i,s]=Hh(yt,Ut);yt=i,Ut=s}}}function Hh(t,e){return e=~e,t?t=1+~t:e+=1,[t,e]}function Jn(t){return Array.prototype.slice.call(t)}const za=typeof BigInt=="function"?BigInt.asIntN:void 0,F_=typeof BigInt=="function"?BigInt.asUintN:void 0,Is=Number.isSafeInteger,ul=Number.isFinite,Pr=Math.trunc,O_=bn(0);function va(t){if(t!=null&&typeof t!="number")throw Error(`Value of float/double field must be a number, found ${typeof t}: ${t}`);return t}function oi(t){return t==null||typeof t=="number"?t:t==="NaN"||t==="Infinity"||t==="-Infinity"?Number(t):void 0}function Pa(t){if(t!=null&&typeof t!="boolean"){var e=typeof t;throw Error(`Expected boolean but got ${e!="object"?e:t?Array.isArray(t)?"array":e:"null"}: ${t}`)}return t}function tm(t){return t==null||typeof t=="boolean"?t:typeof t=="number"?!!t:void 0}const B_=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function Ga(t){switch(typeof t){case"bigint":return!0;case"number":return ul(t);case"string":return B_.test(t);default:return!1}}function Yr(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return ul(t)?0|t:void 0}function nm(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return ul(t)?t>>>0:void 0}function im(t){const e=t.length;return(t[0]==="-"?e<20||e===20&&t<="-9223372036854775808":e<19||e===19&&t<="9223372036854775807")?t:(hl(t),Vh(yt,Ut))}function Wh(t){if(t=Pr(t),!Is(t)){Rr(t);var e=yt,n=Ut;(t=2147483648&n)&&(n=~n>>>0,(e=1+~e>>>0)==0&&(n=n+1>>>0)),t=typeof(e=Qp(e,n))=="number"?t?-e:e:t?"-"+e:e}return t}function sm(t){var e=Pr(Number(t));return Is(e)?String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),im(t))}function rm(t){var e=Pr(Number(t));return Is(e)?bn(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),Hr()?bn(za(64,BigInt(t))):bn(im(t)))}function am(t){return Is(t)?t=bn(Wh(t)):(t=Pr(t),Is(t)?t=String(t):(Rr(t),t=Vh(yt,Ut)),t=bn(t)),t}function jo(t){const e=typeof t;return t==null?t:e==="bigint"?bn(za(64,t)):Ga(t)?e==="string"?rm(t):am(t):void 0}function om(t){if(typeof t!="string")throw Error();return t}function Va(t){if(t!=null&&typeof t!="string")throw Error();return t}function Kt(t){return t==null||typeof t=="string"?t:void 0}function Xh(t,e,n,i){return t!=null&&t[Ar]===Cr?t:Array.isArray(t)?((i=(n=0|t[ve])|32&i|2&i)!==n&&Vt(t,i),new e(t)):(n?2&i?((t=e[Sd])||(ka((t=new e).v),t=e[Sd]=t),e=t):e=new e:e=void 0,e)}function k_(t,e,n){if(e)e:{if(!Ga(e=t))throw Ac("int64");switch(typeof e){case"string":e=rm(e);break e;case"bigint":e=bn(za(64,e));break e;default:e=am(e)}}else e=jo(t);return(t=e)==null?n?O_:void 0:t}const z_={};let G_=(function(){try{return ol(new class extends Map{constructor(){super()}}),!1}catch{return!0}})();class Ol{constructor(){this.g=new Map}get(e){return this.g.get(e)}set(e,n){return this.g.set(e,n),this.size=this.g.size,this}delete(e){return e=this.g.delete(e),this.size=this.g.size,e}clear(){this.g.clear(),this.size=this.g.size}has(e){return this.g.has(e)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(e,n){return this.g.forEach(e,n)}[Symbol.iterator](){return this.entries()}}const V_=G_?(Object.setPrototypeOf(Ol.prototype,Map.prototype),Object.defineProperties(Ol.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),Ol):class extends Map{constructor(){super()}};function Pd(t){return t}function Bl(t){if(2&t.J)throw Error("Cannot mutate an immutable Map")}var Ui=class extends V_{constructor(t,e,n=Pd,i=Pd){super(),this.J=0|t[ve],this.K=e,this.S=n,this.fa=this.K?H_:i;for(let s=0;s<t.length;s++){const r=t[s],a=n(r[0],!1,!0);let o=r[1];e?o===void 0&&(o=null):o=i(r[1],!1,!0,void 0,void 0,this.J),super.set(a,o)}}V(t){return Ca(Array.from(super.entries(),t))}clear(){Bl(this),super.clear()}delete(t){return Bl(this),super.delete(this.S(t,!0,!1))}entries(){if(this.K){var t=super.keys();t=new Td(t,W_,this)}else t=super.entries();return t}values(){if(this.K){var t=super.keys();t=new Td(t,Ui.prototype.get,this)}else t=super.values();return t}forEach(t,e){this.K?super.forEach(((n,i,s)=>{t.call(e,s.get(i),i,s)})):super.forEach(t,e)}set(t,e){return Bl(this),(t=this.S(t,!0,!1))==null?this:e==null?(super.delete(t),this):super.set(t,this.fa(e,!0,!0,this.K,!1,this.J))}Ma(t){const e=this.S(t[0],!1,!0);t=t[1],t=this.K?t===void 0?null:t:this.fa(t,!1,!0,void 0,!1,this.J),super.set(e,t)}has(t){return super.has(this.S(t,!1,!1))}get(t){t=this.S(t,!1,!1);const e=super.get(t);if(e!==void 0){var n=this.K;return n?((n=this.fa(e,!1,!0,n,this.ra,this.J))!==e&&super.set(t,n),n):e}}[Symbol.iterator](){return this.entries()}};function H_(t,e,n,i,s,r){return t=Xh(t,i,n,r),s&&(t=qh(t)),t}function W_(t){return[t,this.get(t)]}let X_;function Ld(){return X_||=new Ui(ka([]),void 0,void 0,void 0,z_)}function dl(t){return En?t[En]:void 0}function $o(t,e){for(const n in t)!isNaN(n)&&e(t,+n,t[n])}Ui.prototype.toJSON=void 0;var Pc=class{};const Y_={Ka:!0};function q_(t,e){e<100||wr(b_,1)}function fl(t,e,n,i){const s=i!==void 0;i=!!i;var r,a=En;!s&&Wr&&a&&(r=t[a])&&$o(r,q_),a=[];var o=t.length;let l;r=4294967295;let c=!1;const h=!!(64&e),u=h?128&e?0:-1:void 0;1&e||(l=o&&t[o-1],l!=null&&typeof l=="object"&&l.constructor===Object?r=--o:l=void 0,!h||128&e||s||(c=!0,r=r-u+u)),e=void 0;for(var f=0;f<o;f++){let p=t[f];if(p!=null&&(p=n(p,i))!=null)if(h&&f>=r){const g=f-u;(e??={})[g]=p}else a[f]=p}if(l)for(let p in l){if((o=l[p])==null||(o=n(o,i))==null)continue;let g;f=+p,h&&!Number.isNaN(f)&&(g=f+u)<r?a[g]=o:(e??={})[p]=o}return e&&(c?a.push(e):a[r]=e),s&&En&&(t=dl(t))&&t instanceof Pc&&(a[En]=(function(p){const g=new Pc;return $o(p,((v,m,d)=>{g[m]=Jn(d)})),g.da=p.da,g})(t)),a}function j_(t){return t[0]=La(t[0]),t[1]=La(t[1]),t}function La(t){switch(typeof t){case"number":return Number.isFinite(t)?t:""+t;case"bigint":return Rc(t)?Number(t):""+t;case"boolean":return t?1:0;case"object":if(Array.isArray(t)){var e=0|t[ve];return t.length===0&&1&e?void 0:fl(t,e,La)}if(t!=null&&t[Ar]===Cr)return lm(t);if(t instanceof ui){if((e=t.g)==null)t="";else if(typeof e=="string")t=e;else{if(Xp){for(var n="",i=0,s=e.length-10240;i<s;)n+=String.fromCharCode.apply(null,e.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?e.subarray(i):e),e=btoa(n)}else{n===void 0&&(n=0),Wp(),n=Hp[n],i=Array(Math.floor(e.length/3)),s=n[64]||"";let c=0,h=0;for(;c<e.length-2;c+=3){var r=e[c],a=e[c+1],o=e[c+2],l=n[r>>2];r=n[(3&r)<<4|a>>4],a=n[(15&a)<<2|o>>6],o=n[63&o],i[h++]=l+r+a+o}switch(l=0,o=s,e.length-c){case 2:o=n[(15&(l=e[c+1]))<<2]||s;case 1:e=e[c],i[h]=n[e>>2]+n[(3&e)<<4|l>>4]+o+s}e=i.join("")}t=t.g=e}return t}return t instanceof Ui?t=t.size!==0?t.V(j_):void 0:void 0}return t}let $_,K_;function lm(t){return fl(t=t.v,0|t[ve],La)}function ws(t,e){return cm(t,e[0],e[1])}function cm(t,e,n,i=0){if(t==null){var s=32;n?(t=[n],s|=128):t=[],e&&(s=-16760833&s|(1023&e)<<14)}else{if(!Array.isArray(t))throw Error("narr");if(s=0|t[ve],vd&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(vd)throw Error("carr");wr(T_,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&Vt(t,s|i),t;if(n&&(s|=128,n!==t[0]))throw Error("mid");e:{s|=64;var r=(n=t).length;if(r){var a=r-1;const l=n[a];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((a-=e=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var o in l)(r=+o)<a&&(n[r+e]=l[o],delete l[o]);s=-16760833&s|(1023&a)<<14;break e}}if(e){if((o=Math.max(e,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&o)<<14}}}return Vt(t,64|s|i),t}function Z_(t,e){if(typeof t!="object")return t;if(Array.isArray(t)){var n=0|t[ve];return t.length===0&&1&n?void 0:Dd(t,n,e)}if(t!=null&&t[Ar]===Cr)return Id(t);if(t instanceof Ui){if(2&(e=t.J))return t;if(!t.size)return;if(n=ka(t.V()),t.K)for(t=0;t<n.length;t++){const i=n[t];let s=i[1];s=s==null||typeof s!="object"?void 0:s!=null&&s[Ar]===Cr?Id(s):Array.isArray(s)?Dd(s,0|s[ve],!!(32&e)):void 0,i[1]=s}return n}return t instanceof ui?t:void 0}function Dd(t,e,n){return 2&e||(!n||4096&e||16&e?t=qr(t,e,!1,n&&!(16&e)):(Ba(t,34),4&e&&Object.freeze(t))),t}function Yh(t,e,n){return t=new t.constructor(e),n&&(t.h=Ds),t.m=Ds,t}function Id(t){const e=t.v,n=0|e[ve];return wn(t,n)?t:jh(t,e,n)?Yh(t,e):qr(e,n)}function qr(t,e,n,i){return i??=!!(34&e),t=fl(t,e,Z_,i),i=32,n&&(i|=2),Vt(t,e=16769217&e|i),t}function qh(t){const e=t.v,n=0|e[ve];return wn(t,n)?jh(t,e,n)?Yh(t,e,!0):new t.constructor(qr(e,n,!1)):t}function jr(t){if(t.h!==Ds)return!1;var e=t.v;return Ba(e=qr(e,0|e[ve]),2048),t.v=e,t.h=void 0,t.m=void 0,!0}function $r(t){if(!jr(t)&&wn(t,0|t.v[ve]))throw Error()}function Fs(t,e){e===void 0&&(e=0|t[ve]),32&e&&!(4096&e)&&Vt(t,4096|e)}function jh(t,e,n){return!!(2&n)||!(!(32&n)||4096&n)&&(Vt(e,2|n),t.h=Ds,!0)}const hm=bn(0),ki={};function Mt(t,e,n,i,s){if((e=Ni(t.v,e,n,s))!==null||i&&t.m!==Ds)return e}function Ni(t,e,n,i){if(e===-1)return null;const s=e+(n?0:-1),r=t.length-1;let a,o;if(!(r<1+(n?0:-1))){if(s>=r)if(a=t[r],a!=null&&typeof a=="object"&&a.constructor===Object)n=a[e],o=!0;else{if(s!==r)return;n=a}else n=t[s];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return o?a[e]=i:t[s]=i,i}return n}}function ht(t,e,n,i){$r(t),kt(t=t.v,0|t[ve],e,n,i)}function kt(t,e,n,i,s){const r=n+(s?0:-1);var a=t.length-1;if(a>=1+(s?0:-1)&&r>=a){const o=t[a];if(o!=null&&typeof o=="object"&&o.constructor===Object)return o[n]=i,e}return r<=a?(t[r]=i,e):(i!==void 0&&(n>=(a=(e??=0|t[ve])>>14&1023||536870912)?i!=null&&(t[a+(s?0:-1)]={[n]:i}):t[r]=i),e)}function Ss(){return w_===void 0?2:4}function Es(t,e,n,i,s){let r=t.v,a=0|r[ve];i=wn(t,a)?1:i,s=!!s||i===3,i===2&&jr(t)&&(r=t.v,a=0|r[ve]);let o=(t=$h(r,e))===Ns?7:0|t[ve],l=Kh(o,a);var c=!(4&l);if(c){4&l&&(t=Jn(t),o=0,l=Cs(l,a),a=kt(r,a,e,t));let h=0,u=0;for(;h<t.length;h++){const f=n(t[h]);f!=null&&(t[u++]=f)}u<h&&(t.length=u),n=-513&(4|l),l=n&=-1025,l&=-4097}return l!==o&&(Vt(t,l),2&l&&Object.freeze(t)),um(t,l,r,a,e,i,c,s)}function um(t,e,n,i,s,r,a,o){let l=e;return r===1||r===4&&(2&e||!(16&e)&&32&i)?As(e)||((e|=!t.length||a&&!(4096&e)||32&i&&!(4096&e||16&e)?2:256)!==l&&Vt(t,e),Object.freeze(t)):(r===2&&As(e)&&(t=Jn(t),l=0,e=Cs(e,i),i=kt(n,i,s,t)),As(e)||(o||(e|=16),e!==l&&Vt(t,e))),2&e||!(4096&e||16&e)||Fs(n,i),t}function $h(t,e,n){return t=Ni(t,e,n),Array.isArray(t)?t:Ns}function Kh(t,e){return 2&e&&(t|=2),1|t}function As(t){return!!(2&t)&&!!(4&t)||!!(256&t)}function dm(t){return zh(t,!0)}function fm(t){t=Jn(t);for(let e=0;e<t.length;e++){const n=t[e]=Jn(t[e]);Array.isArray(n[1])&&(n[1]=ka(n[1]))}return Ca(t)}function qi(t,e,n,i){$r(t),kt(t=t.v,0|t[ve],e,(i==="0"?Number(n)===0:n===i)?void 0:n)}function Kr(t,e,n){if(2&e)throw Error();const i=Xr(e);let s=$h(t,n,i),r=s===Ns?7:0|s[ve],a=Kh(r,e);return(2&a||As(a)||16&a)&&(a===r||As(a)||Vt(s,a),s=Jn(s),r=0,a=Cs(a,e),kt(t,e,n,s,i)),a&=-13,a!==r&&Vt(s,a),s}function kl(t,e){var n=s0;return Jh(Zh(t=t.v),t,void 0,n)===e?e:-1}function Zh(t){if(Wr)return t[ra]??(t[ra]=new Map);if(ra in t)return t[ra];const e=new Map;return Object.defineProperty(t,ra,{value:e}),e}function pm(t,e,n,i,s){const r=Zh(t),a=Jh(r,t,e,n,s);return a!==i&&(a&&(e=kt(t,e,a,void 0,s)),r.set(n,i)),e}function Jh(t,e,n,i,s){let r=t.get(i);if(r!=null)return r;r=0;for(let a=0;a<i.length;a++){const o=i[a];Ni(e,o,s)!=null&&(r!==0&&(n=kt(e,n,r,void 0,s)),r=o)}return t.set(i,r),r}function Qh(t,e,n){let i=0|t[ve];const s=Xr(i),r=Ni(t,n,s);let a;if(r!=null&&r[Ar]===Cr){if(!wn(r))return jr(r),r.v;a=r.v}else Array.isArray(r)&&(a=r);if(a){const o=0|a[ve];2&o&&(a=qr(a,o))}return a=ws(a,e),a!==r&&kt(t,i,n,a,s),a}function mm(t,e,n,i,s){let r=!1;if((i=Ni(t,i,s,(a=>{const o=Xh(a,n,!1,e);return r=o!==a&&o!=null,o})))!=null)return r&&!wn(i)&&Fs(t,e),i}function et(t,e,n,i){let s=t.v,r=0|s[ve];if((e=mm(s,r,e,n,i))==null)return e;if(r=0|s[ve],!wn(t,r)){const a=qh(e);a!==e&&(jr(t)&&(s=t.v,r=0|s[ve]),r=kt(s,r,n,e=a,i),Fs(s,r))}return e}function gm(t,e,n,i,s,r,a,o){var l=wn(t,n);r=l?1:r,a=!!a||r===3,l=o&&!l,(r===2||l)&&jr(t)&&(n=0|(e=t.v)[ve]);var c=(t=$h(e,s))===Ns?7:0|t[ve],h=Kh(c,n);if(o=!(4&h)){var u=t,f=n;const p=!!(2&h);p&&(f|=2);let g=!p,v=!0,m=0,d=0;for(;m<u.length;m++){const E=Xh(u[m],i,!1,f);if(E instanceof i){if(!p){const b=wn(E);g&&=!b,v&&=b}u[d++]=E}}d<m&&(u.length=d),h|=4,h=v?-4097&h:4096|h,h=g?8|h:-9&h}if(h!==c&&(Vt(t,h),2&h&&Object.freeze(t)),l&&!(8&h||!t.length&&(r===1||r===4&&(2&h||!(16&h)&&32&n)))){for(As(h)&&(t=Jn(t),h=Cs(h,n),n=kt(e,n,s,t)),i=t,l=h,c=0;c<i.length;c++)(u=i[c])!==(h=qh(u))&&(i[c]=h);l|=8,Vt(t,h=l=i.length?4096|l:-4097&l)}return um(t,h,e,n,s,r,o,a)}function Fi(t,e,n){const i=t.v;return gm(t,i,0|i[ve],e,n,Ss(),!1,!0)}function _m(t){return t==null&&(t=void 0),t}function Re(t,e,n,i,s){return ht(t,n,i=_m(i),s),i&&!wn(i)&&Fs(t.v),t}function Ma(t,e,n,i){e:{var s=i=_m(i);$r(t);const r=t.v;let a=0|r[ve];if(s==null){const o=Zh(r);if(Jh(o,r,a,n)!==e)break e;o.set(n,0)}else a=pm(r,a,n,e);kt(r,a,e,s)}i&&!wn(i)&&Fs(t.v)}function Cs(t,e){return-273&(2&e?2|t:-3&t)}function eu(t,e,n,i){var s=i;$r(t),t=gm(t,i=t.v,0|i[ve],n,e,2,!0),s=s??new n,t.push(s),e=n=t===Ns?7:0|t[ve],(s=wn(s))?(n&=-9,t.length===1&&(n&=-4097)):n|=4096,n!==e&&Vt(t,n),s||Fs(i)}function kn(t,e,n){return Yr(Mt(t,e,void 0,n))}function Pt(t,e){return Mt(t,e,void 0,void 0,oi)??0}function Oi(t,e,n){if(n!=null){if(typeof n!="number"||!ul(n))throw Ac("int32");n|=0}ht(t,e,n)}function Ee(t,e,n){ht(t,e,va(n))}function An(t,e,n){qi(t,e,Va(n),"")}function Ko(t,e,n){{$r(t);const a=t.v;let o=0|a[ve];if(n==null)kt(a,o,e);else{var i=t=n===Ns?7:0|n[ve],s=As(t),r=s||Object.isFrozen(n);for(s||(t=0),r||(n=Jn(n),i=0,t=Cs(t,o),r=!1),t|=5,t|=(4&t?512&t?512:1024&t?1024:0:void 0)??1024,s=0;s<n.length;s++){const l=n[s],c=om(l);Object.is(l,c)||(r&&(n=Jn(n),i=0,t=Cs(t,o),r=!1),n[s]=c)}t!==i&&(r&&(n=Jn(n),t=Cs(t,o)),Vt(n,t)),kt(a,o,e,n)}}}function pl(t,e,n){$r(t),Es(t,e,Kt,2,!0).push(om(n))}var Hs=class{constructor(t,e,n){if(this.buffer=t,n&&!e)throw Error();this.g=e}};function tu(t,e){if(typeof t=="string")return new Hs(Yp(t),e);if(Array.isArray(t))return new Hs(new Uint8Array(t),e);if(t.constructor===Uint8Array)return new Hs(t,!1);if(t.constructor===ArrayBuffer)return t=new Uint8Array(t),new Hs(t,!1);if(t.constructor===ui)return e=kh(t)||new Uint8Array(0),new Hs(e,!0,t);if(t instanceof Uint8Array)return t=t.constructor===Uint8Array?t:new Uint8Array(t.buffer,t.byteOffset,t.byteLength),new Hs(t,!1);throw Error()}function nu(t,e){let n,i=0,s=0,r=0;const a=t.h;let o=t.g;do n=a[o++],i|=(127&n)<<r,r+=7;while(r<32&&128&n);if(r>32)for(s|=(127&n)>>4,r=3;r<32&&128&n;r+=7)n=a[o++],s|=(127&n)<<r;if(Rs(t,o),!(128&n))return e(i>>>0,s>>>0);throw Error()}function iu(t){let e=0,n=t.g;const i=n+10,s=t.h;for(;n<i;){const r=s[n++];if(e|=r,(128&r)==0)return Rs(t,n),!!(127&e)}throw Error()}function es(t){const e=t.h;let n=t.g,i=e[n++],s=127&i;if(128&i&&(i=e[n++],s|=(127&i)<<7,128&i&&(i=e[n++],s|=(127&i)<<14,128&i&&(i=e[n++],s|=(127&i)<<21,128&i&&(i=e[n++],s|=i<<28,128&i&&128&e[n++]&&128&e[n++]&&128&e[n++]&&128&e[n++]&&128&e[n++])))))throw Error();return Rs(t,n),s}function di(t){return es(t)>>>0}function Zo(t){var e=t.h;const n=t.g;var i=e[n],s=e[n+1];const r=e[n+2];return e=e[n+3],Rs(t,t.g+4),t=2*((s=(i<<0|s<<8|r<<16|e<<24)>>>0)>>31)+1,i=s>>>23&255,s&=8388607,i==255?s?NaN:t*(1/0):i==0?1401298464324817e-60*t*s:t*Math.pow(2,i-150)*(s+8388608)}function J_(t){return es(t)}function Rs(t,e){if(t.g=e,e>t.l)throw Error()}function vm(t,e){if(e<0)throw Error();const n=t.g;if((e=n+e)>t.l)throw Error();return t.g=e,n}function xm(t,e){if(e==0)return Ls();var n=vm(t,e);return t.Y&&t.j?n=t.h.subarray(n,n+e):(t=t.h,n=n===(e=n+e)?new Uint8Array(0):I_?t.slice(n,e):new Uint8Array(t.subarray(n,e))),n.length==0?Ls():new ui(n,Tr)}var Ud=[];function ym(t,e,n,i){if(Jo.length){const s=Jo.pop();return s.o(i),s.g.init(t,e,n,i),s}return new Q_(t,e,n,i)}function Mm(t){t.g.clear(),t.l=-1,t.h=-1,Jo.length<100&&Jo.push(t)}function Sm(t){var e=t.g;if(e.g==e.l)return!1;t.m=t.g.g;var n=di(t.g);if(e=n>>>3,!((n&=7)>=0&&n<=5)||e<1)throw Error();return t.l=e,t.h=n,!0}function ko(t){switch(t.h){case 0:t.h!=0?ko(t):iu(t.g);break;case 1:Rs(t=t.g,t.g+8);break;case 2:if(t.h!=2)ko(t);else{var e=di(t.g);Rs(t=t.g,t.g+e)}break;case 5:Rs(t=t.g,t.g+4);break;case 3:for(e=t.l;;){if(!Sm(t))throw Error();if(t.h==4){if(t.l!=e)throw Error();break}ko(t)}break;default:throw Error()}}function Ha(t,e,n){const i=t.g.l;var s=di(t.g);let r=(s=t.g.g+s)-i;if(r<=0&&(t.g.l=s,n(e,t,void 0,void 0,void 0),r=s-t.g.g),r)throw Error();return t.g.g=s,t.g.l=i,e}function su(t){var e=di(t.g),n=vm(t=t.g,e);if(t=t.h,d_){var i,s=t;(i=Fl)||(i=Fl=new TextDecoder("utf-8",{fatal:!0})),e=n+e,s=n===0&&e===s.length?s:s.subarray(n,e);try{var r=i.decode(s)}catch(o){if(Za===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Za=!0}catch{Za=!1}}throw!Za&&(Fl=void 0),o}}else{e=(r=n)+e,n=[];let o,l=null;for(;r<e;){var a=t[r++];a<128?n.push(a):a<224?r>=e?cs():(o=t[r++],a<194||(192&o)!=128?(r--,cs()):n.push((31&a)<<6|63&o)):a<240?r>=e-1?cs():(o=t[r++],(192&o)!=128||a===224&&o<160||a===237&&o>=160||(192&(i=t[r++]))!=128?(r--,cs()):n.push((15&a)<<12|(63&o)<<6|63&i)):a<=244?r>=e-2?cs():(o=t[r++],(192&o)!=128||o-144+(a<<28)>>30!=0||(192&(i=t[r++]))!=128||(192&(s=t[r++]))!=128?(r--,cs()):(a=(7&a)<<18|(63&o)<<12|(63&i)<<6|63&s,a-=65536,n.push(55296+(a>>10&1023),56320+(1023&a)))):cs(),n.length>=8192&&(l=_d(l,n),n.length=0)}r=_d(l,n)}return r}function Em(t){const e=di(t.g);return xm(t.g,e)}function ml(t,e,n){var i=di(t.g);for(i=t.g.g+i;t.g.g<i;)n.push(e(t.g))}var Q_=class{constructor(t,e,n,i){if(Ud.length){const s=Ud.pop();s.init(t,e,n,i),t=s}else t=new class{constructor(s,r,a,o){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(s,r,a,o)}init(s,r,a,{Y:o=!1,ea:l=!1}={}){this.Y=o,this.ea=l,s&&(s=tu(s,this.ea),this.h=s.buffer,this.j=s.g,this.m=r||0,this.l=a!==void 0?this.m+a:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(t,e,n,i);this.g=t,this.m=this.g.g,this.h=this.l=-1,this.o(i)}o({ha:t=!1}={}){this.ha=t}},Jo=[];function Nd(t){return t?/^\d+$/.test(t)?(hl(t),new Lc(yt,Ut)):null:e1||=new Lc(0,0)}var Lc=class{constructor(t,e){this.h=t>>>0,this.g=e>>>0}};let e1;function Fd(t){return t?/^-?\d+$/.test(t)?(hl(t),new Dc(yt,Ut)):null:t1||=new Dc(0,0)}var Dc=class{constructor(t,e){this.h=t>>>0,this.g=e>>>0}};let t1;function _r(t,e,n){for(;n>0||e>127;)t.g.push(127&e|128),e=(e>>>7|n<<25)>>>0,n>>>=7;t.g.push(e)}function Zr(t,e){for(;e>127;)t.g.push(127&e|128),e>>>=7;t.g.push(e)}function gl(t,e){if(e>=0)Zr(t,e);else{for(let n=0;n<9;n++)t.g.push(127&e|128),e>>=7;t.g.push(1)}}function ru(t){var e=yt;t.g.push(e>>>0&255),t.g.push(e>>>8&255),t.g.push(e>>>16&255),t.g.push(e>>>24&255)}function Lr(t,e){e.length!==0&&(t.l.push(e),t.h+=e.length)}function Gn(t,e,n){Zr(t.g,8*e+n)}function au(t,e){return Gn(t,e,2),e=t.g.end(),Lr(t,e),e.push(t.h),e}function ou(t,e){var n=e.pop();for(n=t.h+t.g.length()-n;n>127;)e.push(127&n|128),n>>>=7,t.h++;e.push(n),t.h++}function _l(t,e,n){Gn(t,e,2),Zr(t.g,n.length),Lr(t,t.g.end()),Lr(t,n)}function Qo(t,e,n,i){n!=null&&(e=au(t,e),i(n,t),ou(t,e))}function mi(){const t=class{constructor(){throw Error()}};return Object.setPrototypeOf(t,t.prototype),t}var lu=mi(),bm=mi(),cu=mi(),hu=mi(),uu=mi(),Tm=mi(),n1=mi(),vl=mi(),wm=mi(),Am=mi();function gi(t,e,n){var i=t.v;En&&En in i&&(i=i[En])&&delete i[e.g],e.h?e.j(t,e.h,e.g,n,e.l):e.j(t,e.g,n,e.l)}var xe=class{constructor(t,e){this.v=cm(t,e,void 0,2048)}toJSON(){return lm(this)}j(){var t=O1,e=this.v,n=t.g,i=En;if(Wr&&i&&e[i]?.[n]!=null&&wr(E_,3),e=t.g,Ed&&En&&Ed===void 0&&(i=(n=this.v)[En])&&(i=i.da))try{i(n,e,Y_)}catch(s){Vp(s)}return t.h?t.m(this,t.h,t.g,t.l):t.m(this,t.g,t.defaultValue,t.l)}clone(){const t=this.v,e=0|t[ve];return jh(this,t,e)?Yh(this,t,!0):new this.constructor(qr(t,e,!1))}};xe.prototype[Ar]=Cr,xe.prototype.toString=function(){return this.v.toString()};var Jr=class{constructor(t,e,n){this.g=t,this.h=e,t=lu,this.l=!!t&&n===t||!1}};function xl(t,e){return new Jr(t,e,lu)}function Cm(t,e,n,i,s){Qo(t,n,Dm(e,i),s)}const i1=xl((function(t,e,n,i,s){return t.h===2&&(Ha(t,Qh(e,i,n),s),!0)}),Cm),s1=xl((function(t,e,n,i,s){return t.h===2&&(Ha(t,Qh(e,i,n),s),!0)}),Cm);var yl=Symbol(),Ml=Symbol(),Ic=Symbol(),Od=Symbol(),Bd=Symbol();let Rm,Pm;function Os(t,e,n,i){var s=i[t];if(s)return s;(s={}).qa=i,s.T=(function(u){switch(typeof u){case"boolean":return $_||=[0,void 0,!0];case"number":return u>0?void 0:u===0?K_||=[0,void 0]:[-u,void 0];case"string":return[0,u];case"object":return u}})(i[0]);var r=i[1];let a=1;r&&r.constructor===Object&&(s.ba=r,typeof(r=i[++a])=="function"&&(s.ma=!0,Rm??=r,Pm??=i[a+1],r=i[a+=2]));const o={};for(;r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var l=0;l<r.length;l++)o[r[l]]=r;r=i[++a]}for(l=1;r!==void 0;){let u;typeof r=="number"&&(l+=r,r=i[++a]);var c=void 0;if(r instanceof Jr?u=r:(u=i1,a--),u?.l){r=i[++a],c=i;var h=a;typeof r=="function"&&(r=r(),c[h]=r),c=r}for(h=l+1,typeof(r=i[++a])=="number"&&r<0&&(h-=r,r=i[++a]);l<h;l++){const f=o[l];c?n(s,l,u,c,f):e(s,l,u,f)}}return i[t]=s}function Lm(t){return Array.isArray(t)?t[0]instanceof Jr?t:[s1,t]:[t,void 0]}function Dm(t,e){return t instanceof xe?t.v:Array.isArray(t)?ws(t,e):void 0}function du(t,e,n,i){const s=n.g;t[e]=i?(r,a,o)=>s(r,a,o,i):s}function fu(t,e,n,i,s){const r=n.g;let a,o;t[e]=(l,c,h)=>r(l,c,h,o||=Os(Ml,du,fu,i).T,a||=pu(i),s)}function pu(t){let e=t[Ic];if(e!=null)return e;const n=Os(Ml,du,fu,t);return e=n.ma?(i,s)=>Rm(i,s,n):(i,s)=>{for(;Sm(s)&&s.h!=4;){var r=s.l,a=n[r];if(a==null){var o=n.ba;o&&(o=o[r])&&(o=a1(o))!=null&&(a=n[r]=o)}if(a==null||!a(s,i,r)){if(a=(o=s).m,ko(o),o.ha)var l=void 0;else l=o.g.g-a,o.g.g=a,l=xm(o.g,l);a=void 0,o=i,l&&((a=o[En]??(o[En]=new Pc))[r]??(a[r]=[])).push(l)}}return(i=dl(i))&&(i.da=n.qa[Bd]),!0},t[Ic]=e,t[Bd]=r1.bind(t),e}function r1(t,e,n,i){var s=this[Ml];const r=this[Ic],a=ws(void 0,s.T),o=dl(t);if(o){var l=!1,c=s.ba;if(c){if(s=(h,u,f)=>{if(f.length!==0)if(c[u])for(const p of f){h=ym(p);try{l=!0,r(a,h)}finally{Mm(h)}}else i?.(t,u,f)},e==null)$o(o,s);else if(o!=null){const h=o[e];h&&s(o,e,h)}if(l){let h=0|t[ve];if(2&h&&2048&h&&!n?.Ka)throw Error();const u=Xr(h),f=(p,g)=>{if(Ni(t,p,u)!=null){if(n?.Qa===1)return;throw Error()}g!=null&&(h=kt(t,h,p,g,u)),delete o[p]};e==null?Zp(a,0|a[ve],((p,g)=>{f(p,g)})):f(e,Ni(a,e,u))}}}}function a1(t){const e=(t=Lm(t))[0].g;if(t=t[1]){const n=pu(t),i=Os(Ml,du,fu,t).T;return(s,r,a)=>e(s,r,a,i,n)}return e}function Sl(t,e,n){t[e]=n.h}function El(t,e,n,i){let s,r;const a=n.h;t[e]=(o,l,c)=>a(o,l,c,r||=Os(yl,Sl,El,i).T,s||=Im(i))}function Im(t){let e=t[Od];if(!e){const n=Os(yl,Sl,El,t);e=(i,s)=>Um(i,s,n),t[Od]=e}return e}function Um(t,e,n){Zp(t,0|t[ve],((i,s)=>{if(s!=null){var r=(function(a,o){var l=a[o];if(l)return l;if((l=a.ba)&&(l=l[o])){var c=(l=Lm(l))[0].h;if(l=l[1]){const h=Im(l),u=Os(yl,Sl,El,l).T;l=a.ma?Pm(u,h):(f,p,g)=>c(f,p,g,u,h)}else l=c;return a[o]=l}})(n,i);r?r(e,s,i):i<500||wr(Cc,3)}})),(t=dl(t))&&$o(t,((i,s,r)=>{for(Lr(e,e.g.end()),i=0;i<r.length;i++)Lr(e,kh(r[i])||new Uint8Array(0))}))}const o1=bn(0);function Qr(t,e){if(Array.isArray(e)){var n=0|e[ve];if(4&n)return e;for(var i=0,s=0;i<e.length;i++){const r=t(e[i]);r!=null&&(e[s++]=r)}return s<i&&(e.length=s),(t=-1537&(5|n))!==n&&Vt(e,t),2&t&&Object.freeze(e),e}}function rn(t,e,n){return new Jr(t,e,n)}function ea(t,e,n){return new Jr(t,e,n)}function an(t,e,n){kt(t,0|t[ve],e,n,Xr(0|t[ve]))}var l1=xl((function(t,e,n,i,s){if(t.h!==2)return!1;if(t=Jn(t=Ha(t,ws([void 0,void 0],i),s)),s=Xr(i=0|e[ve]),2&i)throw Error();let r=Ni(e,n,s);if(r instanceof Ui)(2&r.J)!=0?(r=r.V(),r.push(t),kt(e,i,n,r,s)):r.Ma(t);else if(Array.isArray(r)){var a=0|r[ve];8192&a||Vt(r,a|=8192),2&a&&(r=fm(r),kt(e,i,n,r,s)),r.push(t)}else kt(e,i,n,Ca([t]),s);return!0}),(function(t,e,n,i,s){if(e instanceof Ui)e.forEach(((r,a)=>{Qo(t,n,ws([a,r],i),s)}));else if(Array.isArray(e)){for(let r=0;r<e.length;r++){const a=e[r];Array.isArray(a)&&Qo(t,n,ws(a,i),s)}Ca(e)}}));function Nm(t,e,n){(e=oi(e))!=null&&(Gn(t,n,5),t=t.g,Gh(e),ru(t))}function Fm(t,e,n){if(e=(function(i){if(i==null)return i;const s=typeof i;if(s==="bigint")return String(za(64,i));if(Ga(i)){if(s==="string")return sm(i);if(s==="number")return Wh(i)}})(e),e!=null&&(typeof e=="string"&&Fd(e),e!=null))switch(Gn(t,n,0),typeof e){case"number":t=t.g,Rr(e),_r(t,yt,Ut);break;case"bigint":n=BigInt.asUintN(64,e),n=new Dc(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),_r(t.g,n.h,n.g);break;default:n=Fd(e),_r(t.g,n.h,n.g)}}function Om(t,e,n){(e=Yr(e))!=null&&e!=null&&(Gn(t,n,0),gl(t.g,e))}function Bm(t,e,n){(e=tm(e))!=null&&(Gn(t,n,0),t.g.g.push(e?1:0))}function km(t,e,n){(e=Kt(e))!=null&&_l(t,n,Gp(e))}function zm(t,e,n,i,s){Qo(t,n,Dm(e,i),s)}function Gm(t,e,n){(e=e==null||typeof e=="string"||e instanceof ui?e:void 0)!=null&&_l(t,n,tu(e,!0).buffer)}function Vm(t,e,n){(e=nm(e))!=null&&e!=null&&(Gn(t,n,0),Zr(t.g,e))}function Hm(t,e,n){return(t.h===5||t.h===2)&&(e=Kr(e,0|e[ve],n),t.h==2?ml(t,Zo,e):e.push(Zo(t.g)),!0)}var Nt=rn((function(t,e,n){return t.h===5&&(an(e,n,Zo(t.g)),!0)}),Nm,vl),c1=ea(Hm,(function(t,e,n){if((e=Qr(oi,e))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&(Gn(i,s,5),i=i.g,Gh(r),ru(i))}}),vl),mu=ea(Hm,(function(t,e,n){if((e=Qr(oi,e))!=null&&e.length){Gn(t,n,2),Zr(t.g,4*e.length);for(let i=0;i<e.length;i++)n=t.g,Gh(e[i]),ru(n)}}),vl),h1=rn((function(t,e,n){return t.h===5&&(an(e,n,(t=Zo(t.g))===0?void 0:t),!0)}),Nm,vl),ts=rn((function(t,e,n){return t.h!==0?t=!1:(an(e,n,nu(t.g,em)),t=!0),t}),Fm,Tm),zl=rn((function(t,e,n){return t.h!==0?e=!1:(an(e,n,(t=nu(t.g,em))===o1?void 0:t),e=!0),e}),Fm,Tm),u1=rn((function(t,e,n){return t.h!==0?t=!1:(an(e,n,nu(t.g,N_)),t=!0),t}),(function(t,e,n){if(e=(function(i){if(i==null)return i;var s=typeof i;if(s==="bigint")return String(F_(64,i));if(Ga(i)){if(s==="string")return s=Pr(Number(i)),Is(s)&&s>=0?i=String(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),(s=i[0]!=="-"&&((s=i.length)<20||s===20&&i<="18446744073709551615"))||(hl(i),i=Ra(yt,Ut))),i;if(s==="number")return(i=Pr(i))>=0&&Is(i)||(Rr(i),i=Qp(yt,Ut)),i}})(e),e!=null&&(typeof e=="string"&&Nd(e),e!=null))switch(Gn(t,n,0),typeof e){case"number":t=t.g,Rr(e),_r(t,yt,Ut);break;case"bigint":n=BigInt.asUintN(64,e),n=new Lc(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),_r(t.g,n.h,n.g);break;default:n=Nd(e),_r(t.g,n.h,n.g)}}),n1),Bt=rn((function(t,e,n){return t.h===0&&(an(e,n,es(t.g)),!0)}),Om,hu),Wa=ea((function(t,e,n){return(t.h===0||t.h===2)&&(e=Kr(e,0|e[ve],n),t.h==2?ml(t,es,e):e.push(es(t.g)),!0)}),(function(t,e,n){if((e=Qr(Yr,e))!=null&&e.length){n=au(t,n);for(let i=0;i<e.length;i++)gl(t.g,e[i]);ou(t,n)}}),hu),pr=rn((function(t,e,n){return t.h===0&&(an(e,n,(t=es(t.g))===0?void 0:t),!0)}),Om,hu),St=rn((function(t,e,n){return t.h===0&&(an(e,n,iu(t.g)),!0)}),Bm,bm),Ps=rn((function(t,e,n){return t.h===0&&(an(e,n,(t=iu(t.g))===!1?void 0:t),!0)}),Bm,bm),tn=ea((function(t,e,n){return t.h===2&&(t=su(t),Kr(e,0|e[ve],n).push(t),!0)}),(function(t,e,n){if((e=Qr(Kt,e))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&_l(i,s,Gp(r))}}),cu),ji=rn((function(t,e,n){return t.h===2&&(an(e,n,(t=su(t))===""?void 0:t),!0)}),km,cu),dt=rn((function(t,e,n){return t.h===2&&(an(e,n,su(t)),!0)}),km,cu),qt=(function(t,e,n=lu){return new Jr(t,e,n)})((function(t,e,n,i,s){return t.h===2&&(i=ws(void 0,i),Kr(e,0|e[ve],n).push(i),Ha(t,i,s),!0)}),(function(t,e,n,i,s){if(Array.isArray(e)){for(let r=0;r<e.length;r++)zm(t,e[r],n,i,s);1&(t=0|e[ve])||Vt(e,1|t)}})),vt=xl((function(t,e,n,i,s,r){if(t.h!==2)return!1;let a=0|e[ve];return pm(e,a,r,n,Xr(a)),Ha(t,e=Qh(e,i,n),s),!0}),zm),Wm=rn((function(t,e,n){return t.h===2&&(an(e,n,Em(t)),!0)}),Gm,wm),d1=ea((function(t,e,n){return(t.h===0||t.h===2)&&(e=Kr(e,0|e[ve],n),t.h==2?ml(t,di,e):e.push(di(t.g)),!0)}),(function(t,e,n){if((e=Qr(nm,e))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&(Gn(i,s,0),Zr(i.g,r))}}),uu),f1=rn((function(t,e,n){return t.h===0&&(an(e,n,(t=di(t.g))===0?void 0:t),!0)}),Vm,uu),nn=rn((function(t,e,n){return t.h===0&&(an(e,n,es(t.g)),!0)}),(function(t,e,n){(e=Yr(e))!=null&&(e=parseInt(e,10),Gn(t,n,0),gl(t.g,e))}),Am);class p1{constructor(e,n){var i=Rn;this.g=e,this.h=n,this.m=et,this.j=Re,this.defaultValue=void 0,this.l=i.Oa!=null?Jp:void 0}register(){ol(this)}}function _i(t,e){return new p1(t,e)}function rs(t,e){return(n,i)=>{{const r={ea:!0};i&&Object.assign(r,i),n=ym(n,void 0,void 0,r);try{const a=new t,o=a.v;pu(e)(o,n);var s=a}finally{Mm(n)}}return s}}function bl(t){return function(){const e=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){const a=this.g;return this.g=[],a}}}};Um(this.v,e,Os(yl,Sl,El,t)),Lr(e,e.g.end());const n=new Uint8Array(e.h),i=e.l,s=i.length;let r=0;for(let a=0;a<s;a++){const o=i[a];n.set(o,r),r+=o.length}return e.l=[n],n}}var kd=class extends xe{constructor(t){super(t)}},zd=[0,ji,rn((function(t,e,n){return t.h===2&&(an(e,n,(t=Em(t))===Ls()?void 0:t),!0)}),(function(t,e,n){if(e!=null){if(e instanceof xe){const i=e.Ra;return void(i?(e=i(e),e!=null&&_l(t,n,tu(e,!0).buffer)):wr(Cc,3))}if(Array.isArray(e))return void wr(Cc,3)}Gm(t,e,n)}),wm)];let Gl,Gd=globalThis.trustedTypes;function Vd(t){var e;return Gl===void 0&&(Gl=(function(){let n=null;if(!Gd)return n;try{const i=s=>s;n=Gd.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),t=(e=Gl)?e.createScriptURL(t):t,new class{constructor(n){this.g=n}toString(){return this.g+""}}(t)}function Ja(t,...e){if(e.length===0)return Vd(t[0]);let n=t[0];for(let i=0;i<e.length;i++)n+=encodeURIComponent(e[i])+t[i+1];return Vd(n)}var Xm=[0,Bt,nn,St,-1,Wa,nn,-1,St],m1=class extends xe{constructor(t){super(t)}},Ym=[0,St,dt,St,nn,-1,ea((function(t,e,n){return(t.h===0||t.h===2)&&(e=Kr(e,0|e[ve],n),t.h==2?ml(t,J_,e):e.push(es(t.g)),!0)}),(function(t,e,n){if((e=Qr(Yr,e))!=null&&e.length){n=au(t,n);for(let i=0;i<e.length;i++)gl(t.g,e[i]);ou(t,n)}}),Am),dt,-1,[0,St,-1],nn,St,-1],qm=[0,3,St,-1,2,[0,[2],Bt,vt,[0,rn((function(t,e,n){return t.h===0&&(an(e,n,di(t.g)),!0)}),Vm,uu)]],[0,nn,St,nn,St,nn,St,dt,-1],[0,[3,4],dt,-1,vt,[0,Bt],vt,[0,nn]],[0]],jm=[0,dt,-2],Hd=class extends xe{constructor(t){super(t)}},$m=[0],Km=[0,Bt,St,1,St,-4],Rn=class extends xe{constructor(t){super(t,2)}},zt={};zt[336783863]=[0,dt,St,-1,Bt,[0,[1,2,3,4,5,6,7,8,9],vt,$m,vt,Ym,vt,jm,vt,Km,vt,Xm,vt,[0,dt,-2],vt,[0,dt,nn],vt,qm,vt,[0,nn,-1,St]],[0,dt],St,[0,[1,3],[2,4],vt,[0,Wa],-1,vt,[0,tn],-1,qt,[0,dt,-1]],dt];var Wd=[0,zl,-1,Ps,-3,zl,Wa,ji,pr,zl,-1,Ps,pr,Ps,-2,ji];function xt(t,e){pl(t,3,e)}function qe(t,e){pl(t,4,e)}var pn=class extends xe{constructor(t){super(t,500)}o(t){return Re(this,0,7,t)}},Sa=[-1,{}],Xd=[0,dt,1,Sa],Yd=[0,dt,tn,Sa];function Vn(t,e){eu(t,1,pn,e)}function bt(t,e){pl(t,10,e)}function nt(t,e){pl(t,15,e)}var Pn=class extends xe{constructor(t){super(t,500)}o(t){return Re(this,0,1001,t)}},Zm=[-500,qt,[-500,ji,-1,tn,-3,[-2,zt,St],qt,zd,pr,-1,Xd,Yd,qt,[0,ji,Ps],ji,Wd,pr,tn,987,tn],4,qt,[-500,dt,-1,[-1,{}],998,dt],qt,[-500,dt,tn,-1,[-2,{},St],997,tn,-1],pr,qt,[-500,dt,tn,Sa,998,tn],tn,pr,Xd,Yd,qt,[0,ji,-1,Sa],tn,-2,Wd,ji,-1,Ps,[0,Ps,f1],978,Sa,qt,zd];Pn.prototype.g=bl(Zm);var g1=rs(Pn,Zm),_1=class extends xe{constructor(t){super(t)}},Jm=class extends xe{constructor(t){super(t)}g(){return Fi(this,_1,1)}},Qm=[0,qt,[0,Bt,Nt,dt,-1]],Tl=rs(Jm,Qm),v1=class extends xe{constructor(t){super(t)}},x1=class extends xe{constructor(t){super(t)}},Vl=class extends xe{constructor(t){super(t)}l(){return et(this,v1,2)}g(){return Fi(this,x1,5)}},e0=rs(class extends xe{constructor(t){super(t)}},[0,tn,Wa,mu,[0,nn,[0,Bt,-3],[0,Nt,-3],[0,Bt,-1,[0,qt,[0,Bt,-2]]],qt,[0,Nt,-1,dt,Nt]],dt,-1,ts,qt,[0,Bt,Nt],tn,ts]),t0=class extends xe{constructor(t){super(t)}},vr=rs(class extends xe{constructor(t){super(t)}},[0,qt,[0,Nt,-4]]),n0=class extends xe{constructor(t){super(t)}},Xa=rs(class extends xe{constructor(t){super(t)}},[0,qt,[0,Nt,-4]]),y1=class extends xe{constructor(t){super(t)}},M1=[0,Bt,-1,mu,nn],i0=class extends xe{constructor(t){super(t)}};i0.prototype.g=bl([0,Nt,-4,ts]);var S1=class extends xe{constructor(t){super(t)}},E1=rs(class extends xe{constructor(t){super(t)}},[0,qt,[0,1,Bt,dt,Qm],ts]),qd=class extends xe{constructor(t){super(t)}},b1=class extends xe{constructor(t){super(t)}na(){const t=Mt(this,1,void 0,void 0,dm);return t??Ls()}},T1=class extends xe{constructor(t){super(t)}},s0=[1,2],w1=rs(class extends xe{constructor(t){super(t)}},[0,qt,[0,s0,vt,[0,mu],vt,[0,Wm],Bt,dt],ts]),gu=class extends xe{constructor(t){super(t)}},r0=[0,dt,Bt,Nt,tn,-1],jd=class extends xe{constructor(t){super(t)}},A1=[0,St,-1],$d=class extends xe{constructor(t){super(t)}},zo=[1,2,3,4,5,6],el=class extends xe{constructor(t){super(t)}g(){return Mt(this,1,void 0,void 0,dm)!=null}l(){return Kt(Mt(this,2))!=null}},Ct=class extends xe{constructor(t){super(t)}g(){return tm(Mt(this,2))??!1}},a0=[0,Wm,dt,[0,Bt,ts,-1],[0,u1,ts]],Ot=[0,a0,St,[0,zo,vt,Km,vt,Ym,vt,Xm,vt,$m,vt,jm,vt,qm],nn],wl=class extends xe{constructor(t){super(t)}},_u=[0,Ot,Nt,-1,Bt],C1=_i(502141897,wl);zt[502141897]=_u;var R1=rs(class extends xe{constructor(t){super(t)}},[0,[0,nn,-1,c1,d1],M1]),o0=class extends xe{constructor(t){super(t)}},l0=class extends xe{constructor(t){super(t)}},Uc=[0,Ot,Nt,[0,Ot],St],P1=_i(508968150,l0);zt[508968150]=[0,Ot,_u,Uc,Nt,[0,[0,a0]]],zt[508968149]=Uc;var Ws=class extends xe{constructor(t){super(t)}l(){return et(this,gu,2)}g(){ht(this,2)}},c0=[0,Ot,r0];zt[478825465]=c0;var L1=class extends xe{constructor(t){super(t)}},h0=class extends xe{constructor(t){super(t)}},vu=class extends xe{constructor(t){super(t)}},xu=class extends xe{constructor(t){super(t)}},u0=class extends xe{constructor(t){super(t)}},Kd=[0,Ot,[0,Ot],c0,-1],d0=[0,Ot,Nt,Bt],yu=[0,Ot,Nt],f0=[0,Ot,d0,yu,Nt],D1=_i(479097054,u0);zt[479097054]=[0,Ot,f0,Kd],zt[463370452]=Kd,zt[464864288]=d0;var I1=_i(462713202,xu);zt[462713202]=f0,zt[474472470]=yu;var U1=class extends xe{constructor(t){super(t)}},p0=class extends xe{constructor(t){super(t)}},m0=class extends xe{constructor(t){super(t)}},g0=class extends xe{constructor(t){super(t)}},Mu=[0,Ot,Nt,-1,Bt],Nc=[0,Ot,Nt,St];g0.prototype.g=bl([0,Ot,yu,[0,Ot],_u,Uc,Mu,Nc]);var _0=class extends xe{constructor(t){super(t)}},N1=_i(456383383,_0);zt[456383383]=[0,Ot,r0];var v0=class extends xe{constructor(t){super(t)}},F1=_i(476348187,v0);zt[476348187]=[0,Ot,A1];var x0=class extends xe{constructor(t){super(t)}},Zd=class extends xe{constructor(t){super(t)}},y0=[0,nn,-1],O1=_i(458105876,class extends xe{constructor(t){super(t)}g(){let t;var e=this.v;const n=0|e[ve];return t=wn(this,n),e=(function(i,s,r,a){var o=Zd;!a&&jr(i)&&(r=0|(s=i.v)[ve]);var l=Ni(s,2);if(i=!1,l==null){if(a)return Ld();l=[]}else if(l.constructor===Ui){if(!(2&l.J)||a)return l;l=l.V()}else Array.isArray(l)?i=!!(2&(0|l[ve])):l=[];if(a){if(!l.length)return Ld();i||(i=!0,ka(l))}else i&&(i=!1,Ca(l),l=fm(l));return!i&&32&r&&Ba(l,32),r=kt(s,r,2,a=new Ui(l,o,k_,void 0)),i||Fs(s,r),a})(this,e,n,t),!t&&Zd&&(e.ra=!0),e}});zt[458105876]=[0,y0,l1,[!0,ts,[0,dt,-1,tn]],[0,Wa,St,nn]];var Su=class extends xe{constructor(t){super(t)}},M0=_i(458105758,Su);zt[458105758]=[0,Ot,dt,y0];var Hl=class extends xe{constructor(t){super(t)}},Jd=[0,h1,-1,Ps],B1=class extends xe{constructor(t){super(t)}},S0=class extends xe{constructor(t){super(t)}},Fc=[1,2];S0.prototype.g=bl([0,Fc,vt,Jd,vt,[0,qt,Jd]]);var E0=class extends xe{constructor(t){super(t)}},k1=_i(443442058,E0);zt[443442058]=[0,Ot,dt,Bt,Nt,tn,-1,St,Nt],zt[514774813]=Mu;var b0=class extends xe{constructor(t){super(t)}},z1=_i(516587230,b0);function Oc(t,e){return e=e?e.clone():new gu,t.displayNamesLocale!==void 0?ht(e,1,Va(t.displayNamesLocale)):t.displayNamesLocale===void 0&&ht(e,1),t.maxResults!==void 0?Oi(e,2,t.maxResults):"maxResults"in t&&ht(e,2),t.scoreThreshold!==void 0?Ee(e,3,t.scoreThreshold):"scoreThreshold"in t&&ht(e,3),t.categoryAllowlist!==void 0?Ko(e,4,t.categoryAllowlist):"categoryAllowlist"in t&&ht(e,4),t.categoryDenylist!==void 0?Ko(e,5,t.categoryDenylist):"categoryDenylist"in t&&ht(e,5),e}function T0(t){const e=Number(t);return Number.isSafeInteger(e)?e:String(t)}function Eu(t,e=-1,n=""){return{categories:t.map((i=>({index:kn(i,1)??0??-1,score:Pt(i,2)??0,categoryName:Kt(Mt(i,3))??""??"",displayName:Kt(Mt(i,4))??""??""}))),headIndex:e,headName:n}}function G1(t){const e={classifications:Fi(t,S1,1).map((n=>Eu(et(n,Jm,4)?.g()??[],kn(n,2)??0,Kt(Mt(n,3))??"")))};return(function(n){return n==null?n:typeof n=="bigint"?(Rc(n)?n=Number(n):(n=za(64,n),n=Rc(n)?Number(n):String(n)),n):Ga(n)?typeof n=="number"?Wh(n):sm(n):void 0})(Mt(t,2,void 0,void 0,jo))!=null&&(e.timestampMs=T0(Mt(t,2,void 0,void 0,jo)??hm)),e}function w0(t){var e=Es(t,3,oi,Ss()),n=Es(t,2,Yr,Ss()),i=Es(t,1,Kt,Ss()),s=Es(t,9,Kt,Ss());const r={categories:[],keypoints:[]};for(let a=0;a<e.length;a++)r.categories.push({score:e[a],index:n[a]??-1,categoryName:i[a]??"",displayName:s[a]??""});if((e=et(t,Vl,4)?.l())&&(r.boundingBox={originX:kn(e,1,ki)??0,originY:kn(e,2,ki)??0,width:kn(e,3,ki)??0,height:kn(e,4,ki)??0,angle:0}),et(t,Vl,4)?.g().length)for(const a of et(t,Vl,4).g())r.keypoints.push({x:Mt(a,1,void 0,ki,oi)??0,y:Mt(a,2,void 0,ki,oi)??0,score:Mt(a,4,void 0,ki,oi)??0,label:Kt(Mt(a,3,void 0,ki))??""});return r}function Al(t){const e=[];for(const n of Fi(t,n0,1))e.push({x:Pt(n,1)??0,y:Pt(n,2)??0,z:Pt(n,3)??0,visibility:Pt(n,4)??0});return e}function Ea(t){const e=[];for(const n of Fi(t,t0,1))e.push({x:Pt(n,1)??0,y:Pt(n,2)??0,z:Pt(n,3)??0,visibility:Pt(n,4)??0});return e}function Qd(t){return Array.from(t,(e=>e>127?e-256:e))}function ef(t,e){if(t.length!==e.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${t.length} vs. ${e.length}).`);let n=0,i=0,s=0;for(let r=0;r<t.length;r++)n+=t[r]*e[r],i+=t[r]*t[r],s+=e[r]*e[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}let Qa;zt[516587230]=[0,Ot,Mu,Nc,Nt],zt[518928384]=Nc;const V1=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function A0(t){if(t)return!0;if(Qa===void 0)try{await WebAssembly.instantiate(V1),Qa=!0}catch{Qa=!1}return Qa}async function eo(t,e,n){return{wasmLoaderPath:`${e}/${t}_${n=`wasm${n?"_module":""}${await A0(n)?"":"_nosimd"}_internal`}.js`,wasmBinaryPath:`${e}/${t}_${n}.wasm`}}var dr=class{};function C0(){var t=navigator;return typeof OffscreenCanvas<"u"&&(!(function(e=navigator){return(e=e.userAgent).includes("Safari")&&!e.includes("Chrome")})(t)||!!((t=t.userAgent.match(/Version\/([\d]+).*Safari/))&&t.length>=1&&Number(t[1])>=17))}async function tf(t){if(typeof importScripts!="function"){const e=document.createElement("script");return e.src=t.toString(),e.crossOrigin="anonymous",new Promise(((n,i)=>{e.addEventListener("load",(()=>{n()}),!1),e.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(e)}))}try{importScripts(t.toString())}catch(e){if(!(e instanceof TypeError))throw e;{const n=self.import;n?await n(t.toString()):await import(t.toString())}}}function R0(t){return t.videoWidth!==void 0?[t.videoWidth,t.videoHeight]:t.naturalWidth!==void 0?[t.naturalWidth,t.naturalHeight]:t.displayWidth!==void 0?[t.displayWidth,t.displayHeight]:[t.width,t.height]}function Me(t,e,n){t.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(e=t.i.stringToNewUTF8(e)),t.i._free(e)}function nf(t,e,n){if(!t.i.canvas)throw Error("No OpenGL canvas configured.");if(n?t.i._bindTextureToStream(n):t.i._bindTextureToCanvas(),!(n=t.i.canvas.getContext("webgl2")||t.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");t.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,e),t.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);const[i,s]=R0(e);return!t.l||i===t.i.canvas.width&&s===t.i.canvas.height||(t.i.canvas.width=i,t.i.canvas.height=s),[i,s]}function sf(t,e,n){t.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");const i=new Uint32Array(e.length);for(let s=0;s<e.length;s++)i[s]=t.i.stringToNewUTF8(e[s]);e=t.i._malloc(4*i.length),t.i.HEAPU32.set(i,e>>2),n(e);for(const s of i)t.i._free(s);t.i._free(e)}function si(t,e,n){t.i.simpleListeners=t.i.simpleListeners||{},t.i.simpleListeners[e]=n}function zi(t,e,n){let i=[];t.i.simpleListeners=t.i.simpleListeners||{},t.i.simpleListeners[e]=(s,r,a)=>{r?(n(i,a),i=[]):i.push(s)}}dr.forVisionTasks=function(t,e=!1){return eo("vision",t??Ja``,e)},dr.forTextTasks=function(t,e=!1){return eo("text",t??Ja``,e)},dr.forGenAiTasks=function(t,e=!1){return eo("genai",t??Ja``,e)},dr.forAudioTasks=function(t,e=!1){return eo("audio",t??Ja``,e)},dr.isSimdSupported=function(t=!1){return A0(t)};async function H1(t,e,n,i){return t=await(async(s,r,a,o,l)=>{if(r&&await tf(r),!self.ModuleFactory||a&&(await tf(a),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&l&&((r=self.Module).locateFile=l.locateFile,l.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=l.mainScriptUrlOrBlob)),l=await self.ModuleFactory(self.Module||l),self.ModuleFactory=self.Module=void 0,new s(l,o)})(t,n.wasmLoaderPath,n.assetLoaderPath,e,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s}),await t.o(i),t}function Wl(t,e){const n=et(t.baseOptions,el,1)||new el;typeof e=="string"?(ht(n,2,Va(e)),ht(n,1)):e instanceof Uint8Array&&(ht(n,1,zh(e,!1)),ht(n,2)),Re(t.baseOptions,0,1,n)}function rf(t){try{const e=t.H.length;if(e===1)throw Error(t.H[0].message);if(e>1)throw Error("Encountered multiple errors: "+t.H.map((n=>n.message)).join(", "))}finally{t.H=[]}}function de(t,e){t.C=Math.max(t.C,e)}function Cl(t,e){t.B=new pn,An(t.B,2,"PassThroughCalculator"),xt(t.B,"free_memory"),qe(t.B,"free_memory_unused_out"),bt(e,"free_memory"),Vn(e,t.B)}function Dr(t,e){xt(t.B,e),qe(t.B,e+"_unused_out")}function Rl(t){t.g.addBoolToStream(!0,"free_memory",t.C)}var Bc=class{constructor(t){this.g=t,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(t,e=!0){if(e){const n=t.baseOptions||{};if(t.baseOptions?.modelAssetBuffer&&t.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(et(this.baseOptions,el,1)?.g()||et(this.baseOptions,el,1)?.l()||t.baseOptions?.modelAssetBuffer||t.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,s){let r=et(i.baseOptions,$d,3);if(!r){var a=r=new $d,o=new Hd;Ma(a,4,zo,o)}"delegate"in s&&(s.delegate==="GPU"?(s=r,a=new m1,Ma(s,2,zo,a)):(s=r,a=new Hd,Ma(s,4,zo,a))),Re(i.baseOptions,0,3,r)})(this,n),n.modelAssetPath)return fetch(n.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${n.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),Wl(this,"/model.dat"),this.m(),this.L()}));if(n.modelAssetBuffer instanceof Uint8Array)Wl(this,n.modelAssetBuffer);else if(n.modelAssetBuffer)return(async function(i){const s=[];for(var r=0;;){const{done:a,value:o}=await i.read();if(a)break;s.push(o),r+=o.length}if(s.length===0)return new Uint8Array(0);if(s.length===1)return s[0];i=new Uint8Array(r),r=0;for(const a of s)i.set(a,r),r+=a.length;return i})(n.modelAssetBuffer).then((i=>{Wl(this,i),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let t;if(this.g.ca((e=>{t=g1(e)})),!t)throw Error("Failed to retrieve CalculatorGraphConfig");return t}setGraph(t,e){this.g.attachErrorListener(((n,i)=>{this.H.push(Error(i))})),this.g.Ja(),this.g.setGraph(t,e),this.B=void 0,rf(this)}finishProcessing(){this.g.finishProcessing(),rf(this)}close(){this.B=void 0,this.g.closeGraph()}};function Zi(t,e){if(!t)throw Error(`Unable to obtain required WebGL resource: ${e}`);return t}Bc.prototype.close=Bc.prototype.close;class W1{constructor(e,n,i,s){this.g=e,this.h=n,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}}function af(t,e,n){const i=t.g;if(n=Zi(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,e),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(t.h,n),n}function of(t,e){const n=t.g,i=Zi(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);const s=Zi(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(t.O),n.vertexAttribPointer(t.O,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);const r=Zi(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(t.L),n.vertexAttribPointer(t.L,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(e?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new W1(n,i,s,r)}function bu(t,e){if(t.g){if(e!==t.g)throw Error("Cannot change GL context once initialized")}else t.g=e}function X1(t,e,n,i){return bu(t,e),t.h||(t.m(),t.D()),n?(t.u||(t.u=of(t,!0)),n=t.u):(t.A||(t.A=of(t,!1)),n=t.A),e.useProgram(t.h),n.bind(),t.l(),t=i(),n.g.bindVertexArray(null),t}function P0(t,e,n){return bu(t,e),t=Zi(e.createTexture(),"Failed to create texture"),e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n??e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,n??e.LINEAR),e.bindTexture(e.TEXTURE_2D,null),t}function L0(t,e,n){bu(t,e),t.B||(t.B=Zi(e.createFramebuffer(),"Failed to create framebuffe.")),e.bindFramebuffer(e.FRAMEBUFFER,t.B),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0)}function Y1(t){t.g?.bindFramebuffer(t.g.FRAMEBUFFER,null)}var D0=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){const t=this.g;if(this.h=Zi(t.createProgram(),"Failed to create WebGL program"),this.X=af(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,t.VERTEX_SHADER),this.W=af(this,this.H(),t.FRAGMENT_SHADER),t.linkProgram(this.h),!t.getProgramParameter(this.h,t.LINK_STATUS))throw Error(`Error during program linking: ${t.getProgramInfoLog(this.h)}`);this.O=t.getAttribLocation(this.h,"aVertex"),this.L=t.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){const t=this.g;t.deleteProgram(this.h),t.deleteShader(this.X),t.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}};function Ai(t,e){switch(e){case 0:return t.g.find((n=>n instanceof Uint8Array));case 1:return t.g.find((n=>n instanceof Float32Array));case 2:return t.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${e}`)}}function kc(t){var e=Ai(t,1);if(!e){if(e=Ai(t,0))e=new Float32Array(e).map((i=>i/255));else{e=new Float32Array(t.width*t.height);const i=Ir(t);var n=Tu(t);if(L0(n,i,I0(t)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(t.width*t.height*4),i.readPixels(0,0,t.width,t.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<e.length;++s,r+=4)e[s]=n[r]}else i.readPixels(0,0,t.width,t.height,i.RED,i.FLOAT,e)}t.g.push(e)}return e}function I0(t){let e=Ai(t,2);if(!e){const n=Ir(t);e=N0(t);const i=kc(t),s=U0(t);n.texImage2D(n.TEXTURE_2D,0,s,t.width,t.height,0,n.RED,n.FLOAT,i),zc(t)}return e}function Ir(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.h||(t.h=Zi(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.h}function U0(t){if(t=Ir(t),!to)if(t.getExtension("EXT_color_buffer_float")&&t.getExtension("OES_texture_float_linear")&&t.getExtension("EXT_float_blend"))to=t.R32F;else{if(!t.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");to=t.R16F}return to}function Tu(t){return t.l||(t.l=new D0),t.l}function N0(t){const e=Ir(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);let n=Ai(t,2);return n||(n=P0(Tu(t),e,t.m?e.LINEAR:e.NEAREST),t.g.push(n),t.j=!0),e.bindTexture(e.TEXTURE_2D,n),n}function zc(t){t.h.bindTexture(t.h.TEXTURE_2D,null)}var to,Yt=class{constructor(t,e,n,i,s,r,a){this.g=t,this.m=e,this.j=n,this.canvas=i,this.l=s,this.width=r,this.height=a,this.j&&--lf===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!Ai(this,0)}ka(){return!!Ai(this,1)}R(){return!!Ai(this,2)}ja(){return(e=Ai(t=this,0))||(e=kc(t),e=new Uint8Array(e.map((n=>Math.round(255*n)))),t.g.push(e)),e;var t,e}ia(){return kc(this)}N(){return I0(this)}clone(){const t=[];for(const e of this.g){let n;if(e instanceof Uint8Array)n=new Uint8Array(e);else if(e instanceof Float32Array)n=new Float32Array(e);else{if(!(e instanceof WebGLTexture))throw Error(`Type is not supported: ${e}`);{const i=Ir(this),s=Tu(this);i.activeTexture(i.TEXTURE1),n=P0(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);const r=U0(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),L0(s,i,n),X1(s,i,!1,(()=>{N0(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),zc(this)})),Y1(s),zc(this)}}t.push(n)}return new Yt(t,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Ir(this).deleteTexture(Ai(this,2)),lf=-1}};Yt.prototype.close=Yt.prototype.close,Yt.prototype.clone=Yt.prototype.clone,Yt.prototype.getAsWebGLTexture=Yt.prototype.N,Yt.prototype.getAsFloat32Array=Yt.prototype.ia,Yt.prototype.getAsUint8Array=Yt.prototype.ja,Yt.prototype.hasWebGLTexture=Yt.prototype.R,Yt.prototype.hasFloat32Array=Yt.prototype.ka,Yt.prototype.hasUint8Array=Yt.prototype.Fa;var lf=250;function ti(...t){return t.map((([e,n])=>({start:e,end:n})))}const q1=(function(t){return class extends t{Ja(){this.i._registerModelResourcesGraphService()}}})((cf=class{constructor(t,e){this.l=!0,this.i=t,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",e!==void 0?this.i.canvas=e:C0()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(t){const e=await(await fetch(t)).arrayBuffer();t=!(t.endsWith(".pbtxt")||t.endsWith(".textproto")),this.setGraph(new Uint8Array(e),t)}setGraphFromString(t){this.setGraph(new TextEncoder().encode(t),!1)}setGraph(t,e){const n=t.length,i=this.i._malloc(n);this.i.HEAPU8.set(t,i),e?this.i._changeBinaryGraph(n,i):this.i._changeTextGraph(n,i),this.i._free(i)}configureAudio(t,e,n,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Me(this,i||"input_audio",(r=>{Me(this,s=s||"audio_header",(a=>{this.i._configureAudio(r,a,t,e??0,n)}))}))}setAutoResizeCanvas(t){this.l=t}setAutoRenderToScreen(t){this.i._setAutoRenderToScreen(t)}setGpuBufferVerticalFlip(t){this.i.gpuOriginForWebTexturesIsBottomLeft=t}ca(t){si(this,"__graph_config__",(e=>{t(e)})),Me(this,"__graph_config__",(e=>{this.i._getGraphConfig(e,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(t){this.i.errorListener=t}attachEmptyPacketListener(t,e){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[t]=e}addAudioToStream(t,e,n){this.addAudioToStreamWithShape(t,0,0,e,n)}addAudioToStreamWithShape(t,e,n,i,s){const r=4*t.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(t,this.g/4),Me(this,i,(a=>{this.i._addAudioToInputStream(this.g,e,n,a,s)}))}addGpuBufferToStream(t,e,n){Me(this,e,(i=>{const[s,r]=nf(this,t,i);this.i._addBoundTextureToStream(i,s,r,n)}))}addBoolToStream(t,e,n){Me(this,e,(i=>{this.i._addBoolToInputStream(t,i,n)}))}addDoubleToStream(t,e,n){Me(this,e,(i=>{this.i._addDoubleToInputStream(t,i,n)}))}addFloatToStream(t,e,n){Me(this,e,(i=>{this.i._addFloatToInputStream(t,i,n)}))}addIntToStream(t,e,n){Me(this,e,(i=>{this.i._addIntToInputStream(t,i,n)}))}addUintToStream(t,e,n){Me(this,e,(i=>{this.i._addUintToInputStream(t,i,n)}))}addStringToStream(t,e,n){Me(this,e,(i=>{Me(this,t,(s=>{this.i._addStringToInputStream(s,i,n)}))}))}addStringRecordToStream(t,e,n){Me(this,e,(i=>{sf(this,Object.keys(t),(s=>{sf(this,Object.values(t),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(t).length,i,n)}))}))}))}addProtoToStream(t,e,n,i){Me(this,n,(s=>{Me(this,e,(r=>{const a=this.i._malloc(t.length);this.i.HEAPU8.set(t,a),this.i._addProtoToInputStream(a,t.length,r,s,i),this.i._free(a)}))}))}addEmptyPacketToStream(t,e){Me(this,t,(n=>{this.i._addEmptyPacketToInputStream(n,e)}))}addBoolVectorToStream(t,e,n){Me(this,e,(i=>{const s=this.i._allocateBoolVector(t.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(const r of t)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,n)}))}addDoubleVectorToStream(t,e,n){Me(this,e,(i=>{const s=this.i._allocateDoubleVector(t.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(const r of t)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,n)}))}addFloatVectorToStream(t,e,n){Me(this,e,(i=>{const s=this.i._allocateFloatVector(t.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(const r of t)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,n)}))}addIntVectorToStream(t,e,n){Me(this,e,(i=>{const s=this.i._allocateIntVector(t.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(const r of t)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,n)}))}addUintVectorToStream(t,e,n){Me(this,e,(i=>{const s=this.i._allocateUintVector(t.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(const r of t)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,n)}))}addStringVectorToStream(t,e,n){Me(this,e,(i=>{const s=this.i._allocateStringVector(t.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(const r of t)Me(this,r,(a=>{this.i._addStringVectorEntry(s,a)}));this.i._addStringVectorToInputStream(s,i,n)}))}addBoolToInputSidePacket(t,e){Me(this,e,(n=>{this.i._addBoolToInputSidePacket(t,n)}))}addDoubleToInputSidePacket(t,e){Me(this,e,(n=>{this.i._addDoubleToInputSidePacket(t,n)}))}addFloatToInputSidePacket(t,e){Me(this,e,(n=>{this.i._addFloatToInputSidePacket(t,n)}))}addIntToInputSidePacket(t,e){Me(this,e,(n=>{this.i._addIntToInputSidePacket(t,n)}))}addUintToInputSidePacket(t,e){Me(this,e,(n=>{this.i._addUintToInputSidePacket(t,n)}))}addStringToInputSidePacket(t,e){Me(this,e,(n=>{Me(this,t,(i=>{this.i._addStringToInputSidePacket(i,n)}))}))}addProtoToInputSidePacket(t,e,n){Me(this,n,(i=>{Me(this,e,(s=>{const r=this.i._malloc(t.length);this.i.HEAPU8.set(t,r),this.i._addProtoToInputSidePacket(r,t.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(t,e){Me(this,e,(n=>{const i=this.i._allocateBoolVector(t.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(const s of t)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,n)}))}addDoubleVectorToInputSidePacket(t,e){Me(this,e,(n=>{const i=this.i._allocateDoubleVector(t.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(const s of t)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,n)}))}addFloatVectorToInputSidePacket(t,e){Me(this,e,(n=>{const i=this.i._allocateFloatVector(t.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(const s of t)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,n)}))}addIntVectorToInputSidePacket(t,e){Me(this,e,(n=>{const i=this.i._allocateIntVector(t.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(const s of t)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,n)}))}addUintVectorToInputSidePacket(t,e){Me(this,e,(n=>{const i=this.i._allocateUintVector(t.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(const s of t)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,n)}))}addStringVectorToInputSidePacket(t,e){Me(this,e,(n=>{const i=this.i._allocateStringVector(t.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(const s of t)Me(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,n)}))}attachBoolListener(t,e){si(this,t,e),Me(this,t,(n=>{this.i._attachBoolListener(n)}))}attachBoolVectorListener(t,e){zi(this,t,e),Me(this,t,(n=>{this.i._attachBoolVectorListener(n)}))}attachIntListener(t,e){si(this,t,e),Me(this,t,(n=>{this.i._attachIntListener(n)}))}attachIntVectorListener(t,e){zi(this,t,e),Me(this,t,(n=>{this.i._attachIntVectorListener(n)}))}attachUintListener(t,e){si(this,t,e),Me(this,t,(n=>{this.i._attachUintListener(n)}))}attachUintVectorListener(t,e){zi(this,t,e),Me(this,t,(n=>{this.i._attachUintVectorListener(n)}))}attachDoubleListener(t,e){si(this,t,e),Me(this,t,(n=>{this.i._attachDoubleListener(n)}))}attachDoubleVectorListener(t,e){zi(this,t,e),Me(this,t,(n=>{this.i._attachDoubleVectorListener(n)}))}attachFloatListener(t,e){si(this,t,e),Me(this,t,(n=>{this.i._attachFloatListener(n)}))}attachFloatVectorListener(t,e){zi(this,t,e),Me(this,t,(n=>{this.i._attachFloatVectorListener(n)}))}attachStringListener(t,e){si(this,t,e),Me(this,t,(n=>{this.i._attachStringListener(n)}))}attachStringVectorListener(t,e){zi(this,t,e),Me(this,t,(n=>{this.i._attachStringVectorListener(n)}))}attachProtoListener(t,e,n){si(this,t,e),Me(this,t,(i=>{this.i._attachProtoListener(i,n||!1)}))}attachProtoVectorListener(t,e,n){zi(this,t,e),Me(this,t,(i=>{this.i._attachProtoVectorListener(i,n||!1)}))}attachAudioListener(t,e,n){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),si(this,t,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),e(i,s)})),Me(this,t,(i=>{this.i._attachAudioListener(i,n||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends cf{get ga(){return this.i}pa(t,e,n){Me(this,e,(i=>{const[s,r]=nf(this,t,i);this.ga._addBoundTextureAsImageToStream(i,s,r,n)}))}Z(t,e){si(this,t,e),Me(this,t,(n=>{this.ga._attachImageListener(n)}))}aa(t,e){zi(this,t,e),Me(this,t,(n=>{this.ga._attachImageVectorListener(n)}))}}));var cf,ni=class extends q1{};async function Je(t,e,n){return(async function(i,s,r,a){return H1(i,s,r,a)})(t,n.canvas??(C0()?void 0:document.createElement("canvas")),e,n)}function F0(t,e,n,i){if(t.U){const r=new i0;if(n?.regionOfInterest){if(!t.oa)throw Error("This task doesn't support region-of-interest.");var s=n.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");Ee(r,1,(s.left+s.right)/2),Ee(r,2,(s.top+s.bottom)/2),Ee(r,4,s.right-s.left),Ee(r,3,s.bottom-s.top)}else Ee(r,1,.5),Ee(r,2,.5),Ee(r,4,1),Ee(r,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90°.");if(Ee(r,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){const[a,o]=R0(e);n=Pt(r,3)*o/a,s=Pt(r,4)*a/o,Ee(r,4,n),Ee(r,3,s)}}t.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",t.U,i)}t.g.pa(e,t.X,i??performance.now()),t.finishProcessing()}function ii(t,e,n){if(t.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");F0(t,e,n,t.C+1)}function vi(t,e,n,i){if(!t.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");F0(t,e,n,i)}function Ur(t,e,n,i){var s=e.data;const r=e.width,a=r*(e=e.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==a)throw Error("Unsupported channel count: "+s.length/a);return t=new Yt([s],n,!1,t.g.i.canvas,t.P,r,e),i?t.clone():t}var Cn=class extends Bc{constructor(t,e,n,i){super(t),this.g=t,this.X=e,this.U=n,this.oa=i,this.P=new D0}l(t,e=!0){if("runningMode"in t&&ht(this.baseOptions,2,Pa(!!t.runningMode&&t.runningMode!=="IMAGE")),t.canvas!==void 0&&this.g.i.canvas!==t.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(t,e)}close(){this.P.close(),super.close()}};Cn.prototype.close=Cn.prototype.close;var Un=class extends Cn{constructor(t,e){super(new ni(t,e),"image_in","norm_rect_in",!1),this.j={detections:[]},Re(t=this.h=new wl,0,1,e=new Ct),Ee(this.h,2,.5),Ee(this.h,3,.3)}get baseOptions(){return et(this.h,Ct,1)}set baseOptions(t){Re(this.h,0,1,t)}o(t){return"minDetectionConfidence"in t&&Ee(this.h,2,t.minDetectionConfidence??.5),"minSuppressionThreshold"in t&&Ee(this.h,3,t.minSuppressionThreshold??.3),this.l(t)}F(t,e){return this.j={detections:[]},ii(this,t,e),this.j}G(t,e,n){return this.j={detections:[]},vi(this,t,n,e),this.j}m(){var t=new Pn;bt(t,"image_in"),bt(t,"norm_rect_in"),nt(t,"detections");const e=new Rn;gi(e,C1,this.h);const n=new pn;An(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),xt(n,"IMAGE:image_in"),xt(n,"NORM_RECT:norm_rect_in"),qe(n,"DETECTIONS:detections"),n.o(e),Vn(t,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=e0(r),this.j.detections.push(w0(i));de(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{de(this,i)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};Un.prototype.detectForVideo=Un.prototype.G,Un.prototype.detect=Un.prototype.F,Un.prototype.setOptions=Un.prototype.o,Un.createFromModelPath=async function(t,e){return Je(Un,t,{baseOptions:{modelAssetPath:e}})},Un.createFromModelBuffer=function(t,e){return Je(Un,t,{baseOptions:{modelAssetBuffer:e}})},Un.createFromOptions=function(t,e){return Je(Un,t,e)};var wu=ti([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Au=ti([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Cu=ti([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),O0=ti([474,475],[475,476],[476,477],[477,474]),Ru=ti([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Pu=ti([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),B0=ti([469,470],[470,471],[471,472],[472,469]),Lu=ti([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),k0=[...wu,...Au,...Cu,...Ru,...Pu,...Lu],z0=ti([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function hf(t){t.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var At=class extends Cn{constructor(t,e){super(new ni(t,e),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Re(t=this.h=new l0,0,1,e=new Ct),this.A=new o0,Re(this.h,0,3,this.A),this.u=new wl,Re(this.h,0,2,this.u),Oi(this.u,4,1),Ee(this.u,2,.5),Ee(this.A,2,.5),Ee(this.h,4,.5)}get baseOptions(){return et(this.h,Ct,1)}set baseOptions(t){Re(this.h,0,1,t)}o(t){return"numFaces"in t&&Oi(this.u,4,t.numFaces??1),"minFaceDetectionConfidence"in t&&Ee(this.u,2,t.minFaceDetectionConfidence??.5),"minTrackingConfidence"in t&&Ee(this.h,4,t.minTrackingConfidence??.5),"minFacePresenceConfidence"in t&&Ee(this.A,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in t&&(this.outputFacialTransformationMatrixes=!!t.outputFacialTransformationMatrixes),this.l(t)}F(t,e){return hf(this),ii(this,t,e),this.j}G(t,e,n){return hf(this),vi(this,t,n,e),this.j}m(){var t=new Pn;bt(t,"image_in"),bt(t,"norm_rect"),nt(t,"face_landmarks");const e=new Rn;gi(e,P1,this.h);const n=new pn;An(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),xt(n,"IMAGE:image_in"),xt(n,"NORM_RECT:norm_rect"),qe(n,"NORM_LANDMARKS:face_landmarks"),n.o(e),Vn(t,n),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(const r of i)i=Xa(r),this.j.faceLandmarks.push(Al(i));de(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{de(this,i)})),this.outputFaceBlendshapes&&(nt(t,"blendshapes"),qe(n,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(const r of i)i=Tl(r),this.j.faceBlendshapes.push(Eu(i.g()??[]));de(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{de(this,i)}))),this.outputFacialTransformationMatrixes&&(nt(t,"face_geometry"),qe(n,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(const r of i)(i=et(i=R1(r),y1,2))&&this.j.facialTransformationMatrixes.push({rows:kn(i,1)??0??0,columns:kn(i,2)??0??0,data:Es(i,3,oi,Ss()).slice()??[]});de(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{de(this,i)}))),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};At.prototype.detectForVideo=At.prototype.G,At.prototype.detect=At.prototype.F,At.prototype.setOptions=At.prototype.o,At.createFromModelPath=function(t,e){return Je(At,t,{baseOptions:{modelAssetPath:e}})},At.createFromModelBuffer=function(t,e){return Je(At,t,{baseOptions:{modelAssetBuffer:e}})},At.createFromOptions=function(t,e){return Je(At,t,e)},At.FACE_LANDMARKS_LIPS=wu,At.FACE_LANDMARKS_LEFT_EYE=Au,At.FACE_LANDMARKS_LEFT_EYEBROW=Cu,At.FACE_LANDMARKS_LEFT_IRIS=O0,At.FACE_LANDMARKS_RIGHT_EYE=Ru,At.FACE_LANDMARKS_RIGHT_EYEBROW=Pu,At.FACE_LANDMARKS_RIGHT_IRIS=B0,At.FACE_LANDMARKS_FACE_OVAL=Lu,At.FACE_LANDMARKS_CONTOURS=k0,At.FACE_LANDMARKS_TESSELATION=z0;var Du=ti([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function uf(t){t.gestures=[],t.landmarks=[],t.worldLandmarks=[],t.handedness=[]}function df(t){return t.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:t.gestures,landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handedness:t.handedness,handednesses:t.handedness}}function ff(t,e=!0){const n=[];for(const s of t){var i=Tl(s);t=[];for(const r of i.g())i=e&&kn(r,1)!=null?kn(r,1)??0:-1,t.push({score:Pt(r,2)??0,index:i,categoryName:Kt(Mt(r,3))??""??"",displayName:Kt(Mt(r,4))??""??""});n.push(t)}return n}var gn=class extends Cn{constructor(t,e){super(new ni(t,e),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Re(t=this.j=new u0,0,1,e=new Ct),this.u=new xu,Re(this.j,0,2,this.u),this.D=new vu,Re(this.u,0,3,this.D),this.A=new h0,Re(this.u,0,2,this.A),this.h=new L1,Re(this.j,0,3,this.h),Ee(this.A,2,.5),Ee(this.u,4,.5),Ee(this.D,2,.5)}get baseOptions(){return et(this.j,Ct,1)}set baseOptions(t){Re(this.j,0,1,t)}o(t){if(Oi(this.A,3,t.numHands??1),"minHandDetectionConfidence"in t&&Ee(this.A,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&Ee(this.u,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&Ee(this.D,2,t.minHandPresenceConfidence??.5),t.cannedGesturesClassifierOptions){var e=new Ws,n=e,i=Oc(t.cannedGesturesClassifierOptions,et(this.h,Ws,3)?.l());Re(n,0,2,i),Re(this.h,0,3,e)}else t.cannedGesturesClassifierOptions===void 0&&et(this.h,Ws,3)?.g();return t.customGesturesClassifierOptions?(Re(n=e=new Ws,0,2,i=Oc(t.customGesturesClassifierOptions,et(this.h,Ws,4)?.l())),Re(this.h,0,4,e)):t.customGesturesClassifierOptions===void 0&&et(this.h,Ws,4)?.g(),this.l(t)}Ha(t,e){return uf(this),ii(this,t,e),df(this)}Ia(t,e,n){return uf(this),vi(this,t,n,e),df(this)}m(){var t=new Pn;bt(t,"image_in"),bt(t,"norm_rect"),nt(t,"hand_gestures"),nt(t,"hand_landmarks"),nt(t,"world_hand_landmarks"),nt(t,"handedness");const e=new Rn;gi(e,D1,this.j);const n=new pn;An(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),xt(n,"IMAGE:image_in"),xt(n,"NORM_RECT:norm_rect"),qe(n,"HAND_GESTURES:hand_gestures"),qe(n,"LANDMARKS:hand_landmarks"),qe(n,"WORLD_LANDMARKS:world_hand_landmarks"),qe(n,"HANDEDNESS:handedness"),n.o(e),Vn(t,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i){i=Xa(r);const a=[];for(const o of Fi(i,n0,1))a.push({x:Pt(o,1)??0,y:Pt(o,2)??0,z:Pt(o,3)??0,visibility:Pt(o,4)??0});this.landmarks.push(a)}de(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{de(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i){i=vr(r);const a=[];for(const o of Fi(i,t0,1))a.push({x:Pt(o,1)??0,y:Pt(o,2)??0,z:Pt(o,3)??0,visibility:Pt(o,4)??0});this.worldLandmarks.push(a)}de(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{de(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...ff(i,!1)),de(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{de(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...ff(i)),de(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{de(this,i)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};function pf(t){return{landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handednesses:t.handedness,handedness:t.handedness}}gn.prototype.recognizeForVideo=gn.prototype.Ia,gn.prototype.recognize=gn.prototype.Ha,gn.prototype.setOptions=gn.prototype.o,gn.createFromModelPath=function(t,e){return Je(gn,t,{baseOptions:{modelAssetPath:e}})},gn.createFromModelBuffer=function(t,e){return Je(gn,t,{baseOptions:{modelAssetBuffer:e}})},gn.createFromOptions=function(t,e){return Je(gn,t,e)},gn.HAND_CONNECTIONS=Du;var cn=class extends Cn{constructor(t,e){super(new ni(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Re(t=this.h=new xu,0,1,e=new Ct),this.u=new vu,Re(this.h,0,3,this.u),this.j=new h0,Re(this.h,0,2,this.j),Oi(this.j,3,1),Ee(this.j,2,.5),Ee(this.u,2,.5),Ee(this.h,4,.5)}get baseOptions(){return et(this.h,Ct,1)}set baseOptions(t){Re(this.h,0,1,t)}o(t){return"numHands"in t&&Oi(this.j,3,t.numHands??1),"minHandDetectionConfidence"in t&&Ee(this.j,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&Ee(this.h,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&Ee(this.u,2,t.minHandPresenceConfidence??.5),this.l(t)}F(t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],ii(this,t,e),pf(this)}G(t,e,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],vi(this,t,n,e),pf(this)}m(){var t=new Pn;bt(t,"image_in"),bt(t,"norm_rect"),nt(t,"hand_landmarks"),nt(t,"world_hand_landmarks"),nt(t,"handedness");const e=new Rn;gi(e,I1,this.h);const n=new pn;An(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),xt(n,"IMAGE:image_in"),xt(n,"NORM_RECT:norm_rect"),qe(n,"LANDMARKS:hand_landmarks"),qe(n,"WORLD_LANDMARKS:world_hand_landmarks"),qe(n,"HANDEDNESS:handedness"),n.o(e),Vn(t,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i)i=Xa(r),this.landmarks.push(Al(i));de(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{de(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i)i=vr(r),this.worldLandmarks.push(Ea(i));de(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{de(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,a=r.push;const o=[];for(const l of i){i=Tl(l);const c=[];for(const h of i.g())c.push({score:Pt(h,2)??0,index:kn(h,1)??0??-1,categoryName:Kt(Mt(h,3))??""??"",displayName:Kt(Mt(h,4))??""??""});o.push(c)}a.call(r,...o),de(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{de(this,i)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};cn.prototype.detectForVideo=cn.prototype.G,cn.prototype.detect=cn.prototype.F,cn.prototype.setOptions=cn.prototype.o,cn.createFromModelPath=function(t,e){return Je(cn,t,{baseOptions:{modelAssetPath:e}})},cn.createFromModelBuffer=function(t,e){return Je(cn,t,{baseOptions:{modelAssetBuffer:e}})},cn.createFromOptions=function(t,e){return Je(cn,t,e)},cn.HAND_CONNECTIONS=Du;var G0=ti([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function mf(t){t.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function gf(t){try{if(!t.D)return t.h;t.D(t.h)}finally{Rl(t)}}function no(t,e){t=Xa(t),e.push(Al(t))}var _t=class extends Cn{constructor(t,e){super(new ni(t,e),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Re(t=this.j=new g0,0,1,e=new Ct),this.I=new vu,Re(this.j,0,2,this.I),this.W=new U1,Re(this.j,0,3,this.W),this.u=new wl,Re(this.j,0,4,this.u),this.O=new o0,Re(this.j,0,5,this.O),this.A=new p0,Re(this.j,0,6,this.A),this.M=new m0,Re(this.j,0,7,this.M),Ee(this.u,2,.5),Ee(this.u,3,.3),Ee(this.O,2,.5),Ee(this.A,2,.5),Ee(this.A,3,.3),Ee(this.M,2,.5),Ee(this.I,2,.5)}get baseOptions(){return et(this.j,Ct,1)}set baseOptions(t){Re(this.j,0,1,t)}o(t){return"minFaceDetectionConfidence"in t&&Ee(this.u,2,t.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in t&&Ee(this.u,3,t.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in t&&Ee(this.O,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"minPoseDetectionConfidence"in t&&Ee(this.A,2,t.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in t&&Ee(this.A,3,t.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in t&&Ee(this.M,2,t.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in t&&(this.outputPoseSegmentationMasks=!!t.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in t&&Ee(this.I,2,t.minHandLandmarksConfidence??.5),this.l(t)}F(t,e,n){const i=typeof e!="function"?e:{};return this.D=typeof e=="function"?e:n,mf(this),ii(this,t,i),gf(this)}G(t,e,n,i){const s=typeof n!="function"?n:{};return this.D=typeof n=="function"?n:i,mf(this),vi(this,t,s,e),gf(this)}m(){var t=new Pn;bt(t,"input_frames_image"),nt(t,"pose_landmarks"),nt(t,"pose_world_landmarks"),nt(t,"face_landmarks"),nt(t,"left_hand_landmarks"),nt(t,"left_hand_world_landmarks"),nt(t,"right_hand_landmarks"),nt(t,"right_hand_world_landmarks");const e=new Rn,n=new kd;An(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))ht(s,2,fl(r,0,La));else{if(!(typeof r=="string"||r instanceof ui||Bh(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");qi(s,2,zh(r,!1),Ls())}})(n,this.j.g());const i=new pn;An(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),eu(i,8,kd,n),xt(i,"IMAGE:input_frames_image"),qe(i,"POSE_LANDMARKS:pose_landmarks"),qe(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),qe(i,"FACE_LANDMARKS:face_landmarks"),qe(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),qe(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),qe(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),qe(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(e),Vn(t,i),Cl(this,t),this.g.attachProtoListener("pose_landmarks",((s,r)=>{no(s,this.h.poseLandmarks),de(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{de(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var a=this.h.poseWorldLandmarks;s=vr(s),a.push(Ea(s)),de(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{de(this,s)})),this.outputPoseSegmentationMasks&&(qe(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),Dr(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[Ur(this,s,!0,!this.D)],de(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],de(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{no(s,this.h.faceLandmarks),de(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{de(this,s)})),this.outputFaceBlendshapes&&(nt(t,"extra_blendshapes"),qe(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var a=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=Tl(s),a.push(Eu(s.g()??[]))),de(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{de(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{no(s,this.h.leftHandLandmarks),de(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{de(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var a=this.h.leftHandWorldLandmarks;s=vr(s),a.push(Ea(s)),de(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{de(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{no(s,this.h.rightHandLandmarks),de(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{de(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var a=this.h.rightHandWorldLandmarks;s=vr(s),a.push(Ea(s)),de(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{de(this,s)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};_t.prototype.detectForVideo=_t.prototype.G,_t.prototype.detect=_t.prototype.F,_t.prototype.setOptions=_t.prototype.o,_t.createFromModelPath=function(t,e){return Je(_t,t,{baseOptions:{modelAssetPath:e}})},_t.createFromModelBuffer=function(t,e){return Je(_t,t,{baseOptions:{modelAssetBuffer:e}})},_t.createFromOptions=function(t,e){return Je(_t,t,e)},_t.HAND_CONNECTIONS=Du,_t.POSE_CONNECTIONS=G0,_t.FACE_LANDMARKS_LIPS=wu,_t.FACE_LANDMARKS_LEFT_EYE=Au,_t.FACE_LANDMARKS_LEFT_EYEBROW=Cu,_t.FACE_LANDMARKS_LEFT_IRIS=O0,_t.FACE_LANDMARKS_RIGHT_EYE=Ru,_t.FACE_LANDMARKS_RIGHT_EYEBROW=Pu,_t.FACE_LANDMARKS_RIGHT_IRIS=B0,_t.FACE_LANDMARKS_FACE_OVAL=Lu,_t.FACE_LANDMARKS_CONTOURS=k0,_t.FACE_LANDMARKS_TESSELATION=z0;var Nn=class extends Cn{constructor(t,e){super(new ni(t,e),"input_image","norm_rect",!0),this.j={classifications:[]},Re(t=this.h=new _0,0,1,e=new Ct)}get baseOptions(){return et(this.h,Ct,1)}set baseOptions(t){Re(this.h,0,1,t)}o(t){return Re(this.h,0,2,Oc(t,et(this.h,gu,2))),this.l(t)}sa(t,e){return this.j={classifications:[]},ii(this,t,e),this.j}ta(t,e,n){return this.j={classifications:[]},vi(this,t,n,e),this.j}m(){var t=new Pn;bt(t,"input_image"),bt(t,"norm_rect"),nt(t,"classifications");const e=new Rn;gi(e,N1,this.h);const n=new pn;An(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),xt(n,"IMAGE:input_image"),xt(n,"NORM_RECT:norm_rect"),qe(n,"CLASSIFICATIONS:classifications"),n.o(e),Vn(t,n),this.g.attachProtoListener("classifications",((i,s)=>{this.j=G1(E1(i)),de(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{de(this,i)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};Nn.prototype.classifyForVideo=Nn.prototype.ta,Nn.prototype.classify=Nn.prototype.sa,Nn.prototype.setOptions=Nn.prototype.o,Nn.createFromModelPath=function(t,e){return Je(Nn,t,{baseOptions:{modelAssetPath:e}})},Nn.createFromModelBuffer=function(t,e){return Je(Nn,t,{baseOptions:{modelAssetBuffer:e}})},Nn.createFromOptions=function(t,e){return Je(Nn,t,e)};var _n=class extends Cn{constructor(t,e){super(new ni(t,e),"image_in","norm_rect",!0),this.h=new v0,this.embeddings={embeddings:[]},Re(t=this.h,0,1,e=new Ct)}get baseOptions(){return et(this.h,Ct,1)}set baseOptions(t){Re(this.h,0,1,t)}o(t){var e=this.h,n=et(this.h,jd,2);return n=n?n.clone():new jd,t.l2Normalize!==void 0?ht(n,1,Pa(t.l2Normalize)):"l2Normalize"in t&&ht(n,1),t.quantize!==void 0?ht(n,2,Pa(t.quantize)):"quantize"in t&&ht(n,2),Re(e,0,2,n),this.l(t)}za(t,e){return ii(this,t,e),this.embeddings}Aa(t,e,n){return vi(this,t,n,e),this.embeddings}m(){var t=new Pn;bt(t,"image_in"),bt(t,"norm_rect"),nt(t,"embeddings_out");const e=new Rn;gi(e,F1,this.h);const n=new pn;An(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),xt(n,"IMAGE:image_in"),xt(n,"NORM_RECT:norm_rect"),qe(n,"EMBEDDINGS:embeddings_out"),n.o(e),Vn(t,n),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=w1(i),this.embeddings=(function(r){return{embeddings:Fi(r,T1,1).map((a=>{const o={headIndex:kn(a,3)??0??-1,headName:Kt(Mt(a,4))??""??""};var l=a.v;return mm(l,0|l[ve],qd,kl(a,1))!==void 0?(a=Es(a=et(a,qd,kl(a,1),void 0),1,oi,Ss()),o.floatEmbedding=a.slice()):(l=new Uint8Array(0),o.quantizedEmbedding=et(a,b1,kl(a,2),void 0)?.na()?.h()??l),o})),timestampMs:T0(Mt(r,2,void 0,void 0,jo)??hm)}})(i),de(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{de(this,i)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};_n.cosineSimilarity=function(t,e){if(t.floatEmbedding&&e.floatEmbedding)t=ef(t.floatEmbedding,e.floatEmbedding);else{if(!t.quantizedEmbedding||!e.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");t=ef(Qd(t.quantizedEmbedding),Qd(e.quantizedEmbedding))}return t},_n.prototype.embedForVideo=_n.prototype.Aa,_n.prototype.embed=_n.prototype.za,_n.prototype.setOptions=_n.prototype.o,_n.createFromModelPath=function(t,e){return Je(_n,t,{baseOptions:{modelAssetPath:e}})},_n.createFromModelBuffer=function(t,e){return Je(_n,t,{baseOptions:{modelAssetBuffer:e}})},_n.createFromOptions=function(t,e){return Je(_n,t,e)};var Gc=class{constructor(t,e,n){this.confidenceMasks=t,this.categoryMask=e,this.qualityScores=n}close(){this.confidenceMasks?.forEach((t=>{t.close()})),this.categoryMask?.close()}};function j1(t){const e=(function(n){return Fi(n,pn,1)})(t.ca()).filter((n=>(Kt(Mt(n,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(t.u=[],e.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");e.length===1&&(et(e[0],Rn,7)?.j()?.g()??new Map).forEach(((n,i)=>{t.u[Number(i)]=Kt(Mt(n,1))??""}))}function _f(t){t.categoryMask=void 0,t.confidenceMasks=void 0,t.qualityScores=void 0}function vf(t){try{const e=new Gc(t.confidenceMasks,t.categoryMask,t.qualityScores);if(!t.j)return e;t.j(e)}finally{Rl(t)}}Gc.prototype.close=Gc.prototype.close;var dn=class extends Cn{constructor(t,e){super(new ni(t,e),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Su,this.A=new x0,Re(this.h,0,3,this.A),Re(t=this.h,0,1,e=new Ct)}get baseOptions(){return et(this.h,Ct,1)}set baseOptions(t){Re(this.h,0,1,t)}o(t){return t.displayNamesLocale!==void 0?ht(this.h,2,Va(t.displayNamesLocale)):"displayNamesLocale"in t&&ht(this.h,2),"outputCategoryMask"in t&&(this.outputCategoryMask=t.outputCategoryMask??!1),"outputConfidenceMasks"in t&&(this.outputConfidenceMasks=t.outputConfidenceMasks??!0),super.l(t)}L(){j1(this)}segment(t,e,n){const i=typeof e!="function"?e:{};return this.j=typeof e=="function"?e:n,_f(this),ii(this,t,i),vf(this)}La(t,e,n,i){const s=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,_f(this),vi(this,t,s,e),vf(this)}Da(){return this.u}m(){var t=new Pn;bt(t,"image_in"),bt(t,"norm_rect");const e=new Rn;gi(e,M0,this.h);const n=new pn;An(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),xt(n,"IMAGE:image_in"),xt(n,"NORM_RECT:norm_rect"),n.o(e),Vn(t,n),Cl(this,t),this.outputConfidenceMasks&&(nt(t,"confidence_masks"),qe(n,"CONFIDENCE_MASKS:confidence_masks"),Dr(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Ur(this,r,!0,!this.j))),de(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],de(this,i)}))),this.outputCategoryMask&&(nt(t,"category_mask"),qe(n,"CATEGORY_MASK:category_mask"),Dr(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=Ur(this,i,!1,!this.j),de(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,de(this,i)}))),nt(t,"quality_scores"),qe(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,de(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,de(this,i)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};dn.prototype.getLabels=dn.prototype.Da,dn.prototype.segmentForVideo=dn.prototype.La,dn.prototype.segment=dn.prototype.segment,dn.prototype.setOptions=dn.prototype.o,dn.createFromModelPath=function(t,e){return Je(dn,t,{baseOptions:{modelAssetPath:e}})},dn.createFromModelBuffer=function(t,e){return Je(dn,t,{baseOptions:{modelAssetBuffer:e}})},dn.createFromOptions=function(t,e){return Je(dn,t,e)};var Vc=class{constructor(t,e,n){this.confidenceMasks=t,this.categoryMask=e,this.qualityScores=n}close(){this.confidenceMasks?.forEach((t=>{t.close()})),this.categoryMask?.close()}};Vc.prototype.close=Vc.prototype.close;var ri=class extends Cn{constructor(t,e){super(new ni(t,e),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Su,this.u=new x0,Re(this.h,0,3,this.u),Re(t=this.h,0,1,e=new Ct)}get baseOptions(){return et(this.h,Ct,1)}set baseOptions(t){Re(this.h,0,1,t)}o(t){return"outputCategoryMask"in t&&(this.outputCategoryMask=t.outputCategoryMask??!1),"outputConfidenceMasks"in t&&(this.outputConfidenceMasks=t.outputConfidenceMasks??!0),super.l(t)}segment(t,e,n,i){const s=typeof n!="function"?n:{};if(this.j=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.C+1,i=new S0,e.keypoint&&e.scribble)throw Error("Cannot provide both keypoint and scribble.");if(e.keypoint){var r=new Hl;qi(r,3,Pa(!0),!1),qi(r,1,va(e.keypoint.x),0),qi(r,2,va(e.keypoint.y),0),Ma(i,1,Fc,r)}else{if(!e.scribble)throw Error("Must provide either a keypoint or a scribble.");{const o=new B1;for(r of e.scribble)qi(e=new Hl,3,Pa(!0),!1),qi(e,1,va(r.x),0),qi(e,2,va(r.y),0),eu(o,1,Hl,e);Ma(i,2,Fc,o)}}this.g.addProtoToStream(i.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",n),ii(this,t,s);e:{try{const o=new Vc(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var a=o;break e}this.j(o)}finally{Rl(this)}a=void 0}return a}m(){var t=new Pn;bt(t,"image_in"),bt(t,"roi_in"),bt(t,"norm_rect_in");const e=new Rn;gi(e,M0,this.h);const n=new pn;An(n,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),xt(n,"IMAGE:image_in"),xt(n,"ROI:roi_in"),xt(n,"NORM_RECT:norm_rect_in"),n.o(e),Vn(t,n),Cl(this,t),this.outputConfidenceMasks&&(nt(t,"confidence_masks"),qe(n,"CONFIDENCE_MASKS:confidence_masks"),Dr(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Ur(this,r,!0,!this.j))),de(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],de(this,i)}))),this.outputCategoryMask&&(nt(t,"category_mask"),qe(n,"CATEGORY_MASK:category_mask"),Dr(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=Ur(this,i,!1,!this.j),de(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,de(this,i)}))),nt(t,"quality_scores"),qe(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,de(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,de(this,i)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};ri.prototype.segment=ri.prototype.segment,ri.prototype.setOptions=ri.prototype.o,ri.createFromModelPath=function(t,e){return Je(ri,t,{baseOptions:{modelAssetPath:e}})},ri.createFromModelBuffer=function(t,e){return Je(ri,t,{baseOptions:{modelAssetBuffer:e}})},ri.createFromOptions=function(t,e){return Je(ri,t,e)};var Fn=class extends Cn{constructor(t,e){super(new ni(t,e),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Re(t=this.h=new E0,0,1,e=new Ct)}get baseOptions(){return et(this.h,Ct,1)}set baseOptions(t){Re(this.h,0,1,t)}o(t){return t.displayNamesLocale!==void 0?ht(this.h,2,Va(t.displayNamesLocale)):"displayNamesLocale"in t&&ht(this.h,2),t.maxResults!==void 0?Oi(this.h,3,t.maxResults):"maxResults"in t&&ht(this.h,3),t.scoreThreshold!==void 0?Ee(this.h,4,t.scoreThreshold):"scoreThreshold"in t&&ht(this.h,4),t.categoryAllowlist!==void 0?Ko(this.h,5,t.categoryAllowlist):"categoryAllowlist"in t&&ht(this.h,5),t.categoryDenylist!==void 0?Ko(this.h,6,t.categoryDenylist):"categoryDenylist"in t&&ht(this.h,6),this.l(t)}F(t,e){return this.j={detections:[]},ii(this,t,e),this.j}G(t,e,n){return this.j={detections:[]},vi(this,t,n,e),this.j}m(){var t=new Pn;bt(t,"input_frame_gpu"),bt(t,"norm_rect"),nt(t,"detections");const e=new Rn;gi(e,k1,this.h);const n=new pn;An(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),xt(n,"IMAGE:input_frame_gpu"),xt(n,"NORM_RECT:norm_rect"),qe(n,"DETECTIONS:detections"),n.o(e),Vn(t,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=e0(r),this.j.detections.push(w0(i));de(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{de(this,i)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};Fn.prototype.detectForVideo=Fn.prototype.G,Fn.prototype.detect=Fn.prototype.F,Fn.prototype.setOptions=Fn.prototype.o,Fn.createFromModelPath=async function(t,e){return Je(Fn,t,{baseOptions:{modelAssetPath:e}})},Fn.createFromModelBuffer=function(t,e){return Je(Fn,t,{baseOptions:{modelAssetBuffer:e}})},Fn.createFromOptions=function(t,e){return Je(Fn,t,e)};var Hc=class{constructor(t,e,n){this.landmarks=t,this.worldLandmarks=e,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach((t=>{t.close()}))}};function xf(t){t.landmarks=[],t.worldLandmarks=[],t.segmentationMasks=void 0}function yf(t){try{const e=new Hc(t.landmarks,t.worldLandmarks,t.segmentationMasks);if(!t.u)return e;t.u(e)}finally{Rl(t)}}Hc.prototype.close=Hc.prototype.close;var vn=class extends Cn{constructor(t,e){super(new ni(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Re(t=this.h=new b0,0,1,e=new Ct),this.A=new m0,Re(this.h,0,3,this.A),this.j=new p0,Re(this.h,0,2,this.j),Oi(this.j,4,1),Ee(this.j,2,.5),Ee(this.A,2,.5),Ee(this.h,4,.5)}get baseOptions(){return et(this.h,Ct,1)}set baseOptions(t){Re(this.h,0,1,t)}o(t){return"numPoses"in t&&Oi(this.j,4,t.numPoses??1),"minPoseDetectionConfidence"in t&&Ee(this.j,2,t.minPoseDetectionConfidence??.5),"minTrackingConfidence"in t&&Ee(this.h,4,t.minTrackingConfidence??.5),"minPosePresenceConfidence"in t&&Ee(this.A,2,t.minPosePresenceConfidence??.5),"outputSegmentationMasks"in t&&(this.outputSegmentationMasks=t.outputSegmentationMasks??!1),this.l(t)}F(t,e,n){const i=typeof e!="function"?e:{};return this.u=typeof e=="function"?e:n,xf(this),ii(this,t,i),yf(this)}G(t,e,n,i){const s=typeof n!="function"?n:{};return this.u=typeof n=="function"?n:i,xf(this),vi(this,t,s,e),yf(this)}m(){var t=new Pn;bt(t,"image_in"),bt(t,"norm_rect"),nt(t,"normalized_landmarks"),nt(t,"world_landmarks"),nt(t,"segmentation_masks");const e=new Rn;gi(e,z1,this.h);const n=new pn;An(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),xt(n,"IMAGE:image_in"),xt(n,"NORM_RECT:norm_rect"),qe(n,"NORM_LANDMARKS:normalized_landmarks"),qe(n,"WORLD_LANDMARKS:world_landmarks"),n.o(e),Vn(t,n),Cl(this,t),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(const r of i)i=Xa(r),this.landmarks.push(Al(i));de(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],de(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(const r of i)i=vr(r),this.worldLandmarks.push(Ea(i));de(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],de(this,i)})),this.outputSegmentationMasks&&(qe(n,"SEGMENTATION_MASK:segmentation_masks"),Dr(this,"segmentation_masks"),this.g.aa("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>Ur(this,r,!0,!this.u))),de(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],de(this,i)}))),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};vn.prototype.detectForVideo=vn.prototype.G,vn.prototype.detect=vn.prototype.F,vn.prototype.setOptions=vn.prototype.o,vn.createFromModelPath=function(t,e){return Je(vn,t,{baseOptions:{modelAssetPath:e}})},vn.createFromModelBuffer=function(t,e){return Je(vn,t,{baseOptions:{modelAssetBuffer:e}})},vn.createFromOptions=function(t,e){return Je(vn,t,e)},vn.POSE_CONNECTIONS=G0;const Xl="./",V0=Xl.endsWith("/")?Xl:`${Xl}/`,$1=`${V0}mediapipe/wasm`,K1=`${V0}mediapipe/hand_landmarker.task`,Z1={video:{facingMode:"user",width:{ideal:640},height:{ideal:480}},audio:!1},J1=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[0,9],[9,10],[10,11],[11,12],[0,13],[13,14],[14,15],[15,16],[0,17],[17,18],[18,19],[19,20],[5,9],[9,13],[13,17]],Q1=new Set([4,8,12,16,20]);async function ev(t,e){const n=await dr.forVisionTasks(t);try{return await cn.createFromOptions(n,{baseOptions:{modelAssetPath:e,delegate:"GPU"},runningMode:"VIDEO",numHands:1})}catch{return await cn.createFromOptions(n,{baseOptions:{modelAssetPath:e,delegate:"CPU"},runningMode:"VIDEO",numHands:1})}}async function tv(t){if(typeof navigator>"u"||!navigator.mediaDevices?.getUserMedia)throw new DOMException("MediaDevices API unavailable","NotSupportedError");return navigator.mediaDevices.getUserMedia(t)}function Mf(t){const e=t&&typeof t=="object"&&"name"in t?String(t.name):"";return e==="NotAllowedError"||e==="PermissionDeniedError"?"摄像头权限被拒绝，已切回鼠标与触控浏览":e==="NotFoundError"||e==="DevicesNotFoundError"?"未检测到摄像头，已保持鼠标与触控浏览":e==="NotReadableError"||e==="TrackStartError"?"摄像头被占用或无法读取，请稍后重试":e==="NotSupportedError"?"当前浏览器不支持摄像头访问，请使用鼠标浏览":"手势追踪启动失败，已保持鼠标与触控浏览"}function io(t){if(t)try{for(const e of t.getTracks())try{e.stop()}catch{}}catch{}}function Xs(t){if(t)try{t.close()}catch{}}class nv{wasmPath;modelPath;onStatus;loadLandmarkerFn;getUserMediaFn;status="idle";message="未开启手势";landmarker=null;stream=null;videoEl=null;lastTimestampMs=-1;runId=0;constructor(e={}){this.wasmPath=e.wasmPath??$1,this.modelPath=e.modelPath??K1,this.onStatus=e.onStatus,this.loadLandmarkerFn=e.loadLandmarker??ev,this.getUserMediaFn=e.getUserMedia??tv}async start(e){this.releaseResources();const n=++this.runId;this.setStatus("loading","正在加载本地手势模型并请求摄像头...");let i;try{i=await this.loadLandmarkerFn(this.wasmPath,this.modelPath)}catch{return n!==this.runId||this.setStatus("error","本地手势模型加载失败，请确认 public/mediapipe/ 完整"),!1}if(n!==this.runId)return Xs(i),!1;let s;try{s=await this.getUserMediaFn(Z1)}catch(r){return Xs(i),n!==this.runId||this.setStatus("error",Mf(r)),!1}if(n!==this.runId)return io(s),Xs(i),!1;try{e.srcObject=s,await e.play()}catch(r){return e.srcObject===s&&(e.srcObject=null),io(s),Xs(i),n!==this.runId||this.setStatus("error",Mf(r)),!1}return n!==this.runId?(e.srcObject===s&&(e.srcObject=null),io(s),Xs(i),!1):(this.landmarker=i,this.stream=s,this.videoEl=e,this.lastTimestampMs=-1,this.setStatus("running","手势追踪已开启（本地离线运行）"),!0)}detect(e){if(this.status!=="running"||!this.landmarker||!this.videoEl||this.videoEl.readyState<2||!Number.isFinite(e))return null;const n=Math.max(0,Math.floor(e)),i=this.lastTimestampMs>=0&&n<=this.lastTimestampMs?this.lastTimestampMs+1:n;this.lastTimestampMs=i;try{const r=this.landmarker.detectForVideo(this.videoEl,i)?.landmarks?.[0];return!r||r.length<21?null:r.map(a=>({x:a.x,y:a.y,z:a.z}))}catch{return null}}stop(){this.runId+=1,this.releaseResources(),this.setStatus("idle","手势追踪已关闭")}getStatus(){return{status:this.status,message:this.message}}releaseResources(){if(io(this.stream),this.stream=null,this.videoEl){try{this.videoEl.srcObject=null}catch{}this.videoEl=null}Xs(this.landmarker),this.landmarker=null,this.lastTimestampMs=-1}setStatus(e,n){this.status=e,this.message=n,this.onStatus?.(e,n)}}function H0(t,e,n=!1){const i=t.getContext("2d");if(!i)return;const{width:s,height:r}=t;if(i.clearRect(0,0,s,r),!(!e||e.length<21)){i.save(),i.strokeStyle=n?"rgba(251, 191, 36, 0.92)":"rgba(125, 211, 252, 0.85)",i.lineWidth=2,i.lineCap="round",i.shadowColor=n?"#f59e0b":"#38bdf8",i.shadowBlur=8,i.beginPath();for(const[a,o]of J1){const l=e[a],c=e[o];!l||!c||(i.moveTo((1-l.x)*s,l.y*r),i.lineTo((1-c.x)*s,c.y*r))}i.stroke();for(let a=0;a<21;a++){const o=e[a];if(!o)continue;const l=(1-o.x)*s,c=o.y*r,h=Q1.has(a);i.beginPath(),i.fillStyle=n&&(a===4||a===8)?"#fde68a":h?"#e0faff":"#bae6fd",i.arc(l,c,h?3.5:2.3,0,Math.PI*2),i.fill()}i.restore()}}function Sf(t){const e=t.replace(/^#/,"").replace(/^\/+/,"").replace(/\/+$/,"");if(!e)return{view:"universe"};const n=e.split("/").map(s=>decodeURIComponent(s));if(n[0]!=="module"||!n[1])return{view:"universe"};const i=wa(n[1]);if(!i)return{view:"universe"};if(n[2]){const s=Bp(n[2]);return s&&s.moduleId===i.id?{view:"work",moduleId:i.id,workId:s.id}:{view:"module",moduleId:i.id}}return{view:"module",moduleId:i.id}}function iv(t){return t.view==="universe"?"#/":t.view==="module"?`#/module/${encodeURIComponent(t.moduleId)}`:`#/module/${encodeURIComponent(t.moduleId)}/${encodeURIComponent(t.workId)}`}class sv{onChange;current;handleHashChange;constructor(e){this.onChange=e,this.current=Sf(typeof window<"u"?window.location.hash:""),this.handleHashChange=()=>{const n=Sf(window.location.hash);this.current=n,this.onChange(n)}}getCurrent(){return this.current}start(){window.addEventListener("hashchange",this.handleHashChange)}navigate(e){const n=iv(e);this.current=e,window.location.hash!==n?window.location.hash=n:this.onChange(e)}destroy(){window.removeEventListener("hashchange",this.handleHashChange)}}const so=1,ro=3.4,ao=4.6,Ef=6.2;function fr(t){return Math.min(1,Math.max(0,t))}function oo(t){const e=fr(t);return e*e*e*(e*(e*6-15)+10)}class rv{active=!1;elapsed=0;trigger(){return this.active?!1:(this.active=!0,this.elapsed=0,!0)}cancel(){return this.active=!1,this.elapsed=0,this.getState()}update(e){return this.active?(Number.isFinite(e)&&e>0&&(this.elapsed+=e),this.elapsed>=Ef&&(this.active=!1,this.elapsed=0),this.getState()):this.getState()}getState(){if(!this.active)return{active:!1,phase:"idle",elapsed:0,phaseProgress:0,flash:0,sceneFade:1};const e=this.elapsed;if(e<so){const s=fr(e/so);return{active:!0,phase:"burst",elapsed:e,phaseProgress:s,flash:Math.sin(s*Math.PI)*.62,sceneFade:1-oo(s/.78)}}if(e<ro)return{active:!0,phase:"mini-galaxies",elapsed:e,phaseProgress:fr((e-so)/(ro-so)),flash:0,sceneFade:0};if(e<ao){const s=fr((e-ro)/(ao-ro));return{active:!0,phase:"vortex",elapsed:e,phaseProgress:s,flash:oo((s-.65)/.35)*.25,sceneFade:oo((s-.72)/.28)*.12}}const n=fr((e-ao)/(Ef-ao)),i=Math.sin(fr(n*1.45)*Math.PI)*.65*(1-n);return{active:!0,phase:"reassemble",elapsed:e,phaseProgress:n,flash:i,sceneFade:.12+.88*oo(n)}}}function W0(t){return Math.min(1,Math.max(0,t))}function yi(t,e,n){if(n<=e)return t>=e?1:0;const i=W0((t-e)/(n-e));return i*i*(3-2*i)}class av{totalLines;durationSec;elapsed=0;constructor(e=12,n=6.5){this.totalLines=Math.max(1,Math.floor(e)),this.durationSec=Math.max(.1,n)}update(e){return Number.isFinite(e)&&e>0&&(this.elapsed=Math.min(this.durationSec,this.elapsed+e)),this.getState()}skip(){return this.elapsed=this.durationSec,this.getState()}replay(){return this.elapsed=0,this.getState()}getState(){const e=W0(this.elapsed/this.durationSec),n=e>=1,i=n?this.totalLines:Math.min(this.totalLines,Math.max(1,Math.ceil(e*this.totalLines)));return{progress:e,visibleLines:i,completed:n,weights:{stars:yi(e,0,.2),dust:yi(e,.08,.34),arms:yi(e,.2,.56),orbits:yi(e,.34,.66),accents:yi(e,.48,.76),aurora:yi(e,.58,.84),core:yi(e,.66,.88),planets:yi(e,.74,.96),title:yi(e,.84,1)}}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Iu="174",ov=0,bf=1,lv=2,X0=1,cv=2,wi=3,ns=0,jt=1,jn=2,Pi=0,xr=1,is=2,Tf=3,wf=4,hv=5,ys=100,uv=101,dv=102,fv=103,pv=104,mv=200,gv=201,_v=202,vv=203,Wc=204,Xc=205,xv=206,yv=207,Mv=208,Sv=209,Ev=210,bv=211,Tv=212,wv=213,Av=214,Yc=0,qc=1,jc=2,Nr=3,$c=4,Kc=5,Zc=6,Jc=7,Y0=0,Cv=1,Rv=2,Ji=0,q0=1,j0=2,$0=3,Uu=4,K0=5,Z0=6,J0=7,Q0=300,Fr=301,Or=302,Qc=303,eh=304,Pl=306,th=1e3,bs=1001,nh=1002,Tn=1003,Pv=1004,lo=1005,li=1006,Yl=1007,Ts=1008,Bi=1009,eg=1010,tg=1011,Da=1012,Nu=1013,Us=1014,ci=1015,Li=1016,Fu=1017,Ou=1018,Br=1020,ng=35902,ig=1021,sg=1022,Zn=1023,rg=1024,ag=1025,yr=1026,kr=1027,Bu=1028,ku=1029,og=1030,zu=1031,Gu=1033,Go=33776,Vo=33777,Ho=33778,Wo=33779,ih=35840,sh=35841,rh=35842,ah=35843,oh=36196,lh=37492,ch=37496,hh=37808,uh=37809,dh=37810,fh=37811,ph=37812,mh=37813,gh=37814,_h=37815,vh=37816,xh=37817,yh=37818,Mh=37819,Sh=37820,Eh=37821,Xo=36492,bh=36494,Th=36495,lg=36283,wh=36284,Ah=36285,Ch=36286,Lv=3200,Dv=3201,cg=0,Iv=1,$i="",fn="srgb",zr="srgb-linear",tl="linear",ot="srgb",Ys=7680,Af=519,Uv=512,Nv=513,Fv=514,hg=515,Ov=516,Bv=517,kv=518,zv=519,Rh=35044,Cf="300 es",Ri=2e3,nl=2001;class ta{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Rf=1234567;const ba=Math.PI/180,Ia=180/Math.PI;function Di(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qt[t&255]+Qt[t>>8&255]+Qt[t>>16&255]+Qt[t>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[n&63|128]+Qt[n>>8&255]+"-"+Qt[n>>16&255]+Qt[n>>24&255]+Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]).toLowerCase()}function He(t,e,n){return Math.max(e,Math.min(n,t))}function Vu(t,e){return(t%e+e)%e}function Gv(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function Vv(t,e,n){return t!==e?(n-t)/(e-t):0}function Ta(t,e,n){return(1-n)*t+n*e}function Hv(t,e,n,i){return Ta(t,e,1-Math.exp(-n*i))}function Wv(t,e=1){return e-Math.abs(Vu(t,e*2)-e)}function Xv(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function Yv(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function qv(t,e){return t+Math.floor(Math.random()*(e-t+1))}function jv(t,e){return t+Math.random()*(e-t)}function $v(t){return t*(.5-Math.random())}function Kv(t){t!==void 0&&(Rf=t);let e=Rf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zv(t){return t*ba}function Jv(t){return t*Ia}function Qv(t){return(t&t-1)===0&&t!==0}function e2(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function t2(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function n2(t,e,n,i,s){const r=Math.cos,a=Math.sin,o=r(n/2),l=a(n/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),f=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":t.set(o*h,l*u,l*f,o*c);break;case"YZY":t.set(l*f,o*h,l*u,o*c);break;case"ZXZ":t.set(l*u,l*f,o*h,o*c);break;case"XZX":t.set(o*h,l*g,l*p,o*c);break;case"YXY":t.set(l*p,o*h,l*g,o*c);break;case"ZYZ":t.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $n(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function lt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const Pf={DEG2RAD:ba,RAD2DEG:Ia,generateUUID:Di,clamp:He,euclideanModulo:Vu,mapLinear:Gv,inverseLerp:Vv,lerp:Ta,damp:Hv,pingpong:Wv,smoothstep:Xv,smootherstep:Yv,randInt:qv,randFloat:jv,randFloatSpread:$v,seededRandom:Kv,degToRad:Zv,radToDeg:Jv,isPowerOfTwo:Qv,ceilPowerOfTwo:e2,floorPowerOfTwo:t2,setQuaternionFromProperEuler:n2,normalize:lt,denormalize:$n};class Te{constructor(e=0,n=0){Te.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=He(this.x,e.x,n.x),this.y=He(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=He(this.x,e,n),this.y=He(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(He(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Oe{constructor(e,n,i,s,r,a,o,l,c){Oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c)}set(e,n,i,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=n,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],g=i[8],v=s[0],m=s[3],d=s[6],E=s[1],b=s[4],S=s[7],R=s[2],C=s[5],A=s[8];return r[0]=a*v+o*E+l*R,r[3]=a*m+o*b+l*C,r[6]=a*d+o*S+l*A,r[1]=c*v+h*E+u*R,r[4]=c*m+h*b+u*C,r[7]=c*d+h*S+u*A,r[2]=f*v+p*E+g*R,r[5]=f*m+p*b+g*C,r[8]=f*d+p*S+g*A,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return n*a*h-n*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,g=n*u+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(s*c-h*i)*v,e[2]=(o*i-s*a)*v,e[3]=f*v,e[4]=(h*n-s*l)*v,e[5]=(s*r-o*n)*v,e[6]=p*v,e[7]=(i*l-c*n)*v,e[8]=(a*n-i*r)*v,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(ql.makeScale(e,n)),this}rotate(e){return this.premultiply(ql.makeRotation(-e)),this}translate(e,n){return this.premultiply(ql.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ql=new Oe;function ug(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function il(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function i2(){const t=il("canvas");return t.style.display="block",t}const Lf={};function _s(t){t in Lf||(Lf[t]=!0,console.warn(t))}function s2(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}function r2(t){const e=t.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function a2(t){const e=t.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Df=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),If=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function o2(){const t={enabled:!0,workingColorSpace:zr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ot&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(s.r=Mr(s.r),s.g=Mr(s.g),s.b=Mr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?tl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[zr]:{primaries:e,whitePoint:i,transfer:tl,toXYZ:Df,fromXYZ:If,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:e,whitePoint:i,transfer:ot,toXYZ:Df,fromXYZ:If,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),t}const Ze=o2();function Ii(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Mr(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let qs;class l2{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qs===void 0&&(qs=il("canvas")),qs.width=e.width,qs.height=e.height;const i=qs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=qs}return n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=il("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ii(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ii(n[i]/255)*255):n[i]=Ii(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let c2=0;class Hu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:c2++}),this.uuid=Di(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(jl(s[a].image)):r.push(jl(s[a]))}else r=jl(s);i.url=r}return n||(e.images[this.uuid]=i),i}}function jl(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?l2.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let h2=0;class sn extends ta{constructor(e=sn.DEFAULT_IMAGE,n=sn.DEFAULT_MAPPING,i=bs,s=bs,r=li,a=Ts,o=Zn,l=Bi,c=sn.DEFAULT_ANISOTROPY,h=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:h2++}),this.uuid=Di(),this.name="",this.source=new Hu(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Q0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case th:e.x=e.x-Math.floor(e.x);break;case bs:e.x=e.x<0?0:1;break;case nh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case th:e.y=e.y-Math.floor(e.y);break;case bs:e.y=e.y<0?0:1;break;case nh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Q0;sn.DEFAULT_ANISOTROPY=1;class ut{constructor(e=0,n=0,i=0,s=1){ut.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const b=(c+1)/2,S=(p+1)/2,R=(d+1)/2,C=(h+f)/4,A=(u+v)/4,w=(g+m)/4;return b>S&&b>R?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=C/i,r=A/i):S>R?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=C/s,r=w/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=A/r,s=w/r),this.set(i,s,r,n),this}let E=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-v)/E,this.z=(f-h)/E,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=He(this.x,e.x,n.x),this.y=He(this.y,e.y,n.y),this.z=He(this.z,e.z,n.z),this.w=He(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=He(this.x,e,n),this.y=He(this.y,e,n),this.z=He(this.z,e,n),this.w=He(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class u2 extends ta{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new ut(0,0,e,n),this.scissorTest=!1,this.viewport=new ut(0,0,e,n);const s={width:e,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new sn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=n,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const s=Object.assign({},e.textures[n].image);this.textures[n].source=new Hu(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qn extends u2{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class dg extends sn{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class d2 extends sn{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ya{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const f=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[n+0]=l,e[n+1]=c,e[n+2]=h,e[n+3]=u;return}if(o===1){e[n+0]=f,e[n+1]=p,e[n+2]=g,e[n+3]=v;return}if(u!==v||l!==f||c!==p||h!==g){let m=1-o;const d=l*f+c*p+h*g+u*v,E=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){const R=Math.sqrt(b),C=Math.atan2(R,d*E);m=Math.sin(m*C)/R,o=Math.sin(o*C)/R}const S=o*E;if(l=l*m+f*S,c=c*m+p*S,h=h*m+g*S,u=u*m+v*S,m===1-o){const R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[n]=l,e[n+1]=c,e[n+2]=h,e[n+3]=u}static multiplyQuaternionsFlat(e,n,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[n]=o*g+h*u+l*p-c*f,e[n+1]=l*g+h*f+c*u-o*p,e[n+2]=c*g+h*p+o*f-l*u,e[n+3]=h*g-o*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],c=n[2],h=n[6],u=n[10],f=i+o+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,s=e._y,r=e._z,a=e._w,o=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-n;return this._w=p*a+n*this._w,this._x=p*i+n*this._x,this._y=p*s+n*this._y,this._z=p*r+n*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-n)*h)/c,f=Math.sin(n*h)/c;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,n=0,i=0){D.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Uf.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Uf.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*n-r*s),u=2*(r*i-a*n);return this.x=n+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=He(this.x,e.x,n.x),this.y=He(this.y,e.y,n.y),this.z=He(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=He(this.x,e,n),this.y=He(this.y,e,n),this.z=He(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,s=e.y,r=e.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return $l.copy(this).projectOnVector(e),this.sub($l)}reflect(e){return this.sub($l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(He(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $l=new D,Uf=new Ya;class Bs{constructor(e=new D(1/0,1/0,1/0),n=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Xn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Xn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Xn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),co.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),co.copy(i.boundingBox)),co.applyMatrix4(e.matrixWorld),this.union(co)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(aa),ho.subVectors(this.max,aa),js.subVectors(e.a,aa),$s.subVectors(e.b,aa),Ks.subVectors(e.c,aa),Gi.subVectors($s,js),Vi.subVectors(Ks,$s),hs.subVectors(js,Ks);let n=[0,-Gi.z,Gi.y,0,-Vi.z,Vi.y,0,-hs.z,hs.y,Gi.z,0,-Gi.x,Vi.z,0,-Vi.x,hs.z,0,-hs.x,-Gi.y,Gi.x,0,-Vi.y,Vi.x,0,-hs.y,hs.x,0];return!Kl(n,js,$s,Ks,ho)||(n=[1,0,0,0,1,0,0,0,1],!Kl(n,js,$s,Ks,ho))?!1:(uo.crossVectors(Gi,Vi),n=[uo.x,uo.y,uo.z],Kl(n,js,$s,Ks,ho))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Mi=[new D,new D,new D,new D,new D,new D,new D,new D],Xn=new D,co=new Bs,js=new D,$s=new D,Ks=new D,Gi=new D,Vi=new D,hs=new D,aa=new D,ho=new D,uo=new D,us=new D;function Kl(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){us.fromArray(t,r);const o=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=e.dot(us),c=n.dot(us),h=i.dot(us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const f2=new Bs,oa=new D,Zl=new D;class ks{constructor(e=new D,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):f2.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oa.subVectors(e,this.center);const n=oa.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(oa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oa.copy(e.center).add(Zl)),this.expandByPoint(oa.copy(e.center).sub(Zl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Si=new D,Jl=new D,fo=new D,Hi=new D,Ql=new D,po=new D,ec=new D;class Ll{constructor(e=new D,n=new D(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Si.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,n),Si.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){Jl.copy(e).add(n).multiplyScalar(.5),fo.copy(n).sub(e).normalize(),Hi.copy(this.origin).sub(Jl);const r=e.distanceTo(n)*.5,a=-this.direction.dot(fo),o=Hi.dot(this.direction),l=-Hi.dot(fo),c=Hi.lengthSq(),h=Math.abs(1-a*a);let u,f,p,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Jl).addScaledVector(fo,f),p}intersectSphere(e,n){Si.subVectors(e.center,this.origin);const i=Si.dot(this.direction),s=Si.dot(Si)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,n,i,s,r){Ql.subVectors(n,e),po.subVectors(i,e),ec.crossVectors(Ql,po);let a=this.direction.dot(ec),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Hi.subVectors(this.origin,e);const l=o*this.direction.dot(po.crossVectors(Hi,po));if(l<0)return null;const c=o*this.direction.dot(Ql.cross(Hi));if(c<0||l+c>a)return null;const h=-o*Hi.dot(ec);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rt{constructor(e,n,i,s,r,a,o,l,c,h,u,f,p,g,v,m){rt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c,h,u,f,p,g,v,m)}set(e,n,i,s,r,a,o,l,c,h,u,f,p,g,v,m){const d=this.elements;return d[0]=e,d[4]=n,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rt().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,s=1/Zs.setFromMatrixColumn(e,0).length(),r=1/Zs.setFromMatrixColumn(e,1).length(),a=1/Zs.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=a*h,p=a*u,g=o*h,v=o*u;n[0]=l*h,n[4]=-l*u,n[8]=c,n[1]=p+g*c,n[5]=f-v*c,n[9]=-o*l,n[2]=v-f*c,n[6]=g+p*c,n[10]=a*l}else if(e.order==="YXZ"){const f=l*h,p=l*u,g=c*h,v=c*u;n[0]=f+v*o,n[4]=g*o-p,n[8]=a*c,n[1]=a*u,n[5]=a*h,n[9]=-o,n[2]=p*o-g,n[6]=v+f*o,n[10]=a*l}else if(e.order==="ZXY"){const f=l*h,p=l*u,g=c*h,v=c*u;n[0]=f-v*o,n[4]=-a*u,n[8]=g+p*o,n[1]=p+g*o,n[5]=a*h,n[9]=v-f*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){const f=a*h,p=a*u,g=o*h,v=o*u;n[0]=l*h,n[4]=g*c-p,n[8]=f*c+v,n[1]=l*u,n[5]=v*c+f,n[9]=p*c-g,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){const f=a*l,p=a*c,g=o*l,v=o*c;n[0]=l*h,n[4]=v-f*u,n[8]=g*u+p,n[1]=u,n[5]=a*h,n[9]=-o*h,n[2]=-c*h,n[6]=p*u+g,n[10]=f-v*u}else if(e.order==="XZY"){const f=a*l,p=a*c,g=o*l,v=o*c;n[0]=l*h,n[4]=-u,n[8]=c*h,n[1]=f*u+v,n[5]=a*h,n[9]=p*u-g,n[2]=g*u-p,n[6]=o*h,n[10]=v*u+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(p2,e,m2)}lookAt(e,n,i){const s=this.elements;return xn.subVectors(e,n),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Wi.crossVectors(i,xn),Wi.lengthSq()===0&&(Math.abs(i.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Wi.crossVectors(i,xn)),Wi.normalize(),mo.crossVectors(xn,Wi),s[0]=Wi.x,s[4]=mo.x,s[8]=xn.x,s[1]=Wi.y,s[5]=mo.y,s[9]=xn.y,s[2]=Wi.z,s[6]=mo.z,s[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],g=i[2],v=i[6],m=i[10],d=i[14],E=i[3],b=i[7],S=i[11],R=i[15],C=s[0],A=s[4],w=s[8],x=s[12],_=s[1],P=s[5],z=s[9],N=s[13],B=s[2],X=s[6],H=s[10],j=s[14],V=s[3],te=s[7],ce=s[11],ye=s[15];return r[0]=a*C+o*_+l*B+c*V,r[4]=a*A+o*P+l*X+c*te,r[8]=a*w+o*z+l*H+c*ce,r[12]=a*x+o*N+l*j+c*ye,r[1]=h*C+u*_+f*B+p*V,r[5]=h*A+u*P+f*X+p*te,r[9]=h*w+u*z+f*H+p*ce,r[13]=h*x+u*N+f*j+p*ye,r[2]=g*C+v*_+m*B+d*V,r[6]=g*A+v*P+m*X+d*te,r[10]=g*w+v*z+m*H+d*ce,r[14]=g*x+v*N+m*j+d*ye,r[3]=E*C+b*_+S*B+R*V,r[7]=E*A+b*P+S*X+R*te,r[11]=E*w+b*z+S*H+R*ce,r[15]=E*x+b*N+S*j+R*ye,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],v=e[7],m=e[11],d=e[15];return g*(+r*l*u-s*c*u-r*o*f+i*c*f+s*o*p-i*l*p)+v*(+n*l*p-n*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+m*(+n*c*u-n*o*p-r*a*u+i*a*p+r*o*h-i*c*h)+d*(-s*o*h-n*l*u+n*o*f+s*a*u-i*a*f+i*l*h)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],v=e[13],m=e[14],d=e[15],E=u*m*c-v*f*c+v*l*p-o*m*p-u*l*d+o*f*d,b=g*f*c-h*m*c-g*l*p+a*m*p+h*l*d-a*f*d,S=h*v*c-g*u*c+g*o*p-a*v*p-h*o*d+a*u*d,R=g*u*l-h*v*l-g*o*f+a*v*f+h*o*m-a*u*m,C=n*E+i*b+s*S+r*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/C;return e[0]=E*A,e[1]=(v*f*r-u*m*r-v*s*p+i*m*p+u*s*d-i*f*d)*A,e[2]=(o*m*r-v*l*r+v*s*c-i*m*c-o*s*d+i*l*d)*A,e[3]=(u*l*r-o*f*r-u*s*c+i*f*c+o*s*p-i*l*p)*A,e[4]=b*A,e[5]=(h*m*r-g*f*r+g*s*p-n*m*p-h*s*d+n*f*d)*A,e[6]=(g*l*r-a*m*r-g*s*c+n*m*c+a*s*d-n*l*d)*A,e[7]=(a*f*r-h*l*r+h*s*c-n*f*c-a*s*p+n*l*p)*A,e[8]=S*A,e[9]=(g*u*r-h*v*r-g*i*p+n*v*p+h*i*d-n*u*d)*A,e[10]=(a*v*r-g*o*r+g*i*c-n*v*c-a*i*d+n*o*d)*A,e[11]=(h*o*r-a*u*r-h*i*c+n*u*c+a*i*p-n*o*p)*A,e[12]=R*A,e[13]=(h*v*s-g*u*s+g*i*f-n*v*f-h*i*m+n*u*m)*A,e[14]=(g*o*s-a*v*s-g*i*l+n*v*l+a*i*m-n*o*m)*A,e[15]=(a*u*s-h*o*s+h*i*l-n*u*l-a*i*f+n*o*f)*A,this}scale(e){const n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),s=Math.sin(n),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){const s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,g=r*u,v=a*h,m=a*u,d=o*u,E=l*c,b=l*h,S=l*u,R=i.x,C=i.y,A=i.z;return s[0]=(1-(v+d))*R,s[1]=(p+S)*R,s[2]=(g-b)*R,s[3]=0,s[4]=(p-S)*C,s[5]=(1-(f+d))*C,s[6]=(m+E)*C,s[7]=0,s[8]=(g+b)*A,s[9]=(m-E)*A,s[10]=(1-(f+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){const s=this.elements;let r=Zs.set(s[0],s[1],s[2]).length();const a=Zs.set(s[4],s[5],s[6]).length(),o=Zs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Yn.copy(this);const c=1/r,h=1/a,u=1/o;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,n.setFromRotationMatrix(Yn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,n,i,s,r,a,o=Ri){const l=this.elements,c=2*r/(n-e),h=2*r/(i-s),u=(n+e)/(n-e),f=(i+s)/(i-s);let p,g;if(o===Ri)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===nl)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,s,r,a,o=Ri){const l=this.elements,c=1/(n-e),h=1/(i-s),u=1/(a-r),f=(n+e)*c,p=(i+s)*h;let g,v;if(o===Ri)g=(a+r)*u,v=-2*u;else if(o===nl)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const Zs=new D,Yn=new rt,p2=new D(0,0,0),m2=new D(1,1,1),Wi=new D,mo=new D,xn=new D,Nf=new rt,Ff=new Ya;class fi{constructor(e=0,n=0,i=0,s=fi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Nf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nf,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Ff.setFromEuler(this),this.setFromQuaternion(Ff,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fi.DEFAULT_ORDER="XYZ";class Wu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let g2=0;const Of=new D,Js=new Ya,Ei=new rt,go=new D,la=new D,_2=new D,v2=new Ya,Bf=new D(1,0,0),kf=new D(0,1,0),zf=new D(0,0,1),Gf={type:"added"},x2={type:"removed"},Qs={type:"childadded",child:null},tc={type:"childremoved",child:null};class Ft extends ta{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:g2++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ft.DEFAULT_UP.clone();const e=new D,n=new fi,i=new Ya,s=new D(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new Oe}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=Ft.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Js.setFromAxisAngle(e,n),this.quaternion.multiply(Js),this}rotateOnWorldAxis(e,n){return Js.setFromAxisAngle(e,n),this.quaternion.premultiply(Js),this}rotateX(e){return this.rotateOnAxis(Bf,e)}rotateY(e){return this.rotateOnAxis(kf,e)}rotateZ(e){return this.rotateOnAxis(zf,e)}translateOnAxis(e,n){return Of.copy(e).applyQuaternion(this.quaternion),this.position.add(Of.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Bf,e)}translateY(e){return this.translateOnAxis(kf,e)}translateZ(e){return this.translateOnAxis(zf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?go.copy(e):go.set(e,n,i);const s=this.parent;this.updateWorldMatrix(!0,!1),la.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(la,go,this.up):Ei.lookAt(go,la,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Js.setFromRotationMatrix(Ei),this.quaternion.premultiply(Js.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gf),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(x2),tc.child=e,this.dispatchEvent(tc),tc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gf),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,e,_2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,v2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(n){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Ft.DEFAULT_UP=new D(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qn=new D,bi=new D,nc=new D,Ti=new D,er=new D,tr=new D,Vf=new D,ic=new D,sc=new D,rc=new D,ac=new ut,oc=new ut,lc=new ut;class Bn{constructor(e=new D,n=new D,i=new D){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),qn.subVectors(e,n),s.cross(qn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){qn.subVectors(s,n),bi.subVectors(i,n),nc.subVectors(e,n);const a=qn.dot(qn),o=qn.dot(bi),l=qn.dot(nc),c=bi.dot(bi),h=bi.dot(nc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,p=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,n,i,s,r,a,o,l){return this.getBarycoord(e,n,i,s,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ti.x),l.addScaledVector(a,Ti.y),l.addScaledVector(o,Ti.z),l)}static getInterpolatedAttribute(e,n,i,s,r,a){return ac.setScalar(0),oc.setScalar(0),lc.setScalar(0),ac.fromBufferAttribute(e,n),oc.fromBufferAttribute(e,i),lc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ac,r.x),a.addScaledVector(oc,r.y),a.addScaledVector(lc,r.z),a}static isFrontFacing(e,n,i,s){return qn.subVectors(i,n),bi.subVectors(e,n),qn.cross(bi).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),qn.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Bn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return Bn.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return Bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,s=this.b,r=this.c;let a,o;er.subVectors(s,i),tr.subVectors(r,i),ic.subVectors(e,i);const l=er.dot(ic),c=tr.dot(ic);if(l<=0&&c<=0)return n.copy(i);sc.subVectors(e,s);const h=er.dot(sc),u=tr.dot(sc);if(h>=0&&u<=h)return n.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),n.copy(i).addScaledVector(er,a);rc.subVectors(e,r);const p=er.dot(rc),g=tr.dot(rc);if(g>=0&&p<=g)return n.copy(r);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),n.copy(i).addScaledVector(tr,o);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Vf.subVectors(r,s),o=(u-h)/(u-h+(p-g)),n.copy(s).addScaledVector(Vf,o);const d=1/(m+v+f);return a=v*d,o=f*d,n.copy(i).addScaledVector(er,a).addScaledVector(tr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const fg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},_o={h:0,s:0,l:0};function cc(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class fe{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.toWorkingColorSpace(this,n),this}setRGB(e,n,i,s=Ze.workingColorSpace){return this.r=e,this.g=n,this.b=i,Ze.toWorkingColorSpace(this,s),this}setHSL(e,n,i,s=Ze.workingColorSpace){if(e=Vu(e,1),n=He(n,0,1),i=He(i,0,1),n===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=cc(a,r,e+1/3),this.g=cc(a,r,e),this.b=cc(a,r,e-1/3)}return Ze.toWorkingColorSpace(this,s),this}setStyle(e,n=fn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=fn){const i=fg[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return Ze.fromWorkingColorSpace(en.copy(this),e),Math.round(He(en.r*255,0,255))*65536+Math.round(He(en.g*255,0,255))*256+Math.round(He(en.b*255,0,255))}getHexString(e=fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Ze.workingColorSpace){Ze.fromWorkingColorSpace(en.copy(this),n);const i=en.r,s=en.g,r=en.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,n=Ze.workingColorSpace){return Ze.fromWorkingColorSpace(en.copy(this),n),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=fn){Ze.fromWorkingColorSpace(en.copy(this),e);const n=en.r,i=en.g,s=en.b;return e!==fn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(Xi),this.setHSL(Xi.h+e,Xi.s+n,Xi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Xi),e.getHSL(_o);const i=Ta(Xi.h,_o.h,n),s=Ta(Xi.s,_o.s,n),r=Ta(Xi.l,_o.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new fe;fe.NAMES=fg;let y2=0;class as extends ta{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:y2++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=xr,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wc,this.blendDst=Xc,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Af,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ys,this.stencilZFail=Ys,this.stencilZPass=Ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==xr&&(i.blending=this.blending),this.side!==ns&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Wc&&(i.blendSrc=this.blendSrc),this.blendDst!==Xc&&(i.blendDst=this.blendDst),this.blendEquation!==ys&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Nr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Af&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ys&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ys&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ys&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(n){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class zs extends as{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Y0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const It=new D,vo=new Te;let M2=0;class Rt{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:M2++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Rh,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)vo.fromBufferAttribute(this,n),vo.applyMatrix3(e),this.setXY(n,vo.x,vo.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)It.fromBufferAttribute(this,n),It.applyMatrix3(e),this.setXYZ(n,It.x,It.y,It.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)It.fromBufferAttribute(this,n),It.applyMatrix4(e),this.setXYZ(n,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)It.fromBufferAttribute(this,n),It.applyNormalMatrix(e),this.setXYZ(n,It.x,It.y,It.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)It.fromBufferAttribute(this,n),It.transformDirection(e),this.setXYZ(n,It.x,It.y,It.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=$n(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=lt(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=$n(n,this.array)),n}setX(e,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=$n(n,this.array)),n}setY(e,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=$n(n,this.array)),n}setZ(e,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=$n(n,this.array)),n}setW(e,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=lt(n,this.array),i=lt(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=lt(n,this.array),i=lt(i,this.array),s=lt(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=lt(n,this.array),i=lt(i,this.array),s=lt(s,this.array),r=lt(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Rh&&(e.usage=this.usage),e}}class pg extends Rt{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class mg extends Rt{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Gt extends Rt{constructor(e,n,i){super(new Float32Array(e),n,i)}}let S2=0;const On=new rt,hc=new Ft,nr=new D,yn=new Bs,ca=new Bs,Xt=new D;class Zt extends ta{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:S2++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ug(e)?mg:pg)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Oe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,n,i){return On.makeTranslation(e,n,i),this.applyMatrix4(On),this}scale(e,n,i){return On.makeScale(e,n,i),this.applyMatrix4(On),this}lookAt(e){return hc.lookAt(e),hc.updateMatrix(),this.applyMatrix4(hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Gt(i,3))}else{const i=Math.min(e.length,n.count);for(let s=0;s<i;s++){const r=e[s];n.setXYZ(s,r.x,r.y,r.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bs);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){const r=n[i];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ks);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const i=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){const o=n[r];ca.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(yn.min,ca.min),yn.expandByPoint(Xt),Xt.addVectors(yn.max,ca.max),yn.expandByPoint(Xt)):(yn.expandByPoint(ca.min),yn.expandByPoint(ca.max))}yn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Xt));if(n)for(let r=0,a=n.length;r<a;r++){const o=n[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xt.fromBufferAttribute(o,c),l&&(nr.fromBufferAttribute(e,c),Xt.add(nr)),s=Math.max(s,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rt(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let w=0;w<i.count;w++)o[w]=new D,l[w]=new D;const c=new D,h=new D,u=new D,f=new Te,p=new Te,g=new Te,v=new D,m=new D;function d(w,x,_){c.fromBufferAttribute(i,w),h.fromBufferAttribute(i,x),u.fromBufferAttribute(i,_),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,x),g.fromBufferAttribute(r,_),h.sub(c),u.sub(c),p.sub(f),g.sub(f);const P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),o[w].add(v),o[x].add(v),o[_].add(v),l[w].add(m),l[x].add(m),l[_].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let w=0,x=E.length;w<x;++w){const _=E[w],P=_.start,z=_.count;for(let N=P,B=P+z;N<B;N+=3)d(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const b=new D,S=new D,R=new D,C=new D;function A(w){R.fromBufferAttribute(s,w),C.copy(R);const x=o[w];b.copy(x),b.sub(R.multiplyScalar(R.dot(x))).normalize(),S.crossVectors(C,x);const P=S.dot(l[w])<0?-1:1;a.setXYZW(w,b.x,b.y,b.z,P)}for(let w=0,x=E.length;w<x;++w){const _=E[w],P=_.start,z=_.count;for(let N=P,B=P+z;N<B;N+=3)A(e.getX(N+0)),A(e.getX(N+1)),A(e.getX(N+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Rt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(n,g),r.fromBufferAttribute(n,v),a.fromBufferAttribute(n,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=n.count;f<p;f+=3)s.fromBufferAttribute(n,f+0),r.fromBufferAttribute(n,f+1),a.fromBufferAttribute(n,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Xt.fromBufferAttribute(e,n),Xt.normalize(),e.setXYZ(n,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new Rt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Zt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);n.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],p=e(f,i);l.push(p)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(n));const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(n))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hf=new rt,ds=new Ll,xo=new ks,Wf=new D,yo=new D,Mo=new D,So=new D,uc=new D,Eo=new D,Xf=new D,bo=new D;class Ve extends Ft{constructor(e=new Zt,n=new zs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,n){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Eo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(uc.fromBufferAttribute(u,e),a?Eo.addScaledVector(uc,h):Eo.addScaledVector(uc.sub(n),h))}n.add(Eo)}return n}raycast(e,n){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xo.copy(i.boundingSphere),xo.applyMatrix4(r),ds.copy(e.ray).recast(e.near),!(xo.containsPoint(ds.origin)===!1&&(ds.intersectSphere(xo,Wf)===null||ds.origin.distanceToSquared(Wf)>(e.far-e.near)**2))&&(Hf.copy(r).invert(),ds.copy(e.ray).applyMatrix4(Hf),!(i.boundingBox!==null&&ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,ds)))}_computeIntersections(e,n,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],d=a[m.materialIndex],E=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=E,R=b;S<R;S+=3){const C=o.getX(S),A=o.getX(S+1),w=o.getX(S+2);s=To(this,d,e,i,c,h,u,C,A,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){const E=o.getX(m),b=o.getX(m+1),S=o.getX(m+2);s=To(this,a,e,i,c,h,u,E,b,S),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],d=a[m.materialIndex],E=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=E,R=b;S<R;S+=3){const C=S,A=S+1,w=S+2;s=To(this,d,e,i,c,h,u,C,A,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){const E=m,b=m+1,S=m+2;s=To(this,a,e,i,c,h,u,E,b,S),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}}function E2(t,e,n,i,s,r,a,o){let l;if(e.side===jt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ns,o),l===null)return null;bo.copy(o),bo.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(bo);return c<n.near||c>n.far?null:{distance:c,point:bo.clone(),object:t}}function To(t,e,n,i,s,r,a,o,l,c){t.getVertexPosition(o,yo),t.getVertexPosition(l,Mo),t.getVertexPosition(c,So);const h=E2(t,e,n,i,yo,Mo,So,Xf);if(h){const u=new D;Bn.getBarycoord(Xf,yo,Mo,So,u),s&&(h.uv=Bn.getInterpolatedAttribute(s,o,l,c,u,new Te)),r&&(h.uv1=Bn.getInterpolatedAttribute(r,o,l,c,u,new Te)),a&&(h.normal=Bn.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new D,materialIndex:0};Bn.getNormal(yo,Mo,So,f.normal),h.face=f,h.barycoord=u}return h}class Gs extends Zt{constructor(e=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,p=0;g("z","y","x",-1,-1,i,n,e,a,r,0),g("z","y","x",1,-1,i,n,-e,a,r,1),g("x","z","y",1,1,e,i,n,s,a,2),g("x","z","y",1,-1,e,i,-n,s,a,3),g("x","y","z",1,-1,e,n,i,s,r,4),g("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(u,2));function g(v,m,d,E,b,S,R,C,A,w,x){const _=S/A,P=R/w,z=S/2,N=R/2,B=C/2,X=A+1,H=w+1;let j=0,V=0;const te=new D;for(let ce=0;ce<H;ce++){const ye=ce*P-N;for(let Be=0;Be<X;Be++){const tt=Be*_-z;te[v]=tt*E,te[m]=ye*b,te[d]=B,c.push(te.x,te.y,te.z),te[v]=0,te[m]=0,te[d]=C>0?1:-1,h.push(te.x,te.y,te.z),u.push(Be/A),u.push(1-ce/w),j+=1}}for(let ce=0;ce<w;ce++)for(let ye=0;ye<A;ye++){const Be=f+ye+X*ce,tt=f+ye+X*(ce+1),Y=f+(ye+1)+X*(ce+1),ee=f+(ye+1)+X*ce;l.push(Be,tt,ee),l.push(tt,Y,ee),V+=6}o.addGroup(p,V,x),p+=V,f+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Gr(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const s=t[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone():Array.isArray(s)?e[n][i]=s.slice():e[n][i]=s}}return e}function hn(t){const e={};for(let n=0;n<t.length;n++){const i=Gr(t[n]);for(const s in i)e[s]=i[s]}return e}function b2(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function gg(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}const Ua={clone:Gr,merge:hn};var T2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,w2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Et extends as{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=T2,this.fragmentShader=w2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gr(e.uniforms),this.uniformsGroups=b2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class _g extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Ri}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Yi=new D,Yf=new Te,qf=new Te;class Mn extends _g{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Ia*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ia*2*Math.atan(Math.tan(ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,n){return this.getViewBounds(e,Yf,qf),n.subVectors(qf,Yf)}setViewOffset(e,n,i,s,r,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(ba*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const ir=-90,sr=1;class A2 extends Ft{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Mn(ir,sr,e,n);s.layers=this.layers,this.add(s);const r=new Mn(ir,sr,e,n);r.layers=this.layers,this.add(r);const a=new Mn(ir,sr,e,n);a.layers=this.layers,this.add(a);const o=new Mn(ir,sr,e,n);o.layers=this.layers,this.add(o);const l=new Mn(ir,sr,e,n);l.layers=this.layers,this.add(l);const c=new Mn(ir,sr,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(const c of n)this.remove(c);if(e===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===nl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(n,r),e.setRenderTarget(i,1,s),e.render(n,a),e.setRenderTarget(i,2,s),e.render(n,o),e.setRenderTarget(i,3,s),e.render(n,l),e.setRenderTarget(i,4,s),e.render(n,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(n,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class vg extends sn{constructor(e,n,i,s,r,a,o,l,c,h){e=e!==void 0?e:[],n=n!==void 0?n:Fr,super(e,n,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class C2 extends Qn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new vg(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:li}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Gs(5,5,5),r=new Et({name:"CubemapFromEquirect",uniforms:Gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:jt,blending:Pi});r.uniforms.tEquirect.value=n;const a=new Ve(s,r),o=n.minFilter;return n.minFilter===Ts&&(n.minFilter=li),new A2(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n,i,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,s);e.setRenderTarget(r)}}class hi extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}}const R2={type:"move"};class dc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const m=n.getJointPose(v,i),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(R2)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new hi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}class Xu{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new fe(e),this.density=n}clone(){return new Xu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class xg extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class P2{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=Rh,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=n.array[i+s];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ln=new D;class sl{constructor(e,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)ln.fromBufferAttribute(this,n),ln.applyMatrix4(e),this.setXYZ(n,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)ln.fromBufferAttribute(this,n),ln.applyNormalMatrix(e),this.setXYZ(n,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)ln.fromBufferAttribute(this,n),ln.transformDirection(e),this.setXYZ(n,ln.x,ln.y,ln.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=$n(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=lt(i,this.array)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=lt(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=$n(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=$n(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=$n(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=$n(n,this.array)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=lt(n,this.array),i=lt(i,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=lt(n,this.array),i=lt(i,this.array),s=lt(s,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=lt(n,this.array),i=lt(i,this.array),s=lt(s,this.array),r=lt(r,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return new Rt(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new sl(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class yg extends as{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let rr;const ha=new D,ar=new D,or=new D,lr=new Te,ua=new Te,Mg=new rt,wo=new D,da=new D,Ao=new D,jf=new Te,fc=new Te,$f=new Te;class L2 extends Ft{constructor(e=new yg){if(super(),this.isSprite=!0,this.type="Sprite",rr===void 0){rr=new Zt;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new P2(n,5);rr.setIndex([0,1,2,0,2,3]),rr.setAttribute("position",new sl(i,3,0,!1)),rr.setAttribute("uv",new sl(i,2,3,!1))}this.geometry=rr,this.material=e,this.center=new Te(.5,.5)}raycast(e,n){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ar.setFromMatrixScale(this.matrixWorld),Mg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),or.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ar.multiplyScalar(-or.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;Co(wo.set(-.5,-.5,0),or,a,ar,s,r),Co(da.set(.5,-.5,0),or,a,ar,s,r),Co(Ao.set(.5,.5,0),or,a,ar,s,r),jf.set(0,0),fc.set(1,0),$f.set(1,1);let o=e.ray.intersectTriangle(wo,da,Ao,!1,ha);if(o===null&&(Co(da.set(-.5,.5,0),or,a,ar,s,r),fc.set(0,1),o=e.ray.intersectTriangle(wo,Ao,da,!1,ha),o===null))return;const l=e.ray.origin.distanceTo(ha);l<e.near||l>e.far||n.push({distance:l,point:ha.clone(),uv:Bn.getInterpolation(ha,wo,da,Ao,jf,fc,$f,new Te),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Co(t,e,n,i,s,r){lr.subVectors(t,n).addScalar(.5).multiply(i),s!==void 0?(ua.x=r*lr.x-s*lr.y,ua.y=s*lr.x+r*lr.y):ua.copy(lr),t.copy(e),t.x+=ua.x,t.y+=ua.y,t.applyMatrix4(Mg)}class D2 extends sn{constructor(e=null,n=1,i=1,s,r,a,o,l,c=Tn,h=Tn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kf extends Rt{constructor(e,n,i,s=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const cr=new rt,Zf=new rt,Ro=[],Jf=new Bs,I2=new rt,fa=new Ve,pa=new ks;class U2 extends Ve{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Kf(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,I2)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Bs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,cr),Jf.copy(e.boundingBox).applyMatrix4(cr),this.boundingBox.union(Jf)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new ks),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,cr),pa.copy(e.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(pa)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,n){const i=this.matrixWorld,s=this.count;if(fa.geometry=this.geometry,fa.material=this.material,fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pa.copy(this.boundingSphere),pa.applyMatrix4(i),e.ray.intersectsSphere(pa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cr),Zf.multiplyMatrices(i,cr),fa.matrixWorld=Zf,fa.raycast(e,Ro);for(let a=0,o=Ro.length;a<o;a++){const l=Ro[a];l.instanceId=r,l.object=this,n.push(l)}Ro.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new Kf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){const i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new D2(new Float32Array(s*this.count),s,this.count,Bu,ci));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const pc=new D,N2=new D,F2=new Oe;class vs{constructor(e=new D(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const s=pc.subVectors(i,n).cross(N2.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(pc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||F2.getNormalMatrix(e),s=this.coplanarPoint(pc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fs=new ks,Po=new D;class Yu{constructor(e=new vs,n=new vs,i=new vs,s=new vs,r=new vs,a=new vs){this.planes=[e,n,i,s,r,a]}set(e,n,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ri){const i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],v=s[10],m=s[11],d=s[12],E=s[13],b=s[14],S=s[15];if(i[0].setComponents(l-r,f-c,m-p,S-d).normalize(),i[1].setComponents(l+r,f+c,m+p,S+d).normalize(),i[2].setComponents(l+a,f+h,m+g,S+E).normalize(),i[3].setComponents(l-a,f-h,m-g,S-E).normalize(),i[4].setComponents(l-o,f-u,m-v,S-b).normalize(),n===Ri)i[5].setComponents(l+o,f+u,m+v,S+b).normalize();else if(n===nl)i[5].setComponents(o,u,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),fs.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){return fs.center.set(0,0,0),fs.radius=.7071067811865476,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){const n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const s=n[i];if(Po.x=s.normal.x>0?e.max.x:e.min.x,Po.y=s.normal.y>0?e.max.y:e.min.y,Po.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Po)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Sg extends as{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const rl=new D,al=new D,Qf=new rt,ma=new Ll,Lo=new ks,mc=new D,ep=new D;class O2 extends Ft{constructor(e=new Zt,n=new Sg){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let s=1,r=n.count;s<r;s++)rl.fromBufferAttribute(n,s-1),al.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=rl.distanceTo(al);e.setAttribute("lineDistance",new Gt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Lo.copy(i.boundingSphere),Lo.applyMatrix4(s),Lo.radius+=r,e.ray.intersectsSphere(Lo)===!1)return;Qf.copy(s).invert(),ma.copy(e.ray).applyMatrix4(Qf);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){const d=h.getX(v),E=h.getX(v+1),b=Do(this,e,ma,l,d,E,v);b&&n.push(b)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(p),d=Do(this,e,ma,l,v,m,g-1);d&&n.push(d)}}else{const p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){const d=Do(this,e,ma,l,v,v+1,v);d&&n.push(d)}if(this.isLineLoop){const v=Do(this,e,ma,l,g-1,p,g-1);v&&n.push(v)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Do(t,e,n,i,s,r,a){const o=t.geometry.attributes.position;if(rl.fromBufferAttribute(o,s),al.fromBufferAttribute(o,r),n.distanceSqToSegment(rl,al,mc,ep)>i)return;mc.applyMatrix4(t.matrixWorld);const c=e.ray.origin.distanceTo(mc);if(!(c<e.near||c>e.far))return{distance:c,point:ep.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}class B2 extends O2{constructor(e,n){super(e,n),this.isLineLoop=!0,this.type="LineLoop"}}class Eg extends as{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const tp=new rt,Ph=new Ll,Io=new ks,Uo=new D;class np extends Ft{constructor(e=new Zt,n=new Eg){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Io.copy(i.boundingSphere),Io.applyMatrix4(s),Io.radius+=r,e.ray.intersectsSphere(Io)===!1)return;tp.copy(s).invert(),Ph.copy(e.ray).applyMatrix4(tp);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=f,v=p;g<v;g++){const m=c.getX(g);Uo.fromBufferAttribute(u,m),ip(Uo,m,l,s,e,n,this)}}else{const f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=f,v=p;g<v;g++)Uo.fromBufferAttribute(u,g),ip(Uo,g,l,s,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ip(t,e,n,i,s,r,a){const o=Ph.distanceSqToPoint(t);if(o<n){const l=new D;Ph.closestPointToPoint(t,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class bg extends sn{constructor(e,n,i,s,r,a,o,l,c){super(e,n,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Tg extends sn{constructor(e,n,i,s,r,a,o,l,c,h=yr){if(h!==yr&&h!==kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===yr&&(i=Us),i===void 0&&h===kr&&(i=Br),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=o!==void 0?o:Tn,this.minFilter=l!==void 0?l:Tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class qu extends Zt{constructor(e=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:s};const r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Gt(r,3)),this.setAttribute("normal",new Gt(r.slice(),3)),this.setAttribute("uv",new Gt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(E){const b=new D,S=new D,R=new D;for(let C=0;C<n.length;C+=3)p(n[C+0],b),p(n[C+1],S),p(n[C+2],R),l(b,S,R,E)}function l(E,b,S,R){const C=R+1,A=[];for(let w=0;w<=C;w++){A[w]=[];const x=E.clone().lerp(S,w/C),_=b.clone().lerp(S,w/C),P=C-w;for(let z=0;z<=P;z++)z===0&&w===C?A[w][z]=x:A[w][z]=x.clone().lerp(_,z/P)}for(let w=0;w<C;w++)for(let x=0;x<2*(C-w)-1;x++){const _=Math.floor(x/2);x%2===0?(f(A[w][_+1]),f(A[w+1][_]),f(A[w][_])):(f(A[w][_+1]),f(A[w+1][_+1]),f(A[w+1][_]))}}function c(E){const b=new D;for(let S=0;S<r.length;S+=3)b.x=r[S+0],b.y=r[S+1],b.z=r[S+2],b.normalize().multiplyScalar(E),r[S+0]=b.x,r[S+1]=b.y,r[S+2]=b.z}function h(){const E=new D;for(let b=0;b<r.length;b+=3){E.x=r[b+0],E.y=r[b+1],E.z=r[b+2];const S=m(E)/2/Math.PI+.5,R=d(E)/Math.PI+.5;a.push(S,1-R)}g(),u()}function u(){for(let E=0;E<a.length;E+=6){const b=a[E+0],S=a[E+2],R=a[E+4],C=Math.max(b,S,R),A=Math.min(b,S,R);C>.9&&A<.1&&(b<.2&&(a[E+0]+=1),S<.2&&(a[E+2]+=1),R<.2&&(a[E+4]+=1))}}function f(E){r.push(E.x,E.y,E.z)}function p(E,b){const S=E*3;b.x=e[S+0],b.y=e[S+1],b.z=e[S+2]}function g(){const E=new D,b=new D,S=new D,R=new D,C=new Te,A=new Te,w=new Te;for(let x=0,_=0;x<r.length;x+=9,_+=6){E.set(r[x+0],r[x+1],r[x+2]),b.set(r[x+3],r[x+4],r[x+5]),S.set(r[x+6],r[x+7],r[x+8]),C.set(a[_+0],a[_+1]),A.set(a[_+2],a[_+3]),w.set(a[_+4],a[_+5]),R.copy(E).add(b).add(S).divideScalar(3);const P=m(R);v(C,_+0,E,P),v(A,_+2,b,P),v(w,_+4,S,P)}}function v(E,b,S,R){R<0&&E.x===1&&(a[b]=E.x-1),S.x===0&&S.z===0&&(a[b]=R/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function d(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qu(e.vertices,e.indices,e.radius,e.details)}}class ju extends qu{constructor(e=1,n=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new ju(e.radius,e.detail)}}class qa extends Zt{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};const r=e/2,a=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=n/l,p=[],g=[],v=[],m=[];for(let d=0;d<h;d++){const E=d*f-a;for(let b=0;b<c;b++){const S=b*u-r;g.push(S,-E,0),v.push(0,0,1),m.push(b/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let E=0;E<o;E++){const b=E+c*d,S=E+c*(d+1),R=E+1+c*(d+1),C=E+1+c*d;p.push(b,S,C),p.push(S,R,C)}this.setIndex(p),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(v,3)),this.setAttribute("uv",new Gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qa(e.width,e.height,e.widthSegments,e.heightSegments)}}class $u extends Zt{constructor(e=.5,n=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=e;const f=(n-e)/s,p=new D,g=new Te;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){const d=r+m/i*a;p.x=u*Math.cos(d),p.y=u*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/n+1)/2,g.y=(p.y/n+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<s;v++){const m=v*(i+1);for(let d=0;d<i;d++){const E=d+m,b=E,S=E+i+1,R=E+i+2,C=E+1;o.push(b,S,C),o.push(S,R,C)}}this.setIndex(o),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(c,3)),this.setAttribute("uv",new Gt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $u(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Kn extends Zt{constructor(e=1,n=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new D,f=new D,p=[],g=[],v=[],m=[];for(let d=0;d<=i;d++){const E=[],b=d/i;let S=0;d===0&&a===0?S=.5/n:d===i&&l===Math.PI&&(S=-.5/n);for(let R=0;R<=n;R++){const C=R/n;u.x=-e*Math.cos(s+C*r)*Math.sin(a+b*o),u.y=e*Math.cos(a+b*o),u.z=e*Math.sin(s+C*r)*Math.sin(a+b*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(C+S,1-b),E.push(c++)}h.push(E)}for(let d=0;d<i;d++)for(let E=0;E<n;E++){const b=h[d][E+1],S=h[d][E],R=h[d+1][E],C=h[d+1][E+1];(d!==0||a>0)&&p.push(b,S,C),(d!==i-1||l<Math.PI)&&p.push(S,R,C)}this.setIndex(p),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(v,3)),this.setAttribute("uv",new Gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class k2 extends Et{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Na extends as{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cg,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class z2 extends as{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class G2 extends as{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ku extends Ft{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new fe(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}const gc=new rt,sp=new D,rp=new D;class wg{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yu,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,i=this.matrix;sp.setFromMatrixPosition(e.matrixWorld),n.position.copy(sp),rp.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(rp),n.updateMatrixWorld(),gc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(gc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ap=new rt,ga=new D,_c=new D;class V2 extends wg{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Te(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,n=0){const i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ga.setFromMatrixPosition(e.matrixWorld),i.position.copy(ga),_c.copy(i.position),_c.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(_c),i.updateMatrixWorld(),s.makeTranslation(-ga.x,-ga.y,-ga.z),ap.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ap)}}class Ag extends Ku{constructor(e,n,i=0,s=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new V2}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Zu extends _g{constructor(e=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class H2 extends wg{constructor(){super(new Zu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class op extends Ku{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new H2}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class W2 extends Ku{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}class X2 extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class Y2{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=lp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=lp();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}function lp(){return performance.now()}const cp=new rt;class q2{constructor(e,n,i=0,s=1/0){this.ray=new Ll(e,n),this.near=i,this.far=s,this.camera=null,this.layers=new Wu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return cp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cp),this}intersectObject(e,n=!0,i=[]){return Lh(e,this,i,n),i.sort(hp),i}intersectObjects(e,n=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Lh(e[s],this,i,n);return i.sort(hp),i}}function hp(t,e){return t.distance-e.distance}function Lh(t,e,n,i){let s=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(s=!1),s===!0&&i===!0){const r=t.children;for(let a=0,o=r.length;a<o;a++)Lh(r[a],e,n,!0)}}function up(t,e,n,i){const s=j2(i);switch(n){case ig:return t*e;case rg:return t*e;case ag:return t*e*2;case Bu:return t*e/s.components*s.byteLength;case ku:return t*e/s.components*s.byteLength;case og:return t*e*2/s.components*s.byteLength;case zu:return t*e*2/s.components*s.byteLength;case sg:return t*e*3/s.components*s.byteLength;case Zn:return t*e*4/s.components*s.byteLength;case Gu:return t*e*4/s.components*s.byteLength;case Go:case Vo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Ho:case Wo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case sh:case ah:return Math.max(t,16)*Math.max(e,8)/4;case ih:case rh:return Math.max(t,8)*Math.max(e,8)/2;case oh:case lh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case ch:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case hh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case uh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case dh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case fh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case ph:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case mh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case gh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case _h:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case vh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case xh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case yh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Mh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Sh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Eh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Xo:case bh:case Th:return Math.ceil(t/4)*Math.ceil(e/4)*16;case lg:case wh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Ah:case Ch:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function j2(t){switch(t){case Bi:case eg:return{byteLength:1,components:1};case Da:case tg:case Li:return{byteLength:2,components:1};case Fu:case Ou:return{byteLength:2,components:4};case Us:case Nu:case ci:return{byteLength:4,components:1};case ng:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Iu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Iu);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Cg(){let t=null,e=!1,n=null,i=null;function s(r,a){n(r,a),i=t.requestAnimationFrame(s)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function $2(t){const e=new WeakMap;function n(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=t.createBuffer();t.bindBuffer(l,f),t.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(t.bindBuffer(c,o),u.length===0)t.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){const g=u[f],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){const v=u[p];t.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var K2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Z2=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,J2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Q2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ex=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ix=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,rx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ax=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ox=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,cx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,hx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_x=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,xx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,yx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Mx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Sx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ex=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ax=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Rx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Px=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Lx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ix=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ux=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ox=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Bx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Vx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Hx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,jx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,$x=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Kx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Zx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e3=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t3=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,r3=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,h3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u3=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,d3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,p3=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,m3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,v3=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,x3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b3=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,T3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L3=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,D3=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,I3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,U3=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,N3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F3=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,O3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B3=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,k3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V3=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,H3=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,W3=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,X3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Y3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,q3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,j3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K3=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J3=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ey=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ty=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ny=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,iy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,sy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ay=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ly=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,hy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,py=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,my=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,gy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,_y=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,yy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,My=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ey=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,by=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ty=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ay=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Cy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ze={alphahash_fragment:K2,alphahash_pars_fragment:Z2,alphamap_fragment:J2,alphamap_pars_fragment:Q2,alphatest_fragment:ex,alphatest_pars_fragment:tx,aomap_fragment:nx,aomap_pars_fragment:ix,batching_pars_vertex:sx,batching_vertex:rx,begin_vertex:ax,beginnormal_vertex:ox,bsdfs:lx,iridescence_fragment:cx,bumpmap_pars_fragment:hx,clipping_planes_fragment:ux,clipping_planes_pars_fragment:dx,clipping_planes_pars_vertex:fx,clipping_planes_vertex:px,color_fragment:mx,color_pars_fragment:gx,color_pars_vertex:_x,color_vertex:vx,common:xx,cube_uv_reflection_fragment:yx,defaultnormal_vertex:Mx,displacementmap_pars_vertex:Sx,displacementmap_vertex:Ex,emissivemap_fragment:bx,emissivemap_pars_fragment:Tx,colorspace_fragment:wx,colorspace_pars_fragment:Ax,envmap_fragment:Cx,envmap_common_pars_fragment:Rx,envmap_pars_fragment:Px,envmap_pars_vertex:Lx,envmap_physical_pars_fragment:Vx,envmap_vertex:Dx,fog_vertex:Ix,fog_pars_vertex:Ux,fog_fragment:Nx,fog_pars_fragment:Fx,gradientmap_pars_fragment:Ox,lightmap_pars_fragment:Bx,lights_lambert_fragment:kx,lights_lambert_pars_fragment:zx,lights_pars_begin:Gx,lights_toon_fragment:Hx,lights_toon_pars_fragment:Wx,lights_phong_fragment:Xx,lights_phong_pars_fragment:Yx,lights_physical_fragment:qx,lights_physical_pars_fragment:jx,lights_fragment_begin:$x,lights_fragment_maps:Kx,lights_fragment_end:Zx,logdepthbuf_fragment:Jx,logdepthbuf_pars_fragment:Qx,logdepthbuf_pars_vertex:e3,logdepthbuf_vertex:t3,map_fragment:n3,map_pars_fragment:i3,map_particle_fragment:s3,map_particle_pars_fragment:r3,metalnessmap_fragment:a3,metalnessmap_pars_fragment:o3,morphinstance_vertex:l3,morphcolor_vertex:c3,morphnormal_vertex:h3,morphtarget_pars_vertex:u3,morphtarget_vertex:d3,normal_fragment_begin:f3,normal_fragment_maps:p3,normal_pars_fragment:m3,normal_pars_vertex:g3,normal_vertex:_3,normalmap_pars_fragment:v3,clearcoat_normal_fragment_begin:x3,clearcoat_normal_fragment_maps:y3,clearcoat_pars_fragment:M3,iridescence_pars_fragment:S3,opaque_fragment:E3,packing:b3,premultiplied_alpha_fragment:T3,project_vertex:w3,dithering_fragment:A3,dithering_pars_fragment:C3,roughnessmap_fragment:R3,roughnessmap_pars_fragment:P3,shadowmap_pars_fragment:L3,shadowmap_pars_vertex:D3,shadowmap_vertex:I3,shadowmask_pars_fragment:U3,skinbase_vertex:N3,skinning_pars_vertex:F3,skinning_vertex:O3,skinnormal_vertex:B3,specularmap_fragment:k3,specularmap_pars_fragment:z3,tonemapping_fragment:G3,tonemapping_pars_fragment:V3,transmission_fragment:H3,transmission_pars_fragment:W3,uv_pars_fragment:X3,uv_pars_vertex:Y3,uv_vertex:q3,worldpos_vertex:j3,background_vert:$3,background_frag:K3,backgroundCube_vert:Z3,backgroundCube_frag:J3,cube_vert:Q3,cube_frag:ey,depth_vert:ty,depth_frag:ny,distanceRGBA_vert:iy,distanceRGBA_frag:sy,equirect_vert:ry,equirect_frag:ay,linedashed_vert:oy,linedashed_frag:ly,meshbasic_vert:cy,meshbasic_frag:hy,meshlambert_vert:uy,meshlambert_frag:dy,meshmatcap_vert:fy,meshmatcap_frag:py,meshnormal_vert:my,meshnormal_frag:gy,meshphong_vert:_y,meshphong_frag:vy,meshphysical_vert:xy,meshphysical_frag:yy,meshtoon_vert:My,meshtoon_frag:Sy,points_vert:Ey,points_frag:by,shadow_vert:Ty,shadow_frag:wy,sprite_vert:Ay,sprite_frag:Cy},ne={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},ai={basic:{uniforms:hn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:hn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new fe(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:hn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:hn([ne.common,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.roughnessmap,ne.metalnessmap,ne.fog,ne.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:hn([ne.common,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.gradientmap,ne.fog,ne.lights,{emissive:{value:new fe(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:hn([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:hn([ne.points,ne.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:hn([ne.common,ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:hn([ne.common,ne.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:hn([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:hn([ne.sprite,ne.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:hn([ne.common,ne.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:hn([ne.lights,ne.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};ai.physical={uniforms:hn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};const No={r:0,b:0,g:0},ps=new fi,Ry=new rt;function Py(t,e,n,i,s,r,a){const o=new fe(0);let l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(b){let S=b.isScene===!0?b.background:null;return S&&S.isTexture&&(S=(b.backgroundBlurriness>0?n:e).get(S)),S}function v(b){let S=!1;const R=g(b);R===null?d(o,l):R&&R.isColor&&(d(R,1),S=!0);const C=t.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function m(b,S){const R=g(S);R&&(R.isCubeTexture||R.mapping===Pl)?(h===void 0&&(h=new Ve(new Gs(1,1,1),new Et({name:"BackgroundCubeMaterial",uniforms:Gr(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ps.copy(S.backgroundRotation),ps.x*=-1,ps.y*=-1,ps.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(ps)),h.material.toneMapped=Ze.getTransfer(R.colorSpace)!==ot,(u!==R||f!==R.version||p!==t.toneMapping)&&(h.material.needsUpdate=!0,u=R,f=R.version,p=t.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new Ve(new qa(2,2),new Et({name:"BackgroundMaterial",uniforms:Gr(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Ze.getTransfer(R.colorSpace)!==ot,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||f!==R.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,u=R,f=R.version,p=t.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function d(b,S){b.getRGB(No,gg(t)),i.buffers.color.setClear(No.r,No.g,No.b,S,a)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,S=1){o.set(b),l=S,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,d(o,l)},render:v,addToRenderList:m,dispose:E}}function Ly(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(_,P,z,N,B){let X=!1;const H=u(N,z,P);r!==H&&(r=H,c(r.object)),X=p(_,N,z,B),X&&g(_,N,z,B),B!==null&&e.update(B,t.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,S(_,P,z,N),B!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return t.createVertexArray()}function c(_){return t.bindVertexArray(_)}function h(_){return t.deleteVertexArray(_)}function u(_,P,z){const N=z.wireframe===!0;let B=i[_.id];B===void 0&&(B={},i[_.id]=B);let X=B[P.id];X===void 0&&(X={},B[P.id]=X);let H=X[N];return H===void 0&&(H=f(l()),X[N]=H),H}function f(_){const P=[],z=[],N=[];for(let B=0;B<n;B++)P[B]=0,z[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:z,attributeDivisors:N,object:_,attributes:{},index:null}}function p(_,P,z,N){const B=r.attributes,X=P.attributes;let H=0;const j=z.getAttributes();for(const V in j)if(j[V].location>=0){const ce=B[V];let ye=X[V];if(ye===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(ye=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(ye=_.instanceColor)),ce===void 0||ce.attribute!==ye||ye&&ce.data!==ye.data)return!0;H++}return r.attributesNum!==H||r.index!==N}function g(_,P,z,N){const B={},X=P.attributes;let H=0;const j=z.getAttributes();for(const V in j)if(j[V].location>=0){let ce=X[V];ce===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(ce=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(ce=_.instanceColor));const ye={};ye.attribute=ce,ce&&ce.data&&(ye.data=ce.data),B[V]=ye,H++}r.attributes=B,r.attributesNum=H,r.index=N}function v(){const _=r.newAttributes;for(let P=0,z=_.length;P<z;P++)_[P]=0}function m(_){d(_,0)}function d(_,P){const z=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;z[_]=1,N[_]===0&&(t.enableVertexAttribArray(_),N[_]=1),B[_]!==P&&(t.vertexAttribDivisor(_,P),B[_]=P)}function E(){const _=r.newAttributes,P=r.enabledAttributes;for(let z=0,N=P.length;z<N;z++)P[z]!==_[z]&&(t.disableVertexAttribArray(z),P[z]=0)}function b(_,P,z,N,B,X,H){H===!0?t.vertexAttribIPointer(_,P,z,B,X):t.vertexAttribPointer(_,P,z,N,B,X)}function S(_,P,z,N){v();const B=N.attributes,X=z.getAttributes(),H=P.defaultAttributeValues;for(const j in X){const V=X[j];if(V.location>=0){let te=B[j];if(te===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(te=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(te=_.instanceColor)),te!==void 0){const ce=te.normalized,ye=te.itemSize,Be=e.get(te);if(Be===void 0)continue;const tt=Be.buffer,Y=Be.type,ee=Be.bytesPerElement,_e=Y===t.INT||Y===t.UNSIGNED_INT||te.gpuType===Nu;if(te.isInterleavedBufferAttribute){const ie=te.data,Pe=ie.stride,je=te.offset;if(ie.isInstancedInterleavedBuffer){for(let Le=0;Le<V.locationSize;Le++)d(V.location+Le,ie.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Le=0;Le<V.locationSize;Le++)m(V.location+Le);t.bindBuffer(t.ARRAY_BUFFER,tt);for(let Le=0;Le<V.locationSize;Le++)b(V.location+Le,ye/V.locationSize,Y,ce,Pe*ee,(je+ye/V.locationSize*Le)*ee,_e)}else{if(te.isInstancedBufferAttribute){for(let ie=0;ie<V.locationSize;ie++)d(V.location+ie,te.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ie=0;ie<V.locationSize;ie++)m(V.location+ie);t.bindBuffer(t.ARRAY_BUFFER,tt);for(let ie=0;ie<V.locationSize;ie++)b(V.location+ie,ye/V.locationSize,Y,ce,ye*ee,ye/V.locationSize*ie*ee,_e)}}else if(H!==void 0){const ce=H[j];if(ce!==void 0)switch(ce.length){case 2:t.vertexAttrib2fv(V.location,ce);break;case 3:t.vertexAttrib3fv(V.location,ce);break;case 4:t.vertexAttrib4fv(V.location,ce);break;default:t.vertexAttrib1fv(V.location,ce)}}}}E()}function R(){w();for(const _ in i){const P=i[_];for(const z in P){const N=P[z];for(const B in N)h(N[B].object),delete N[B];delete P[z]}delete i[_]}}function C(_){if(i[_.id]===void 0)return;const P=i[_.id];for(const z in P){const N=P[z];for(const B in N)h(N[B].object),delete N[B];delete P[z]}delete i[_.id]}function A(_){for(const P in i){const z=i[P];if(z[_.id]===void 0)continue;const N=z[_.id];for(const B in N)h(N[B].object),delete N[B];delete z[_.id]}}function w(){x(),a=!0,r!==s&&(r=s,c(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:x,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:E}}function Dy(t,e,n){let i;function s(c){i=c}function r(c,h){t.drawArrays(i,c,h),n.update(h,i,1)}function a(c,h,u){u!==0&&(t.drawArraysInstanced(i,c,h,u),n.update(h,i,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];n.update(p,i,1)}function l(c,h,u,f){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];n.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Iy(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Zn&&i.convert(A)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const w=A===Li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Bi&&i.convert(A)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ci&&!w)}function l(A){if(A==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=n.logarithmicDepthBuffer===!0,f=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),d=t.getParameter(t.MAX_VERTEX_ATTRIBS),E=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),b=t.getParameter(t.MAX_VARYING_VECTORS),S=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,C=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:E,maxVaryings:b,maxFragmentUniforms:S,vertexTextures:R,maxSamples:C}}function Uy(t){const e=this;let n=null,i=0,s=!1,r=!1;const a=new vs,o=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){n=h(u,f,0)},this.setState=function(u,f,p){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=t.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const E=r?0:i,b=E*4;let S=d.clippingState||null;l.value=S,S=h(g,f,b,p);for(let R=0;R!==b;++R)S[R]=n[R];d.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,p,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const d=p+v*4,E=f.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,S=p;b!==v;++b,S+=4)a.copy(u[b]).applyMatrix4(E,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Ny(t){let e=new WeakMap;function n(a,o){return o===Qc?a.mapping=Fr:o===eh&&(a.mapping=Or),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Qc||o===eh)if(e.has(a)){const l=e.get(a).texture;return n(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new C2(l.height);return c.fromEquirectangularTexture(t,a),e.set(a,c),a.addEventListener("dispose",s),n(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const mr=4,dp=[.125,.215,.35,.446,.526,.582],Ms=20,vc=new Zu,fp=new fe;let xc=null,yc=0,Mc=0,Sc=!1;const xs=(1+Math.sqrt(5))/2,hr=1/xs,pp=[new D(-xs,hr,0),new D(xs,hr,0),new D(-hr,0,xs),new D(hr,0,xs),new D(0,xs,-hr),new D(0,xs,hr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Fy=new D;class Dh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,s=100,r={}){const{size:a=256,position:o=Fy}=r;xc=this._renderer.getRenderTarget(),yc=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),Sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_p(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xc,yc,Mc),this._renderer.xr.enabled=Sc,e.scissorTest=!1,Fo(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Fr||e.mapping===Or?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xc=this._renderer.getRenderTarget(),yc=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),Sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:li,minFilter:li,generateMipmaps:!1,type:Li,format:Zn,colorSpace:zr,depthBuffer:!1},s=mp(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mp(e,n,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Oy(r)),this._blurMaterial=By(r,e,n)}return s}_compileMaterial(e){const n=new Ve(this._lodPlanes[0],e);this._renderer.compile(n,vc)}_sceneToCubeUV(e,n,i,s,r){const l=new Mn(90,1,n,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(fp),u.toneMapping=Ji,u.autoClear=!1;const g=new zs({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),v=new Ve(new Gs,g);let m=!1;const d=e.background;d?d.isColor&&(g.color.copy(d),e.background=null,m=!0):(g.color.copy(fp),m=!0);for(let E=0;E<6;E++){const b=E%3;b===0?(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[E],r.y,r.z)):b===1?(l.up.set(0,0,c[E]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[E],r.z)):(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[E]));const S=this._cubeSize;Fo(s,b*S,E>2?S:0,S,S),u.setRenderTarget(s),m&&u.render(v,l),u.render(e,l)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=p,u.autoClear=f,e.background=d}_textureToCubeUV(e,n){const i=this._renderer,s=e.mapping===Fr||e.mapping===Or;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_p()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gp());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ve(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Fo(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,vc)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=pp[(s-r-1)%pp.length];this._blur(e,r-1,r,a,o)}n.autoClear=i}_blur(e,n,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,n,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ve(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ms-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Ms;m>Ms&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ms}`);const d=[];let E=0;for(let A=0;A<Ms;++A){const w=A/v,x=Math.exp(-w*w/2);d.push(x),A===0?E+=x:A<m&&(E+=2*x)}for(let A=0;A<d.length;A++)d[A]=d[A]/E;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-i;const S=this._sizeLods[s],R=3*S*(s>b-mr?s-b+mr:0),C=4*(this._cubeSize-S);Fo(n,R,C,3*S,2*S),l.setRenderTarget(n),l.render(u,vc)}}function Oy(t){const e=[],n=[],i=[];let s=t;const r=t-mr+1+dp.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);n.push(o);let l=1/o;a>t-mr?l=dp[a-t+mr-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,d=1,E=new Float32Array(v*g*p),b=new Float32Array(m*g*p),S=new Float32Array(d*g*p);for(let C=0;C<p;C++){const A=C%3*2/3-1,w=C>2?0:-1,x=[A,w,0,A+2/3,w,0,A+2/3,w+1,0,A,w,0,A+2/3,w+1,0,A,w+1,0];E.set(x,v*g*C),b.set(f,m*g*C);const _=[C,C,C,C,C,C];S.set(_,d*g*C)}const R=new Zt;R.setAttribute("position",new Rt(E,v)),R.setAttribute("uv",new Rt(b,m)),R.setAttribute("faceIndex",new Rt(S,d)),e.push(R),s>mr&&s--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function mp(t,e,n){const i=new Qn(t,e,n);return i.texture.mapping=Pl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fo(t,e,n,i,s){t.viewport.set(e,n,i,s),t.scissor.set(e,n,i,s)}function By(t,e,n){const i=new Float32Array(Ms),s=new D(0,1,0);return new Et({name:"SphericalGaussianBlur",defines:{n:Ms,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ju(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function gp(){return new Et({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ju(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function _p(){return new Et({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ju(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Ju(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ky(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Qc||l===eh,h=l===Fr||l===Or;if(c||h){let u=e.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return n===null&&(n=new Dh(t)),u=c?n.fromEquirectangular(o,u):n.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(n===null&&(n=new Dh(t)),u=c?n.fromEquirectangular(o):n.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function zy(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=t.getExtension(i)}return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const s=n(i);return s===null&&_s("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Gy(t,e,n,i){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const p=r.get(f);p&&(e.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,n.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,n.memory.geometries++),f}function l(u){const f=u.attributes;for(const p in f)e.update(f[p],t.ARRAY_BUFFER)}function c(u){const f=[],p=u.index,g=u.attributes.position;let v=0;if(p!==null){const E=p.array;v=p.version;for(let b=0,S=E.length;b<S;b+=3){const R=E[b+0],C=E[b+1],A=E[b+2];f.push(R,C,C,A,A,R)}}else if(g!==void 0){const E=g.array;v=g.version;for(let b=0,S=E.length/3-1;b<S;b+=3){const R=b+0,C=b+1,A=b+2;f.push(R,C,C,A,A,R)}}else return;const m=new(ug(f)?mg:pg)(f,1);m.version=v;const d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){const f=r.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Vy(t,e,n){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){t.drawElements(i,p,r,f*a),n.update(p,i,1)}function c(f,p,g){g!==0&&(t.drawElementsInstanced(i,p,r,f*a,g),n.update(p,i,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];n.update(m,i,1)}function u(f,p,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/a,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,v,0,g);let d=0;for(let E=0;E<g;E++)d+=p[E]*v[E];n.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Hy(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Wy(t,e,n){const i=new WeakMap,s=new ut;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(o);if(f===void 0||f.count!==u){let _=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",_)};var p=_;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],E=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let S=0;g===!0&&(S=1),v===!0&&(S=2),m===!0&&(S=3);let R=o.attributes.position.count*S,C=1;R>e.maxTextureSize&&(C=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const A=new Float32Array(R*C*4*u),w=new dg(A,R,C,u);w.type=ci,w.needsUpdate=!0;const x=S*4;for(let P=0;P<u;P++){const z=d[P],N=E[P],B=b[P],X=R*C*4*P;for(let H=0;H<z.count;H++){const j=H*x;g===!0&&(s.fromBufferAttribute(z,H),A[X+j+0]=s.x,A[X+j+1]=s.y,A[X+j+2]=s.z,A[X+j+3]=0),v===!0&&(s.fromBufferAttribute(N,H),A[X+j+4]=s.x,A[X+j+5]=s.y,A[X+j+6]=s.z,A[X+j+7]=0),m===!0&&(s.fromBufferAttribute(B,H),A[X+j+8]=s.x,A[X+j+9]=s.y,A[X+j+10]=s.z,A[X+j+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:w,size:new Te(R,C)},i.set(o,f),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(t,"morphTargetBaseInfluence",v),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:r}}function Xy(t,e,n,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:r,dispose:a}}const Rg=new sn,vp=new Tg(1,1),Pg=new dg,Lg=new d2,Dg=new vg,xp=[],yp=[],Mp=new Float32Array(16),Sp=new Float32Array(9),Ep=new Float32Array(4);function na(t,e,n){const i=t[0];if(i<=0||i>0)return t;const s=e*n;let r=xp[s];if(r===void 0&&(r=new Float32Array(s),xp[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function Ht(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Wt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Dl(t,e){let n=yp[e];n===void 0&&(n=new Int32Array(e),yp[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function Yy(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function qy(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ht(n,e))return;t.uniform2fv(this.addr,e),Wt(n,e)}}function jy(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Ht(n,e))return;t.uniform3fv(this.addr,e),Wt(n,e)}}function $y(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ht(n,e))return;t.uniform4fv(this.addr,e),Wt(n,e)}}function Ky(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ht(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Wt(n,e)}else{if(Ht(n,i))return;Ep.set(i),t.uniformMatrix2fv(this.addr,!1,Ep),Wt(n,i)}}function Zy(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ht(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Wt(n,e)}else{if(Ht(n,i))return;Sp.set(i),t.uniformMatrix3fv(this.addr,!1,Sp),Wt(n,i)}}function Jy(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ht(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Wt(n,e)}else{if(Ht(n,i))return;Mp.set(i),t.uniformMatrix4fv(this.addr,!1,Mp),Wt(n,i)}}function Qy(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function eM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ht(n,e))return;t.uniform2iv(this.addr,e),Wt(n,e)}}function tM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ht(n,e))return;t.uniform3iv(this.addr,e),Wt(n,e)}}function nM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ht(n,e))return;t.uniform4iv(this.addr,e),Wt(n,e)}}function iM(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function sM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ht(n,e))return;t.uniform2uiv(this.addr,e),Wt(n,e)}}function rM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ht(n,e))return;t.uniform3uiv(this.addr,e),Wt(n,e)}}function aM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ht(n,e))return;t.uniform4uiv(this.addr,e),Wt(n,e)}}function oM(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?(vp.compareFunction=hg,r=vp):r=Rg,n.setTexture2D(e||r,s)}function lM(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||Lg,s)}function cM(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(e||Dg,s)}function hM(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||Pg,s)}function uM(t){switch(t){case 5126:return Yy;case 35664:return qy;case 35665:return jy;case 35666:return $y;case 35674:return Ky;case 35675:return Zy;case 35676:return Jy;case 5124:case 35670:return Qy;case 35667:case 35671:return eM;case 35668:case 35672:return tM;case 35669:case 35673:return nM;case 5125:return iM;case 36294:return sM;case 36295:return rM;case 36296:return aM;case 35678:case 36198:case 36298:case 36306:case 35682:return oM;case 35679:case 36299:case 36307:return lM;case 35680:case 36300:case 36308:case 36293:return cM;case 36289:case 36303:case 36311:case 36292:return hM}}function dM(t,e){t.uniform1fv(this.addr,e)}function fM(t,e){const n=na(e,this.size,2);t.uniform2fv(this.addr,n)}function pM(t,e){const n=na(e,this.size,3);t.uniform3fv(this.addr,n)}function mM(t,e){const n=na(e,this.size,4);t.uniform4fv(this.addr,n)}function gM(t,e){const n=na(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function _M(t,e){const n=na(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function vM(t,e){const n=na(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function xM(t,e){t.uniform1iv(this.addr,e)}function yM(t,e){t.uniform2iv(this.addr,e)}function MM(t,e){t.uniform3iv(this.addr,e)}function SM(t,e){t.uniform4iv(this.addr,e)}function EM(t,e){t.uniform1uiv(this.addr,e)}function bM(t,e){t.uniform2uiv(this.addr,e)}function TM(t,e){t.uniform3uiv(this.addr,e)}function wM(t,e){t.uniform4uiv(this.addr,e)}function AM(t,e,n){const i=this.cache,s=e.length,r=Dl(n,s);Ht(i,r)||(t.uniform1iv(this.addr,r),Wt(i,r));for(let a=0;a!==s;++a)n.setTexture2D(e[a]||Rg,r[a])}function CM(t,e,n){const i=this.cache,s=e.length,r=Dl(n,s);Ht(i,r)||(t.uniform1iv(this.addr,r),Wt(i,r));for(let a=0;a!==s;++a)n.setTexture3D(e[a]||Lg,r[a])}function RM(t,e,n){const i=this.cache,s=e.length,r=Dl(n,s);Ht(i,r)||(t.uniform1iv(this.addr,r),Wt(i,r));for(let a=0;a!==s;++a)n.setTextureCube(e[a]||Dg,r[a])}function PM(t,e,n){const i=this.cache,s=e.length,r=Dl(n,s);Ht(i,r)||(t.uniform1iv(this.addr,r),Wt(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||Pg,r[a])}function LM(t){switch(t){case 5126:return dM;case 35664:return fM;case 35665:return pM;case 35666:return mM;case 35674:return gM;case 35675:return _M;case 35676:return vM;case 5124:case 35670:return xM;case 35667:case 35671:return yM;case 35668:case 35672:return MM;case 35669:case 35673:return SM;case 5125:return EM;case 36294:return bM;case 36295:return TM;case 36296:return wM;case 35678:case 36198:case 36298:case 36306:case 35682:return AM;case 35679:case 36299:case 36307:return CM;case 35680:case 36300:case 36308:case 36293:return RM;case 36289:case 36303:case 36311:case 36292:return PM}}class DM{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=uM(n.type)}}class IM{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=LM(n.type)}}class UM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,n[o.id],i)}}}const Ec=/(\w+)(\])?(\[|\.)?/g;function bp(t,e){t.seq.push(e),t.map[e.id]=e}function NM(t,e,n){const i=t.name,s=i.length;for(Ec.lastIndex=0;;){const r=Ec.exec(i),a=Ec.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){bp(n,c===void 0?new DM(o,t,e):new IM(o,t,e));break}else{let u=n.map[o];u===void 0&&(u=new UM(o),bp(n,u)),n=u}}}class Yo{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(n,s),a=e.getUniformLocation(n,r.name);NM(r,a,this)}}setValue(e,n,i,s){const r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){const s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,a=n.length;r!==a;++r){const o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,n){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in n&&i.push(a)}return i}}function Tp(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const FM=37297;let OM=0;function BM(t,e){const n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const wp=new Oe;function kM(t){Ze._getMatrix(wp,Ze.workingColorSpace,t);const e=`mat3( ${wp.elements.map(n=>n.toFixed(4))} )`;switch(Ze.getTransfer(t)){case tl:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Ap(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=t.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+BM(t.getShaderSource(e),a)}else return s}function zM(t,e){const n=kM(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function GM(t,e){let n;switch(e){case q0:n="Linear";break;case j0:n="Reinhard";break;case $0:n="Cineon";break;case Uu:n="ACESFilmic";break;case Z0:n="AgX";break;case J0:n="Neutral";break;case K0:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Oo=new D;function VM(){Ze.getLuminanceCoefficients(Oo);const t=Oo.x.toFixed(4),e=Oo.y.toFixed(4),n=Oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function HM(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function WM(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function XM(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=t.getActiveAttrib(e,s),a=r.name;let o=1;r.type===t.FLOAT_MAT2&&(o=2),r.type===t.FLOAT_MAT3&&(o=3),r.type===t.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function xa(t){return t!==""}function Cp(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rp(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const YM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ih(t){return t.replace(YM,jM)}const qM=new Map;function jM(t,e){let n=ze[e];if(n===void 0){const i=qM.get(e);if(i!==void 0)n=ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ih(n)}const $M=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pp(t){return t.replace($M,KM)}function KM(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lp(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ZM(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===X0?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===cv?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===wi&&(e="SHADOWMAP_TYPE_VSM"),e}function JM(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Fr:case Or:e="ENVMAP_TYPE_CUBE";break;case Pl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function QM(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Or:e="ENVMAP_MODE_REFRACTION";break}return e}function eS(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Y0:e="ENVMAP_BLENDING_MULTIPLY";break;case Cv:e="ENVMAP_BLENDING_MIX";break;case Rv:e="ENVMAP_BLENDING_ADD";break}return e}function tS(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function nS(t,e,n,i){const s=t.getContext(),r=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=ZM(n),c=JM(n),h=QM(n),u=eS(n),f=tS(n),p=HM(n),g=WM(r),v=s.createProgram();let m,d,E=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(xa).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(xa).join(`
`),d.length>0&&(d+=`
`)):(m=[Lp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),d=[Lp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ji?"#define TONE_MAPPING":"",n.toneMapping!==Ji?ze.tonemapping_pars_fragment:"",n.toneMapping!==Ji?GM("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,zM("linearToOutputTexel",n.outputColorSpace),VM(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(xa).join(`
`)),a=Ih(a),a=Cp(a,n),a=Rp(a,n),o=Ih(o),o=Cp(o,n),o=Rp(o,n),a=Pp(a),o=Pp(o),n.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",n.glslVersion===Cf?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Cf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const b=E+m+a,S=E+d+o,R=Tp(s,s.VERTEX_SHADER,b),C=Tp(s,s.FRAGMENT_SHADER,S);s.attachShader(v,R),s.attachShader(v,C),n.index0AttributeName!==void 0?s.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(P){if(t.debug.checkShaderErrors){const z=s.getProgramInfoLog(v).trim(),N=s.getShaderInfoLog(R).trim(),B=s.getShaderInfoLog(C).trim();let X=!0,H=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(X=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,v,R,C);else{const j=Ap(s,R,"vertex"),V=Ap(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+j+`
`+V)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(N===""||B==="")&&(H=!1);H&&(P.diagnostics={runnable:X,programLog:z,vertexShader:{log:N,prefix:m},fragmentShader:{log:B,prefix:d}})}s.deleteShader(R),s.deleteShader(C),w=new Yo(s,v),x=XM(s,v)}let w;this.getUniforms=function(){return w===void 0&&A(this),w};let x;this.getAttributes=function(){return x===void 0&&A(this),x};let _=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,FM)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=OM++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=C,this}let iS=0;class sS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new rS(e),n.set(e,i)),i}}class rS{constructor(e){this.id=iS++,this.code=e,this.usedTimes=0}}function aS(t,e,n,i,s,r,a){const o=new Wu,l=new sS,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,_,P,z,N){const B=z.fog,X=N.geometry,H=x.isMeshStandardMaterial?z.environment:null,j=(x.isMeshStandardMaterial?n:e).get(x.envMap||H),V=j&&j.mapping===Pl?j.image.height:null,te=g[x.type];x.precision!==null&&(p=s.getMaxPrecision(x.precision),p!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));const ce=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ye=ce!==void 0?ce.length:0;let Be=0;X.morphAttributes.position!==void 0&&(Be=1),X.morphAttributes.normal!==void 0&&(Be=2),X.morphAttributes.color!==void 0&&(Be=3);let tt,Y,ee,_e;if(te){const at=ai[te];tt=at.vertexShader,Y=at.fragmentShader}else tt=x.vertexShader,Y=x.fragmentShader,l.update(x),ee=l.getVertexShaderID(x),_e=l.getFragmentShaderID(x);const ie=t.getRenderTarget(),Pe=t.state.buffers.depth.getReversed(),je=N.isInstancedMesh===!0,Le=N.isBatchedMesh===!0,pt=!!x.map,ct=!!x.matcap,Ge=!!j,L=!!x.aoMap,Ln=!!x.lightMap,We=!!x.bumpMap,Xe=!!x.normalMap,we=!!x.displacementMap,mt=!!x.emissiveMap,be=!!x.metalnessMap,T=!!x.roughnessMap,y=x.anisotropy>0,O=x.clearcoat>0,$=x.dispersion>0,Z=x.iridescence>0,q=x.sheen>0,Se=x.transmission>0,ae=y&&!!x.anisotropyMap,ue=O&&!!x.clearcoatMap,$e=O&&!!x.clearcoatNormalMap,Q=O&&!!x.clearcoatRoughnessMap,pe=Z&&!!x.iridescenceMap,De=Z&&!!x.iridescenceThicknessMap,Ie=q&&!!x.sheenColorMap,me=q&&!!x.sheenRoughnessMap,Ye=!!x.specularMap,ke=!!x.specularColorMap,ft=!!x.specularIntensityMap,I=Se&&!!x.transmissionMap,se=Se&&!!x.thicknessMap,W=!!x.gradientMap,K=!!x.alphaMap,le=x.alphaTest>0,oe=!!x.alphaHash,Fe=!!x.extensions;let Tt=Ji;x.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Tt=t.toneMapping);const Jt={shaderID:te,shaderType:x.type,shaderName:x.name,vertexShader:tt,fragmentShader:Y,defines:x.defines,customVertexShaderID:ee,customFragmentShaderID:_e,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,batching:Le,batchingColor:Le&&N._colorsTexture!==null,instancing:je,instancingColor:je&&N.instanceColor!==null,instancingMorph:je&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ie===null?t.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:zr,alphaToCoverage:!!x.alphaToCoverage,map:pt,matcap:ct,envMap:Ge,envMapMode:Ge&&j.mapping,envMapCubeUVHeight:V,aoMap:L,lightMap:Ln,bumpMap:We,normalMap:Xe,displacementMap:f&&we,emissiveMap:mt,normalMapObjectSpace:Xe&&x.normalMapType===Iv,normalMapTangentSpace:Xe&&x.normalMapType===cg,metalnessMap:be,roughnessMap:T,anisotropy:y,anisotropyMap:ae,clearcoat:O,clearcoatMap:ue,clearcoatNormalMap:$e,clearcoatRoughnessMap:Q,dispersion:$,iridescence:Z,iridescenceMap:pe,iridescenceThicknessMap:De,sheen:q,sheenColorMap:Ie,sheenRoughnessMap:me,specularMap:Ye,specularColorMap:ke,specularIntensityMap:ft,transmission:Se,transmissionMap:I,thicknessMap:se,gradientMap:W,opaque:x.transparent===!1&&x.blending===xr&&x.alphaToCoverage===!1,alphaMap:K,alphaTest:le,alphaHash:oe,combine:x.combine,mapUv:pt&&v(x.map.channel),aoMapUv:L&&v(x.aoMap.channel),lightMapUv:Ln&&v(x.lightMap.channel),bumpMapUv:We&&v(x.bumpMap.channel),normalMapUv:Xe&&v(x.normalMap.channel),displacementMapUv:we&&v(x.displacementMap.channel),emissiveMapUv:mt&&v(x.emissiveMap.channel),metalnessMapUv:be&&v(x.metalnessMap.channel),roughnessMapUv:T&&v(x.roughnessMap.channel),anisotropyMapUv:ae&&v(x.anisotropyMap.channel),clearcoatMapUv:ue&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:$e&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:De&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:me&&v(x.sheenRoughnessMap.channel),specularMapUv:Ye&&v(x.specularMap.channel),specularColorMapUv:ke&&v(x.specularColorMap.channel),specularIntensityMapUv:ft&&v(x.specularIntensityMap.channel),transmissionMapUv:I&&v(x.transmissionMap.channel),thicknessMapUv:se&&v(x.thicknessMap.channel),alphaMapUv:K&&v(x.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Xe||y),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!X.attributes.uv&&(pt||K),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Pe,skinning:N.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Be,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:t.shadowMap.enabled&&P.length>0,shadowMapType:t.shadowMap.type,toneMapping:Tt,decodeVideoTexture:pt&&x.map.isVideoTexture===!0&&Ze.getTransfer(x.map.colorSpace)===ot,decodeVideoTextureEmissive:mt&&x.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(x.emissiveMap.colorSpace)===ot,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===jn,flipSided:x.side===jt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Fe&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&x.extensions.multiDraw===!0||Le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Jt.vertexUv1s=c.has(1),Jt.vertexUv2s=c.has(2),Jt.vertexUv3s=c.has(3),c.clear(),Jt}function d(x){const _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(const P in x.defines)_.push(P),_.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(E(_,x),b(_,x),_.push(t.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function E(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function b(x,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),x.push(o.mask)}function S(x){const _=g[x.type];let P;if(_){const z=ai[_];P=Ua.clone(z.uniforms)}else P=x.uniforms;return P}function R(x,_){let P;for(let z=0,N=h.length;z<N;z++){const B=h[z];if(B.cacheKey===_){P=B,++P.usedTimes;break}}return P===void 0&&(P=new nS(t,_,x,r),h.push(P)),P}function C(x){if(--x.usedTimes===0){const _=h.indexOf(x);h[_]=h[h.length-1],h.pop(),x.destroy()}}function A(x){l.remove(x)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:S,acquireProgram:R,releaseProgram:C,releaseShaderCache:A,programs:h,dispose:w}}function oS(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function s(a,o,l){t.get(a)[o]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function lS(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Dp(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Ip(){const t=[];let e=0;const n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(u,f,p,g,v,m){let d=t[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},t[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=v,d.group=m),e++,d}function o(u,f,p,g,v,m){const d=a(u,f,p,g,v,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):n.push(d)}function l(u,f,p,g,v,m){const d=a(u,f,p,g,v,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):n.unshift(d)}function c(u,f){n.length>1&&n.sort(u||lS),i.length>1&&i.sort(f||Dp),s.length>1&&s.sort(f||Dp)}function h(){for(let u=e,f=t.length;u<f;u++){const p=t[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function cS(){let t=new WeakMap;function e(i,s){const r=t.get(i);let a;return r===void 0?(a=new Ip,t.set(i,[a])):s>=r.length?(a=new Ip,r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function hS(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new D,color:new fe};break;case"SpotLight":n={position:new D,direction:new D,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new D,color:new fe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new D,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":n={color:new fe,position:new D,halfWidth:new D,halfHeight:new D};break}return t[e.id]=n,n}}}function uS(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let dS=0;function fS(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function pS(t){const e=new hS,n=uS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);const s=new D,r=new rt,a=new rt;function o(c){let h=0,u=0,f=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,E=0,b=0,S=0,R=0,C=0,A=0;c.sort(fS);for(let x=0,_=c.length;x<_;x++){const P=c[x],z=P.color,N=P.intensity,B=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=z.r*N,u+=z.g*N,f+=z.b*N;else if(P.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(P.sh.coefficients[H],N);A++}else if(P.isDirectionalLight){const H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const j=P.shadow,V=n.get(P);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,i.directionalShadow[p]=V,i.directionalShadowMap[p]=X,i.directionalShadowMatrix[p]=P.shadow.matrix,E++}i.directional[p]=H,p++}else if(P.isSpotLight){const H=e.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(z).multiplyScalar(N),H.distance=B,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,i.spot[v]=H;const j=P.shadow;if(P.map&&(i.spotLightMap[R]=P.map,R++,j.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[v]=j.matrix,P.castShadow){const V=n.get(P);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,i.spotShadow[v]=V,i.spotShadowMap[v]=X,S++}v++}else if(P.isRectAreaLight){const H=e.get(P);H.color.copy(z).multiplyScalar(N),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=H,m++}else if(P.isPointLight){const H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){const j=P.shadow,V=n.get(P);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,V.shadowCameraNear=j.camera.near,V.shadowCameraFar=j.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=P.shadow.matrix,b++}i.point[g]=H,g++}else if(P.isHemisphereLight){const H=e.get(P);H.skyColor.copy(P.color).multiplyScalar(N),H.groundColor.copy(P.groundColor).multiplyScalar(N),i.hemi[d]=H,d++}}m>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ne.LTC_FLOAT_1,i.rectAreaLTC2=ne.LTC_FLOAT_2):(i.rectAreaLTC1=ne.LTC_HALF_1,i.rectAreaLTC2=ne.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const w=i.hash;(w.directionalLength!==p||w.pointLength!==g||w.spotLength!==v||w.rectAreaLength!==m||w.hemiLength!==d||w.numDirectionalShadows!==E||w.numPointShadows!==b||w.numSpotShadows!==S||w.numSpotMaps!==R||w.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=S+R-C,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,w.directionalLength=p,w.pointLength=g,w.spotLength=v,w.rectAreaLength=m,w.hemiLength=d,w.numDirectionalShadows=E,w.numPointShadows=b,w.numSpotShadows=S,w.numSpotMaps=R,w.numLightProbes=A,i.version=dS++)}function l(c,h){let u=0,f=0,p=0,g=0,v=0;const m=h.matrixWorldInverse;for(let d=0,E=c.length;d<E;d++){const b=c[d];if(b.isDirectionalLight){const S=i.directional[u];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(b.isSpotLight){const S=i.spot[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const S=i.rectArea[g];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){const S=i.point[f];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){const S=i.hemi[v];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function Up(t){const e=new pS(t),n=[],i=[];function s(h){c.camera=h,n.length=0,i.length=0}function r(h){n.push(h)}function a(h){i.push(h)}function o(){e.setup(n)}function l(h){e.setupView(n,h)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function mS(t){let e=new WeakMap;function n(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Up(t),e.set(s,[o])):r>=a.length?(o=new Up(t),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const gS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_S=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function vS(t,e,n){let i=new Yu;const s=new Te,r=new Te,a=new ut,o=new z2({depthPacking:Dv}),l=new G2,c={},h=n.maxTextureSize,u={[ns]:jt,[jt]:ns,[jn]:jn},f=new Et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:gS,fragmentShader:_S}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Zt;g.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ve(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=X0;let d=this.type;this.render=function(C,A,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const x=t.getRenderTarget(),_=t.getActiveCubeFace(),P=t.getActiveMipmapLevel(),z=t.state;z.setBlending(Pi),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const N=d!==wi&&this.type===wi,B=d===wi&&this.type!==wi;for(let X=0,H=C.length;X<H;X++){const j=C[X],V=j.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const te=V.getFrameExtents();if(s.multiply(te),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/te.x),s.x=r.x*te.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/te.y),s.y=r.y*te.y,V.mapSize.y=r.y)),V.map===null||N===!0||B===!0){const ye=this.type!==wi?{minFilter:Tn,magFilter:Tn}:{};V.map!==null&&V.map.dispose(),V.map=new Qn(s.x,s.y,ye),V.map.texture.name=j.name+".shadowMap",V.camera.updateProjectionMatrix()}t.setRenderTarget(V.map),t.clear();const ce=V.getViewportCount();for(let ye=0;ye<ce;ye++){const Be=V.getViewport(ye);a.set(r.x*Be.x,r.y*Be.y,r.x*Be.z,r.y*Be.w),z.viewport(a),V.updateMatrices(j,ye),i=V.getFrustum(),S(A,w,V.camera,j,this.type)}V.isPointLightShadow!==!0&&this.type===wi&&E(V,w),V.needsUpdate=!1}d=this.type,m.needsUpdate=!1,t.setRenderTarget(x,_,P)};function E(C,A){const w=e.update(v);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Qn(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,t.setRenderTarget(C.mapPass),t.clear(),t.renderBufferDirect(A,null,w,f,v,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,t.setRenderTarget(C.map),t.clear(),t.renderBufferDirect(A,null,w,p,v,null)}function b(C,A,w,x){let _=null;const P=w.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)_=P;else if(_=w.isPointLight===!0?l:o,t.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const z=_.uuid,N=A.uuid;let B=c[z];B===void 0&&(B={},c[z]=B);let X=B[N];X===void 0&&(X=_.clone(),B[N]=X,A.addEventListener("dispose",R)),_=X}if(_.visible=A.visible,_.wireframe=A.wireframe,x===wi?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:u[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,w.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const z=t.properties.get(_);z.light=w}return _}function S(C,A,w,x,_){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&_===wi)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,C.matrixWorld);const N=e.update(C),B=C.material;if(Array.isArray(B)){const X=N.groups;for(let H=0,j=X.length;H<j;H++){const V=X[H],te=B[V.materialIndex];if(te&&te.visible){const ce=b(C,te,x,_);C.onBeforeShadow(t,C,A,w,N,ce,V),t.renderBufferDirect(w,null,N,ce,C,V),C.onAfterShadow(t,C,A,w,N,ce,V)}}}else if(B.visible){const X=b(C,B,x,_);C.onBeforeShadow(t,C,A,w,N,X,null),t.renderBufferDirect(w,null,N,X,C,null),C.onAfterShadow(t,C,A,w,N,X,null)}}const z=C.children;for(let N=0,B=z.length;N<B;N++)S(z[N],A,w,x,_)}function R(C){C.target.removeEventListener("dispose",R);for(const w in c){const x=c[w],_=C.target.uuid;_ in x&&(x[_].dispose(),delete x[_])}}}const xS={[Yc]:qc,[jc]:Zc,[$c]:Jc,[Nr]:Kc,[qc]:Yc,[Zc]:jc,[Jc]:$c,[Kc]:Nr};function yS(t,e){function n(){let I=!1;const se=new ut;let W=null;const K=new ut(0,0,0,0);return{setMask:function(le){W!==le&&!I&&(t.colorMask(le,le,le,le),W=le)},setLocked:function(le){I=le},setClear:function(le,oe,Fe,Tt,Jt){Jt===!0&&(le*=Tt,oe*=Tt,Fe*=Tt),se.set(le,oe,Fe,Tt),K.equals(se)===!1&&(t.clearColor(le,oe,Fe,Tt),K.copy(se))},reset:function(){I=!1,W=null,K.set(-1,0,0,0)}}}function i(){let I=!1,se=!1,W=null,K=null,le=null;return{setReversed:function(oe){if(se!==oe){const Fe=e.get("EXT_clip_control");se?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT);const Tt=le;le=null,this.setClear(Tt)}se=oe},getReversed:function(){return se},setTest:function(oe){oe?ie(t.DEPTH_TEST):Pe(t.DEPTH_TEST)},setMask:function(oe){W!==oe&&!I&&(t.depthMask(oe),W=oe)},setFunc:function(oe){if(se&&(oe=xS[oe]),K!==oe){switch(oe){case Yc:t.depthFunc(t.NEVER);break;case qc:t.depthFunc(t.ALWAYS);break;case jc:t.depthFunc(t.LESS);break;case Nr:t.depthFunc(t.LEQUAL);break;case $c:t.depthFunc(t.EQUAL);break;case Kc:t.depthFunc(t.GEQUAL);break;case Zc:t.depthFunc(t.GREATER);break;case Jc:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}K=oe}},setLocked:function(oe){I=oe},setClear:function(oe){le!==oe&&(se&&(oe=1-oe),t.clearDepth(oe),le=oe)},reset:function(){I=!1,W=null,K=null,le=null,se=!1}}}function s(){let I=!1,se=null,W=null,K=null,le=null,oe=null,Fe=null,Tt=null,Jt=null;return{setTest:function(at){I||(at?ie(t.STENCIL_TEST):Pe(t.STENCIL_TEST))},setMask:function(at){se!==at&&!I&&(t.stencilMask(at),se=at)},setFunc:function(at,Hn,xi){(W!==at||K!==Hn||le!==xi)&&(t.stencilFunc(at,Hn,xi),W=at,K=Hn,le=xi)},setOp:function(at,Hn,xi){(oe!==at||Fe!==Hn||Tt!==xi)&&(t.stencilOp(at,Hn,xi),oe=at,Fe=Hn,Tt=xi)},setLocked:function(at){I=at},setClear:function(at){Jt!==at&&(t.clearStencil(at),Jt=at)},reset:function(){I=!1,se=null,W=null,K=null,le=null,oe=null,Fe=null,Tt=null,Jt=null}}}const r=new n,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,E=null,b=null,S=null,R=null,C=null,A=new fe(0,0,0),w=0,x=!1,_=null,P=null,z=null,N=null,B=null;const X=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,j=0;const V=t.getParameter(t.VERSION);V.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=j>=1):V.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=j>=2);let te=null,ce={};const ye=t.getParameter(t.SCISSOR_BOX),Be=t.getParameter(t.VIEWPORT),tt=new ut().fromArray(ye),Y=new ut().fromArray(Be);function ee(I,se,W,K){const le=new Uint8Array(4),oe=t.createTexture();t.bindTexture(I,oe),t.texParameteri(I,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(I,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Fe=0;Fe<W;Fe++)I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY?t.texImage3D(se,0,t.RGBA,1,1,K,0,t.RGBA,t.UNSIGNED_BYTE,le):t.texImage2D(se+Fe,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,le);return oe}const _e={};_e[t.TEXTURE_2D]=ee(t.TEXTURE_2D,t.TEXTURE_2D,1),_e[t.TEXTURE_CUBE_MAP]=ee(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[t.TEXTURE_2D_ARRAY]=ee(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),_e[t.TEXTURE_3D]=ee(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(t.DEPTH_TEST),a.setFunc(Nr),We(!1),Xe(bf),ie(t.CULL_FACE),L(Pi);function ie(I){h[I]!==!0&&(t.enable(I),h[I]=!0)}function Pe(I){h[I]!==!1&&(t.disable(I),h[I]=!1)}function je(I,se){return u[I]!==se?(t.bindFramebuffer(I,se),u[I]=se,I===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=se),I===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=se),!0):!1}function Le(I,se){let W=p,K=!1;if(I){W=f.get(se),W===void 0&&(W=[],f.set(se,W));const le=I.textures;if(W.length!==le.length||W[0]!==t.COLOR_ATTACHMENT0){for(let oe=0,Fe=le.length;oe<Fe;oe++)W[oe]=t.COLOR_ATTACHMENT0+oe;W.length=le.length,K=!0}}else W[0]!==t.BACK&&(W[0]=t.BACK,K=!0);K&&t.drawBuffers(W)}function pt(I){return g!==I?(t.useProgram(I),g=I,!0):!1}const ct={[ys]:t.FUNC_ADD,[uv]:t.FUNC_SUBTRACT,[dv]:t.FUNC_REVERSE_SUBTRACT};ct[fv]=t.MIN,ct[pv]=t.MAX;const Ge={[mv]:t.ZERO,[gv]:t.ONE,[_v]:t.SRC_COLOR,[Wc]:t.SRC_ALPHA,[Ev]:t.SRC_ALPHA_SATURATE,[Mv]:t.DST_COLOR,[xv]:t.DST_ALPHA,[vv]:t.ONE_MINUS_SRC_COLOR,[Xc]:t.ONE_MINUS_SRC_ALPHA,[Sv]:t.ONE_MINUS_DST_COLOR,[yv]:t.ONE_MINUS_DST_ALPHA,[bv]:t.CONSTANT_COLOR,[Tv]:t.ONE_MINUS_CONSTANT_COLOR,[wv]:t.CONSTANT_ALPHA,[Av]:t.ONE_MINUS_CONSTANT_ALPHA};function L(I,se,W,K,le,oe,Fe,Tt,Jt,at){if(I===Pi){v===!0&&(Pe(t.BLEND),v=!1);return}if(v===!1&&(ie(t.BLEND),v=!0),I!==hv){if(I!==m||at!==x){if((d!==ys||S!==ys)&&(t.blendEquation(t.FUNC_ADD),d=ys,S=ys),at)switch(I){case xr:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case is:t.blendFunc(t.ONE,t.ONE);break;case Tf:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case wf:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case xr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case is:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case Tf:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case wf:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}E=null,b=null,R=null,C=null,A.set(0,0,0),w=0,m=I,x=at}return}le=le||se,oe=oe||W,Fe=Fe||K,(se!==d||le!==S)&&(t.blendEquationSeparate(ct[se],ct[le]),d=se,S=le),(W!==E||K!==b||oe!==R||Fe!==C)&&(t.blendFuncSeparate(Ge[W],Ge[K],Ge[oe],Ge[Fe]),E=W,b=K,R=oe,C=Fe),(Tt.equals(A)===!1||Jt!==w)&&(t.blendColor(Tt.r,Tt.g,Tt.b,Jt),A.copy(Tt),w=Jt),m=I,x=!1}function Ln(I,se){I.side===jn?Pe(t.CULL_FACE):ie(t.CULL_FACE);let W=I.side===jt;se&&(W=!W),We(W),I.blending===xr&&I.transparent===!1?L(Pi):L(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const K=I.stencilWrite;o.setTest(K),K&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),mt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ie(t.SAMPLE_ALPHA_TO_COVERAGE):Pe(t.SAMPLE_ALPHA_TO_COVERAGE)}function We(I){_!==I&&(I?t.frontFace(t.CW):t.frontFace(t.CCW),_=I)}function Xe(I){I!==ov?(ie(t.CULL_FACE),I!==P&&(I===bf?t.cullFace(t.BACK):I===lv?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Pe(t.CULL_FACE),P=I}function we(I){I!==z&&(H&&t.lineWidth(I),z=I)}function mt(I,se,W){I?(ie(t.POLYGON_OFFSET_FILL),(N!==se||B!==W)&&(t.polygonOffset(se,W),N=se,B=W)):Pe(t.POLYGON_OFFSET_FILL)}function be(I){I?ie(t.SCISSOR_TEST):Pe(t.SCISSOR_TEST)}function T(I){I===void 0&&(I=t.TEXTURE0+X-1),te!==I&&(t.activeTexture(I),te=I)}function y(I,se,W){W===void 0&&(te===null?W=t.TEXTURE0+X-1:W=te);let K=ce[W];K===void 0&&(K={type:void 0,texture:void 0},ce[W]=K),(K.type!==I||K.texture!==se)&&(te!==W&&(t.activeTexture(W),te=W),t.bindTexture(I,se||_e[I]),K.type=I,K.texture=se)}function O(){const I=ce[te];I!==void 0&&I.type!==void 0&&(t.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function $(){try{t.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Z(){try{t.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function q(){try{t.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Se(){try{t.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ae(){try{t.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ue(){try{t.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $e(){try{t.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Q(){try{t.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function pe(){try{t.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function De(){try{t.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ie(I){tt.equals(I)===!1&&(t.scissor(I.x,I.y,I.z,I.w),tt.copy(I))}function me(I){Y.equals(I)===!1&&(t.viewport(I.x,I.y,I.z,I.w),Y.copy(I))}function Ye(I,se){let W=c.get(se);W===void 0&&(W=new WeakMap,c.set(se,W));let K=W.get(I);K===void 0&&(K=t.getUniformBlockIndex(se,I.name),W.set(I,K))}function ke(I,se){const K=c.get(se).get(I);l.get(se)!==K&&(t.uniformBlockBinding(se,K,I.__bindingPointIndex),l.set(se,K))}function ft(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),h={},te=null,ce={},u={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,E=null,b=null,S=null,R=null,C=null,A=new fe(0,0,0),w=0,x=!1,_=null,P=null,z=null,N=null,B=null,tt.set(0,0,t.canvas.width,t.canvas.height),Y.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:Pe,bindFramebuffer:je,drawBuffers:Le,useProgram:pt,setBlending:L,setMaterial:Ln,setFlipSided:We,setCullFace:Xe,setLineWidth:we,setPolygonOffset:mt,setScissorTest:be,activeTexture:T,bindTexture:y,unbindTexture:O,compressedTexImage2D:$,compressedTexImage3D:Z,texImage2D:pe,texImage3D:De,updateUBOMapping:Ye,uniformBlockBinding:ke,texStorage2D:$e,texStorage3D:Q,texSubImage2D:q,texSubImage3D:Se,compressedTexSubImage2D:ae,compressedTexSubImage3D:ue,scissor:Ie,viewport:me,reset:ft}}function MS(t,e,n,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,y){return p?new OffscreenCanvas(T,y):il("canvas")}function v(T,y,O){let $=1;const Z=be(T);if((Z.width>O||Z.height>O)&&($=O/Math.max(Z.width,Z.height)),$<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const q=Math.floor($*Z.width),Se=Math.floor($*Z.height);u===void 0&&(u=g(q,Se));const ae=y?g(q,Se):u;return ae.width=q,ae.height=Se,ae.getContext("2d").drawImage(T,0,0,q,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+q+"x"+Se+")."),ae}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),T;return T}function m(T){return T.generateMipmaps}function d(T){t.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?t.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function b(T,y,O,$,Z=!1){if(T!==null){if(t[T]!==void 0)return t[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let q=y;if(y===t.RED&&(O===t.FLOAT&&(q=t.R32F),O===t.HALF_FLOAT&&(q=t.R16F),O===t.UNSIGNED_BYTE&&(q=t.R8)),y===t.RED_INTEGER&&(O===t.UNSIGNED_BYTE&&(q=t.R8UI),O===t.UNSIGNED_SHORT&&(q=t.R16UI),O===t.UNSIGNED_INT&&(q=t.R32UI),O===t.BYTE&&(q=t.R8I),O===t.SHORT&&(q=t.R16I),O===t.INT&&(q=t.R32I)),y===t.RG&&(O===t.FLOAT&&(q=t.RG32F),O===t.HALF_FLOAT&&(q=t.RG16F),O===t.UNSIGNED_BYTE&&(q=t.RG8)),y===t.RG_INTEGER&&(O===t.UNSIGNED_BYTE&&(q=t.RG8UI),O===t.UNSIGNED_SHORT&&(q=t.RG16UI),O===t.UNSIGNED_INT&&(q=t.RG32UI),O===t.BYTE&&(q=t.RG8I),O===t.SHORT&&(q=t.RG16I),O===t.INT&&(q=t.RG32I)),y===t.RGB_INTEGER&&(O===t.UNSIGNED_BYTE&&(q=t.RGB8UI),O===t.UNSIGNED_SHORT&&(q=t.RGB16UI),O===t.UNSIGNED_INT&&(q=t.RGB32UI),O===t.BYTE&&(q=t.RGB8I),O===t.SHORT&&(q=t.RGB16I),O===t.INT&&(q=t.RGB32I)),y===t.RGBA_INTEGER&&(O===t.UNSIGNED_BYTE&&(q=t.RGBA8UI),O===t.UNSIGNED_SHORT&&(q=t.RGBA16UI),O===t.UNSIGNED_INT&&(q=t.RGBA32UI),O===t.BYTE&&(q=t.RGBA8I),O===t.SHORT&&(q=t.RGBA16I),O===t.INT&&(q=t.RGBA32I)),y===t.RGB&&O===t.UNSIGNED_INT_5_9_9_9_REV&&(q=t.RGB9_E5),y===t.RGBA){const Se=Z?tl:Ze.getTransfer($);O===t.FLOAT&&(q=t.RGBA32F),O===t.HALF_FLOAT&&(q=t.RGBA16F),O===t.UNSIGNED_BYTE&&(q=Se===ot?t.SRGB8_ALPHA8:t.RGBA8),O===t.UNSIGNED_SHORT_4_4_4_4&&(q=t.RGBA4),O===t.UNSIGNED_SHORT_5_5_5_1&&(q=t.RGB5_A1)}return(q===t.R16F||q===t.R32F||q===t.RG16F||q===t.RG32F||q===t.RGBA16F||q===t.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function S(T,y){let O;return T?y===null||y===Us||y===Br?O=t.DEPTH24_STENCIL8:y===ci?O=t.DEPTH32F_STENCIL8:y===Da&&(O=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Us||y===Br?O=t.DEPTH_COMPONENT24:y===ci?O=t.DEPTH_COMPONENT32F:y===Da&&(O=t.DEPTH_COMPONENT16),O}function R(T,y){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Tn&&T.minFilter!==li?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function C(T){const y=T.target;y.removeEventListener("dispose",C),w(y),y.isVideoTexture&&h.delete(y)}function A(T){const y=T.target;y.removeEventListener("dispose",A),_(y)}function w(T){const y=i.get(T);if(y.__webglInit===void 0)return;const O=T.source,$=f.get(O);if($){const Z=$[y.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&x(T),Object.keys($).length===0&&f.delete(O)}i.remove(T)}function x(T){const y=i.get(T);t.deleteTexture(y.__webglTexture);const O=T.source,$=f.get(O);delete $[y.__cacheKey],a.memory.textures--}function _(T){const y=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(y.__webglFramebuffer[$]))for(let Z=0;Z<y.__webglFramebuffer[$].length;Z++)t.deleteFramebuffer(y.__webglFramebuffer[$][Z]);else t.deleteFramebuffer(y.__webglFramebuffer[$]);y.__webglDepthbuffer&&t.deleteRenderbuffer(y.__webglDepthbuffer[$])}else{if(Array.isArray(y.__webglFramebuffer))for(let $=0;$<y.__webglFramebuffer.length;$++)t.deleteFramebuffer(y.__webglFramebuffer[$]);else t.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&t.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&t.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let $=0;$<y.__webglColorRenderbuffer.length;$++)y.__webglColorRenderbuffer[$]&&t.deleteRenderbuffer(y.__webglColorRenderbuffer[$]);y.__webglDepthRenderbuffer&&t.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const O=T.textures;for(let $=0,Z=O.length;$<Z;$++){const q=i.get(O[$]);q.__webglTexture&&(t.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove(O[$])}i.remove(T)}let P=0;function z(){P=0}function N(){const T=P;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),P+=1,T}function B(T){const y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function X(T,y){const O=i.get(T);if(T.isVideoTexture&&we(T),T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){const $=T.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(O,T,y);return}}n.bindTexture(t.TEXTURE_2D,O.__webglTexture,t.TEXTURE0+y)}function H(T,y){const O=i.get(T);if(T.version>0&&O.__version!==T.version){Y(O,T,y);return}n.bindTexture(t.TEXTURE_2D_ARRAY,O.__webglTexture,t.TEXTURE0+y)}function j(T,y){const O=i.get(T);if(T.version>0&&O.__version!==T.version){Y(O,T,y);return}n.bindTexture(t.TEXTURE_3D,O.__webglTexture,t.TEXTURE0+y)}function V(T,y){const O=i.get(T);if(T.version>0&&O.__version!==T.version){ee(O,T,y);return}n.bindTexture(t.TEXTURE_CUBE_MAP,O.__webglTexture,t.TEXTURE0+y)}const te={[th]:t.REPEAT,[bs]:t.CLAMP_TO_EDGE,[nh]:t.MIRRORED_REPEAT},ce={[Tn]:t.NEAREST,[Pv]:t.NEAREST_MIPMAP_NEAREST,[lo]:t.NEAREST_MIPMAP_LINEAR,[li]:t.LINEAR,[Yl]:t.LINEAR_MIPMAP_NEAREST,[Ts]:t.LINEAR_MIPMAP_LINEAR},ye={[Uv]:t.NEVER,[zv]:t.ALWAYS,[Nv]:t.LESS,[hg]:t.LEQUAL,[Fv]:t.EQUAL,[kv]:t.GEQUAL,[Ov]:t.GREATER,[Bv]:t.NOTEQUAL};function Be(T,y){if(y.type===ci&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===li||y.magFilter===Yl||y.magFilter===lo||y.magFilter===Ts||y.minFilter===li||y.minFilter===Yl||y.minFilter===lo||y.minFilter===Ts)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(T,t.TEXTURE_WRAP_S,te[y.wrapS]),t.texParameteri(T,t.TEXTURE_WRAP_T,te[y.wrapT]),(T===t.TEXTURE_3D||T===t.TEXTURE_2D_ARRAY)&&t.texParameteri(T,t.TEXTURE_WRAP_R,te[y.wrapR]),t.texParameteri(T,t.TEXTURE_MAG_FILTER,ce[y.magFilter]),t.texParameteri(T,t.TEXTURE_MIN_FILTER,ce[y.minFilter]),y.compareFunction&&(t.texParameteri(T,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(T,t.TEXTURE_COMPARE_FUNC,ye[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Tn||y.minFilter!==lo&&y.minFilter!==Ts||y.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");t.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function tt(T,y){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",C));const $=y.source;let Z=f.get($);Z===void 0&&(Z={},f.set($,Z));const q=B(y);if(q!==T.__cacheKey){Z[q]===void 0&&(Z[q]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Z[q].usedTimes++;const Se=Z[T.__cacheKey];Se!==void 0&&(Z[T.__cacheKey].usedTimes--,Se.usedTimes===0&&x(y)),T.__cacheKey=q,T.__webglTexture=Z[q].texture}return O}function Y(T,y,O){let $=t.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&($=t.TEXTURE_2D_ARRAY),y.isData3DTexture&&($=t.TEXTURE_3D);const Z=tt(T,y),q=y.source;n.bindTexture($,T.__webglTexture,t.TEXTURE0+O);const Se=i.get(q);if(q.version!==Se.__version||Z===!0){n.activeTexture(t.TEXTURE0+O);const ae=Ze.getPrimaries(Ze.workingColorSpace),ue=y.colorSpace===$i?null:Ze.getPrimaries(y.colorSpace),$e=y.colorSpace===$i||ae===ue?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let Q=v(y.image,!1,s.maxTextureSize);Q=mt(y,Q);const pe=r.convert(y.format,y.colorSpace),De=r.convert(y.type);let Ie=b(y.internalFormat,pe,De,y.colorSpace,y.isVideoTexture);Be($,y);let me;const Ye=y.mipmaps,ke=y.isVideoTexture!==!0,ft=Se.__version===void 0||Z===!0,I=q.dataReady,se=R(y,Q);if(y.isDepthTexture)Ie=S(y.format===kr,y.type),ft&&(ke?n.texStorage2D(t.TEXTURE_2D,1,Ie,Q.width,Q.height):n.texImage2D(t.TEXTURE_2D,0,Ie,Q.width,Q.height,0,pe,De,null));else if(y.isDataTexture)if(Ye.length>0){ke&&ft&&n.texStorage2D(t.TEXTURE_2D,se,Ie,Ye[0].width,Ye[0].height);for(let W=0,K=Ye.length;W<K;W++)me=Ye[W],ke?I&&n.texSubImage2D(t.TEXTURE_2D,W,0,0,me.width,me.height,pe,De,me.data):n.texImage2D(t.TEXTURE_2D,W,Ie,me.width,me.height,0,pe,De,me.data);y.generateMipmaps=!1}else ke?(ft&&n.texStorage2D(t.TEXTURE_2D,se,Ie,Q.width,Q.height),I&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Q.width,Q.height,pe,De,Q.data)):n.texImage2D(t.TEXTURE_2D,0,Ie,Q.width,Q.height,0,pe,De,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ke&&ft&&n.texStorage3D(t.TEXTURE_2D_ARRAY,se,Ie,Ye[0].width,Ye[0].height,Q.depth);for(let W=0,K=Ye.length;W<K;W++)if(me=Ye[W],y.format!==Zn)if(pe!==null)if(ke){if(I)if(y.layerUpdates.size>0){const le=up(me.width,me.height,y.format,y.type);for(const oe of y.layerUpdates){const Fe=me.data.subarray(oe*le/me.data.BYTES_PER_ELEMENT,(oe+1)*le/me.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,W,0,0,oe,me.width,me.height,1,pe,Fe)}y.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,W,0,0,0,me.width,me.height,Q.depth,pe,me.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,W,Ie,me.width,me.height,Q.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?I&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,W,0,0,0,me.width,me.height,Q.depth,pe,De,me.data):n.texImage3D(t.TEXTURE_2D_ARRAY,W,Ie,me.width,me.height,Q.depth,0,pe,De,me.data)}else{ke&&ft&&n.texStorage2D(t.TEXTURE_2D,se,Ie,Ye[0].width,Ye[0].height);for(let W=0,K=Ye.length;W<K;W++)me=Ye[W],y.format!==Zn?pe!==null?ke?I&&n.compressedTexSubImage2D(t.TEXTURE_2D,W,0,0,me.width,me.height,pe,me.data):n.compressedTexImage2D(t.TEXTURE_2D,W,Ie,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?I&&n.texSubImage2D(t.TEXTURE_2D,W,0,0,me.width,me.height,pe,De,me.data):n.texImage2D(t.TEXTURE_2D,W,Ie,me.width,me.height,0,pe,De,me.data)}else if(y.isDataArrayTexture)if(ke){if(ft&&n.texStorage3D(t.TEXTURE_2D_ARRAY,se,Ie,Q.width,Q.height,Q.depth),I)if(y.layerUpdates.size>0){const W=up(Q.width,Q.height,y.format,y.type);for(const K of y.layerUpdates){const le=Q.data.subarray(K*W/Q.data.BYTES_PER_ELEMENT,(K+1)*W/Q.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,K,Q.width,Q.height,1,pe,De,le)}y.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,pe,De,Q.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Ie,Q.width,Q.height,Q.depth,0,pe,De,Q.data);else if(y.isData3DTexture)ke?(ft&&n.texStorage3D(t.TEXTURE_3D,se,Ie,Q.width,Q.height,Q.depth),I&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,pe,De,Q.data)):n.texImage3D(t.TEXTURE_3D,0,Ie,Q.width,Q.height,Q.depth,0,pe,De,Q.data);else if(y.isFramebufferTexture){if(ft)if(ke)n.texStorage2D(t.TEXTURE_2D,se,Ie,Q.width,Q.height);else{let W=Q.width,K=Q.height;for(let le=0;le<se;le++)n.texImage2D(t.TEXTURE_2D,le,Ie,W,K,0,pe,De,null),W>>=1,K>>=1}}else if(Ye.length>0){if(ke&&ft){const W=be(Ye[0]);n.texStorage2D(t.TEXTURE_2D,se,Ie,W.width,W.height)}for(let W=0,K=Ye.length;W<K;W++)me=Ye[W],ke?I&&n.texSubImage2D(t.TEXTURE_2D,W,0,0,pe,De,me):n.texImage2D(t.TEXTURE_2D,W,Ie,pe,De,me);y.generateMipmaps=!1}else if(ke){if(ft){const W=be(Q);n.texStorage2D(t.TEXTURE_2D,se,Ie,W.width,W.height)}I&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,pe,De,Q)}else n.texImage2D(t.TEXTURE_2D,0,Ie,pe,De,Q);m(y)&&d($),Se.__version=q.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function ee(T,y,O){if(y.image.length!==6)return;const $=tt(T,y),Z=y.source;n.bindTexture(t.TEXTURE_CUBE_MAP,T.__webglTexture,t.TEXTURE0+O);const q=i.get(Z);if(Z.version!==q.__version||$===!0){n.activeTexture(t.TEXTURE0+O);const Se=Ze.getPrimaries(Ze.workingColorSpace),ae=y.colorSpace===$i?null:Ze.getPrimaries(y.colorSpace),ue=y.colorSpace===$i||Se===ae?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);const $e=y.isCompressedTexture||y.image[0].isCompressedTexture,Q=y.image[0]&&y.image[0].isDataTexture,pe=[];for(let K=0;K<6;K++)!$e&&!Q?pe[K]=v(y.image[K],!0,s.maxCubemapSize):pe[K]=Q?y.image[K].image:y.image[K],pe[K]=mt(y,pe[K]);const De=pe[0],Ie=r.convert(y.format,y.colorSpace),me=r.convert(y.type),Ye=b(y.internalFormat,Ie,me,y.colorSpace),ke=y.isVideoTexture!==!0,ft=q.__version===void 0||$===!0,I=Z.dataReady;let se=R(y,De);Be(t.TEXTURE_CUBE_MAP,y);let W;if($e){ke&&ft&&n.texStorage2D(t.TEXTURE_CUBE_MAP,se,Ye,De.width,De.height);for(let K=0;K<6;K++){W=pe[K].mipmaps;for(let le=0;le<W.length;le++){const oe=W[le];y.format!==Zn?Ie!==null?ke?I&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,le,0,0,oe.width,oe.height,Ie,oe.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,le,Ye,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?I&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,le,0,0,oe.width,oe.height,Ie,me,oe.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,le,Ye,oe.width,oe.height,0,Ie,me,oe.data)}}}else{if(W=y.mipmaps,ke&&ft){W.length>0&&se++;const K=be(pe[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,se,Ye,K.width,K.height)}for(let K=0;K<6;K++)if(Q){ke?I&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,pe[K].width,pe[K].height,Ie,me,pe[K].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ye,pe[K].width,pe[K].height,0,Ie,me,pe[K].data);for(let le=0;le<W.length;le++){const Fe=W[le].image[K].image;ke?I&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,le+1,0,0,Fe.width,Fe.height,Ie,me,Fe.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,le+1,Ye,Fe.width,Fe.height,0,Ie,me,Fe.data)}}else{ke?I&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ie,me,pe[K]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ye,Ie,me,pe[K]);for(let le=0;le<W.length;le++){const oe=W[le];ke?I&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,le+1,0,0,Ie,me,oe.image[K]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,le+1,Ye,Ie,me,oe.image[K])}}}m(y)&&d(t.TEXTURE_CUBE_MAP),q.__version=Z.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function _e(T,y,O,$,Z,q){const Se=r.convert(O.format,O.colorSpace),ae=r.convert(O.type),ue=b(O.internalFormat,Se,ae,O.colorSpace),$e=i.get(y),Q=i.get(O);if(Q.__renderTarget=y,!$e.__hasExternalTextures){const pe=Math.max(1,y.width>>q),De=Math.max(1,y.height>>q);Z===t.TEXTURE_3D||Z===t.TEXTURE_2D_ARRAY?n.texImage3D(Z,q,ue,pe,De,y.depth,0,Se,ae,null):n.texImage2D(Z,q,ue,pe,De,0,Se,ae,null)}n.bindFramebuffer(t.FRAMEBUFFER,T),Xe(y)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,$,Z,Q.__webglTexture,0,We(y)):(Z===t.TEXTURE_2D||Z>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,$,Z,Q.__webglTexture,q),n.bindFramebuffer(t.FRAMEBUFFER,null)}function ie(T,y,O){if(t.bindRenderbuffer(t.RENDERBUFFER,T),y.depthBuffer){const $=y.depthTexture,Z=$&&$.isDepthTexture?$.type:null,q=S(y.stencilBuffer,Z),Se=y.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ae=We(y);Xe(y)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ae,q,y.width,y.height):O?t.renderbufferStorageMultisample(t.RENDERBUFFER,ae,q,y.width,y.height):t.renderbufferStorage(t.RENDERBUFFER,q,y.width,y.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Se,t.RENDERBUFFER,T)}else{const $=y.textures;for(let Z=0;Z<$.length;Z++){const q=$[Z],Se=r.convert(q.format,q.colorSpace),ae=r.convert(q.type),ue=b(q.internalFormat,Se,ae,q.colorSpace),$e=We(y);O&&Xe(y)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,$e,ue,y.width,y.height):Xe(y)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,$e,ue,y.width,y.height):t.renderbufferStorage(t.RENDERBUFFER,ue,y.width,y.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Pe(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(y.depthTexture);$.__renderTarget=y,(!$.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),X(y.depthTexture,0);const Z=$.__webglTexture,q=We(y);if(y.depthTexture.format===yr)Xe(y)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,Z,0,q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,Z,0);else if(y.depthTexture.format===kr)Xe(y)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,Z,0,q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function je(T){const y=i.get(T),O=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){const $=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),$){const Z=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,$.removeEventListener("dispose",Z)};$.addEventListener("dispose",Z),y.__depthDisposeCallback=Z}y.__boundDepthTexture=$}if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Pe(y.__webglFramebuffer,T)}else if(O){y.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer[$]),y.__webglDepthbuffer[$]===void 0)y.__webglDepthbuffer[$]=t.createRenderbuffer(),ie(y.__webglDepthbuffer[$],T,!1);else{const Z=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,q=y.__webglDepthbuffer[$];t.bindRenderbuffer(t.RENDERBUFFER,q),t.framebufferRenderbuffer(t.FRAMEBUFFER,Z,t.RENDERBUFFER,q)}}else if(n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=t.createRenderbuffer(),ie(y.__webglDepthbuffer,T,!1);else{const $=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Z=y.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,Z),t.framebufferRenderbuffer(t.FRAMEBUFFER,$,t.RENDERBUFFER,Z)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Le(T,y,O){const $=i.get(T);y!==void 0&&_e($.__webglFramebuffer,T,T.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),O!==void 0&&je(T)}function pt(T){const y=T.texture,O=i.get(T),$=i.get(y);T.addEventListener("dispose",A);const Z=T.textures,q=T.isWebGLCubeRenderTarget===!0,Se=Z.length>1;if(Se||($.__webglTexture===void 0&&($.__webglTexture=t.createTexture()),$.__version=y.version,a.memory.textures++),q){O.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[ae]=[];for(let ue=0;ue<y.mipmaps.length;ue++)O.__webglFramebuffer[ae][ue]=t.createFramebuffer()}else O.__webglFramebuffer[ae]=t.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let ae=0;ae<y.mipmaps.length;ae++)O.__webglFramebuffer[ae]=t.createFramebuffer()}else O.__webglFramebuffer=t.createFramebuffer();if(Se)for(let ae=0,ue=Z.length;ae<ue;ae++){const $e=i.get(Z[ae]);$e.__webglTexture===void 0&&($e.__webglTexture=t.createTexture(),a.memory.textures++)}if(T.samples>0&&Xe(T)===!1){O.__webglMultisampledFramebuffer=t.createFramebuffer(),O.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ae=0;ae<Z.length;ae++){const ue=Z[ae];O.__webglColorRenderbuffer[ae]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,O.__webglColorRenderbuffer[ae]);const $e=r.convert(ue.format,ue.colorSpace),Q=r.convert(ue.type),pe=b(ue.internalFormat,$e,Q,ue.colorSpace,T.isXRRenderTarget===!0),De=We(T);t.renderbufferStorageMultisample(t.RENDERBUFFER,De,pe,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ae,t.RENDERBUFFER,O.__webglColorRenderbuffer[ae])}t.bindRenderbuffer(t.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=t.createRenderbuffer(),ie(O.__webglDepthRenderbuffer,T,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(q){n.bindTexture(t.TEXTURE_CUBE_MAP,$.__webglTexture),Be(t.TEXTURE_CUBE_MAP,y);for(let ae=0;ae<6;ae++)if(y.mipmaps&&y.mipmaps.length>0)for(let ue=0;ue<y.mipmaps.length;ue++)_e(O.__webglFramebuffer[ae][ue],T,y,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ue);else _e(O.__webglFramebuffer[ae],T,y,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);m(y)&&d(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Se){for(let ae=0,ue=Z.length;ae<ue;ae++){const $e=Z[ae],Q=i.get($e);n.bindTexture(t.TEXTURE_2D,Q.__webglTexture),Be(t.TEXTURE_2D,$e),_e(O.__webglFramebuffer,T,$e,t.COLOR_ATTACHMENT0+ae,t.TEXTURE_2D,0),m($e)&&d(t.TEXTURE_2D)}n.unbindTexture()}else{let ae=t.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ae=T.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ae,$.__webglTexture),Be(ae,y),y.mipmaps&&y.mipmaps.length>0)for(let ue=0;ue<y.mipmaps.length;ue++)_e(O.__webglFramebuffer[ue],T,y,t.COLOR_ATTACHMENT0,ae,ue);else _e(O.__webglFramebuffer,T,y,t.COLOR_ATTACHMENT0,ae,0);m(y)&&d(ae),n.unbindTexture()}T.depthBuffer&&je(T)}function ct(T){const y=T.textures;for(let O=0,$=y.length;O<$;O++){const Z=y[O];if(m(Z)){const q=E(T),Se=i.get(Z).__webglTexture;n.bindTexture(q,Se),d(q),n.unbindTexture()}}}const Ge=[],L=[];function Ln(T){if(T.samples>0){if(Xe(T)===!1){const y=T.textures,O=T.width,$=T.height;let Z=t.COLOR_BUFFER_BIT;const q=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Se=i.get(T),ae=y.length>1;if(ae)for(let ue=0;ue<y.length;ue++)n.bindFramebuffer(t.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Se.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ue=0;ue<y.length;ue++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Z|=t.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Z|=t.STENCIL_BUFFER_BIT)),ae){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Se.__webglColorRenderbuffer[ue]);const $e=i.get(y[ue]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,$e,0)}t.blitFramebuffer(0,0,O,$,0,0,O,$,Z,t.NEAREST),l===!0&&(Ge.length=0,L.length=0,Ge.push(t.COLOR_ATTACHMENT0+ue),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Ge.push(q),L.push(q),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,L)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Ge))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ae)for(let ue=0;ue<y.length;ue++){n.bindFramebuffer(t.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.RENDERBUFFER,Se.__webglColorRenderbuffer[ue]);const $e=i.get(y[ue]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Se.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.TEXTURE_2D,$e,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const y=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[y])}}}function We(T){return Math.min(s.maxSamples,T.samples)}function Xe(T){const y=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function we(T){const y=a.render.frame;h.get(T)!==y&&(h.set(T,y),T.update())}function mt(T,y){const O=T.colorSpace,$=T.format,Z=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==zr&&O!==$i&&(Ze.getTransfer(O)===ot?($!==Zn||Z!==Bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),y}function be(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=z,this.setTexture2D=X,this.setTexture2DArray=H,this.setTexture3D=j,this.setTextureCube=V,this.rebindTextures=Le,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=Ln,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Xe}function SS(t,e){function n(i,s=$i){let r;const a=Ze.getTransfer(s);if(i===Bi)return t.UNSIGNED_BYTE;if(i===Fu)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Ou)return t.UNSIGNED_SHORT_5_5_5_1;if(i===ng)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===eg)return t.BYTE;if(i===tg)return t.SHORT;if(i===Da)return t.UNSIGNED_SHORT;if(i===Nu)return t.INT;if(i===Us)return t.UNSIGNED_INT;if(i===ci)return t.FLOAT;if(i===Li)return t.HALF_FLOAT;if(i===ig)return t.ALPHA;if(i===sg)return t.RGB;if(i===Zn)return t.RGBA;if(i===rg)return t.LUMINANCE;if(i===ag)return t.LUMINANCE_ALPHA;if(i===yr)return t.DEPTH_COMPONENT;if(i===kr)return t.DEPTH_STENCIL;if(i===Bu)return t.RED;if(i===ku)return t.RED_INTEGER;if(i===og)return t.RG;if(i===zu)return t.RG_INTEGER;if(i===Gu)return t.RGBA_INTEGER;if(i===Go||i===Vo||i===Ho||i===Wo)if(a===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ih||i===sh||i===rh||i===ah)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ih)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ah)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===oh||i===lh||i===ch)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===oh||i===lh)return a===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ch)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===hh||i===uh||i===dh||i===fh||i===ph||i===mh||i===gh||i===_h||i===vh||i===xh||i===yh||i===Mh||i===Sh||i===Eh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===hh)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uh)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dh)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fh)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ph)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mh)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gh)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_h)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vh)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xh)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yh)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mh)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sh)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Eh)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xo||i===bh||i===Th)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Xo)return a===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Th)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lg||i===wh||i===Ah||i===Ch)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===wh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ah)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ch)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Br?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const ES=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class TS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,i){if(this.texture===null){const s=new sn,r=e.properties.get(s);r.__webglTexture=n.texture,(n.depthNear!==i.depthNear||n.depthFar!==i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Et({vertexShader:ES,fragmentShader:bS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ve(new qa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wS extends ta{constructor(e,n){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null;const v=new TS,m=n.getContextAttributes();let d=null,E=null;const b=[],S=[],R=new Te;let C=null;const A=new Mn;A.viewport=new ut;const w=new Mn;w.viewport=new ut;const x=[A,w],_=new X2;let P=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ee=b[Y];return ee===void 0&&(ee=new dc,b[Y]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Y){let ee=b[Y];return ee===void 0&&(ee=new dc,b[Y]=ee),ee.getGripSpace()},this.getHand=function(Y){let ee=b[Y];return ee===void 0&&(ee=new dc,b[Y]=ee),ee.getHandSpace()};function N(Y){const ee=S.indexOf(Y.inputSource);if(ee===-1)return;const _e=b[ee];_e!==void 0&&(_e.update(Y.inputSource,Y.frame,c||a),_e.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",X);for(let Y=0;Y<b.length;Y++){const ee=S[Y];ee!==null&&(S[Y]=null,b[Y].disconnect(ee))}P=null,z=null,v.reset(),e.setRenderTarget(d),p=null,f=null,u=null,s=null,E=null,tt.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",B),s.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await n.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(R),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,ie=null,Pe=null;m.depth&&(Pe=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,_e=m.stencil?kr:yr,ie=m.stencil?Br:Us);const je={colorFormat:n.RGBA8,depthFormat:Pe,scaleFactor:r};u=new XRWebGLBinding(s,n),f=u.createProjectionLayer(je),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new Qn(f.textureWidth,f.textureHeight,{format:Zn,type:Bi,depthTexture:new Tg(f.textureWidth,f.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const _e={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,n,_e),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Qn(p.framebufferWidth,p.framebufferHeight,{format:Zn,type:Bi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),tt.setContext(s),tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X(Y){for(let ee=0;ee<Y.removed.length;ee++){const _e=Y.removed[ee],ie=S.indexOf(_e);ie>=0&&(S[ie]=null,b[ie].disconnect(_e))}for(let ee=0;ee<Y.added.length;ee++){const _e=Y.added[ee];let ie=S.indexOf(_e);if(ie===-1){for(let je=0;je<b.length;je++)if(je>=S.length){S.push(_e),ie=je;break}else if(S[je]===null){S[je]=_e,ie=je;break}if(ie===-1)break}const Pe=b[ie];Pe&&Pe.connect(_e)}}const H=new D,j=new D;function V(Y,ee,_e){H.setFromMatrixPosition(ee.matrixWorld),j.setFromMatrixPosition(_e.matrixWorld);const ie=H.distanceTo(j),Pe=ee.projectionMatrix.elements,je=_e.projectionMatrix.elements,Le=Pe[14]/(Pe[10]-1),pt=Pe[14]/(Pe[10]+1),ct=(Pe[9]+1)/Pe[5],Ge=(Pe[9]-1)/Pe[5],L=(Pe[8]-1)/Pe[0],Ln=(je[8]+1)/je[0],We=Le*L,Xe=Le*Ln,we=ie/(-L+Ln),mt=we*-L;if(ee.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(mt),Y.translateZ(we),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Pe[10]===-1)Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const be=Le+we,T=pt+we,y=We-mt,O=Xe+(ie-mt),$=ct*pt/T*be,Z=Ge*pt/T*be;Y.projectionMatrix.makePerspective(y,O,$,Z,be,T),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function te(Y,ee){ee===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ee.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ee=Y.near,_e=Y.far;v.texture!==null&&(v.depthNear>0&&(ee=v.depthNear),v.depthFar>0&&(_e=v.depthFar)),_.near=w.near=A.near=ee,_.far=w.far=A.far=_e,(P!==_.near||z!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),P=_.near,z=_.far),A.layers.mask=Y.layers.mask|2,w.layers.mask=Y.layers.mask|4,_.layers.mask=A.layers.mask|w.layers.mask;const ie=Y.parent,Pe=_.cameras;te(_,ie);for(let je=0;je<Pe.length;je++)te(Pe[je],ie);Pe.length===2?V(_,A,w):_.projectionMatrix.copy(A.projectionMatrix),ce(Y,_,ie)};function ce(Y,ee,_e){_e===null?Y.matrix.copy(ee.matrixWorld):(Y.matrix.copy(_e.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ee.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ia*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let ye=null;function Be(Y,ee){if(h=ee.getViewerPose(c||a),g=ee,h!==null){const _e=h.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let ie=!1;_e.length!==_.cameras.length&&(_.cameras.length=0,ie=!0);for(let Le=0;Le<_e.length;Le++){const pt=_e[Le];let ct=null;if(p!==null)ct=p.getViewport(pt);else{const L=u.getViewSubImage(f,pt);ct=L.viewport,Le===0&&(e.setRenderTargetTextures(E,L.colorTexture,f.ignoreDepthValues?void 0:L.depthStencilTexture),e.setRenderTarget(E))}let Ge=x[Le];Ge===void 0&&(Ge=new Mn,Ge.layers.enable(Le),Ge.viewport=new ut,x[Le]=Ge),Ge.matrix.fromArray(pt.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(pt.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(ct.x,ct.y,ct.width,ct.height),Le===0&&(_.matrix.copy(Ge.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ie===!0&&_.cameras.push(Ge)}const Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const Le=u.getDepthInformation(_e[0]);Le&&Le.isValid&&Le.texture&&v.init(e,Le,s.renderState)}}for(let _e=0;_e<b.length;_e++){const ie=S[_e],Pe=b[_e];ie!==null&&Pe!==void 0&&Pe.update(ie,ee,c||a)}ye&&ye(Y,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),g=null}const tt=new Cg;tt.setAnimationLoop(Be),this.setAnimationLoop=function(Y){ye=Y},this.dispose=function(){}}}const ms=new fi,AS=new rt;function CS(t,e){function n(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,gg(t)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,E,b,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,S)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,E,b):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,n(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===jt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,n(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===jt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,n(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,n(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const E=e.get(d),b=E.envMap,S=E.envMapRotation;b&&(m.envMap.value=b,ms.copy(S),ms.x*=-1,ms.y*=-1,ms.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),m.envMapRotation.value.setFromMatrix4(AS.makeRotationFromEuler(ms)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,E,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*E,m.scale.value=b*.5,d.map&&(m.map.value=d.map,n(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,E){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===jt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){const E=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function RS(t,e,n,i){let s={},r={},a=[];const o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,b){const S=b.program;i.uniformBlockBinding(E,S)}function c(E,b){let S=s[E.id];S===void 0&&(g(E),S=h(E),s[E.id]=S,E.addEventListener("dispose",m));const R=b.program;i.updateUBOMapping(E,R);const C=e.render.frame;r[E.id]!==C&&(f(E),r[E.id]=C)}function h(E){const b=u();E.__bindingPointIndex=b;const S=t.createBuffer(),R=E.__size,C=E.usage;return t.bindBuffer(t.UNIFORM_BUFFER,S),t.bufferData(t.UNIFORM_BUFFER,R,C),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,b,S),S}function u(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){const b=s[E.id],S=E.uniforms,R=E.__cache;t.bindBuffer(t.UNIFORM_BUFFER,b);for(let C=0,A=S.length;C<A;C++){const w=Array.isArray(S[C])?S[C]:[S[C]];for(let x=0,_=w.length;x<_;x++){const P=w[x];if(p(P,C,x,R)===!0){const z=P.__offset,N=Array.isArray(P.value)?P.value:[P.value];let B=0;for(let X=0;X<N.length;X++){const H=N[X],j=v(H);typeof H=="number"||typeof H=="boolean"?(P.__data[0]=H,t.bufferSubData(t.UNIFORM_BUFFER,z+B,P.__data)):H.isMatrix3?(P.__data[0]=H.elements[0],P.__data[1]=H.elements[1],P.__data[2]=H.elements[2],P.__data[3]=0,P.__data[4]=H.elements[3],P.__data[5]=H.elements[4],P.__data[6]=H.elements[5],P.__data[7]=0,P.__data[8]=H.elements[6],P.__data[9]=H.elements[7],P.__data[10]=H.elements[8],P.__data[11]=0):(H.toArray(P.__data,B),B+=j.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,z,P.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(E,b,S,R){const C=E.value,A=b+"_"+S;if(R[A]===void 0)return typeof C=="number"||typeof C=="boolean"?R[A]=C:R[A]=C.clone(),!0;{const w=R[A];if(typeof C=="number"||typeof C=="boolean"){if(w!==C)return R[A]=C,!0}else if(w.equals(C)===!1)return w.copy(C),!0}return!1}function g(E){const b=E.uniforms;let S=0;const R=16;for(let A=0,w=b.length;A<w;A++){const x=Array.isArray(b[A])?b[A]:[b[A]];for(let _=0,P=x.length;_<P;_++){const z=x[_],N=Array.isArray(z.value)?z.value:[z.value];for(let B=0,X=N.length;B<X;B++){const H=N[B],j=v(H),V=S%R,te=V%j.boundary,ce=V+te;S+=te,ce!==0&&R-ce<j.storage&&(S+=R-ce),z.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=S,S+=j.storage}}}const C=S%R;return C>0&&(S+=R-C),E.__size=S,E.__cache={},this}function v(E){const b={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(b.boundary=4,b.storage=4):E.isVector2?(b.boundary=8,b.storage=8):E.isVector3||E.isColor?(b.boundary=16,b.storage=12):E.isVector4?(b.boundary=16,b.storage=16):E.isMatrix3?(b.boundary=48,b.storage=48):E.isMatrix4?(b.boundary=64,b.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),b}function m(E){const b=E.target;b.removeEventListener("dispose",m);const S=a.indexOf(b.__bindingPointIndex);a.splice(S,1),t.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(const E in s)t.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}class PS{constructor(e={}){const{canvas:n=i2(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,d=null;const E=[],b=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fn,this.toneMapping=Ji,this.toneMappingExposure=1;const S=this;let R=!1,C=0,A=0,w=null,x=-1,_=null;const P=new ut,z=new ut;let N=null;const B=new fe(0);let X=0,H=n.width,j=n.height,V=1,te=null,ce=null;const ye=new ut(0,0,H,j),Be=new ut(0,0,H,j);let tt=!1;const Y=new Yu;let ee=!1,_e=!1;this.transmissionResolutionScale=1;const ie=new rt,Pe=new rt,je=new D,Le=new ut,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ct=!1;function Ge(){return w===null?V:1}let L=i;function Ln(M,U){return n.getContext(M,U)}try{const M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Iu}`),n.addEventListener("webglcontextlost",K,!1),n.addEventListener("webglcontextrestored",le,!1),n.addEventListener("webglcontextcreationerror",oe,!1),L===null){const U="webgl2";if(L=Ln(U,M),L===null)throw Ln(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let We,Xe,we,mt,be,T,y,O,$,Z,q,Se,ae,ue,$e,Q,pe,De,Ie,me,Ye,ke,ft,I;function se(){We=new zy(L),We.init(),ke=new SS(L,We),Xe=new Iy(L,We,e,ke),we=new yS(L,We),Xe.reverseDepthBuffer&&f&&we.buffers.depth.setReversed(!0),mt=new Hy(L),be=new oS,T=new MS(L,We,we,be,Xe,ke,mt),y=new Ny(S),O=new ky(S),$=new $2(L),ft=new Ly(L,$),Z=new Gy(L,$,mt,ft),q=new Xy(L,Z,$,mt),Ie=new Wy(L,Xe,T),Q=new Uy(be),Se=new aS(S,y,O,We,Xe,ft,Q),ae=new CS(S,be),ue=new cS,$e=new mS(We),De=new Py(S,y,O,we,q,p,l),pe=new vS(S,q,Xe),I=new RS(L,mt,Xe,we),me=new Dy(L,We,mt),Ye=new Vy(L,We,mt),mt.programs=Se.programs,S.capabilities=Xe,S.extensions=We,S.properties=be,S.renderLists=ue,S.shadowMap=pe,S.state=we,S.info=mt}se();const W=new wS(S,L);this.xr=W,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const M=We.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=We.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(M){M!==void 0&&(V=M,this.setSize(H,j,!1))},this.getSize=function(M){return M.set(H,j)},this.setSize=function(M,U,k=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=M,j=U,n.width=Math.floor(M*V),n.height=Math.floor(U*V),k===!0&&(n.style.width=M+"px",n.style.height=U+"px"),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(H*V,j*V).floor()},this.setDrawingBufferSize=function(M,U,k){H=M,j=U,V=k,n.width=Math.floor(M*k),n.height=Math.floor(U*k),this.setViewport(0,0,M,U)},this.getCurrentViewport=function(M){return M.copy(P)},this.getViewport=function(M){return M.copy(ye)},this.setViewport=function(M,U,k,G){M.isVector4?ye.set(M.x,M.y,M.z,M.w):ye.set(M,U,k,G),we.viewport(P.copy(ye).multiplyScalar(V).round())},this.getScissor=function(M){return M.copy(Be)},this.setScissor=function(M,U,k,G){M.isVector4?Be.set(M.x,M.y,M.z,M.w):Be.set(M,U,k,G),we.scissor(z.copy(Be).multiplyScalar(V).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(M){we.setScissorTest(tt=M)},this.setOpaqueSort=function(M){te=M},this.setTransparentSort=function(M){ce=M},this.getClearColor=function(M){return M.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,k=!0){let G=0;if(M){let F=!1;if(w!==null){const J=w.texture.format;F=J===Gu||J===zu||J===ku}if(F){const J=w.texture.type,re=J===Bi||J===Us||J===Da||J===Br||J===Fu||J===Ou,he=De.getClearColor(),ge=De.getClearAlpha(),Ue=he.r,Ne=he.g,Ae=he.b;re?(g[0]=Ue,g[1]=Ne,g[2]=Ae,g[3]=ge,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=Ue,v[1]=Ne,v[2]=Ae,v[3]=ge,L.clearBufferiv(L.COLOR,0,v))}else G|=L.COLOR_BUFFER_BIT}U&&(G|=L.DEPTH_BUFFER_BIT),k&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",K,!1),n.removeEventListener("webglcontextrestored",le,!1),n.removeEventListener("webglcontextcreationerror",oe,!1),De.dispose(),ue.dispose(),$e.dispose(),be.dispose(),y.dispose(),O.dispose(),q.dispose(),ft.dispose(),I.dispose(),Se.dispose(),W.dispose(),W.removeEventListener("sessionstart",nd),W.removeEventListener("sessionend",id),os.stop()};function K(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function le(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const M=mt.autoReset,U=pe.enabled,k=pe.autoUpdate,G=pe.needsUpdate,F=pe.type;se(),mt.autoReset=M,pe.enabled=U,pe.autoUpdate=k,pe.needsUpdate=G,pe.type=F}function oe(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Fe(M){const U=M.target;U.removeEventListener("dispose",Fe),Tt(U)}function Tt(M){Jt(M),be.remove(M)}function Jt(M){const U=be.get(M).programs;U!==void 0&&(U.forEach(function(k){Se.releaseProgram(k)}),M.isShaderMaterial&&Se.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,k,G,F,J){U===null&&(U=pt);const re=F.isMesh&&F.matrixWorld.determinant()<0,he=Gg(M,U,k,G,F);we.setMaterial(G,re);let ge=k.index,Ue=1;if(G.wireframe===!0){if(ge=Z.getWireframeAttribute(k),ge===void 0)return;Ue=2}const Ne=k.drawRange,Ae=k.attributes.position;let Ke=Ne.start*Ue,it=(Ne.start+Ne.count)*Ue;J!==null&&(Ke=Math.max(Ke,J.start*Ue),it=Math.min(it,(J.start+J.count)*Ue)),ge!==null?(Ke=Math.max(Ke,0),it=Math.min(it,ge.count)):Ae!=null&&(Ke=Math.max(Ke,0),it=Math.min(it,Ae.count));const Dt=it-Ke;if(Dt<0||Dt===1/0)return;ft.setup(F,G,he,k,ge);let wt,Qe=me;if(ge!==null&&(wt=$.get(ge),Qe=Ye,Qe.setIndex(wt)),F.isMesh)G.wireframe===!0?(we.setLineWidth(G.wireframeLinewidth*Ge()),Qe.setMode(L.LINES)):Qe.setMode(L.TRIANGLES);else if(F.isLine){let Ce=G.linewidth;Ce===void 0&&(Ce=1),we.setLineWidth(Ce*Ge()),F.isLineSegments?Qe.setMode(L.LINES):F.isLineLoop?Qe.setMode(L.LINE_LOOP):Qe.setMode(L.LINE_STRIP)}else F.isPoints?Qe.setMode(L.POINTS):F.isSprite&&Qe.setMode(L.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)_s("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Qe.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(We.get("WEBGL_multi_draw"))Qe.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Ce=F._multiDrawStarts,$t=F._multiDrawCounts,st=F._multiDrawCount,Wn=ge?$.get(ge).bytesPerElement:1,Vs=be.get(G).currentProgram.getUniforms();for(let mn=0;mn<st;mn++)Vs.setValue(L,"_gl_DrawID",mn),Qe.render(Ce[mn]/Wn,$t[mn])}else if(F.isInstancedMesh)Qe.renderInstances(Ke,Dt,F.count);else if(k.isInstancedBufferGeometry){const Ce=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,$t=Math.min(k.instanceCount,Ce);Qe.renderInstances(Ke,Dt,$t)}else Qe.render(Ke,Dt)};function at(M,U,k){M.transparent===!0&&M.side===jn&&M.forceSinglePass===!1?(M.side=jt,M.needsUpdate=!0,$a(M,U,k),M.side=ns,M.needsUpdate=!0,$a(M,U,k),M.side=jn):$a(M,U,k)}this.compile=function(M,U,k=null){k===null&&(k=M),d=$e.get(k),d.init(U),b.push(d),k.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),M!==k&&M.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),d.setupLights();const G=new Set;return M.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const J=F.material;if(J)if(Array.isArray(J))for(let re=0;re<J.length;re++){const he=J[re];at(he,k,F),G.add(he)}else at(J,k,F),G.add(J)}),d=b.pop(),G},this.compileAsync=function(M,U,k=null){const G=this.compile(M,U,k);return new Promise(F=>{function J(){if(G.forEach(function(re){be.get(re).currentProgram.isReady()&&G.delete(re)}),G.size===0){F(M);return}setTimeout(J,10)}We.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let Hn=null;function xi(M){Hn&&Hn(M)}function nd(){os.stop()}function id(){os.start()}const os=new Cg;os.setAnimationLoop(xi),typeof self<"u"&&os.setContext(self),this.setAnimationLoop=function(M){Hn=M,W.setAnimationLoop(M),M===null?os.stop():os.start()},W.addEventListener("sessionstart",nd),W.addEventListener("sessionend",id),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(U),U=W.getCamera()),M.isScene===!0&&M.onBeforeRender(S,M,U,w),d=$e.get(M,b.length),d.init(U),b.push(d),Pe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Y.setFromProjectionMatrix(Pe),_e=this.localClippingEnabled,ee=Q.init(this.clippingPlanes,_e),m=ue.get(M,E.length),m.init(),E.push(m),W.enabled===!0&&W.isPresenting===!0){const J=S.xr.getDepthSensingMesh();J!==null&&Il(J,U,-1/0,S.sortObjects)}Il(M,U,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(te,ce),ct=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,ct&&De.addToRenderList(m,M),this.info.render.frame++,ee===!0&&Q.beginShadows();const k=d.state.shadowsArray;pe.render(k,M,U),ee===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,F=m.transmissive;if(d.setupLights(),U.isArrayCamera){const J=U.cameras;if(F.length>0)for(let re=0,he=J.length;re<he;re++){const ge=J[re];rd(G,F,M,ge)}ct&&De.render(M);for(let re=0,he=J.length;re<he;re++){const ge=J[re];sd(m,M,ge,ge.viewport)}}else F.length>0&&rd(G,F,M,U),ct&&De.render(M),sd(m,M,U);w!==null&&A===0&&(T.updateMultisampleRenderTarget(w),T.updateRenderTargetMipmap(w)),M.isScene===!0&&M.onAfterRender(S,M,U),ft.resetDefaultState(),x=-1,_=null,b.pop(),b.length>0?(d=b[b.length-1],ee===!0&&Q.setGlobalState(S.clippingPlanes,d.state.camera)):d=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Il(M,U,k,G){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)k=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)d.pushLight(M),M.castShadow&&d.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Y.intersectsSprite(M)){G&&Le.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Pe);const re=q.update(M),he=M.material;he.visible&&m.push(M,re,he,k,Le.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Y.intersectsObject(M))){const re=q.update(M),he=M.material;if(G&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Le.copy(M.boundingSphere.center)):(re.boundingSphere===null&&re.computeBoundingSphere(),Le.copy(re.boundingSphere.center)),Le.applyMatrix4(M.matrixWorld).applyMatrix4(Pe)),Array.isArray(he)){const ge=re.groups;for(let Ue=0,Ne=ge.length;Ue<Ne;Ue++){const Ae=ge[Ue],Ke=he[Ae.materialIndex];Ke&&Ke.visible&&m.push(M,re,Ke,k,Le.z,Ae)}}else he.visible&&m.push(M,re,he,k,Le.z,null)}}const J=M.children;for(let re=0,he=J.length;re<he;re++)Il(J[re],U,k,G)}function sd(M,U,k,G){const F=M.opaque,J=M.transmissive,re=M.transparent;d.setupLightsView(k),ee===!0&&Q.setGlobalState(S.clippingPlanes,k),G&&we.viewport(P.copy(G)),F.length>0&&ja(F,U,k),J.length>0&&ja(J,U,k),re.length>0&&ja(re,U,k),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function rd(M,U,k,G){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[G.id]===void 0&&(d.state.transmissionRenderTarget[G.id]=new Qn(1,1,{generateMipmaps:!0,type:We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float")?Li:Bi,minFilter:Ts,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ze.workingColorSpace}));const J=d.state.transmissionRenderTarget[G.id],re=G.viewport||P;J.setSize(re.z*S.transmissionResolutionScale,re.w*S.transmissionResolutionScale);const he=S.getRenderTarget();S.setRenderTarget(J),S.getClearColor(B),X=S.getClearAlpha(),X<1&&S.setClearColor(16777215,.5),S.clear(),ct&&De.render(k);const ge=S.toneMapping;S.toneMapping=Ji;const Ue=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),d.setupLightsView(G),ee===!0&&Q.setGlobalState(S.clippingPlanes,G),ja(M,k,G),T.updateMultisampleRenderTarget(J),T.updateRenderTargetMipmap(J),We.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let Ae=0,Ke=U.length;Ae<Ke;Ae++){const it=U[Ae],Dt=it.object,wt=it.geometry,Qe=it.material,Ce=it.group;if(Qe.side===jn&&Dt.layers.test(G.layers)){const $t=Qe.side;Qe.side=jt,Qe.needsUpdate=!0,ad(Dt,k,G,wt,Qe,Ce),Qe.side=$t,Qe.needsUpdate=!0,Ne=!0}}Ne===!0&&(T.updateMultisampleRenderTarget(J),T.updateRenderTargetMipmap(J))}S.setRenderTarget(he),S.setClearColor(B,X),Ue!==void 0&&(G.viewport=Ue),S.toneMapping=ge}function ja(M,U,k){const G=U.isScene===!0?U.overrideMaterial:null;for(let F=0,J=M.length;F<J;F++){const re=M[F],he=re.object,ge=re.geometry,Ue=G===null?re.material:G,Ne=re.group;he.layers.test(k.layers)&&ad(he,U,k,ge,Ue,Ne)}}function ad(M,U,k,G,F,J){M.onBeforeRender(S,U,k,G,F,J),M.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),F.onBeforeRender(S,U,k,G,M,J),F.transparent===!0&&F.side===jn&&F.forceSinglePass===!1?(F.side=jt,F.needsUpdate=!0,S.renderBufferDirect(k,U,G,F,M,J),F.side=ns,F.needsUpdate=!0,S.renderBufferDirect(k,U,G,F,M,J),F.side=jn):S.renderBufferDirect(k,U,G,F,M,J),M.onAfterRender(S,U,k,G,F,J)}function $a(M,U,k){U.isScene!==!0&&(U=pt);const G=be.get(M),F=d.state.lights,J=d.state.shadowsArray,re=F.state.version,he=Se.getParameters(M,F.state,J,U,k),ge=Se.getProgramCacheKey(he);let Ue=G.programs;G.environment=M.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(M.isMeshStandardMaterial?O:y).get(M.envMap||G.environment),G.envMapRotation=G.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,Ue===void 0&&(M.addEventListener("dispose",Fe),Ue=new Map,G.programs=Ue);let Ne=Ue.get(ge);if(Ne!==void 0){if(G.currentProgram===Ne&&G.lightsStateVersion===re)return ld(M,he),Ne}else he.uniforms=Se.getUniforms(M),M.onBeforeCompile(he,S),Ne=Se.acquireProgram(he,ge),Ue.set(ge,Ne),G.uniforms=he.uniforms;const Ae=G.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ae.clippingPlanes=Q.uniform),ld(M,he),G.needsLights=Hg(M),G.lightsStateVersion=re,G.needsLights&&(Ae.ambientLightColor.value=F.state.ambient,Ae.lightProbe.value=F.state.probe,Ae.directionalLights.value=F.state.directional,Ae.directionalLightShadows.value=F.state.directionalShadow,Ae.spotLights.value=F.state.spot,Ae.spotLightShadows.value=F.state.spotShadow,Ae.rectAreaLights.value=F.state.rectArea,Ae.ltc_1.value=F.state.rectAreaLTC1,Ae.ltc_2.value=F.state.rectAreaLTC2,Ae.pointLights.value=F.state.point,Ae.pointLightShadows.value=F.state.pointShadow,Ae.hemisphereLights.value=F.state.hemi,Ae.directionalShadowMap.value=F.state.directionalShadowMap,Ae.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ae.spotShadowMap.value=F.state.spotShadowMap,Ae.spotLightMatrix.value=F.state.spotLightMatrix,Ae.spotLightMap.value=F.state.spotLightMap,Ae.pointShadowMap.value=F.state.pointShadowMap,Ae.pointShadowMatrix.value=F.state.pointShadowMatrix),G.currentProgram=Ne,G.uniformsList=null,Ne}function od(M){if(M.uniformsList===null){const U=M.currentProgram.getUniforms();M.uniformsList=Yo.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function ld(M,U){const k=be.get(M);k.outputColorSpace=U.outputColorSpace,k.batching=U.batching,k.batchingColor=U.batchingColor,k.instancing=U.instancing,k.instancingColor=U.instancingColor,k.instancingMorph=U.instancingMorph,k.skinning=U.skinning,k.morphTargets=U.morphTargets,k.morphNormals=U.morphNormals,k.morphColors=U.morphColors,k.morphTargetsCount=U.morphTargetsCount,k.numClippingPlanes=U.numClippingPlanes,k.numIntersection=U.numClipIntersection,k.vertexAlphas=U.vertexAlphas,k.vertexTangents=U.vertexTangents,k.toneMapping=U.toneMapping}function Gg(M,U,k,G,F){U.isScene!==!0&&(U=pt),T.resetTextureUnits();const J=U.fog,re=G.isMeshStandardMaterial?U.environment:null,he=w===null?S.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:zr,ge=(G.isMeshStandardMaterial?O:y).get(G.envMap||re),Ue=G.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Ne=!!k.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ae=!!k.morphAttributes.position,Ke=!!k.morphAttributes.normal,it=!!k.morphAttributes.color;let Dt=Ji;G.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Dt=S.toneMapping);const wt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Qe=wt!==void 0?wt.length:0,Ce=be.get(G),$t=d.state.lights;if(ee===!0&&(_e===!0||M!==_)){const on=M===_&&G.id===x;Q.setState(G,M,on)}let st=!1;G.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==$t.state.version||Ce.outputColorSpace!==he||F.isBatchedMesh&&Ce.batching===!1||!F.isBatchedMesh&&Ce.batching===!0||F.isBatchedMesh&&Ce.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ce.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ce.instancing===!1||!F.isInstancedMesh&&Ce.instancing===!0||F.isSkinnedMesh&&Ce.skinning===!1||!F.isSkinnedMesh&&Ce.skinning===!0||F.isInstancedMesh&&Ce.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ce.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ce.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ce.instancingMorph===!1&&F.morphTexture!==null||Ce.envMap!==ge||G.fog===!0&&Ce.fog!==J||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==Q.numPlanes||Ce.numIntersection!==Q.numIntersection)||Ce.vertexAlphas!==Ue||Ce.vertexTangents!==Ne||Ce.morphTargets!==Ae||Ce.morphNormals!==Ke||Ce.morphColors!==it||Ce.toneMapping!==Dt||Ce.morphTargetsCount!==Qe)&&(st=!0):(st=!0,Ce.__version=G.version);let Wn=Ce.currentProgram;st===!0&&(Wn=$a(G,U,F));let Vs=!1,mn=!1,sa=!1;const gt=Wn.getUniforms(),Dn=Ce.uniforms;if(we.useProgram(Wn.program)&&(Vs=!0,mn=!0,sa=!0),G.id!==x&&(x=G.id,mn=!0),Vs||_!==M){we.buffers.depth.getReversed()?(ie.copy(M.projectionMatrix),r2(ie),a2(ie),gt.setValue(L,"projectionMatrix",ie)):gt.setValue(L,"projectionMatrix",M.projectionMatrix),gt.setValue(L,"viewMatrix",M.matrixWorldInverse);const un=gt.map.cameraPosition;un!==void 0&&un.setValue(L,je.setFromMatrixPosition(M.matrixWorld)),Xe.logarithmicDepthBuffer&&gt.setValue(L,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&gt.setValue(L,"isOrthographic",M.isOrthographicCamera===!0),_!==M&&(_=M,mn=!0,sa=!0)}if(F.isSkinnedMesh){gt.setOptional(L,F,"bindMatrix"),gt.setOptional(L,F,"bindMatrixInverse");const on=F.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),gt.setValue(L,"boneTexture",on.boneTexture,T))}F.isBatchedMesh&&(gt.setOptional(L,F,"batchingTexture"),gt.setValue(L,"batchingTexture",F._matricesTexture,T),gt.setOptional(L,F,"batchingIdTexture"),gt.setValue(L,"batchingIdTexture",F._indirectTexture,T),gt.setOptional(L,F,"batchingColorTexture"),F._colorsTexture!==null&&gt.setValue(L,"batchingColorTexture",F._colorsTexture,T));const In=k.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&Ie.update(F,k,Wn),(mn||Ce.receiveShadow!==F.receiveShadow)&&(Ce.receiveShadow=F.receiveShadow,gt.setValue(L,"receiveShadow",F.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Dn.envMap.value=ge,Dn.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(Dn.envMapIntensity.value=U.environmentIntensity),mn&&(gt.setValue(L,"toneMappingExposure",S.toneMappingExposure),Ce.needsLights&&Vg(Dn,sa),J&&G.fog===!0&&ae.refreshFogUniforms(Dn,J),ae.refreshMaterialUniforms(Dn,G,V,j,d.state.transmissionRenderTarget[M.id]),Yo.upload(L,od(Ce),Dn,T)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Yo.upload(L,od(Ce),Dn,T),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&gt.setValue(L,"center",F.center),gt.setValue(L,"modelViewMatrix",F.modelViewMatrix),gt.setValue(L,"normalMatrix",F.normalMatrix),gt.setValue(L,"modelMatrix",F.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const on=G.uniformsGroups;for(let un=0,Ul=on.length;un<Ul;un++){const ls=on[un];I.update(ls,Wn),I.bind(ls,Wn)}}return Wn}function Vg(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function Hg(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(M,U,k){be.get(M.texture).__webglTexture=U,be.get(M.depthTexture).__webglTexture=k;const G=be.get(M);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=k===void 0,G.__autoAllocateDepthBuffer||We.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,U){const k=be.get(M);k.__webglFramebuffer=U,k.__useDefaultFramebuffer=U===void 0};const Wg=L.createFramebuffer();this.setRenderTarget=function(M,U=0,k=0){w=M,C=U,A=k;let G=!0,F=null,J=!1,re=!1;if(M){const ge=be.get(M);if(ge.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(L.FRAMEBUFFER,null),G=!1;else if(ge.__webglFramebuffer===void 0)T.setupRenderTarget(M);else if(ge.__hasExternalTextures)T.rebindTextures(M,be.get(M.texture).__webglTexture,be.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Ae=M.depthTexture;if(ge.__boundDepthTexture!==Ae){if(Ae!==null&&be.has(Ae)&&(M.width!==Ae.image.width||M.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(M)}}const Ue=M.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(re=!0);const Ne=be.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ne[U])?F=Ne[U][k]:F=Ne[U],J=!0):M.samples>0&&T.useMultisampledRTT(M)===!1?F=be.get(M).__webglMultisampledFramebuffer:Array.isArray(Ne)?F=Ne[k]:F=Ne,P.copy(M.viewport),z.copy(M.scissor),N=M.scissorTest}else P.copy(ye).multiplyScalar(V).floor(),z.copy(Be).multiplyScalar(V).floor(),N=tt;if(k!==0&&(F=Wg),we.bindFramebuffer(L.FRAMEBUFFER,F)&&G&&we.drawBuffers(M,F),we.viewport(P),we.scissor(z),we.setScissorTest(N),J){const ge=be.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+U,ge.__webglTexture,k)}else if(re){const ge=be.get(M.texture),Ue=U;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,ge.__webglTexture,k,Ue)}else if(M!==null&&k!==0){const ge=be.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ge.__webglTexture,k)}x=-1},this.readRenderTargetPixels=function(M,U,k,G,F,J,re){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&re!==void 0&&(he=he[re]),he){we.bindFramebuffer(L.FRAMEBUFFER,he);try{const ge=M.texture,Ue=ge.format,Ne=ge.type;if(!Xe.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xe.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-G&&k>=0&&k<=M.height-F&&L.readPixels(U,k,G,F,ke.convert(Ue),ke.convert(Ne),J)}finally{const ge=w!==null?be.get(w).__webglFramebuffer:null;we.bindFramebuffer(L.FRAMEBUFFER,ge)}}},this.readRenderTargetPixelsAsync=async function(M,U,k,G,F,J,re){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&re!==void 0&&(he=he[re]),he){const ge=M.texture,Ue=ge.format,Ne=ge.type;if(!Xe.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xe.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=M.width-G&&k>=0&&k<=M.height-F){we.bindFramebuffer(L.FRAMEBUFFER,he);const Ae=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ae),L.bufferData(L.PIXEL_PACK_BUFFER,J.byteLength,L.STREAM_READ),L.readPixels(U,k,G,F,ke.convert(Ue),ke.convert(Ne),0);const Ke=w!==null?be.get(w).__webglFramebuffer:null;we.bindFramebuffer(L.FRAMEBUFFER,Ke);const it=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await s2(L,it,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ae),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,J),L.deleteBuffer(Ae),L.deleteSync(it),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,U=null,k=0){M.isTexture!==!0&&(_s("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,M=arguments[1]);const G=Math.pow(2,-k),F=Math.floor(M.image.width*G),J=Math.floor(M.image.height*G),re=U!==null?U.x:0,he=U!==null?U.y:0;T.setTexture2D(M,0),L.copyTexSubImage2D(L.TEXTURE_2D,k,0,0,re,he,F,J),we.unbindTexture()};const Xg=L.createFramebuffer(),Yg=L.createFramebuffer();this.copyTextureToTexture=function(M,U,k=null,G=null,F=0,J=null){M.isTexture!==!0&&(_s("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,M=arguments[1],U=arguments[2],J=arguments[3]||0,k=null),J===null&&(F!==0?(_s("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),J=F,F=0):J=0);let re,he,ge,Ue,Ne,Ae,Ke,it,Dt;const wt=M.isCompressedTexture?M.mipmaps[J]:M.image;if(k!==null)re=k.max.x-k.min.x,he=k.max.y-k.min.y,ge=k.isBox3?k.max.z-k.min.z:1,Ue=k.min.x,Ne=k.min.y,Ae=k.isBox3?k.min.z:0;else{const In=Math.pow(2,-F);re=Math.floor(wt.width*In),he=Math.floor(wt.height*In),M.isDataArrayTexture?ge=wt.depth:M.isData3DTexture?ge=Math.floor(wt.depth*In):ge=1,Ue=0,Ne=0,Ae=0}G!==null?(Ke=G.x,it=G.y,Dt=G.z):(Ke=0,it=0,Dt=0);const Qe=ke.convert(U.format),Ce=ke.convert(U.type);let $t;U.isData3DTexture?(T.setTexture3D(U,0),$t=L.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(T.setTexture2DArray(U,0),$t=L.TEXTURE_2D_ARRAY):(T.setTexture2D(U,0),$t=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,U.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,U.unpackAlignment);const st=L.getParameter(L.UNPACK_ROW_LENGTH),Wn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Vs=L.getParameter(L.UNPACK_SKIP_PIXELS),mn=L.getParameter(L.UNPACK_SKIP_ROWS),sa=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,wt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,wt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ue),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ne),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ae);const gt=M.isDataArrayTexture||M.isData3DTexture,Dn=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){const In=be.get(M),on=be.get(U),un=be.get(In.__renderTarget),Ul=be.get(on.__renderTarget);we.bindFramebuffer(L.READ_FRAMEBUFFER,un.__webglFramebuffer),we.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ul.__webglFramebuffer);for(let ls=0;ls<ge;ls++)gt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,be.get(M).__webglTexture,F,Ae+ls),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,be.get(U).__webglTexture,J,Dt+ls)),L.blitFramebuffer(Ue,Ne,re,he,Ke,it,re,he,L.DEPTH_BUFFER_BIT,L.NEAREST);we.bindFramebuffer(L.READ_FRAMEBUFFER,null),we.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(F!==0||M.isRenderTargetTexture||be.has(M)){const In=be.get(M),on=be.get(U);we.bindFramebuffer(L.READ_FRAMEBUFFER,Xg),we.bindFramebuffer(L.DRAW_FRAMEBUFFER,Yg);for(let un=0;un<ge;un++)gt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,In.__webglTexture,F,Ae+un):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,In.__webglTexture,F),Dn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,on.__webglTexture,J,Dt+un):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,on.__webglTexture,J),F!==0?L.blitFramebuffer(Ue,Ne,re,he,Ke,it,re,he,L.COLOR_BUFFER_BIT,L.NEAREST):Dn?L.copyTexSubImage3D($t,J,Ke,it,Dt+un,Ue,Ne,re,he):L.copyTexSubImage2D($t,J,Ke,it,Ue,Ne,re,he);we.bindFramebuffer(L.READ_FRAMEBUFFER,null),we.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Dn?M.isDataTexture||M.isData3DTexture?L.texSubImage3D($t,J,Ke,it,Dt,re,he,ge,Qe,Ce,wt.data):U.isCompressedArrayTexture?L.compressedTexSubImage3D($t,J,Ke,it,Dt,re,he,ge,Qe,wt.data):L.texSubImage3D($t,J,Ke,it,Dt,re,he,ge,Qe,Ce,wt):M.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,J,Ke,it,re,he,Qe,Ce,wt.data):M.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,J,Ke,it,wt.width,wt.height,Qe,wt.data):L.texSubImage2D(L.TEXTURE_2D,J,Ke,it,re,he,Qe,Ce,wt);L.pixelStorei(L.UNPACK_ROW_LENGTH,st),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Wn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Vs),L.pixelStorei(L.UNPACK_SKIP_ROWS,mn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,sa),J===0&&U.generateMipmaps&&L.generateMipmap($t),we.unbindTexture()},this.copyTextureToTexture3D=function(M,U,k=null,G=null,F=0){return M.isTexture!==!0&&(_s("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,G=arguments[1]||null,M=arguments[2],U=arguments[3],F=arguments[4]||0),_s('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,U,k,G,F)},this.initRenderTarget=function(M){be.get(M).__webglFramebuffer===void 0&&T.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?T.setTextureCube(M,0):M.isData3DTexture?T.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?T.setTexture2DArray(M,0):T.setTexture2D(M,0),we.unbindTexture()},this.resetState=function(){C=0,A=0,w=null,we.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorspace=Ze._getDrawingBufferColorSpace(e),n.unpackColorSpace=Ze._getUnpackColorSpace()}}class LS extends xg{constructor(){super();const e=new Gs;e.deleteAttribute("uv");const n=new Na({side:jt}),i=new Na,s=new Ag(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Ve(e,n);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new Ve(e,i);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new Ve(e,i);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const l=new Ve(e,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new Ve(e,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new Ve(e,i);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new Ve(e,i);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const f=new Ve(e,ur(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const p=new Ve(e,ur(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const g=new Ve(e,ur(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const v=new Ve(e,ur(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const m=new Ve(e,ur(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const d=new Ve(e,ur(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const e=new Set;this.traverse(n=>{n.isMesh&&(e.add(n.geometry),e.add(n.material))});for(const n of e)n.dispose()}}function ur(t){const e=new zs;return e.color.setScalar(t),e}const Ig={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class ia{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const DS=new Zu(-1,1,1,-1,0,1);class IS extends Zt{constructor(){super(),this.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Gt([0,2,0,0,2,0],2))}}const US=new IS;class Qu{constructor(e){this._mesh=new Ve(US,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,DS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class NS extends ia{constructor(e,n){super(),this.textureID=n!==void 0?n:"tDiffuse",e instanceof Et?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ua.clone(e.uniforms),this.material=new Et({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Qu(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Np extends ia{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class FS extends ia{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class OS{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new Te);this._width=i.width,this._height=i.height,n=new Qn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Li}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new NS(Ig),this.copyPass.material.blending=Pi,this.clock=new Y2}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Np!==void 0&&(a instanceof Np?i=!0:a instanceof FS&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new Te);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const BS={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class kS extends ia{constructor(){super();const e=BS;this.uniforms=Ua.clone(e.uniforms),this.material=new k2({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Qu(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ze.getTransfer(this._outputColorSpace)===ot&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===q0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===j0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===$0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Uu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Z0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===J0?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===K0&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class zS extends ia{constructor(e,n,i=null,s=null,r=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new fe}render(e,n,i){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const GS={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new fe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Vr extends ia{constructor(e,n,i,s){super(),this.strength=n!==void 0?n:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Te(e.x,e.y):new Te(256,256),this.clearColor=new fe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Qn(r,a,{type:Li}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new Qn(r,a,{type:Li});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const p=new Qn(r,a,{type:Li});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}const o=GS;this.highPassUniforms=Ua.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Et({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Te(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Ig;this.copyUniforms=Ua.clone(h.uniforms),this.blendMaterial=new Et({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:is,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new fe,this.oldClearAlpha=1,this.basic=new zs,this.fsQuad=new Qu(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),s=Math.round(n/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Te(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,n,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Vr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Vr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeparableBlurMaterial(e){const n=[];for(let i=0;i<e;i++)n.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Et({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Te(.5,.5)},direction:{value:new Te(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Et({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Vr.BlurDirectionX=new Te(1,0);Vr.BlurDirectionY=new Te(0,1);const ed=`
  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }

  float noise3(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);

    float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
    float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
    float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
    float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
    float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
    float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
    float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
    float n111 = hash31(i + vec3(1.0, 1.0, 1.0));

    float nx00 = mix(n000, n100, f.x);
    float nx10 = mix(n010, n110, f.x);
    float nx01 = mix(n001, n101, f.x);
    float nx11 = mix(n011, n111, f.x);

    float nxy0 = mix(nx00, nx10, f.y);
    float nxy1 = mix(nx01, nx11, f.y);

    return mix(nxy0, nxy1, f.z);
  }

  float fbm3(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * noise3(p);
      p = p * 2.04 + vec3(11.3, 7.1, 5.7);
      a *= 0.5;
    }
    return v;
  }
`,Uh=`
  varying vec3 vNormalWorld;
  varying vec3 vPosLocal;
  varying vec3 vWorldPos;

  void main() {
    vPosLocal = normalize(position);
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`,VS=`
  uniform float uTime;
  uniform vec3 uLightDir;
  uniform int uStyle; // 0=visual ice/sapphire, 1=motion gas giant, 2=code cyber-obsidian, 3=strategy emerald terran
  uniform vec3 uAccent;
  uniform vec3 uSecondary;

  varying vec3 vNormalWorld;
  varying vec3 vPosLocal;
  varying vec3 vWorldPos;

  ${ed}

  void main() {
    vec3 N = normalize(vNormalWorld);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uLightDir);

    float ndl = dot(N, L);
    float dayFactor = smoothstep(-0.22, 0.65, ndl);
    float twilight = smoothstep(-0.28, 0.08, ndl) * (1.0 - smoothstep(0.08, 0.35, ndl));
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);

    vec3 p = vPosLocal;
    vec3 surface = vec3(0.1);
    vec3 emissive = vec3(0.0);
    float specStrength = 0.15;

    if (uStyle == 0) {
      // 视觉星: Sapphire ocean + alabaster crystal continents + iridescent ice sheen
      float continent = fbm3(p * 2.9 + vec3(0.0, uTime * 0.02, 0.0));
      float ridge = fbm3(p * 7.2 + continent * 1.4);
      vec3 deepSea = vec3(0.07, 0.14, 0.42);
      vec3 midSea = vec3(0.24, 0.42, 0.88);
      vec3 iceLand = vec3(0.84, 0.90, 1.00);
      vec3 violetVeil = vec3(0.62, 0.50, 0.98);

      float landMask = smoothstep(0.47, 0.58, continent);
      vec3 seaCol = mix(deepSea, midSea, smoothstep(0.22, 0.48, continent));
      vec3 landCol = mix(violetVeil, iceLand, smoothstep(0.32, 0.72, ridge));
      surface = mix(seaCol, landCol, landMask);
      specStrength = mix(0.68, 0.22, landMask);
      emissive = vec3(0.22, 0.36, 0.85) * fresnel * 0.55;
    } else if (uStyle == 1) {
      // 影像星: Jupiter/Saturn style banded amber-rose gas giant with swirling storms
      float warp = fbm3(p * 3.2 + vec3(uTime * 0.04, 0.0, -uTime * 0.03));
      float lat = p.y * 8.5 + (warp - 0.5) * 3.1;
      float bands = 0.5 + 0.5 * sin(lat * 2.4 + fbm3(p * 5.0) * 1.6);
      float storm = smoothstep(0.66, 0.82, fbm3(p * 4.6 + vec3(warp * 2.0)));

      vec3 creamGold = vec3(0.98, 0.86, 0.64);
      vec3 warmAmber = vec3(0.86, 0.48, 0.18);
      vec3 deepCopper = vec3(0.38, 0.14, 0.16);
      vec3 roseStorm = vec3(0.98, 0.46, 0.54);

      surface = mix(deepCopper, warmAmber, smoothstep(0.15, 0.58, bands));
      surface = mix(surface, creamGold, smoothstep(0.58, 0.92, bands));
      surface = mix(surface, roseStorm, storm * 0.72);
      specStrength = 0.2;
      emissive = vec3(0.92, 0.48, 0.22) * fresnel * 0.45;
    } else if (uStyle == 2) {
      // 代码星: Dark obsidian core with glowing cyan & emerald neural/aurora energy veins
      float crust = fbm3(p * 3.4);
      float veinsRaw = abs(fbm3(p * 6.4 + vec3(uTime * 0.03, -uTime * 0.02, 0.0)) - 0.5);
      float veins = smoothstep(0.055, 0.008, veinsRaw);
      float pulse = 0.72 + 0.28 * sin(uTime * 2.3 + crust * 9.0);

      vec3 obsidian = mix(vec3(0.03, 0.06, 0.13), vec3(0.09, 0.16, 0.28), crust);
      vec3 veinCol = mix(vec3(0.18, 0.78, 1.0), vec3(0.20, 0.94, 0.68), smoothstep(0.35, 0.75, crust));
      surface = obsidian;
      emissive = veinCol * veins * 1.45 * pulse + vec3(0.16, 0.62, 0.96) * fresnel * 0.65;
      specStrength = 0.48;
    } else {
      // 策略星: Lush emerald-jade terran world with deep teal oceans & snow caps
      float elev = fbm3(p * 3.1 + vec3(2.4, 0.0, 1.2));
      float detail = fbm3(p * 8.0);
      float polar = smoothstep(0.76, 0.92, abs(p.y) + (detail - 0.5) * 0.12);
      float land = smoothstep(0.49, 0.56, elev);

      vec3 ocean = mix(vec3(0.04, 0.20, 0.28), vec3(0.09, 0.42, 0.48), smoothstep(0.25, 0.5, elev));
      vec3 forest = mix(vec3(0.11, 0.46, 0.30), vec3(0.42, 0.72, 0.34), smoothstep(0.55, 0.8, elev + detail * 0.2));
      vec3 snow = vec3(0.93, 0.97, 0.96);

      surface = mix(ocean, forest, land);
      surface = mix(surface, snow, polar);
      specStrength = mix(0.75, 0.12, land);
      emissive = vec3(0.18, 0.72, 0.52) * fresnel * 0.45;
    }

    // Specular sunlight highlight
    vec3 H = normalize(L + V);
    float spec = pow(max(dot(N, H), 0.0), 38.0) * specStrength * dayFactor;

    // Night side subtle ambient + warm atmospheric twilight scatter
    vec3 lit = surface * (0.14 + 0.96 * dayFactor)
      + mix(uAccent, uSecondary, 0.45) * twilight * 0.26
      + vec3(1.0, 0.97, 0.92) * spec
      + emissive;

    gl_FragColor = vec4(lit, 1.0);
  }
`,Ug=`
  varying vec3 vNormalWorld;
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Ng=`
  uniform vec3 uColor;
  uniform vec3 uLightDir;
  uniform float uIntensity;
  varying vec3 vNormalWorld;
  varying vec3 vWorldPos;

  void main() {
    vec3 N = normalize(vNormalWorld);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uLightDir);

    float rim = pow(clamp(1.0 - abs(dot(N, V)), 0.0, 1.0), 3.4);
    float sunSide = smoothstep(-0.4, 0.8, dot(N, L)) * 0.72 + 0.28;
    float alpha = rim * sunSide * uIntensity;
    gl_FragColor = vec4(uColor * (1.25 + rim * 0.6), alpha);
  }
`,HS=`
  uniform float uTime;
  uniform vec3 uLightDir;
  uniform vec3 uColor;
  varying vec3 vNormalWorld;
  varying vec3 vPosLocal;

  ${ed}

  void main() {
    vec3 N = normalize(vNormalWorld);
    float day = smoothstep(-0.25, 0.65, dot(N, normalize(uLightDir)));
    float n = fbm3(vPosLocal * 4.2 + vec3(uTime * 0.06, 0.0, -uTime * 0.04));
    float alpha = smoothstep(0.52, 0.78, n) * (0.22 + 0.68 * day);
    gl_FragColor = vec4(uColor * (0.4 + 0.75 * day), alpha * 0.72);
  }
`,WS=`
  varying vec2 vUv;
  varying vec3 vLocalPos;
  void main() {
    vUv = uv;
    vLocalPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,XS=`
  uniform vec3 uInnerColor;
  uniform vec3 uOuterColor;
  uniform float uInnerR;
  uniform float uOuterR;
  uniform float uTime;
  varying vec3 vLocalPos;

  void main() {
    float r = length(vLocalPos.xy);
    float t = clamp((r - uInnerR) / max(0.001, uOuterR - uInnerR), 0.0, 1.0);
    float angle = atan(vLocalPos.y, vLocalPos.x);

    // Multi-frequency Saturn-style bands + Cassini division gap
    float bands = 0.55 + 0.45 * sin(t * 46.0 + sin(t * 14.0) * 1.4);
    float fineDust = 0.65 + 0.35 * cos(t * 120.0 + angle * 3.0 + uTime * 0.3);
    float cassiniGap = 1.0 - smoothstep(0.03, 0.005, abs(t - 0.62)) * 0.88;
    float edgeFade = smoothstep(0.0, 0.1, t) * smoothstep(1.0, 0.84, t);

    vec3 col = mix(uInnerColor, uOuterColor, t) * (0.78 + 0.42 * bands);
    float alpha = edgeFade * cassiniGap * bands * fineDust * 0.72;
    if (alpha < 0.02) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,YS=`
  uniform float uTime;
  uniform float uReveal;
  uniform float uFlash;
  varying vec3 vNormalWorld;
  varying vec3 vPosLocal;
  varying vec3 vWorldPos;

  ${ed}

  void main() {
    vec3 N = normalize(vNormalWorld);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.4);

    float boil = fbm3(vPosLocal * 4.5 + vec3(uTime * 0.38, -uTime * 0.26, uTime * 0.18));
    float flare = fbm3(vPosLocal * 9.0 - vec3(uTime * 0.55));

    vec3 hotCore = vec3(1.0, 0.99, 0.95);
    vec3 goldPlasma = vec3(1.0, 0.84, 0.48);
    vec3 cyanEdge = vec3(0.45, 0.84, 1.0);

    vec3 col = mix(goldPlasma, hotCore, smoothstep(0.32, 0.78, boil + flare * 0.25));
    col = mix(col, cyanEdge, fresnel * 0.65);
    col *= (0.86 + uFlash * 0.85);

    gl_FragColor = vec4(col, uReveal);
  }
`;function qS(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");if(e){const r=e.createRadialGradient(128,128,0,128,128,120);r.addColorStop(0,"rgba(255, 252, 240, 1)"),r.addColorStop(.16,"rgba(254, 232, 168, 0.9)"),r.addColorStop(.42,"rgba(110, 195, 255, 0.32)"),r.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=r,e.fillRect(0,0,256,256),e.save(),e.translate(128,128);for(let a=0;a<4;a++){e.rotate(Math.PI/4);const o=a%2===0,l=o?124:76,c=o?2.4:1.2,h=e.createLinearGradient(-l,0,l,0);h.addColorStop(0,"rgba(255,255,255,0)"),h.addColorStop(.5,o?"rgba(255,250,235,0.92)":"rgba(186,230,253,0.52)"),h.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=h,e.fillRect(-l,-c*.5,l*2,c)}e.restore()}const n=new bg(t);return n.needsUpdate=!0,n}function jS(t){switch(t){case"visual":return 0;case"motion":return 1;case"code":return 2;case"strategy":return 3}}function $S(){const t=new hi,e={uTime:{value:0},uReveal:{value:0},uFlash:{value:0}},n=new Et({vertexShader:Uh,fragmentShader:YS,uniforms:e,transparent:!0}),i=new Ve(new Kn(.68,40,40),n);t.add(i);const s=new Et({vertexShader:Ug,fragmentShader:Ng,uniforms:{uColor:{value:new fe("#9cd8ff")},uLightDir:{value:new D(0,1,0)},uIntensity:{value:1.35}},transparent:!0,blending:is,side:jt,depthWrite:!1}),r=new Ve(new Kn(.95,32,32),s);t.add(r);const a=new L2(new yg({map:qS(),transparent:!0,opacity:0,blending:is,depthWrite:!1}));a.scale.set(4.6,4.6,1),t.add(a);const o=new Ve(new Kn(1.3,16,16),new zs({transparent:!0,opacity:0,depthWrite:!1}));return o.name="core-star",t.add(o),{group:t,hitSphere:o,starMesh:i,coronaMesh:r,flareSprite:a,uniforms:e}}function KS(t){const e=jS(t.id),n=e===1?.86:e===3?.78:e===0?.74:.72,i=128,s=[];for(let E=0;E<i;E++){const b=E/i*Math.PI*2;s.push(new D(Math.cos(b)*t.orbitRadius,0,Math.sin(b)*t.orbitRadius))}const r=new Zt().setFromPoints(s),a=new B2(r,new Sg({color:new fe(t.accentColor),transparent:!0,opacity:.14})),o=new hi,l={uTime:{value:0},uLightDir:{value:new D(-1,.25,0).normalize()}},c=new Et({vertexShader:Uh,fragmentShader:VS,uniforms:{uTime:l.uTime,uLightDir:l.uLightDir,uStyle:{value:e},uAccent:{value:new fe(t.accentColor)},uSecondary:{value:new fe(t.secondaryColor)}}}),h=new Ve(new Kn(n,48,48),c);h.userData={moduleId:t.id},o.add(h);const u=e===0?"#7ca2ff":e===1?"#f6ad55":e===2?"#38bdf8":"#4ade80",f=new Et({vertexShader:Ug,fragmentShader:Ng,uniforms:{uColor:{value:new fe(u)},uLightDir:l.uLightDir,uIntensity:{value:1.05}},transparent:!0,blending:is,side:jt,depthWrite:!1}),p=new Ve(new Kn(n*1.15,36,36),f);o.add(p);let g=null;if(e===0||e===3){const E=new Et({vertexShader:Uh,fragmentShader:HS,uniforms:{uTime:l.uTime,uLightDir:l.uLightDir,uColor:{value:new fe(e===0?"#e0e7ff":"#f8fffc")}},transparent:!0,depthWrite:!1});g=new Ve(new Kn(n*1.032,40,40),E),o.add(g)}let v=null;if(e===0||e===1||e===2){const E=n*(e===1?1.32:1.38),b=n*(e===1?2.25:e===0?1.98:1.82),S=new Et({vertexShader:WS,fragmentShader:XS,uniforms:{uInnerColor:{value:new fe(e===1?"#fde68a":e===0?"#c7d2fe":"#38bdf8")},uOuterColor:{value:new fe(e===1?"#fb7185":e===0?"#818cf8":"#34d399")},uInnerR:{value:E},uOuterR:{value:b},uTime:l.uTime},transparent:!0,side:jn,depthWrite:!1});v=new Ve(new $u(E,b,96),S),v.rotation.x=Math.PI*(e===1?.42:e===2?.34:.48),v.rotation.y=e===2?.35:-.18,o.add(v)}let m=null;if(e===2||e===3){m=new hi;const E=new Ve(new Kn(n*.17,20,20),new Na({color:e===2?"#bae6fd":"#e2e8f0",emissive:e===2?"#0284c7":"#334155",emissiveIntensity:e===2?.55:.18,roughness:.72,metalness:.15}));E.position.set(n*1.95,n*.25,0),m.add(E),o.add(m)}const d=new Ve(new Kn(n*1.38,16,16),new zs({transparent:!0,opacity:0,depthWrite:!1}));return d.userData={moduleId:t.id},o.add(d),{config:t,group:o,hitSphere:d,planetMesh:h,cloudMesh:g,ringMesh:v,moonPivot:m,orbitLine:a,uniforms:l,angle:t.orbitAngle}}const ZS=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,JS=`
  uniform float uTime;
  uniform float uAurora;
  uniform float uFlash;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      v += amp * noise(p);
      p = p * 2.04 + vec2(3.7, 1.9);
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    vec3 deepBottom = vec3(0.008, 0.014, 0.036);
    vec3 deepTop = vec3(0.016, 0.028, 0.068);
    vec3 color = mix(deepBottom, deepTop, smoothstep(0.0, 1.0, uv.y));

    // Curtain 1: Emerald-teal vertical silk streaks
    float curve1 = 0.60 + 0.10 * sin(uv.x * 5.0 + uTime * 0.24) + 0.04 * cos(uv.x * 11.0 - uTime * 0.18);
    float verticalRays1 = fbm(vec2(uv.x * 16.0 + uTime * 0.09, uv.y * 1.4 - uTime * 0.05));
    float heightMask1 = exp(-pow((uv.y - curve1) * 5.4, 2.0)) * smoothstep(0.28, 0.72, uv.y);
    float aurora1 = smoothstep(0.30, 0.84, verticalRays1) * heightMask1;

    // Curtain 2: Sapphire-violet upper veil
    float curve2 = 0.70 + 0.08 * cos(uv.x * 4.1 - uTime * 0.17);
    float verticalRays2 = fbm(vec2(uv.x * 12.0 - uTime * 0.07, uv.y * 1.8 + uTime * 0.04));
    float heightMask2 = exp(-pow((uv.y - curve2) * 5.8, 2.0)) * smoothstep(0.38, 0.85, uv.y);
    float aurora2 = smoothstep(0.34, 0.86, verticalRays2) * heightMask2;

    // Subtle cosmic nebula glow behind central galaxy
    float nebulaDist = length((uv - vec2(0.5, 0.48)) * vec2(1.25, 1.7));
    float nebulaGlow = exp(-nebulaDist * nebulaDist * 3.8) * 0.08;

    vec3 emerald = vec3(0.08, 0.82, 0.65);
    vec3 cyan = vec3(0.16, 0.58, 0.94);
    vec3 violet = vec3(0.42, 0.24, 0.86);

    vec3 aColor = mix(emerald, cyan, smoothstep(0.15, 0.85, uv.x)) * aurora1 * 0.34
      + mix(cyan, violet, smoothstep(0.2, 0.9, uv.x)) * aurora2 * 0.24
      + vec3(0.14, 0.22, 0.48) * nebulaGlow;

    color += aColor * uAurora;
    color += vec3(0.42, 0.72, 1.0) * uFlash * 0.22 * exp(-length(uv - 0.5) * 2.3);

    gl_FragColor = vec4(color, 1.0);
  }
`,QS=`
  attribute vec3 aStarfieldPos;
  attribute vec3 aMiniCenter;
  attribute vec3 aMiniLocal;
  attribute vec3 aBurstDir;
  attribute vec3 aColor;
  attribute vec4 aMeta; // x=role(0..3), y=size, z=twinklePhase, w=riseDelay

  uniform float uTime;
  uniform float uDisperse;
  uniform float uDust;
  uniform float uArms;
  uniform float uOrbits;
  uniform float uAccents;
  uniform float uEggPhase; // 0=idle, 1=burst, 2=mini, 3=vortex, 4=reassemble
  uniform float uEggProgress;
  uniform float uFlash;
  uniform float uPixelRatio;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vSparkle;

  mat2 rot2(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c);
  }

  float smoother(float t) {
    float x = clamp(t, 0.0, 1.0);
    return x * x * x * (x * (x * 6.0 - 15.0) + 10.0);
  }

  vec3 evalBurstPos(vec3 basePos, vec3 burstDir, float phase, float p) {
    float e = smoother(p);
    vec3 pos = basePos + burstDir * (5.8 + 3.2 * sin(phase * 6.2831)) * e;
    pos.xz = rot2(e * 2.15) * pos.xz;
    pos.y += sin(e * 3.14159265) * sin(phase * 6.2831) * 1.35;
    return pos;
  }

  vec3 evalLiveMiniGalaxy(vec3 center, vec3 localOffset, float phase) {
    // Each miniature galaxy spins independently around its own luminous core
    float localR = length(localOffset.xz);
    float localSpin = uTime * (1.85 / (0.35 + localR * 1.1));
    vec3 spun = localOffset;
    spun.xz = rot2(localSpin) * spun.xz;

    // Gentle per-galaxy inclination
    float tiltA = sin(center.x * 1.7 + center.z * 0.9) * 0.58;
    float tiltB = cos(center.y * 1.3 - center.x * 0.8) * 0.42;
    spun.yz = rot2(tiltA) * spun.yz;
    spun.xy = rot2(tiltB) * spun.xy;

    // Grand sweeping drift of the 22 miniature galaxies across the aurora sky
    vec3 driftedCenter = center;
    driftedCenter.xz = rot2(uTime * 0.24) * driftedCenter.xz;
    driftedCenter.y += sin(uTime * 0.95 + center.x * 0.65) * 0.35;
    return driftedCenter + spun;
  }

  vec3 evalVortexPos(vec3 miniPos, float pull) {
    float e = smoother(pull);
    vec3 v = miniPos * mix(1.0, 0.14, e);
    v.xz = rot2(e * 5.6) * v.xz;
    v.y *= mix(1.0, 0.2, e);
    return v;
  }

  void main() {
    float role = aMeta.x;
    float baseSize = aMeta.y;
    float phase = aMeta.z;
    float delay = aMeta.w;

    float roleWeight = uArms;
    if (role > 0.5 && role < 1.5) roleWeight = uOrbits;
    else if (role >= 1.5) roleWeight = uAccents;

    float localReveal = smoothstep(delay * 0.42, delay * 0.42 + 0.55, max(uDust * 0.58, roleWeight));

    // Differential spiral galaxy rotation
    vec3 galaxyPos = position;
    float r = length(galaxyPos.xz);
    float spin = uTime * (0.11 / (1.0 + r * 0.14));
    galaxyPos.xz = rot2(spin) * galaxyPos.xz;

    // Rising luminous stardust wave during genesis
    vec3 riseOrigin = vec3(galaxyPos.x * 1.32, -8.2 + sin(phase * 6.2831) * 2.2, galaxyPos.z * 1.32);
    vec3 formedGalaxy = mix(riseOrigin, galaxyPos, smoothstep(0.0, 1.0, roleWeight));

    // Expanded 3D starfield nebula with gentle breathing drift
    vec3 starPos = aStarfieldPos;
    starPos.x += sin(uTime * 0.28 + phase * 6.2831) * 0.42;
    starPos.y += cos(uTime * 0.24 + phase * 8.1) * 0.42;

    float morphCurve = smoothstep(0.0, 1.0, uDisperse);
    vec3 basePos = mix(formedGalaxy, starPos, morphCurve);
    float transitionSwirl = sin(morphCurve * 3.14159265) * 1.35;
    basePos.xz = rot2(transitionSwirl * (0.35 + 0.65 * fract(phase))) * basePos.xz;

    vec3 finalPos = basePos;
    vec3 outColor = aColor;

    if (uEggPhase > 0.5) {
      float p = uEggProgress;
      vec3 burstEnd = evalBurstPos(basePos, aBurstDir, phase, 1.0);
      vec3 liveMini = evalLiveMiniGalaxy(aMiniCenter, aMiniLocal, phase);

      // Warm golden core + crisp silver-cyan spiral arms for each miniature galaxy
      float miniCore = exp(-length(aMiniLocal.xz) * 2.4);
      vec3 miniColor = mix(
        mix(vec3(0.76, 0.90, 1.0), aColor, 0.35),
        vec3(1.0, 0.90, 0.64),
        miniCore * 0.85
      );

      if (uEggPhase < 1.5) {
        // Phase 1: Seamless burst from exact basePos -> burstEnd
        finalPos = evalBurstPos(basePos, aBurstDir, phase, p);
        outColor = mix(aColor, vec3(0.80, 0.94, 1.0), smoother(p) * 0.72);
      } else if (uEggPhase < 2.5) {
        // Phase 2: Seamless settle from exact burstEnd -> 22 spinning miniature spiral galaxies
        float settle = smoother(p / 0.36);
        finalPos = mix(burstEnd, liveMini, settle);
        vec3 burstCol = mix(aColor, vec3(0.80, 0.94, 1.0), 0.72);
        outColor = mix(burstCol, miniColor, settle);
      } else if (uEggPhase < 3.5) {
        // Phase 3: Seamless pull from exact liveMini -> swirling central vortex
        finalPos = evalVortexPos(liveMini, p);
        outColor = mix(miniColor, vec3(0.95, 0.93, 0.80), smoother(p) * 0.62);
      } else {
        // Phase 4: C1-continuous silky unwind from exact vortexEnd -> exact basePos (zero hard cut!)
        vec3 vortexEnd = evalVortexPos(liveMini, 1.0);
        float unwind = smoother(p);
        finalPos = mix(vortexEnd, basePos, unwind);
        // Gentle decaying spiral flare that is strictly 0 at both p=0 and p=1
        float residualSwirl = sin(p * 3.14159265) * (1.0 - p) * 1.55;
        finalPos.xz = rot2(residualSwirl) * finalPos.xz;
        vec3 vortexCol = mix(miniColor, vec3(0.95, 0.93, 0.80), 0.62);
        outColor = mix(vortexCol, aColor, unwind);
      }
    }

    vec4 mvPosition = modelViewMatrix * vec4(finalPos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float twinkle = 0.52 + 0.48 * sin(uTime * (2.2 + role * 0.7) + phase * 6.2831);
    float glitter = pow(max(0.0, sin(uTime * 3.8 + phase * 19.3)), 12.0);
    float sizeBoost = 1.0 + glitter * 0.65 + uFlash * 0.45;

    gl_PointSize = clamp((baseSize * sizeBoost * uPixelRatio * 38.0) / max(1.0, -mvPosition.z), 1.1, 20.0);

    // Attenuate dense core overlap gently so the galaxy center never washes out (relax during mini-galaxies so mini cores glow crisply)
    float radialAtten = mix(0.48, 1.0, smoothstep(0.4, 4.2, r));
    if (uEggPhase > 1.5 && uEggPhase < 3.5) {
      radialAtten = mix(radialAtten, 0.92, 0.85);
    } else if (uEggPhase >= 3.5) {
      radialAtten = mix(0.92, radialAtten, smoother(uEggProgress));
    }

    vColor = outColor * (0.76 + glitter * 0.52) * radialAtten + vec3(0.22, 0.28, 0.38) * uFlash;
    vAlpha = localReveal * twinkle * mix(0.56, 0.48, morphCurve);
    vSparkle = glitter;
  }
`,eE=`
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSparkle;

  void main() {
    vec2 p = gl_PointCoord - vec2(0.5);
    float d = length(p);
    if (d > 0.5) discard;

    float core = exp(-d * d * 36.0);
    float halo = smoothstep(0.5, 0.0, d) * 0.32;
    float crossFlare = exp(-abs(p.x) * 30.0) * exp(-abs(p.y) * 7.0)
      + exp(-abs(p.y) * 30.0) * exp(-abs(p.x) * 7.0);
    float starShape = core + halo + crossFlare * (0.18 + vSparkle * 0.42);

    gl_FragColor = vec4(vColor * (0.92 + core * 0.42), starShape * vAlpha);
  }
`;function tE(t){switch(t){case"burst":return 1;case"mini-galaxies":return 2;case"vortex":return 3;case"reassemble":return 4;default:return 0}}class Fp{static isWebGLAvailable(){if(typeof document>"u")return!1;try{const e=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(e.getContext("webgl2")||e.getContext("webgl")))}catch{return!1}}container;callbacks;renderer;composer;bloomPass;pmremGenerator;envRT;scene;camera;cosmosRoot=new hi;polaroidGroup=new hi;auroraMaterial;particleMaterial;bgStarsMaterial;centralStar;crystalMesh;crystalSeeds=[];dummy=new Ft;planets=[];polaroids=[];objectUrls=[];raycaster=new q2;pointerNdc=new Te;tempVec=new D;tempPos=new D;elapsed=0;targetYaw=0;targetPitch=.27;currentYaw=0;currentPitch=.27;targetDistance=16.4;currentDistance=16.4;isDragging=!1;pointerDownPos={x:0,y:0};lastPointerPos={x:0,y:0};hasInteracted=!1;hoveredCardId=null;lastDisperse=0;onPointerDownBound;onPointerMoveBound;onPointerUpBound;onWheelBound;onResizeBound;constructor(e,n,i,s){this.container=e,this.callbacks=s;const r=e.clientWidth||window.innerWidth,a=Math.max(1,e.clientHeight||window.innerHeight);this.renderer=new PS({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(r,a),this.renderer.outputColorSpace=fn,this.renderer.toneMapping=Uu,this.renderer.toneMappingExposure=.84,this.renderer.domElement.className="universe-canvas",e.appendChild(this.renderer.domElement),this.scene=new xg,this.scene.background=new fe("#02040a"),this.scene.fog=new Xu("#02040a",.0085),this.pmremGenerator=new Dh(this.renderer),this.envRT=this.pmremGenerator.fromScene(new LS,.04),this.scene.environment=this.envRT.texture,this.camera=new Mn(46,r/a,.1,160),this.camera.position.set(0,4.8,this.currentDistance),this.composer=new OS(this.renderer),this.composer.addPass(new zS(this.scene,this.camera)),this.bloomPass=new Vr(new Te(r,a),.24,.36,.86),this.composer.addPass(this.bloomPass),this.composer.addPass(new kS),this.scene.add(new W2("#8fb8ff",.36));const o=new Ag("#ffe8b8",2.2,40);this.scene.add(o);const l=new op("#ffd68a",.82);l.position.set(18,22,16),this.scene.add(l);const c=new op("#5aa8ff",.62);c.position.set(-20,12,-18),this.scene.add(c),this.auroraMaterial=new Et({vertexShader:ZS,fragmentShader:JS,uniforms:{uTime:{value:0},uAurora:{value:0},uFlash:{value:0}},side:jt,depthWrite:!1});const h=new Ve(new Kn(96,36,24),this.auroraMaterial);this.scene.add(h);const u=this.createBackgroundStars();this.bgStarsMaterial=u.material,this.scene.add(u),this.cosmosRoot.rotation.x=.24,this.cosmosRoot.rotation.z=-.085,this.scene.add(this.cosmosRoot);const{points:f,material:p}=this.createMainParticleSystem(24e3);this.particleMaterial=p,this.cosmosRoot.add(f),this.crystalMesh=this.createMetallicCrystalDust(1200),this.cosmosRoot.add(this.crystalMesh),this.centralStar=$S(),this.cosmosRoot.add(this.centralStar.group);for(const v of n){const m=KS(v);this.cosmosRoot.add(m.orbitLine),this.cosmosRoot.add(m.group),this.planets.push(m)}this.scene.add(this.polaroidGroup);for(const v of i)this.appendPolaroidCard(v);this.layoutPolaroids(),this.onPointerDownBound=this.handlePointerDown.bind(this),this.onPointerMoveBound=this.handlePointerMove.bind(this),this.onPointerUpBound=this.handlePointerUp.bind(this),this.onWheelBound=this.handleWheel.bind(this),this.onResizeBound=this.resize.bind(this);const g=this.renderer.domElement;g.addEventListener("pointerdown",this.onPointerDownBound),window.addEventListener("pointermove",this.onPointerMoveBound),window.addEventListener("pointerup",this.onPointerUpBound),g.addEventListener("wheel",this.onWheelBound,{passive:!1}),window.addEventListener("resize",this.onResizeBound)}createBackgroundStars(){const n=new Float32Array(6600),i=new Float32Array(2200*3),s=[new fe("#e0eeff"),new fe("#fef3c7"),new fe("#bae6fd"),new fe("#e9d5ff")];for(let o=0;o<2200;o++){const l=30+Math.random()*52,c=Math.random()*Math.PI*2,h=Math.acos(2*Math.random()-1);n[o*3]=l*Math.sin(h)*Math.cos(c),n[o*3+1]=l*Math.cos(h),n[o*3+2]=l*Math.sin(h)*Math.sin(c);const u=s[o%s.length];i[o*3]=u.r,i[o*3+1]=u.g,i[o*3+2]=u.b}const r=new Zt;r.setAttribute("position",new Rt(n,3)),r.setAttribute("color",new Rt(i,3));const a=new Eg({size:.15,vertexColors:!0,transparent:!0,opacity:0,blending:is,depthWrite:!1});return new np(r,a)}createMetallicCrystalDust(e){const n=new ju(.065,0),i=new Na({color:"#ffffff",metalness:.92,roughness:.14,emissive:"#3d2f10",emissiveIntensity:.45}),s=new U2(n,i,e),r=new fe("#ffd966"),a=new fe("#d8ecff"),o=new fe("#7dd3fc"),l=new fe("#fda4af"),c=new fe;for(let h=0;h<e;h++){const u=h%4,f=1.1+Math.pow(Math.random(),.85)*9.8,p=u/4*Math.PI*2+f*.62+(Math.random()-.5)*.45,g=(Math.random()-.5)*(.9*Math.exp(-f*.18)+.18),v=new D(Math.cos(p)*f,g,Math.sin(p)*f),m=6.5+Math.random()*14.5,d=Math.random()*Math.PI*2,E=Math.acos(2*Math.random()-1),b=new D(m*Math.sin(E)*Math.cos(d),m*Math.cos(E)*.72,m*Math.sin(E)*Math.sin(d));this.crystalSeeds.push({galaxyPos:v,starfieldPos:b,spinSpeed:new D((Math.random()-.5)*2.2,(Math.random()-.5)*2.2,(Math.random()-.5)*2.2),baseScale:.55+Math.random()*1.1,phase:Math.random()*Math.PI*2});const S=Math.random();S<.52?c.copy(r):S<.78?c.copy(a):S<.91?c.copy(o):c.copy(l),s.setColorAt(h,c),this.dummy.position.copy(v),this.dummy.scale.setScalar(.001),this.dummy.updateMatrix(),s.setMatrixAt(h,this.dummy.matrix)}return s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),s}createMainParticleSystem(e){const n=new Float32Array(e*3),i=new Float32Array(e*3),s=new Float32Array(e*3),r=new Float32Array(e*3),a=new Float32Array(e*3),o=new Float32Array(e*3),l=new Float32Array(e*4),c=22,h=[];for(let R=0;R<c;R++){const C=(R+.5)/c,A=R*2.3999632,w=2.8+Math.sqrt(C)*8.2,x=(C-.5)*6.6+Math.sin(A*1.4)*1.15;h.push(new D(Math.cos(A)*w,x,Math.sin(A)*w))}const u=new fe("#f8fbff"),f=new fe("#b8d6ff"),p=new fe("#fff0b3"),g=new fe("#f59e0b"),v=new fe("#38bdf8"),m=new fe("#fb7185"),d=new fe,E=4;for(let R=0;R<e;R++){const C=Math.random();let A=0;C<.55?A=0:C<.8?A=1:C<.91?A=2:A=3;const w=R%E,x=Math.pow(Math.random(),.82)*11.2+.32,_=x*.64,P=w/E*Math.PI*2,z=.28+x*.13,N=(Math.random()-.5)*z*1.6,B=(Math.random()-.5)*z*1.6,X=(Math.random()-.5)*(1.45*Math.exp(-x*.24)+.16);let H=Math.cos(P+_)*x+N,j=Math.sin(P+_)*x+B,V=X;if(A===1){const Ge=1.2+R%5*2+(Math.random()-.5)*.55,L=Math.random()*Math.PI*2;H=Math.cos(L)*Ge,j=Math.sin(L)*Ge,V=(Math.random()-.5)*.36}n[R*3]=H,n[R*3+1]=V,n[R*3+2]=j;const te=6.2+Math.random()*16,ce=Math.random()*Math.PI*2,ye=Math.acos(2*Math.random()-1);i[R*3]=te*Math.sin(ye)*Math.cos(ce),i[R*3+1]=te*Math.cos(ye)*.68,i[R*3+2]=te*Math.sin(ye)*Math.sin(ce);const Be=R%c,tt=h[Be],Y=.85+Be%4*.22,ee=Math.pow(Math.random(),.78)*1.38*Y,ie=R%2*Math.PI+ee*3.45+(Math.random()-.5)*(.28+ee*.24),Pe=Math.cos(ie)*ee,je=Math.sin(ie)*ee,Le=(Math.random()-.5)*(.16*Math.exp(-ee*1.4)+.03);s[R*3]=tt.x,s[R*3+1]=tt.y,s[R*3+2]=tt.z,r[R*3]=Pe,r[R*3+1]=Le,r[R*3+2]=je;const pt=new D(H,V+(Math.random()-.5)*2.6,j).normalize();a[R*3]=pt.x,a[R*3+1]=pt.y,a[R*3+2]=pt.z;let ct=.72+Math.random()*1.15;A===0?d.copy(u).lerp(f,Math.random()):A===1?(d.copy(p).lerp(g,Math.random()*.62),ct=.9+Math.random()*1.25):A===2?(d.copy(v),ct=1.25+Math.random()*1.45):(d.copy(m),ct=1.2+Math.random()*1.35),o[R*3]=d.r,o[R*3+1]=d.g,o[R*3+2]=d.b,l[R*4]=A,l[R*4+1]=ct,l[R*4+2]=Math.random(),l[R*4+3]=Math.min(1,x/11.4)}const b=new Zt;b.setAttribute("position",new Rt(n,3)),b.setAttribute("aStarfieldPos",new Rt(i,3)),b.setAttribute("aMiniCenter",new Rt(s,3)),b.setAttribute("aMiniLocal",new Rt(r,3)),b.setAttribute("aBurstDir",new Rt(a,3)),b.setAttribute("aColor",new Rt(o,3)),b.setAttribute("aMeta",new Rt(l,4));const S=new Et({vertexShader:QS,fragmentShader:eE,uniforms:{uTime:{value:0},uDisperse:{value:0},uDust:{value:0},uArms:{value:0},uOrbits:{value:0},uAccents:{value:0},uEggPhase:{value:0},uEggProgress:{value:0},uFlash:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},transparent:!0,blending:is,depthWrite:!1});return{points:new np(b,S),material:S}}appendPolaroidCard(e){const n=cd({title:e.title,subtitle:e.subtitle,badge:e.badge,accentColor:e.accentColor,image:null}),i=new bg(n);i.colorSpace=fn,i.needsUpdate=!0;const s=new Na({color:"#e8c468",metalness:.92,roughness:.16,emissive:"#3b2b0a",emissiveIntensity:.35,transparent:!0,opacity:0}),r=new Ve(new Gs(2.14,2.58,.07),s);r.userData={cardId:e.id};const a=new zs({map:i,transparent:!0,opacity:0,side:jn}),o=new Ve(new qa(2.02,2.45),a);o.position.z=.042,o.userData={cardId:e.id};const l=new hi;l.add(r,o),this.polaroidGroup.add(l);const c={item:e,group:l,photoMesh:o,frameMesh:r,photoMat:a,frameMat:s,texture:i,basePos:new D,baseRotZ:(Math.random()-.5)*.16,bobPhase:Math.random()*Math.PI*2};this.polaroids.push(c);const h=new Image;return h.crossOrigin="anonymous",h.onload=()=>{const u=cd({title:e.title,subtitle:e.subtitle,badge:e.badge,accentColor:e.accentColor,image:h});c.texture.image=u,c.texture.needsUpdate=!0},h.src=e.coverUrl,c}layoutPolaroids(){const e=this.polaroids.length;if(e!==0)for(let n=0;n<e;n++){const i=this.polaroids[n],s=n/e*Math.PI*2-Math.PI*.35,r=6.6+n%2*1.65,a=(n%3-1)*1.85+Math.sin(n*1.7)*.4;i.basePos.set(Math.cos(s)*r,a,Math.sin(s)*r)}}async addUploadedPhoto(e){const n=URL.createObjectURL(e);this.objectUrls.push(n);const i=e.name.replace(/\.[^.]+$/,"")||"自定义照片",s={id:`upload-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,title:i,subtitle:"本地临时挂入星河",badge:"本地预览",accentColor:"#38bdf8",coverUrl:n,summary:"该照片仅在当前浏览器会话中悬浮展示，刷新页面后不会上传至任何服务器。",isUploaded:!0};return this.appendPolaroidCard(s),this.layoutPolaroids(),s}update(e,n){if(n.paused)return[];const i=Math.min(.05,Math.max(0,e));this.elapsed+=i;const{genesis:s,easterEgg:r,gesture:a}=n;this.lastDisperse=a.disperse;const o=1-Math.exp(-6.5*i);this.currentYaw+=(this.targetYaw+a.rotY-this.currentYaw)*o,this.currentPitch+=(this.targetPitch+a.rotX-this.currentPitch)*o,this.currentDistance+=(this.targetDistance-this.currentDistance)*o;const l=Math.max(-.52,Math.min(.95,this.currentPitch)),c=Math.sin(this.currentYaw)*Math.cos(l)*this.currentDistance,h=Math.sin(l)*this.currentDistance,u=Math.cos(this.currentYaw)*Math.cos(l)*this.currentDistance;this.camera.position.set(c,h,u),this.camera.lookAt(0,0,0),this.auroraMaterial.uniforms.uTime.value=this.elapsed,this.auroraMaterial.uniforms.uAurora.value=s.weights.aurora,this.auroraMaterial.uniforms.uFlash.value=r.flash,this.bgStarsMaterial.opacity=s.weights.stars*.88;const f=this.particleMaterial.uniforms;f.uTime.value=this.elapsed,f.uDisperse.value=a.disperse,f.uDust.value=s.weights.dust,f.uArms.value=s.weights.arms,f.uOrbits.value=s.weights.orbits,f.uAccents.value=s.weights.accents,f.uEggPhase.value=tE(r.phase),f.uEggProgress.value=r.phaseProgress,f.uFlash.value=r.flash;const p=r.sceneFade,g=s.weights.orbits*p,v=Pf.smoothstep(a.disperse,0,1),m=Math.cos(this.elapsed*.08),d=Math.sin(this.elapsed*.08);for(let x=0;x<this.crystalSeeds.length;x++){const _=this.crystalSeeds[x],P=_.galaxyPos.x*m-_.galaxyPos.z*d,z=_.galaxyPos.x*d+_.galaxyPos.z*m;this.tempPos.set(P,_.galaxyPos.y,z).lerp(_.starfieldPos,v),this.dummy.position.copy(this.tempPos),this.dummy.rotation.set(this.elapsed*_.spinSpeed.x+_.phase,this.elapsed*_.spinSpeed.y+_.phase,this.elapsed*_.spinSpeed.z);const N=.72+.35*Math.sin(this.elapsed*3.1+_.phase);this.dummy.scale.setScalar(Math.max(1e-4,_.baseScale*N*g)),this.dummy.updateMatrix(),this.crystalMesh.setMatrixAt(x,this.dummy.matrix)}this.crystalMesh.instanceMatrix.needsUpdate=!0;const E=s.weights.core*(.24+.76*p),b=1+Math.sin(this.elapsed*2.8)*.06+r.flash*.55;this.centralStar.uniforms.uTime.value=this.elapsed,this.centralStar.uniforms.uReveal.value=E,this.centralStar.uniforms.uFlash.value=r.flash,this.centralStar.group.visible=E>.02,this.centralStar.starMesh.rotation.y=this.elapsed*.18,this.centralStar.starMesh.scale.setScalar(Math.max(.01,E*b)),this.centralStar.coronaMesh.scale.setScalar(Math.max(.01,E*b*1.05)),this.centralStar.flareSprite.material.opacity=E*.56,this.centralStar.flareSprite.scale.setScalar(3.6*b*Math.max(.01,E));const S=this.renderer.domElement.clientWidth||window.innerWidth,R=this.renderer.domElement.clientHeight||window.innerHeight,C=s.weights.planets*p,A=[];for(let x=0;x<this.planets.length;x++){const _=this.planets[x];_.angle+=_.config.orbitSpeed*i;const P=_.config.orbitRadius*(1+a.disperse*.28),z=Math.cos(_.angle)*P,B=(x%2===0?.42:-.42)+Math.sin(this.elapsed*.85+_.config.orbitAngle)*.22,X=Math.sin(_.angle)*P;_.group.position.set(z,B,X),_.group.scale.setScalar(Math.max(.001,C*(1-a.disperse*.18))),_.group.visible=C>.02,_.planetMesh.rotation.y=this.elapsed*(.16+_.config.orbitSpeed*1.1),_.cloudMesh&&(_.cloudMesh.rotation.y=this.elapsed*.24),_.moonPivot&&(_.moonPivot.rotation.y=this.elapsed*.55),_.uniforms.uTime.value=this.elapsed,_.group.getWorldPosition(this.tempVec),_.uniforms.uLightDir.value.copy(this.tempVec).negate().normalize();const H=.14*C*Math.max(0,1-a.disperse*2.4);_.orbitLine.material.opacity=H,_.orbitLine.visible=H>.006,this.tempVec.project(this.camera);const j=C>.35&&this.tempVec.z>=-1&&this.tempVec.z<=1&&Math.abs(this.tempVec.x)<=1.04&&Math.abs(this.tempVec.y)<=1.04;A.push({module:_.config,x:(this.tempVec.x*.5+.5)*S,y:(-this.tempVec.y*.5+.5)*R,visible:j,scale:1-a.disperse*.16})}const w=Pf.smoothstep(a.disperse,.26,.82)*s.weights.planets*p;this.polaroidGroup.rotation.y=this.elapsed*.055;for(const x of this.polaroids){const P=this.hoveredCardId===x.item.id?1.13:1,z=Math.max(.001,w*P);x.group.visible=w>.03,x.photoMat.opacity=Math.min(.98,w*1.05),x.frameMat.opacity=Math.min(.96,w*1.05),x.group.scale.setScalar(z),x.group.position.set(x.basePos.x,x.basePos.y+Math.sin(this.elapsed*1.15+x.bobPhase)*.24,x.basePos.z),x.group.lookAt(this.camera.position),x.group.rotateZ(x.baseRotZ)}return this.bloomPass.strength=.24+r.flash*.42,this.composer.render(),A}pickCardForCursor(e,n){if(this.polaroids.length===0||this.lastDisperse<.35)return null;const i=e*2-1,s=-(n*2-1);let r=null,a=Number.POSITIVE_INFINITY;for(const o of this.polaroids){if(!o.group.visible||(o.group.getWorldPosition(this.tempVec),this.tempVec.project(this.camera),this.tempVec.z<-1||this.tempVec.z>1))continue;const c=(this.tempVec.x-i)*(this.tempVec.x-i)+(this.tempVec.y-s)*(this.tempVec.y-s)+this.tempVec.z*.08;c<a&&(a=c,r=o.item)}return r??this.polaroids[0]?.item??null}getCoreStarScreenPos(){const e=this.renderer.domElement.clientWidth||window.innerWidth,n=this.renderer.domElement.clientHeight||window.innerHeight;return this.centralStar.group.getWorldPosition(this.tempVec),this.tempVec.project(this.camera),{x:(this.tempVec.x*.5+.5)*e,y:(-this.tempVec.y*.5+.5)*n,visible:this.tempVec.z>=-1&&this.tempVec.z<=1}}resize(){const e=this.container.clientWidth||window.innerWidth,n=Math.max(1,this.container.clientHeight||window.innerHeight);this.camera.aspect=e/n,this.camera.updateProjectionMatrix();const i=Math.min(window.devicePixelRatio||1,2);this.renderer.setPixelRatio(i),this.renderer.setSize(e,n),this.composer.setSize(e,n),this.bloomPass.setSize(e,n),this.particleMaterial.uniforms.uPixelRatio.value=i}updatePointerNdc(e){const n=this.renderer.domElement.getBoundingClientRect();this.pointerNdc.x=(e.clientX-n.left)/Math.max(1,n.width)*2-1,this.pointerNdc.y=-((e.clientY-n.top)/Math.max(1,n.height))*2+1}handlePointerDown(e){this.isDragging=!0,this.pointerDownPos={x:e.clientX,y:e.clientY},this.lastPointerPos={x:e.clientX,y:e.clientY},this.hasInteracted||(this.hasInteracted=!0,this.callbacks.onFirstInteraction())}handlePointerMove(e){if(this.isDragging){const a=e.clientX-this.lastPointerPos.x,o=e.clientY-this.lastPointerPos.y;this.lastPointerPos={x:e.clientX,y:e.clientY},this.targetYaw-=a*.0055,this.targetPitch=Math.max(-.48,Math.min(.88,this.targetPitch+o*.0045));return}this.updatePointerNdc(e),this.raycaster.setFromCamera(this.pointerNdc,this.camera);const n=this.polaroids.filter(a=>a.group.visible).flatMap(a=>[a.photoMesh,a.frameMesh]),i=this.raycaster.intersectObjects(n,!1);if(i.length>0){this.hoveredCardId=String(i[0].object.userData.cardId??""),this.renderer.domElement.style.cursor="pointer";return}this.hoveredCardId=null;const s=[this.centralStar.hitSphere,...this.planets.filter(a=>a.group.visible).map(a=>a.hitSphere)],r=this.raycaster.intersectObjects(s,!1);this.renderer.domElement.style.cursor=r.length>0?"pointer":"grab"}handlePointerUp(e){if(!this.isDragging||(this.isDragging=!1,Math.hypot(e.clientX-this.pointerDownPos.x,e.clientY-this.pointerDownPos.y)>7))return;if(this.updatePointerNdc(e),this.raycaster.setFromCamera(this.pointerNdc,this.camera),this.lastDisperse>.3){const a=this.polaroids.filter(l=>l.group.visible).flatMap(l=>[l.photoMesh,l.frameMesh]),o=this.raycaster.intersectObjects(a,!1);if(o.length>0){const l=String(o[0].object.userData.cardId??""),c=this.polaroids.find(h=>h.item.id===l);if(c){this.callbacks.onPreviewCard(c.item);return}}}const i=this.planets.filter(a=>a.group.visible).map(a=>a.hitSphere),s=this.raycaster.intersectObjects(i,!1);if(s.length>0){const a=s[0].object.userData.moduleId;if(a){this.callbacks.onSelectModule(a);return}}this.raycaster.intersectObject(this.centralStar.hitSphere,!1).length>0&&this.callbacks.onClickCoreStar()}handleWheel(e){e.preventDefault(),this.targetDistance=Math.max(9.2,Math.min(27,this.targetDistance+e.deltaY*.01))}dispose(){const e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDownBound),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerup",this.onPointerUpBound),e.removeEventListener("wheel",this.onWheelBound),window.removeEventListener("resize",this.onResizeBound);for(const n of this.objectUrls)URL.revokeObjectURL(n);this.envRT.dispose(),this.pmremGenerator.dispose(),this.composer.dispose(),this.renderer.dispose(),e.parentNode&&e.parentNode.removeChild(e)}}class nE{root;config;callbacks;open=!1;activeTag="全部";lightboxEl=null;constructor(e,n,i){this.root=e,this.config=n,this.callbacks=i,this.root.className="module-overlay"}isOpen(){return this.open}hasLightboxOpen(){return this.lightboxEl!==null}closeLightbox(){this.lightboxEl&&(this.lightboxEl.remove(),this.lightboxEl=null)}hide(){this.closeLightbox(),this.open=!1,this.root.classList.remove("is-open"),this.root.innerHTML=""}renderModule(e){const n=wa(e);if(!n){this.hide();return}this.closeLightbox(),this.open=!0,this.activeTag="全部",this.root.dataset.theme=n.theme,this.root.classList.add("is-open"),this.root.scrollTop=0,this.paintModuleGallery(n)}paintModuleGallery(e){this.root.innerHTML="",this.root.appendChild(this.buildNavBar(e.id));const n=document.createElement("main");n.className="module-container";const i=document.createElement("section");i.className="module-hero";const s=document.createElement("span");s.className="module-en-label",s.textContent=e.enName;const r=document.createElement("h1");r.textContent=`${e.name} · ${e.tagline}`;const a=document.createElement("p");a.textContent=e.description,i.append(s,r,a),n.appendChild(i);const o=hd(e.id),l=Array.from(new Set(o.flatMap(u=>u.tags)));if(l.length>1){const u=document.createElement("div");u.className="tag-filter-bar";for(const f of["全部",...l]){const p=document.createElement("button");p.type="button",p.className=`tag-filter-btn${this.activeTag===f?" is-active":""}`,p.textContent=f,p.addEventListener("click",()=>{this.activeTag=f,this.paintModuleGallery(e)}),u.appendChild(p)}n.appendChild(u)}const c=this.activeTag==="全部"?o:o.filter(u=>u.tags.includes(this.activeTag)),h=document.createElement("section");h.className="works-grid",c.forEach((u,f)=>{const p=document.createElement("button");p.type="button",p.className="work-card",p.addEventListener("click",()=>this.callbacks.onSelectWork(e.id,u.id));const g=document.createElement("div");g.className="work-card-media";const v=document.createElement("img");if(v.src=bc(u),v.alt=u.title,v.loading="lazy",g.appendChild(v),u.duration){const A=document.createElement("span");A.className="work-duration-chip",A.textContent=`▶ ${u.duration}`,g.appendChild(A)}const m=document.createElement("div");m.className="work-card-body";const d=document.createElement("div");d.className="work-card-meta";const E=document.createElement("span");E.textContent=`SELECTED WORK 0${f+1}`;const b=document.createElement("span");b.textContent=u.year,d.append(E,b);const S=document.createElement("h3");S.textContent=u.title;const R=document.createElement("p");R.textContent=u.summary;const C=document.createElement("div");C.className="work-tags";for(const A of u.tags){const w=document.createElement("span");w.className="work-tag",w.textContent=A,C.appendChild(w)}m.append(d,S,R,C),p.append(g,m),h.appendChild(p)}),n.appendChild(h),n.appendChild(this.buildFooter()),this.root.appendChild(n)}renderWork(e,n){const i=wa(e),s=Bp(n);if(!i||!s||s.moduleId!==i.id){i?this.renderModule(i.id):this.hide();return}this.closeLightbox(),this.open=!0,this.root.dataset.theme=i.theme,this.root.classList.add("is-open"),this.root.scrollTop=0,this.root.innerHTML="",this.root.appendChild(this.buildNavBar(i.id));const r=document.createElement("main");r.className="module-container";const a=document.createElement("div");a.className="detail-breadcrumb";const o=document.createElement("button");o.type="button",o.textContent=`← 返回 ${i.name}`,o.addEventListener("click",()=>this.callbacks.onSelectModule(i.id));const l=document.createElement("span");l.textContent="/";const c=document.createElement("span");c.textContent=s.title,a.append(o,l,c),r.appendChild(a);const h=document.createElement("header");h.className="detail-header";const u=document.createElement("h1");u.textContent=s.title;const f=document.createElement("p");f.className="detail-subtitle",f.textContent=s.subtitle;const p=document.createElement("div");p.className="detail-meta-strip";const g=[["年份",s.year],["负责角色",s.role],["工具 / 技术",s.tools.join(" · ")],["分类模块",i.name]];for(const[w,x]of g){const _=document.createElement("div");_.className="detail-meta-item";const P=document.createElement("span");P.textContent=w;const z=document.createElement("strong");z.textContent=x,_.append(P,z),p.appendChild(_)}if(h.append(u,f,p),r.appendChild(h),s.liveUrl||s.repoUrl){const w=document.createElement("div");if(w.className="detail-action-row",s.liveUrl){const x=document.createElement("a");x.className="detail-action-link",x.href=s.liveUrl,x.textContent="在线体验 ↗",s.liveUrl.startsWith("http")&&(x.target="_blank",x.rel="noopener noreferrer"),w.appendChild(x)}if(s.repoUrl){const x=document.createElement("a");x.className="detail-action-link is-secondary",x.href=s.repoUrl,x.textContent="查看源码 ↗",x.target="_blank",x.rel="noopener noreferrer",w.appendChild(x)}r.appendChild(w)}const v=document.createElement("div");v.className="detail-hero-media";const m=bc(s);if(s.videoUrl){const w=document.createElement("video");w.src=s.videoUrl,w.poster=m,w.controls=!0,w.playsInline=!0,w.preload="metadata",v.appendChild(w)}else{const w=document.createElement("img");w.src=m,w.alt=s.title,w.style.cursor="zoom-in",w.addEventListener("click",()=>this.openLightbox(m,s.title)),v.appendChild(w)}r.appendChild(v);const d=i.id==="strategy"||s.sections.length>=3,E=document.createElement("div");E.className=`detail-body-layout${d?" has-toc":""}`;const b=[],S=[];if(d){const w=document.createElement("aside");w.className="detail-toc";const x=document.createElement("p");x.className="detail-toc-title",x.textContent="内容目录";const _=document.createElement("ul");s.sections.forEach((P,z)=>{const N=document.createElement("li"),B=document.createElement("button");B.type="button",B.className=z===0?"is-active":"",B.textContent=`${String(z+1).padStart(2,"0")} · ${P.heading}`,B.addEventListener("click",()=>{b[z]?.scrollIntoView({behavior:"smooth",block:"start"}),S.forEach((X,H)=>X.classList.toggle("is-active",H===z))}),S.push(B),N.appendChild(B),_.appendChild(N)}),w.append(x,_),E.appendChild(w)}const R=document.createElement("div");if(R.className="detail-sections",s.sections.forEach((w,x)=>{const _=document.createElement("article");_.className="detail-section-card",_.id=`work-section-${x}`;const P=document.createElement("h2");P.textContent=w.heading;const z=document.createElement("p");if(z.textContent=w.body,_.append(P,z),w.bullets&&w.bullets.length>0){const N=document.createElement("ul");for(const B of w.bullets){const X=document.createElement("li");X.textContent=B,N.appendChild(X)}_.appendChild(N)}if(w.image){const N=document.createElement("img");N.src=w.image,N.alt=w.caption??w.heading,N.style.width="100%",N.style.borderRadius="12px",N.style.marginTop="16px",N.style.cursor="zoom-in",N.addEventListener("click",()=>this.openLightbox(w.image,w.heading)),_.appendChild(N)}b.push(_),R.appendChild(_)}),E.appendChild(R),r.appendChild(E),s.gallery&&s.gallery.length>0){const w=document.createElement("section");w.className="works-grid",w.style.marginTop="28px";for(const x of s.gallery){const _=document.createElement("button");_.type="button",_.className="work-card";const P=document.createElement("img");P.src=x,P.alt=s.title,P.style.width="100%",P.style.display="block",_.appendChild(P),_.addEventListener("click",()=>this.openLightbox(x,s.title)),w.appendChild(_)}r.appendChild(w)}const C=hd(i.id),A=C.findIndex(w=>w.id===s.id);if(C.length>1&&A>=0){const w=document.createElement("nav");w.className="detail-prev-next";const x=C[(A-1+C.length)%C.length],_=C[(A+1)%C.length];w.append(this.buildPrevNextBtn("← 上一个作品",x,i.id),this.buildPrevNextBtn("下一个作品 →",_,i.id)),r.appendChild(w)}r.appendChild(this.buildFooter()),this.root.appendChild(r)}buildPrevNextBtn(e,n,i){const s=document.createElement("button");s.type="button",s.className="detail-nav-card";const r=document.createElement("span");r.textContent=e;const a=document.createElement("strong");return a.textContent=n.title,s.append(r,a),s.addEventListener("click",()=>this.callbacks.onSelectWork(i,n.id)),s}buildNavBar(e){const n=document.createElement("header");n.className="module-nav";const i=document.createElement("button");i.type="button",i.className="module-back-btn",i.textContent="← 返回粒子宇宙",i.addEventListener("click",()=>this.callbacks.onBackToUniverse());const s=document.createElement("nav");s.className="module-tabs";for(const r of this.config.modules){const a=document.createElement("button");a.type="button",a.className=`module-tab${r.id===e?" is-active":""}`,a.textContent=r.name,a.addEventListener("click",()=>this.callbacks.onSelectModule(r.id)),s.appendChild(a)}return n.append(i,s),n}buildFooter(){const e=document.createElement("footer");e.className="module-footer";const n=document.createElement("span");n.textContent=`${this.config.ownerName} · 占位数据可在 src/data/portfolio.ts 一键替换`;const i=document.createElement("div");i.style.display="flex",i.style.gap="14px";for(const s of this.config.contactLinks){const r=document.createElement("a");r.href=s.href,r.textContent=s.label,s.href.startsWith("http")&&(r.target="_blank",r.rel="noopener noreferrer"),i.appendChild(r)}return e.append(n,i),e}openLightbox(e,n){this.closeLightbox();const i=document.createElement("div");i.className="card-preview-backdrop is-open",i.style.zIndex="60",i.addEventListener("click",()=>this.closeLightbox());const s=document.createElement("img");s.src=e,s.alt=n,s.style.maxWidth="92vw",s.style.maxHeight="88vh",s.style.borderRadius="16px",s.style.boxShadow="0 28px 80px rgba(0,0,0,0.65)",i.appendChild(s),document.body.appendChild(i),this.lightboxEl=i}}class iE{root;callbacks;codePanel;skipBtn;codeProgressEl;codeCurrentLineEl;genesisLines;heroTitleEl;planetTagEls=new Map;coreHintBtn;gestureHudEl;gestureModeEl;gestureStatusEl;gestureVideoEl;gestureCanvasEl;disperseBtn;modulePopoverEl;gestureBtn;audioBtn;uploadInput;previewBackdrop;previewImg;previewBadge;previewTitle;previewSummary;previewActions;currentPreview=null;constructor(e,n,i){this.root=e,this.callbacks=i,this.root.className="universe-hud",this.root.innerHTML="";const s=document.createElement("header");s.className="hud-topbar";const r=document.createElement("div");r.className="hud-brand-group";const a=document.createElement("div");a.className="hud-brand";const o=document.createElement("span");o.className="hud-brand-dot";const l=document.createElement("span");l.textContent=n.ownerName,a.append(o,l),r.appendChild(a);const c=document.createElement("nav");c.className="hud-module-pills",c.setAttribute("aria-label","作品模块导航");for(const N of n.modules){const B=document.createElement("button");B.type="button",B.className="hud-pill",B.style.setProperty("--pill-accent",N.accentColor),B.textContent=N.name,B.addEventListener("click",()=>this.callbacks.onSelectModule(N.id)),c.appendChild(B)}r.appendChild(c),s.appendChild(r);const h=document.createElement("div");h.className="hud-contacts";for(const N of n.contactLinks){const B=document.createElement("a");B.className="hud-contact-link",B.href=N.href,B.textContent=N.label,N.href.startsWith("http")&&(B.target="_blank",B.rel="noopener noreferrer"),h.appendChild(B)}s.appendChild(h),this.root.appendChild(s),this.genesisLines=n.genesisCodeLines,this.codePanel=document.createElement("aside"),this.codePanel.className="genesis-code-bar";const u=document.createElement("span");u.className="genesis-file-tag",u.textContent="universe.js",this.codeProgressEl=document.createElement("span"),this.codeProgressEl.className="genesis-line-no",this.codeProgressEl.textContent=`01/${String(n.genesisCodeLines.length).padStart(2,"0")}`,this.codeCurrentLineEl=document.createElement("code"),this.codeCurrentLineEl.className="genesis-current-code",this.codeCurrentLineEl.textContent=n.genesisCodeLines[0]??"",this.skipBtn=document.createElement("button"),this.skipBtn.type="button",this.skipBtn.className="genesis-skip-btn",this.skipBtn.textContent="跳过",this.skipBtn.addEventListener("click",()=>this.callbacks.onSkipGenesis()),this.codePanel.append(u,this.codeProgressEl,this.codeCurrentLineEl,this.skipBtn),this.root.appendChild(this.codePanel),this.heroTitleEl=document.createElement("div"),this.heroTitleEl.className="universe-hero-title";const f=document.createElement("h1");f.textContent=n.universeTitle;const p=document.createElement("p");p.textContent=n.tagline,this.heroTitleEl.append(f,p),this.root.appendChild(this.heroTitleEl);const g=document.createElement("div");g.className="planet-labels-layer";for(const N of n.modules){const B=document.createElement("button");B.type="button",B.className="planet-tag",B.style.setProperty("--planet-color",N.accentColor),B.style.display="none";const X=document.createElement("span");X.className="planet-tag-dot";const H=document.createElement("span");H.className="planet-tag-name",H.textContent=N.name;const j=document.createElement("span");j.className="planet-tag-sub",j.textContent=N.enName.split(" ")[0],B.append(X,H,j),B.addEventListener("click",()=>this.callbacks.onSelectModule(N.id)),g.appendChild(B),this.planetTagEls.set(N.id,B)}this.coreHintBtn=document.createElement("button"),this.coreHintBtn.type="button",this.coreHintBtn.className="core-star-hint",this.coreHintBtn.textContent="✦ 点击主星 · 彩蛋",this.coreHintBtn.style.display="none",this.coreHintBtn.addEventListener("click",()=>this.callbacks.onClickCoreHint()),g.appendChild(this.coreHintBtn),this.root.appendChild(g),this.gestureHudEl=document.createElement("aside"),this.gestureHudEl.className="gesture-hud";const v=document.createElement("div");v.className="gesture-hud-head";const m=document.createElement("span");m.textContent="手势交互",this.gestureModeEl=document.createElement("span"),this.gestureModeEl.className="gesture-mode-chip",this.gestureModeEl.textContent="待机",v.append(m,this.gestureModeEl);const d=document.createElement("div");d.className="gesture-canvas-wrap",this.gestureCanvasEl=document.createElement("canvas"),this.gestureCanvasEl.className="gesture-canvas",this.gestureCanvasEl.width=220,this.gestureCanvasEl.height=124,this.gestureVideoEl=document.createElement("video"),this.gestureVideoEl.className="gesture-video-hidden",this.gestureVideoEl.playsInline=!0,this.gestureVideoEl.muted=!0,d.append(this.gestureCanvasEl,this.gestureVideoEl),this.gestureStatusEl=document.createElement("p"),this.gestureStatusEl.className="gesture-status-text",this.gestureStatusEl.textContent="未开启摄像头";const E=document.createElement("ul");E.className="gesture-legend";const b=[["握拳","聚成星系"],["张开","散成星河"],["捏住","拿起作品卡"],["左右移动","旋转宇宙"]];for(const[N,B]of b){const X=document.createElement("li"),H=document.createElement("strong");H.textContent=N;const j=document.createElement("span");j.textContent=B,X.append(H,j),E.appendChild(X)}this.gestureHudEl.append(v,d,this.gestureStatusEl,E),this.root.appendChild(this.gestureHudEl);const S=document.createElement("div");S.className="universe-dock-wrap",this.modulePopoverEl=document.createElement("div"),this.modulePopoverEl.className="dock-module-popover";for(const N of n.modules){const B=document.createElement("button");B.type="button",B.className="dock-module-option",B.style.setProperty("--opt-accent",N.accentColor);const X=document.createElement("span");X.className="planet-tag-dot",X.style.setProperty("--planet-color",N.accentColor);const H=document.createElement("span");H.textContent=N.name,B.append(X,H),B.addEventListener("click",()=>{this.modulePopoverEl.classList.remove("is-open"),this.callbacks.onSelectModule(N.id)}),this.modulePopoverEl.appendChild(B)}const R=document.createElement("div");R.className="universe-dock",this.disperseBtn=this.makeDockButton("星河",()=>this.callbacks.onToggleDisperse());const C=this.makeDockButton("模块",()=>{this.modulePopoverEl.classList.toggle("is-open")});this.uploadInput=document.createElement("input"),this.uploadInput.type="file",this.uploadInput.accept="image/*",this.uploadInput.multiple=!0,this.uploadInput.className="sr-only",this.uploadInput.addEventListener("change",()=>{this.uploadInput.files&&this.uploadInput.files.length>0&&(this.callbacks.onUploadFiles(this.uploadInput.files),this.uploadInput.value="")});const A=this.makeDockButton("上传",()=>this.uploadInput.click());this.gestureBtn=this.makeDockButton("手势",()=>this.callbacks.onToggleGesture()),this.audioBtn=this.makeDockButton("声音",()=>this.callbacks.onToggleAudio());const w=this.makeDockButton("重播",()=>this.callbacks.onReplayGenesis());R.append(this.disperseBtn,C,A,this.gestureBtn,this.audioBtn,w,this.uploadInput),S.append(this.modulePopoverEl,R),this.root.appendChild(S),this.previewBackdrop=document.createElement("div"),this.previewBackdrop.className="card-preview-backdrop",this.previewBackdrop.addEventListener("click",N=>{N.target===this.previewBackdrop&&this.callbacks.onClosePreview()});const x=document.createElement("div");x.className="card-preview-sheet";const _=document.createElement("div");_.className="card-preview-media",this.previewImg=document.createElement("img"),this.previewImg.alt="作品预览封面";const P=document.createElement("button");P.type="button",P.className="card-preview-close",P.textContent="×",P.setAttribute("aria-label","关闭预览"),P.addEventListener("click",()=>this.callbacks.onClosePreview()),_.append(this.previewImg,P);const z=document.createElement("div");z.className="card-preview-body",this.previewBadge=document.createElement("div"),this.previewBadge.className="card-preview-badge",this.previewTitle=document.createElement("h2"),this.previewSummary=document.createElement("p"),this.previewActions=document.createElement("div"),this.previewActions.className="card-preview-actions",z.append(this.previewBadge,this.previewTitle,this.previewSummary,this.previewActions),x.append(_,z),this.previewBackdrop.appendChild(x),this.root.appendChild(this.previewBackdrop)}makeDockButton(e,n){const i=document.createElement("button");return i.type="button",i.className="dock-btn",i.textContent=e,i.addEventListener("click",n),i}syncGenesis(e){const n=Math.max(0,Math.min(this.genesisLines.length-1,e.visibleLines-1)),i=String(this.genesisLines.length).padStart(2,"0"),s=String(n+1).padStart(2,"0");this.codeProgressEl.textContent=`${s}/${i}`,this.codeCurrentLineEl.textContent=this.genesisLines[n]??"",this.codePanel.classList.toggle("is-settled",e.completed),this.skipBtn.classList.toggle("is-hidden",e.completed),this.heroTitleEl.classList.toggle("is-visible",e.weights.title>.25)}syncPlanets(e,n){const i=n>.45,s=window.innerWidth||1280,r=window.innerHeight||720,a=e.map(c=>({planet:c,x:Math.max(78,Math.min(s-78,c.x)),y:Math.max(96,Math.min(r-122,c.y))})),o=128,l=40;for(let c=0;c<3;c++)for(let h=0;h<a.length;h++)if(a[h].planet.visible)for(let u=h+1;u<a.length;u++){if(!a[u].planet.visible)continue;const f=a[u].x-a[h].x,p=a[u].y-a[h].y;if(Math.abs(f)<o&&Math.abs(p)<l){const g=(l-Math.abs(p))*.55,v=p>=0?1:-1;a[h].y=Math.max(96,Math.min(r-122,a[h].y-v*g)),a[u].y=Math.max(96,Math.min(r-122,a[u].y+v*g))}}for(const c of a){const h=this.planetTagEls.get(c.planet.module.id);if(h){if(!c.planet.visible){h.style.display="none";continue}h.style.display="inline-flex",h.style.transform=`translate3d(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px, 0) translate(-50%, -135%) scale(${c.planet.scale.toFixed(2)})`,h.classList.toggle("is-dimmed",i)}}}syncCoreHint(e,n){if(!n||!e.visible){this.coreHintBtn.style.display="none";return}this.coreHintBtn.style.display="inline-flex",this.coreHintBtn.style.transform=`translate3d(${e.x.toFixed(1)}px, ${e.y.toFixed(1)}px, 0) translate(18px, -44px)`}syncDockState(e){const n=e.disperse>.5;this.codePanel.classList.toggle("is-starfield-faded",e.disperse>.35),this.disperseBtn.textContent=n?"聚星系":"散星河",this.disperseBtn.classList.toggle("is-active",n),this.gestureBtn.classList.toggle("is-active",e.gestureActive),this.audioBtn.classList.toggle("is-active",e.audioActive)}syncGestureHud(e,n,i){this.gestureHudEl.classList.toggle("is-open",e),this.gestureStatusEl.textContent=n,this.gestureModeEl.textContent=i}getGestureMediaElements(){return{video:this.gestureVideoEl,canvas:this.gestureCanvasEl}}showCardPreview(e){if(this.currentPreview=e,!e){this.previewBackdrop.classList.remove("is-open");return}if(this.previewImg.src=e.coverUrl,this.previewImg.alt=e.title,this.previewBadge.textContent=`● ${e.badge}`,this.previewBadge.style.color=e.accentColor,this.previewTitle.textContent=e.title,this.previewSummary.textContent=e.summary,this.previewActions.innerHTML="",e.isUploaded||!e.moduleId||!e.workId){const n=document.createElement("span");n.className="card-preview-local-tag",n.textContent="本地临时预览 · 仅当前会话",this.previewActions.appendChild(n)}else{const n=document.createElement("button");n.type="button",n.className="card-preview-cta",n.textContent="进入完整详情 →";const i=e.moduleId,s=e.workId;n.addEventListener("click",()=>{this.callbacks.onOpenWorkDetail(i,s)}),this.previewActions.appendChild(n)}this.previewBackdrop.classList.add("is-open")}isPreviewOpen(){return this.currentPreview!==null}setVisible(e){this.root.classList.toggle("is-hidden",!e),e||this.modulePopoverEl.classList.remove("is-open")}}const Nh=document.getElementById("scene-stage"),Fg=document.getElementById("universe-hud"),Og=document.getElementById("module-view");if(!Nh||!Fg||!Og)throw new Error("Portfolio root containers are missing in index.html");const ei=new av(ss.genesisCodeLines.length,6.5),Fa=new rv,qo=new u_,Sn=new qg;let Sr=0,Ki=!1,Fh="未开启手势",Bo=!1,Qi=!1;const sE=Kg().map(t=>{const e=wa(t.moduleId);return{id:t.id,title:t.title,subtitle:t.subtitle,badge:e?`${e.name} · ${t.year}`:t.year,accentColor:e?.accentColor??"#38bdf8",coverUrl:bc(t),summary:t.summary,moduleId:t.moduleId,workId:t.id}});let Ci=null;const zn=new sv(t=>kg(t)),Lt=new iE(Fg,ss,{onSelectModule:t=>{Sn.playChime("module"),zn.navigate({view:"module",moduleId:t})},onToggleDisperse:()=>{Sr=Sr>.5?0:1,Sn.playChime("card")},onUploadFiles:t=>{rE(t)},onToggleGesture:()=>{aE()},onToggleAudio:()=>{Sn.toggle()},onReplayGenesis:()=>{Fa.cancel(),Sr=0,ei.replay()},onSkipGenesis:()=>{ei.skip()},onClickCoreHint:()=>{Bg()},onOpenWorkDetail:(t,e)=>{Lt.showCardPreview(null),Qi=!1,Sn.playChime("module"),zn.navigate({view:"work",moduleId:t,workId:e})},onClosePreview:()=>{Lt.showCardPreview(null),Qi=!1}}),Er=new nE(Og,ss,{onBackToUniverse:()=>{zn.navigate({view:"universe"})},onSelectModule:t=>{Sn.playChime("module"),zn.navigate({view:"module",moduleId:t})},onSelectWork:(t,e)=>{Sn.playChime("card"),zn.navigate({view:"work",moduleId:t,workId:e})}}),Oa=new nv({onStatus:(t,e)=>{Fh=e,t==="error"&&(Ki=!1),Lt.syncGestureHud(Ki||t==="loading"||t==="error",Fh,qo.getState().modeLabel)}});function Bg(){ei.getState().completed||ei.skip(),Fa.trigger()&&Sn.playChime("star")}async function rE(t){if(!Ci)return;let e=null;for(const n of Array.from(t))n.type.startsWith("image/")&&(e=await Ci.addUploadedPhoto(n));e&&(ei.skip(),Sr=1,Sn.playChime("card"))}async function aE(){if(Ki){Ki=!1,Oa.stop();const{canvas:n}=Lt.getGestureMediaElements();H0(n,null),Lt.syncGestureHud(!1,"手势追踪已关闭","待机");return}Ki=!0;const{video:t}=Lt.getGestureMediaElements();Lt.syncGestureHud(!0,"正在加载本地手势模型并请求摄像头...","启动中"),await Oa.start(t)||(Ki=!1)}function kg(t){if(t.view==="universe"){Er.hide(),Lt.setVisible(!0);return}ei.skip(),Fa.cancel(),Lt.showCardPreview(null),Qi=!1,Lt.setVisible(!1),t.view==="module"?Er.renderModule(t.moduleId):Er.renderWork(t.moduleId,t.workId)}Fp.isWebGLAvailable()?Ci=new Fp(Nh,ss.modules,sE,{onSelectModule:t=>{Sn.playChime("module"),zn.navigate({view:"module",moduleId:t})},onClickCoreStar:()=>{Bg()},onPreviewCard:t=>{Qi=!1,Sn.playChime("card"),Lt.showCardPreview(t)},onFirstInteraction:()=>{ei.getState().progress>.12&&ei.skip()}}):(Nh.classList.add("universe-fallback"),ei.skip());window.addEventListener("keydown",t=>{if(t.key!=="Escape")return;if(Er.hasLightboxOpen()){Er.closeLightbox();return}if(Lt.isPreviewOpen()){Lt.showCardPreview(null),Qi=!1;return}const e=zn.getCurrent();e.view==="work"?zn.navigate({view:"module",moduleId:e.moduleId}):e.view==="module"&&zn.navigate({view:"universe"})});zn.start();kg(zn.getCurrent());let Op=performance.now(),td=0;function zg(t){td=window.requestAnimationFrame(zg);const e=Math.min(.05,Math.max(0,(t-Op)/1e3));Op=t;const n=Er.isOpen(),i=n?ei.getState():ei.update(e),s=n?Fa.getState():Fa.update(e);let r=qo.getState();if(!n){if(Ki&&Oa.getStatus().status==="running"){const a=Oa.detect(t);r=qo.updateFromLandmarks(a,e);const{canvas:o}=Lt.getGestureMediaElements();if(H0(o,a,r.isPinching),r.hasHand&&(Sr=r.disperse),!Bo&&r.isPinching&&Ci){const l=Ci.pickCardForCursor(r.cursorX,r.cursorY);l&&(Qi=!0,Sn.playChime("card"),Lt.showCardPreview(l))}else Bo&&!r.isPinching&&Qi&&(Qi=!1,Lt.showCardPreview(null));Bo=r.isPinching,Lt.syncGestureHud(!0,Fh,r.modeLabel)}else Bo=!1,r=qo.updateManual(Sr,e);if(Lt.syncGenesis(i),Lt.syncDockState({disperse:r.disperse,gestureActive:Ki,audioActive:Sn.isEnabled()}),Ci){const a=Ci.update(e,{genesis:i,easterEgg:s,gesture:r,paused:!1});Lt.syncPlanets(a,r.disperse),Lt.syncCoreHint(Ci.getCoreStarScreenPos(),i.weights.core>.85&&!s.active&&r.disperse<.45)}}}td=window.requestAnimationFrame(zg);window.addEventListener("beforeunload",()=>{window.cancelAnimationFrame(td),zn.destroy(),Oa.stop(),Sn.dispose(),Ci?.dispose()});
