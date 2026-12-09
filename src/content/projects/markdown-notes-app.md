---
title: 轻记
date: 2026-11-15
summary: 一个本地优先的 Markdown 笔记应用，支持双栏实时预览、标签整理和全文搜索，数据全部保存在浏览器里。
tech:
  - TypeScript
  - React
  - Vite
cover: ../../assets/images/cover-notes-app.svg
github: https://github.com/your-name/markdown-notes-app
demo: https://markdown-notes-app.vercel.app
featured: true
status: 持续维护
---

## 为什么做这个

我习惯用 Markdown 记笔记，但试过的几个工具要么需要登录，要么必须联网。我想要一个打开就能写、关掉也不会丢内容的编辑器，于是自己动手做了一个。

## 主要功能

- 双栏编辑：左边写 Markdown，右边实时预览。
- 标签整理：给笔记打标签，按标签筛选。
- 全文搜索：输入关键词，标题和正文一起匹配。
- 本地保存：内容存在浏览器的本地存储里，不需要账号。

## 技术选择

用 React 管理界面状态，Vite 做开发和打包，TypeScript 保证类型安全。Markdown 解析交给成熟的库，自己只处理编辑和预览的同步。

## 遇到的问题

最麻烦的是输入时的预览同步：每敲一个字就重新渲染整篇内容，笔记长了会卡。解决办法是给渲染加一个很短的延迟，只在用户停顿时更新预览。

## 后续计划

- 支持导出成 PDF。
- 增加快捷键，减少鼠标操作。
