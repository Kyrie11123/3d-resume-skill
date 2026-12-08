# 3D Spatial Optical Resume (`3d-resume-skill`)

> **HR 问我要简历，我直接发过去一个网址。**  
> 一套 **100% 纯代码（Three.js + 自定义 GLSL 着色器）、零 Blender 建模门槛** 的 3D 空间交互个人简历开源 Skill，兼容 **Antigravity / Claude Code / Cursor / Codex / Trae / Windsurf** 等任意主流 AI Agent。

![3D Spatial Optical Resume Hero](docs/preview_hero.jpg)

## 核心亮点（纯代码 V6 架构）
- **零 3D 建模门槛**：无需安装 Blender，无需制作 `.glb` 模型，本地仅需 **Node.js 18+**。
- **真正单一数据真源（改 1 个文件全站联动）**：把你现有的简历（PDF / Word / Markdown / 文本）扔给 AI Agent，只需覆写 `template/src/resumeData.js`，顶部品牌标、首屏 3D 折射大字、5 大章节、动态证书原件、无图自动生成的 3D 作品架构展板、3D 钛金名片正反面及一键导出的标准一页 ATS PDF 全部自动同步，零原模板残留。
- **全分辨率自适应零重叠**：内置多分辨率数学走廊排布与 2D 碰撞排斥，Windows 125%–150% 缩放、MacBook 与 4K 屏均清晰零遮挡。
- **专为求职面试 & 作品集打造**：
  - **01 个人概览**：真实物理折射光学晶体 + 4 张高对比色标背书卡 + 实时切换「光学折射 / 蓝图透视 / 引力爆破」；
  - **02 教育与经历**：GLSL 等高线 3D 成长海拔光柱 + 可翻阅证书 / 专利 / 论文原件核验柜；
  - **03 精选项目**：Lusion 风格弯曲 3D 影院曲面（支持 30FPS 视频图集，零图片也能自动绘制架构展板）+ 一键「X-Ray 3D 拆解」与「STAR 复盘」；
  - **04 核心能力**：可 360° 拖拽旋转的 3D 能力拓扑星系 + 彩色激光直连实战业绩；
  - **05 联系与 PDF**：求职意向信标 + 180° 物理翻转 CNC 钛金 3D 名片 + **HR 一键导出大厂标准一页 ATS PDF**。

![5 Chapters Overview](docs/preview_chapters.jpg)

---

## 快速上手（两种方式）

### 方式一：配合任意 AI Agent 使用（推荐）
1. 克隆本仓库或下载 Skill 目录到你的 Agent Skills 目录：
   ```bash
   git clone https://github.com/Kyrie11123/3d-resume-skill.git
   ```
2. 把你现有的简历（PDF / Word / Markdown 或直接粘贴文字）发给 AI Agent，然后输入：
   > **「使用 `3d-resume-skill`，根据我发给你的这份简历，帮我生成属于我的 3D 空间交互简历网页并启动本地预览。」**
3. Agent 会自动提取你的教育、实习/工作、项目与能力，写入 `template/src/resumeData.js` 并一键构建启动。

### 方式二：手动 3 条命令本地运行
```bash
git clone https://github.com/Kyrie11123/3d-resume-skill.git
cd 3d-resume-skill/template
npm install
npm run dev
```
替换 `template/src/resumeData.js` 为你的真实简历信息后，执行 `npm run build`，将生成的 `dist/` 目录免费拖入 **Vercel / Cloudflare Pages / Netlify / GitHub Pages**，即可拥有永久专属 3D 简历网址。

---

## 环境要求与说明
- **运行环境**：仅需 **Node.js 18+**（无需 Blender 或 Python）。
- **免责声明**：模板默认内置的「五道口职业技术学院 · 4,200W+ DAU」等示例数据仅作视觉演示图一乐，请务必替换为你本人的真实简历信息。
- **开源协议**：MIT License · By **Kyrie的AI实验室** · 欢迎 Star & 评论区晒出你的 3D 简历网址！
