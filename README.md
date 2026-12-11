# 个人粒子宇宙作品集（Particle Universe Portfolio）

面向公开访问的纯静态 3D 粒子宇宙个人作品集：融合 `universe.js` 逐行代码生成极光星系、主星超新星彩蛋、星系↔星河聚散拍立得预览、本地离线 MediaPipe 手势控制，以及四大独立风格的模块化作品页。

## 本地运行与构建

```bash
npm install
npm run dev     # 本地预览
npm test        # 运行单元测试
npm run build   # 类型检查 + 生成纯静态产物 dist/
```

打包后的 `dist/` 为纯静态文件（已包含本地 `mediapipe/` 手势模型与相对路径 `./`），可直接部署到 GitHub Pages、Vercel 或 Cloudflare Pages。

## 替换占位作品为你的真实作品

所有站点标题、模块名称和作品数据集中在 **[`src/data/portfolio.ts`](src/data/portfolio.ts)**：

1. 将你的图片、视频放进 `public/works/`（例如 `public/works/visual/poster-01.jpg`、`public/works/motion/reel-01.mp4`）。
2. 编辑 `src/data/portfolio.ts` 中的 `PORTFOLIO_CONFIG`：
   - 修改 `ownerName`、`universeTitle`、`tagline` 和 `contactLinks`。
   - 按需调整 `modules`（默认：`视觉星`、`影像星`、`代码星`、`策略星`）。
   - 在 `works` 中替换每条作品的 `title`、`summary`、`sections`，并填入 `cover: './works/...'`（视频作品填 `videoUrl: './works/...'`，交互/代码作品填 `liveUrl` / `repoUrl`）。
   - 将希望在首页「星河态」悬浮展示的代表作设为 `featuredInUniverse: true`（建议 6–10 个）。
