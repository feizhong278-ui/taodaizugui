# 素材文件与替换指南

## 1. 目录结构

```text
public/
  assets/
    artifacts/
      taogui/
        artifact.webp          # 实物主图：透明底，598×757
        detail-01.webp         # 局部：三个袋足与下部器身，640×480
        detail-02.webp         # 局部：流口、颈部与环形把手，570×430
        digital-human.mp4      # 待项目方提供（当前不存在）
        poster.webp            # 待项目方提供（当前不存在）
        subtitle.vtt           # 可选，待项目方提供
    series/
      yucong.webp              # 系列抽屉缩略图
      qibei.svg / caihu.svg / taoding.svg
    brand/
      logo-light.png           # 暗底米白 Logo
      logo-dark.png            # 纸面墨褐 Logo
      logo-gold.png            # 暗金版本
      logo-ochre.png           # 赭石版本
      og-image.jpg             # 1200×630，陶袋足鬶专用分享图
      app-icon-192.png
      app-icon-512.png
      apple-touch-icon.png
    patterns/
      pattern-01.svg           # 方圆几何线稿
      pattern-02.svg           # 本站首页使用
      pattern-03.svg           # 水波与稻穗抽象线条
    textures/
      earth.webp               # 夯土/土壤分层
      paper.webp               # 暖色手工纸纤维
      grain.jpg                # 低透明度胶片颗粒
  favicon.svg / favicon.png
  site.webmanifest
  _redirects
  404.html                     # 构建时由 scripts/copy-404.mjs 生成
docs/
  source/
    陶袋足鬶-文物档案.docx     # 项目方原始档案
    陶袋足鬶-原图.png          # 项目方原始透明底图像
    logo-original.png          # 项目方原始 Logo
```

> 站点只引用 `public/assets` 中的资源。上一站的其余四件文物内容不复制到本专题；仅将它们的缩略图放入 `series/` 用作系列抽屉识别。原始源文件保存在 `docs/source/`，不会进入 `dist`。

## 2. 器物图像

### 2.1 实物主图

- 源文件：`docs/source/陶袋足鬶-原图.png`，741×832，RGBA，已有透明背景。
- 交付图：`public/assets/artifacts/taogui/artifact.webp`，598×757。处理方式是沿透明边界裁剪 18px 安全边距并转 WebP；没有改色、没有重绘、没有填补缺损。
- 首页、档案概览、记忆页展签、系列抽屉共用该图；器形是竖构图，桌面首页把展签放在器物下方。

### 2.2 局部图

两张局部都由同一张项目方实物图裁切，没有外部素材：

| 文件 | 尺寸 | 内容 |
| --- | --- | --- |
| `detail-01.webp` | 640×480 | 三个袋足与下部器身，用于「功能之巧」受火示意 |
| `detail-02.webp` | 570×430 | 流口、颈部与环形把手，用于「器物之形」局部与故事页 hero |

如需新增局部：放入 `public/assets/artifacts/taogui/`，在 `taogui.json` 的 `sections[].details[]` 中添加 `src`、`title`、`caption`、`alt`。图片查看器会自动提供放大、拖动和键盘关闭。

### 2.3 数字人口播（待接入）

当前没有视频、封面和字幕文件，也没有伪造的角色图片。保存位置：

```text
public/assets/artifacts/taogui/digital-human.mp4
public/assets/artifacts/taogui/poster.webp
public/assets/artifacts/taogui/subtitle.vtt
```

建议规格：

- MP4 / H.264，9:16（如 704×1248 或 1080×1920），AAC 音频；使用 fast-start 便于网络播放。
- 封面：从成片首帧导出，保持相同比例，WebP 或 JPG。
- 字幕：UTF-8，`.vtt`，开头 `WEBVTT`，时间行 `00:00:00.000 --> 00:00:04.200`。
- 不要预裁掉人物头部和身体，播放器会 `contain` 完整显示。
- 不自动播放声音；文件大小建议控制在 20MB 内。

