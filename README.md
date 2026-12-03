# 用 AI 从零构建多科目在线判题平台

> ## 📖 [**点这里在线读教程 →**](https://cosy119.github.io/ai-build-pta/courses/01/)
>
> 仓库根目录只做入口。带目录导航、全文搜索、配图排版的正文全部在网页站里。

## 这是什么

一份从零搭建**多科目学习与自动判题平台**（my-pta）的实操教程。全程按提示词推进：每一步都给可以直接粘贴的提示词，AI 负责实现，你负责验收。

- 前端：单文件网页，题目浏览 + 代码编辑
- 后端：本机 Python 服务，编译执行 + 逐点判题
- 数据层：JSON 题库，含题面、测试点、分值配置
- 最小验收目标：先跑通一道编程题 —— 输入代码、提交、看到得分

## 链接

| 入口 | 地址 |
| --- | --- |
| 在线教程（正文） | https://cosy119.github.io/ai-build-pta/courses/01/ |
| 教程目录 | https://cosy119.github.io/ai-build-pta/courses/ |
| 站点首页 | https://cosy119.github.io/ai-build-pta/ |
| 成品项目 my-pta | https://github.com/cosy119/my-pta |

## 仓库结构

```text
docs/
├── index.md                      站点首页
├── courses/
│   ├── index.md                  教程目录
│   └── 01/index.md               教程正文
├── public/course-assets/01/      正文配图（27 张）
└── .vitepress/config.mts         站点配置（base = /ai-build-pta/）
.github/workflows/deploy.yml      推 main 自动构建并部署 GitHub Pages
```

## 本地预览

```bash
npm install
npm run docs:dev      # http://localhost:5173/ai-build-pta/
npm run docs:build    # 构建产物在 docs/.vitepress/dist
```

## 加新教程

1. 新建 `docs/courses/02/index.md`
2. 图片放 `docs/public/course-assets/02/`，正文里写 `/course-assets/02/图片名.png`（不要手写 base，VitePress 会自动拼）
3. 在 `docs/.vitepress/config.mts` 的 `sidebar` 里加一行

推送到 `main` 后 Actions 会自动重新部署。
