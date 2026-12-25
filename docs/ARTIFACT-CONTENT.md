# 文物内容配置说明

本站是「陶袋足鬶」的单件专题站，全部器物内容由 `src/data/artifacts/taogui.json` 驱动。路由、首页、故事页、数字 IP、档案、时间轴、信笺与记忆册共用同一份数据；替换内容时只改 JSON 与素材，不改页面。

- 数据接口：`src/types/artifact.ts`
- 当前数据：`src/data/artifacts/taogui.json`
- 当前路由：`/artifact/taogui`、`/artifact/taogui/story`、`/artifact/taogui/memory`
- 系列五件：`src/data/series.ts`（仅系列抽屉使用）
- 原始档案：`docs/source/陶袋足鬶-文物档案.docx`

## 1. 顶层字段

| 字段 | 类型 | 用途 |
| --- | --- | --- |
| `slug` | string | 路由与记忆隔离键；本站固定为 `taogui` |
| `order` | number | 系列序号，本站为 2 |
| `seriesLabel` | string | 展示用系列编号 `NO. 02 / 05` |
| `archiveCode` | string | 档案号 `LZ · TG 02` |
| `name` | string | 中文名；首页、故事页主标题 |
| `officialName` | string? | 更正式的名称；概览与信笺 |
| `englishName` | string | 英文全称 |
| `englishNameShort` | string? | 首页展签、系列抽屉使用的英文短名 |
| `tagline` | string | 故事页副标题与情绪题签 |
| `summary` | string | 页面描述与分享摘要 |
| `contentStatus` | `complete` / `pending` | 控制是否展示档案；本站为 `complete` |
| `contentNotice` | string? | `pending` 时的说明 |
| `heroLine` | string? | 档案概览的次级题注 |
| `visual` | object | 主视觉、局部图与辅助色 |
| `ip` | object | 数字 IP、口播文稿与影像位 |
| `overview` | string[]? | 文物概览段落 |
| `overviewQuote` | string? | 概览引文 |
| `highlights` | object[]? | 关键信息；必须有文档依据 |
| `basicInfo` | object[]? | 基础档案条目 |
| `basicInfoNote` | string? | 基础档案脚注 |
| `sections` | object[]? | 器物之形、功能之巧、匠作之技、文明之意等 |
| `sources` | object[]? | 资料来源与授权说明 |
| `cardAccent` | string? | 卡片/系列辅助色 |

## 2. `visual`

```json
"visual": {
  "src": "/assets/artifacts/taogui/artifact.webp",
  "alt": "良渚文化陶袋足鬶实物图像",
  "kind": "photograph",
  "status": "provided",
  "note": "项目方提供实物图像",
  "heroDetailSrc": "/assets/artifacts/taogui/detail-02.webp",
  "pattern": "/assets/patterns/pattern-02.svg",
  "accent": "#A87347",
  "accentName": "陶火赭"
}
```

| 字段 | 用途 |
| --- | --- |
| `src` | 主图路径；使用 `/assets/...`，构建时自动拼上 Vite base |
| `alt` | 无障碍与 SEO 替代文本 |
| `kind` | `photograph` 或 `illustration` |
| `status` | `provided` 或 `placeholder` |
| `note` | 图像来源或替换说明 |
| `heroDetailSrc` | 故事页 hero 使用哪张局部图；省略时取最后一张局部图 |
| `pattern` | 原创几何纹样 SVG 路径 |
| `accent` / `accentName` | 状态点与系列识别的小面积辅助色 |

## 3. `ip`

当前进入的是**预留态**，而不是“角色与视频正在制作中”的泛占位：

```json
"ip": {
  "name": "陶陶",
  "englishName": "TAO TAO",
  "gender": "女",
  "role": "良渚灵韵 · 数字讲解人",
  "status": "reserved",
  "voiceStyle": "温润、亲切、富有生活气息的纪录片讲解",
  "quote": "你好，我是陶陶。愿你在一缕炊烟里，遇见五千年前的江南。",
  "intro": "陶陶是「良渚灵韵」的数字讲解人……",
  "pendingNote": "数字人口播影像位 · 已预留",
  "transcript": "陶袋足鬶——泥与火交织的生活智慧\n\n一、……",
  "transcriptNote": "文字稿依据项目方提供的《文物档案.docx》整理……"
}
```

| 字段 | 用途 |
| --- | --- |
| `status` | `ready` 视频已接入；`reserved` 口播影像位已预留；`pending` 为通用待接入 |
| `name` / `englishName` | IP 名称与英文名 |
| `gender` | 角色设定；界面不主动展示 |
| `role` | 角色身份 |
| `voiceStyle` | 预留屏上显示的配音风格说明 |
| `quote` | 第一人称引语；展示在 IP 模块 |
| `intro` | 角色/影像位介绍 |
| `pendingNote` | 预留屏中央的短状态 |
| `transcript` | 完整口播文稿，按空行分段；`一、` 等章节标题会自动使用小标题样式 |
| `transcriptNote` | 文稿来源与时长说明 |
| `video` | 当前故意缺失；接入时加在此处，见下 |

### 接入视频后的 `ip`