接入步骤见 [IP-VIDEO-SLOT.md](IP-VIDEO-SLOT.md)。**不要在视频尚未到位时配置 `ip.video` 或把 `ip.status` 设为 `ready`。**

## 3. 品牌与图形

- 当前 Logo 是项目方提供的透明 PNG 书法字标；公共素材使用同一 Alpha 图像的四个重着色版本：
  - 米白 `#E9DEC8`、墨褐 `#2B251D`、暗金 `#B2996C`、赭石 `#8D7048`。
- 替换方式：覆盖 `public/assets/brand/logo-*.png`，或在 `src/components/Brand.tsx` 更新文件名。保持现有高度与 `aria-label` 即可。
- 应用图标、favicon 与 PWA 图标沿用良渚灵韵系列的方形圆环节奏，未使用陶袋足鬶的写实照片作为图标。
- 分享图 `og-image.jpg` 为陶袋足鬶专用，1200×630；包含 Logo、`陶袋足鬶`、`POTTERY GUI WITH HOLLOW LEGS`、故事题签与实物图。
- 图案 `pattern-02.svg` 为本专题首页低透明度底纹；纹样为原创线条，不是考古纹样复原。
- `GuiFormDiagram` / `GuiHeatDiagram` 的原图来自 `artifact.webp` 与 `detail-01.webp`；它们是设计解释图，图注已明确非测绘、非实测。

## 4. 纹理

| 文件 | 用途 | 说明 |
| --- | --- | --- |
| `earth.webp` | 首页展厅、故事页背景 | 深色夯土分层；与局部柔光叠加 |
| `paper.webp` | 记忆页、档案、弹层、信笺 | 手工纸纤维；作为材质表面，不遮盖正文 |
| `grain.jpg` | 全站 | 256px 重复的胶片颗粒，低透明度叠加 |

当前体积约 18K / 48K / 25K。替换纹理时请保持同名与相近亮度；避免高对比噪点，纸纹要能承托深色宋体正文。

## 5. 系列缩略图

`public/assets/series/` 中的图片只用于系列抽屉和主站入口识别，不参与本站正文：

- `yucong.webp` 是上一站玉琮主图。
- `qibei.svg`、`caihu.svg`、`taoding.svg` 是上一站的原创矢量造型示意。
- 这些资产的版权/来源与主站一致：展示图，不宣称考古复原。

如果某件器物将来也拥有独立专题站，只需更新 `src/data/series.ts` 的 `externalUrl` 与缩略图；不会影响陶袋足鬶的数据与记忆隔离。

## 6. 压缩与性能

- 主图与局部均已为 WebP；首页只加载当前文物的主图、纹样与纹理。
- 当前参考体积：
  - `artifact.webp` 129K；`detail-01.webp` 93K；`detail-02.webp` 63K；
  - 纸张 48K、夯土 18K、颗粒 25K；分享图约 110K；
  - `public/assets` 总量约 0.95MB（不含未来数字人视频）。
- 如提供高分辨率原图，请至少保留 1800px 长边，方便后来的视网膜屏和分享图使用；本项目当前保留原始文件，以便替换后重导出。
- 不要一次预加载 4 个以上高分辨率图片；首页与故事页当前只加载必要素材。

## 7. 替换后检查

- 首页、故事页、档案、记忆页、系列抽屉与信笺印章使用同一份数据；
- 在 360×800、375×812、390×844、430×932、768×1024、1024×768、1440×900 下检查是否出现横向溢出；
- 竖构图器物主图是否保持透明背景、无白边黑边；
- 桌面首页展签是否仍位于器物下方，不覆盖袋足；
- 两张解释图的虚线、编号与图注是否正确；
- `ip.status: reserved` 时不应出现视频请求、播放钮或空海报；
- 接入视频后检查 Tab 切换暂停与进度保留、字幕、全屏与原生回退；
- 删除或替换任何素材后，同步更新 `docs/screenshots`。
