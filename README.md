# Lumière · 摄影作品集（Photographer Portfolio）

一位独立摄影师的作品集单页应用：作品分类浏览、心动收藏、约拍咨询、沉浸式看图，外加一个本地管理后台。

React 19 + TypeScript + Vite 6，**纯前端、无后端、无需任何 API Key**，数据来自 `constants.ts` 的演示内容，收藏存在 `localStorage`。

## 快速开始

```bash
npm install
npm run dev
```

打开 <http://localhost:3000>。

生产构建：

```bash
npm run build      # 产物在 dist/
npm run preview    # 本地预览构建结果
```

## 功能

- **作品流**：全部 / 多巴胺写真 / 情绪特写 / 城市漫游 / 胶片记忆分类筛选
- **心动收藏**：点赞作品，收藏结果本地持久化，收藏页统一查看
- **作品详情**：笔记式详情、拍摄地点与日期、沉浸式大图查看器
- **约拍咨询**：弹窗表单，自动带上当前作品作为意向
- **摄影师名片**：简介、标签、社交入口、拍摄指南
- **管理后台**：作品与数据概览（演示数据，可在页面内切换角色）

## 技术栈

| 层 | 选型 |
| --- | --- |
| 框架 | React 19 + TypeScript |
| 构建 | Vite 6 |
| 图标 | lucide-react |
| 样式 | 内联样式（无 UI 框架、无 Tailwind） |
| 数据 | 本地 mock（`constants.ts`）+ `localStorage` |

## 目录结构

```
App.tsx                 # 页面与全局状态
components/             # PhotoCard、NoteDetail、ImmersiveViewer、AdminDashboard 等
constants.ts            # 演示作品、摄影师信息、分类
services/storage.ts     # localStorage 收藏
types.ts                # 类型定义
vite.config.ts          # Vite 配置（端口 3000）
```

## 说明

- 演示项目的图片为外链资源，首次加载需要联网；
- 没有真实后端与登录，管理后台仅在前端切换角色，数据不落库；
- 若要接真实后端，可把 `constants.ts` 的数据源替换为 API，`services/` 加一层请求封装即可。
