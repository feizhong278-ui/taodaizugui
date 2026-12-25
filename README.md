# 良渚灵韵 · 陶袋足鬶

**POTTERY GUI WITH HOLLOW LEGS**

[![Deploy to GitHub Pages](https://github.com/feizhong278-ui/taodaizugui/actions/workflows/deploy.yml/badge.svg)](https://github.com/feizhong278-ui/taodaizugui/actions/workflows/deploy.yml)

> 一缕炊烟，藏着五千年的人间烟火。

「良渚灵韵 · 陶袋足鬶」是良渚灵韵文物系列的第 **02 / 05** 件，也是第一件拥有独立专题站的器物。它沿用上一站「玉琮」的页面结构与设计系统：三个主页面、开场、数字 IP 讲解、文物文化档案、我的记忆、时光信笺、备份、NFC 与系列抽屉全部保留，内容与视觉则按陶袋足鬶的档案重新组织。

线上地址：**https://feizhong278-ui.github.io/taodaizugui/**<br />
（站点根路径会跳转到 `/artifact/taogui`，并保留 NFC 查询参数。）

**当前数字 IP 状态：口播影像位已预留。** 页面已经留好 9:16 的视频位置、陶陶的角色介绍、第一人称引语与完整的 5—6 分钟口播文稿；项目方提供数字人口播影像后，按 [IP 口播影像接入](#ip-口播影像接入) 填入即可自动切换为视频播放器。本轮没有伪造角色形象，也没有自动播放。

![良渚灵韵 · 陶袋足鬶首页](docs/screenshots/01-home-mobile.jpg)

## 当前完成度

- 陶袋足鬶专属的首页、文物故事、我的记忆三个主页面，以及数字 IP / 文物文化档案两个 Tab、图片查看器、编辑弹层、时光信笺工作台、备份抽屉与系列抽屉。
- 使用项目方提供的实物图像、名称、基本信息与《文物档案.docx》全文；未虚构尺寸、出土信息、收藏单位或学术结论。
- 器物图像保持透明底；另由同一张实物图像裁出「流口与把手」「三个袋足」两张局部图。不引入外部图片。
- **数字 IP · 陶陶**：角色名、配音风格、第一人称引语、介绍、完整口播文稿与 9:16 影像位已配置；影像暂缺，页面显示「DIGITAL IP · RESERVED」占位。
- **文物文化档案**：概览、基础档案、器物之形、功能之巧、匠作之技、文明之意、资料来源七章。包含两张原创解释图：三足中空结构示意、三足受火方式示意，均明确标注「非考古测绘 / 非实测热力分布」。
- **首页**：1.45 秒品牌开场、夯土展柜、局部柔光、低透明度纹样、文物呼吸与两个开放式入口；页脚显示 NFC 状态。
- **我的记忆**：文字、图片、视频记录；图片压缩、排序、逐项说明、草稿自动保存、IndexedDB 持久化、编辑、删除与空/错误状态。
- **时光信笺**：四类信笺、四种文案风格、演示模式与远程 AI 模式、用户同意后发送、编辑、保存、重新生成、高清长图导出。
- **备份**：个人记忆 HTML 记忆册导出、完整 JSON 备份、备份导入与清空本机数据。
- **NFC**：`?card=...` 查询参数、本机卡片绑定、系列抽屉与卡片状态提示。
- **系列**：陶袋足鬶为本专题；玉琮、嵌玉漆杯、彩绘贯耳壶、鱼鳍形足陶鼎在系列抽屉中链接至「良渚灵韵」主站，不在本站重复存储其内容。
- 手机、平板与桌面三套构图，含安全区、减少动态效果偏好、低性能设备降级。

## IP 口播影像接入

当前 `src/data/artifacts/taogui.json` 的 `ip.status` 为 `"reserved"`，没有 `video` 字段。这是有意状态：

- 页面不加载任何不存在的视频或封面。
- `ip.quote`、`ip.intro`、`ip.voiceStyle`、`ip.transcript` 已经显示，完整口播文稿可展开。
- 占位屏幕、9:16 比例、角色名「陶陶」和「DIGITAL IP · RESERVED」均按同一 9:16 展柜比例预留，接入后主构图保持稳定。

收到材料后，把文件放进 `public/assets/artifacts/taogui/`：

```text
digital-human.mp4     # 建议 H.264 / AAC，9:16，口播成片
poster.webp           # 视频封面（与成片同比例，或从首帧导出）
subtitle.vtt          # 可选，UTF-8 的 WebVTT 字幕
```

再在 `src/data/artifacts/taogui.json` 中：

1. 将 `ip.status` 改为 `"ready"`。
2. 在 `ip` 下增加 `video`：

```json
"video": {
  "src": "/assets/artifacts/taogui/digital-human.mp4",
  "poster": "/assets/artifacts/taogui/poster.webp",
  "subtitles": "/assets/artifacts/taogui/subtitle.vtt",
  "aspectRatio": "9 / 16",
  "duration": 0,
  "captionNote": "口播文稿见下；字幕请按最终录制定稿。"
}
```

3. 把 `duration` 改成实际秒数。
4. 如需按最终成片校准文字稿，更新 `ip.transcript` 与 `ip.transcriptNote`。

页面会自动从占位屏切换到 `VideoPlayer`：无自动播放、暂停保留进度、字幕、静音、全屏与原生控件回退逻辑全部沿用上一站。详细步骤见 [docs/IP-VIDEO-SLOT.md](docs/IP-VIDEO-SLOT.md)。

## 文物系列

本站在文物系列中的位置是第二件（`NO. 02 / 05`）。系列抽屉保持完整五件，并区分内部专题与主站页面：

| 序号 | 器物 | 本站状态 | 入口 |
| --- | --- | --- | --- |
| 01 | 玉琮 | 主站完整档案 | [良渚灵韵主站](https://feizhong278-ui.github.io/liangzhulingyun/artifact/yucong) |
| 02 | 陶袋足鬶 | 本站完整档案 | 当前专题 |
| 03 | 嵌玉漆杯 | 主站整理中 | [良渚灵韵主站](https://feizhong278-ui.github.io/liangzhulingyun/artifact/qibei) |
| 04 | 彩绘贯耳壶 | 主站整理中 | [良渚灵韵主站](https://feizhong278-ui.github.io/liangzhulingyun/artifact/caihu) |
| 05 | 鱼鳍形足陶鼎 | 主站整理中 | [良渚灵韵主站](https://feizhong278-ui.github.io/liangzhulingyun/artifact/taoding) |

抽屉把「本专题」与「主站已开放 / 整理中」分开标注；进入其他四件时会在同一标签页跳转到主站。若未来四件也各自独立成站，只需调整 `src/data/series.ts` 中的 `externalUrl`。

## 视觉设计

- **首页 · 安静展柜**：暗色夯土墙与柔和局部光，让陶袋足鬶成为唯一主角。器物为竖构图，桌面端把展签放在器物下方，避免文字压住袋足。
- **文物故事 · 从暗到亮**：以流口与把手局部作为故事页开场；数字 IP 被收进深色 9:16 屏幕，档案是一张逐渐亮起的旧纸。
- **我的记忆 · 纸上来信**：保留上一站纸张、方形圆环节点与信笺邀请，器物图缩小为与文物连接的展签。
- **系列图形**：玉琮的「外方内圆」作为良渚灵韵的品牌标记继续用于箭头、播放钮、关闭按钮、节点、应用图标与信笺方印；陶袋足鬶则新增「三足中空」「三足受火」两张解释图，作为本器物的图形母题。
- **字体与色彩**：继续使用低饱和暗赭、墨金、烟玉与旧纸；汇文明朝体用于一级栏目与文化引言，思源宋体 Medium 用于二级栏目与文物名称，思源宋体 Regular 用于档案正文，思源黑体用于导航、参数、辅助说明与功能按钮。
- **材质**：沿用 2026 视觉重构后的手工纸纤维与夯土分层纹理；纸张、土墙、颗粒、纹样全部为项目内本地资源。

设计规范见 [docs/DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md)。

## 业务预览

截图中的个人记忆、信笺与时间为验收用测试数据，不预置到项目中。

| 页面 | 截图 |
| --- | --- |
| 首页（手机） | [01-home-mobile.jpg](docs/screenshots/01-home-mobile.jpg) |
| 首页（桌面） | [02-home-desktop.jpg](docs/screenshots/02-home-desktop.jpg) |
| 故事页 · 口播影像位（桌面） | [03-story-ip-reserved-desktop.jpg](docs/screenshots/03-story-ip-reserved-desktop.jpg) |
| 故事页 · 口播影像位（手机） | [04-story-ip-reserved-mobile.jpg](docs/screenshots/04-story-ip-reserved-mobile.jpg) |
| 档案 · 器物之形（桌面） | [05-archive-shape-desktop.jpg](docs/screenshots/05-archive-shape-desktop.jpg) |
| 档案 · 功能之巧（桌面） | [06-archive-function-desktop.jpg](docs/screenshots/06-archive-function-desktop.jpg) |
| 我的记忆（手机） | [07-memory-mobile.jpg](docs/screenshots/07-memory-mobile.jpg) |
| 时光信笺（手机） | [08-letter-mobile.jpg](docs/screenshots/08-letter-mobile.jpg) |
| 我的记忆 · 纸本信笺（桌面） | [09-memory-letter-desktop.jpg](docs/screenshots/09-memory-letter-desktop.jpg) |
| 文物系列（手机） | [10-series-drawer-mobile.jpg](docs/screenshots/10-series-drawer-mobile.jpg) |
| 故事页 · 器物开场（桌面） | [11-story-hero-desktop.jpg](docs/screenshots/11-story-hero-desktop.jpg) |

## 技术栈

- **React 19 + TypeScript 5.8 + Vite 7**
- 原生 CSS 变量设计系统（不使用 Tailwind）
- **IndexedDB**（`idb`）保存记忆、媒体、信笺与草稿；存储键与上一站保持兼容，并按 `artifactSlug` 隔离
- 自托管字体：Noto Serif SC、Noto Sans SC（Fontsource 变量字体）与汇文明朝体本地子集（`src/assets/fonts/huiwen-mincho.woff`，719KB）
- Lucide 线性图标 + 原创 SVG 几何系统、入口图标、符号与两张器物解释图
- Canvas 2D 生成 2400px 宽的 3:4 信笺长图
- GitHub Pages / Vercel / Netlify 部署配置；服务端 AI 代理（`server/letter.mjs`、`api/letter.js`）密钥只在服务端

## 本地运行

环境：Node.js ≥ 20.19（已在 Node 26.12 上验证），npm。

```bash
npm install
npm run dev
```

打开：

```text
http://127.0.0.1:5175/artifact/taogui
```

> 新项目使用 5175（开发）与 4174（预览），避免与上一站的 5173 / 4173 冲突。

常用路由：

```text
/artifact/taogui                  陶袋足鬶首页
/artifact/taogui/story            文物故事
/artifact/taogui/memory           我的记忆
/artifact/taogui/story?card=...   NFC 卡片查询
```

`/` 会自动跳到 `/artifact/taogui`，保留 `?card=` 参数。

生产构建与预览：

```bash
npm run build
npm run preview
```

> 部署到 GitHub Pages 的项目路径 `/taodaizugui/` 时，构建与预览都要带同一个 `VITE_BASE`：
>
> ```bash
> VITE_BASE=/taodaizugui/ npm run build
> VITE_BASE=/taodaizugui/ npm run preview
> ```

### 可选：开启远程 AI 模式

默认是**演示模式**，不会联网。需要接入 DeepSeek 时：

1. 复制 `.env.example` 为 `.env.local`，设置 `VITE_AI_MODE=remote` 与 `DEEPSEEK_API_KEY`。
2. 终端 A 运行 `npm run api`（本地 8787）。
3. 终端 B 运行 `npm run dev`（Vite 将 `/api` 代理到本地 API）。
4. 细节与 Vercel 部署见 [docs/AI-SERVICE.md](docs/AI-SERVICE.md)。

**永远不要把 API Key 写进前端代码或 `VITE_*` 变量。**

## 项目结构

```text
.
├── public/
│   └── assets/
│       ├── artifacts/taogui/        实物图、流口局部、袋足局部
│       ├── series/                  系列抽屉中其他四件的缩略图
│       ├── brand/                   图标、分享图、Logo 变体
│       ├── patterns/                原创几何纹样
│       └── textures/                夯土、纸张、颗粒
├── src/
│   ├── components/                  视频、档案、原创器物解释图、信笺、备份等
│   ├── components/gui/              GuiFormDiagram / GuiHeatDiagram
│   ├── context/                     文物上下文与系列抽屉
│   ├── data/
│   │   ├── artifacts/taogui.json    陶袋足鬶全部内容与 IP 预留状态
│   │   ├── series.ts                系列五件的卡片与外部入口
│   │   └── options.ts               心情、信笺类型与风格
│   ├── pages/                       首页、故事页、我的记忆、404
│   ├── services/                    IndexedDB、媒体处理、身份、AI 信笺
│   ├── styles/                      tokens、base、shared、页面样式
│   ├── types/                       数据接口
│   └── utils/                       资产路径、信笺画布、记忆导册
├── server/                          本地 AI 代理与共享核心
├── api/letter.js                    Vercel Serverless Function
├── docs/                            设计规范、内容、素材、AI、NFC、IP 影像位
├── .github/workflows/deploy.yml     GitHub Pages 自动部署
├── netlify.toml / vercel.json       Netlify / Vercel 配置
└── scripts/copy-404.mjs             GitHub Pages SPA 回退
```

## 内容与素材

### 器物档案

全部内容在 `src/data/artifacts/taogui.json`。字段说明见 [docs/ARTIFACT-CONTENT.md](docs/ARTIFACT-CONTENT.md)。

- 原始文件保存在 `docs/source/`：`陶袋足鬶-文物档案.docx`、`陶袋足鬶-原图.png`、`logo-original.png`。
- 实物主图保持透明底，仅裁去多余透明边；两张局部图均由同一张项目方实物图裁切，没有外部图片。
- 基础档案严格使用文档表格中的内容。文档未提供尺寸、出土信息与收藏单位，页面没有补写。
- 配图叙事、IP 引语与口播文稿来自项目方文档；只有排版与拟写的小标题、导语属于本项目编辑层，不增加考古事实。

### 数字 IP

- 角色：**陶陶**，女，良渚灵韵 · 数字讲解人。
- 配音建议：温润、亲切、富有生活气息的纪录片讲解。
- 文稿：`ip.transcript`，来自文档第一至第七章，共约 5—6 分钟的建议口播体量。
- 当前：`ip.status = "reserved"`，`ip.video` 未配置。
- 接入方式见 [IP 口播影像接入](#ip-口播影像接入) 与 [docs/IP-VIDEO-SLOT.md](docs/IP-VIDEO-SLOT.md)。

### 图片与视频

- 图片压缩、透明背景与本地裁切沿用上一站流程；图片查看器支持 100%–400% 缩放、拖动、双指缩放与按钮控制。
- 当前没有真实数字人视频、字幕与封面，因此故事页不会请求或自动播放不存在的视频。
- 接入后播放器尝试比例自适应、暂停保留进度、Tab 切换暂停、字幕开关、静音、全屏与原生控件回退。

### 个人记忆

- 文字、图片、视频保存在本机浏览器的 IndexedDB；条目按 `artifactSlug = taogui` 隔离。
- 存储数据库与 localStorage 键沿用上一站，因此若同一浏览器曾在上一站为陶袋足鬶写下记忆，本专题可以继续看到同一文物的条目；玉琮等其他器物的条目不会出现在本站。
- 清除浏览器数据或更换浏览器会丢失未备份内容。

## 部署方法

### GitHub Pages（已上线）

仓库 `feizhong278-ui/taodaizugui` 已配置 GitHub Actions。推送到 `main` 后自动构建并发布到：

```text
https://feizhong278-ui.github.io/taodaizugui/
```

工作流在 `.github/workflows/deploy.yml`，通过 `VITE_BASE=/${{ github.event.repository.name }}/` 注入路径。`scripts/copy-404.mjs` 会生成 `404.html`，为直接打开的深链做 SPA 回退。

> GitHub Pages 对静态深链仍返回 HTTP 404 状态，再由 `404.html` 完整渲染；这是平台限制。根路径、站内跳转及带 `?card=` 的深链均可正常使用。

### 其他平台

- Vercel：`vercel.json` 已包含 `api/letter.js` 与 SPA 重写。
- Netlify：`netlify.toml` 与 `public/_redirects` 已配置。
- 静态托管：`npm run build` 后上传 `dist/`；子路径部署时把 `VITE_BASE` 设为对应路径。

## 原型阶段与正式上线功能的区别

当前已实现：本地记忆、本地备份、演示信笺、可切换的远程 AI 模式、NFC 查询参数与本机绑定、系列跨站链接。

仍属于原型边界：

- 用户登录、账号体系、服务端记忆库、跨设备同步。
- 实体 NFC 卡片的服务端注册、真伪校验与用户认领。
- 数字人口播影像：**待项目方提供**；当前不伪造角色或影像。
- 档案中未提供的尺寸、出土信息与收藏单位。
- 真人配音与最终字幕校对。
- AI 对图片/视频的理解；信笺只依据用户文字。
- 摄像头实时录制；当前使用系统文件选择器的 `capture` 能力。
- 服务端视频转码、CDN、断点上传与安全扫描。
- 真实 AI 的限额、滥用防护、内容审核、日志脱敏与计费。
- 离线 Service Worker / PWA 缓存（已有 manifest 与图标，但未注册 Service Worker）。
- 管理后台 / CMS：目前直接编辑 JSON 与素材文件。
- 评论、点赞、粉丝、排行榜：本系列有意不做这些社交功能。
- 多语言切换：当前界面中文，英文用于版式与档案识别。

## 质量验收

已在真实 Chrome 中运行并检查：

- 视口：**360×800、375×812、390×844、430×932、768×1024、1024×768、1440×900**。
- 页面：首页、故事页两个 Tab、档案页、我的记忆、弹层、备份与信笺。
- 横向溢出：上述页面与弹层在所有验收尺寸下均无横向溢出。
- 首页：开场、跳过、同一 session 不重复、系列抽屉、两个入口、浏览器前进/后退。
- 首页展签：桌面端器物与展签不再重叠；移动端保持独立居中展签。
- 视频：当前全部走预留态；播放器代码路径沿用上一站并保留 Tab 内进度、字幕、全屏与原生回退。
- 档案：七章、目录高亮、两张器物解释图、局部图、图片查看器。
- 记忆：文字+图片、草稿保存/恢复、保存/编辑/删除、刷新后恢复、时间轴分组。
- 信笺：演示模式、四位文案风格、用户同意门禁、生成、编辑、保存、重新生成、JPEG 导出。
- 备份：JSON 导出、导入、清空、HTML 记忆册导出（功能沿用上一站）。
- 启动与构建：生产构建、GitHub Pages 子路径、根路径、深链回退、静态资源。
- 控制台：无脚本错误；不请求不存在的 `digital-human.mp4`，因为预留态不会渲染视频。

> 验收使用自动化 Playwright 流程与人工截图双轨；截图中的记忆与时间为测试数据，不写入项目初始状态。

## 设计与内容文档

- [设计规范](docs/DESIGN-SYSTEM.md)
- [文物内容配置](docs/ARTIFACT-CONTENT.md)
- [素材与替换指南](docs/ASSET-GUIDE.md)
- [IP 口播影像位](docs/IP-VIDEO-SLOT.md)
- [AI 服务接口](docs/AI-SERVICE.md)
- [NFC 链接与隐私架构](docs/NFC-PRIVACY.md)
- [原始素材档案](docs/source/README.md)

## 素材与许可

- 陶袋足鬶图像、原始档案文字与「良渚灵韵」Logo 由项目方提供；原始文件保存在 `docs/source/`，权利归项目方所有。
- 陶袋足鬶主图、局部图、透明裁切与优化版本是对项目方素材的处理，没有替换为其他馆藏素材。
- 两张器物解释图、三足中空 / 受火示意、入口图标、系列图形与纸张/夯土/颗粒纹理为本项目原创设计或生成，明确标注为示意，不作为考古测绘、复原或实物替代。
- 字体：Noto Serif SC、Noto Sans SC（SIL Open Font License，通过 `@fontsource-variable/*` 自托管）；汇文明朝体由项目方提供，授权以项目方与字体权利人的约定为准。完整 OTF 保存在 `docs/source/fonts/`，上线使用覆盖站内文案的 1017 个汉字 + ASCII 子集，新增文案若缺少字形自动回退到思源宋体。
- 图标：Lucide（ISC License）。
- 除自托管字体、图标库与项目方素材外，没有引用外部网络图片或字体素材。