```json
"status": "ready",
"video": {
  "src": "/assets/artifacts/taogui/digital-human.mp4",
  "poster": "/assets/artifacts/taogui/poster.webp",
  "subtitles": "/assets/artifacts/taogui/subtitle.vtt",
  "aspectRatio": "9 / 16",
  "duration": 0,
  "captionNote": "口播文稿见下；字幕请按最终录制定稿。"
}
```

- `poster` 是自定义播放器封面，必须提供；可用成片首帧导出。
- 视频的 `object-fit: contain` 不裁切人物；不自动播放；切换 Tab 自动暂停并保留进度。
- 详细接入步骤见 [IP-VIDEO-SLOT.md](IP-VIDEO-SLOT.md)。

## 4. 档案章节

```json
"sections": [
  {
    "id": "shape",
    "number": "03",
    "kicker": "FORM",
    "title": "器物之形",
    "subtitle": "三个口袋，托住一器人间",
    "paragraphs": ["……"],
    "quote": "……",
    "diagram": "hollow-legs",
    "diagramSrc": "/assets/artifacts/taogui/artifact.webp",
    "diagramCaption": "三足中空 · 与器身连通",
    "details": [
      {
        "src": "/assets/artifacts/taogui/detail-02.webp",
        "title": "局部 · 流口与把手",
        "caption": "说明文字",
        "alt": "无障碍描述"
      }
    ]
  }
]
```

| 字段 | 用途 |
| --- | --- |
| `id` | 稳定锚点与布局键；本站使用 `shape`、`function`、`craft`、`meaning` |
| `number` | 章节编号 |
| `kicker` | 英文题眉 |
| `title` / `subtitle` | 章节标题与次级题注 |
| `paragraphs` | 正文段落；只写可确认的档案事实 |
| `processes` | 工艺步骤（用于 `craft`） |
| `quote` | 引文或档案中的关键句 |
| `details` | 局部图像及题注 |
| `diagram` | `hollow-legs`（器物之形）或 `heat`（功能之巧） |
| `diagramSrc` | 解释图使用的实际图像；`hollow-legs` 用全器，`heat` 用袋足局部 |
| `diagramCaption` | 解释图题注 |

`GuiFormDiagram` 展示三足内部连通；`GuiHeatDiagram` 展示三足受火。两者都是根据项目方文字档案制作的设计解释图，分别标注「结构示意 · 非考古测绘」与「受热方式示意 · 非实测热力分布」，不是考古测绘、实测剖面或热力分布。

## 5. `basicInfo` / `highlights` / `sources`

- `basicInfo` 展示博物馆展签式定义列表。本站只使用文档表格的 10 项；文档未给尺寸、出土信息与收藏单位，因此页面没有这些字段。
- `highlights` 为 5300 年、3 个中空袋足、3 足间受火空间、5—6 分钟口播建议时长。最后一项是项目方对数字 IP 文本的说明，不是器物实测数据。
- `sources` 应至少包含「项目提供档案」「图像与数字影像」「参考文献」三项。
- 任何新增信息都必须先进入 `docs/source` 的源文件或可核对的收藏单位资料，再写入 JSON。

## 6. 当前完成度

| 序号 | 文物 | 中文名 | IP | 主视觉 | 数字人口播 | 档案 |
| --- | --- | --- | --- | --- | --- | --- |
| 02 | 陶袋足鬶 | 陶袋足鬶 | 陶陶 | 项目方实物图，透明底 | **影像位已预留，待接入** | 项目方提供的完整文字档案 |

- 本站只承载陶袋足鬶。系列中的另外四件在 `src/data/series.ts` 中作为外部卡片链接至良渚灵韵主站，不在本站重复存储内容。
- 本器物的记忆保存在 `artifactSlug = taogui` 下；不会跑到玉琮等其他器物的页面。
- `ip.status` 为 `reserved` 时，页面不请求视频资源，也不会显示虚假播放按钮。

## 7. 后续更新

1. 变更图片：替换 `public/assets/artifacts/taogui/` 中的文件，保持文件名，或同步修改 `visual`、`details`、`diagramSrc` 与 `heroDetailSrc`。
2. 变更正文：修改 `taogui.json` 的 `overview`、`basicInfo`、`sections`、`sources`。
3. 接入 IP 视频：按 [IP-VIDEO-SLOT.md](IP-VIDEO-SLOT.md) 操作。
4. 变更系列入口：修改 `src/data/series.ts` 的 `externalUrl` 与状态。
5. 重新构建，检查 `/artifact/taogui`、`/story`、`/memory` 在 375、390、768、1024、1440 下无横向溢出。
6. 更新截图与 README 中的当前完成度。

## 8. 写作约束（重要）

- 不得虚构考古事实、文物编号、尺寸、出土信息、收藏单位与学术结论。
- 不得把其他博物馆的同类型器物资料直接套用到陶袋足鬶。
- 没有视频时保留预留态；没有实物图像时明确标注「造型示意」。
- 说明性文字可以使用克制、诗性的表达，但应与档案事实区分；`tagline`、`summary` 属于展示文案，`overview`、`basicInfo`、`sections` 才是档案事实层。
- 数字 IP 的口播文稿来自项目方文档；页面中的拟写引语与标题不增加新的器物事实。
- 引用他人文字与图像时，应补充授权与出处。
