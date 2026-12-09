---
title: 读书进度
date: 2026-10-20
summary: 一个记录读书进度的小网站，输入书名和页码，自动算出还剩多少天能读完，并生成一张简单的进度图。
tech:
  - Astro
  - Tailwind CSS
  - TypeScript
cover: ../../assets/images/cover-reading-tracker.svg
github: https://github.com/your-name/reading-tracker
demo: https://reading-tracker.vercel.app
featured: true
status: 已完成
---

## 为什么做这个

我买了很多书，但经常读到一半就放下，过几个月完全忘了读到哪。这个小网站就是用来解决「我读到哪了」这个问题的。

## 主要功能

- 记录书名、总页数和当前页码。
- 根据每天计划的阅读量，算出预计读完的日期。
- 用一张进度图展示这个月的阅读情况。

## 技术选择

内容不多，页面也不复杂，所以用 Astro 直接生成静态页面。样式用 Tailwind CSS，整体保持极简。数据存在浏览器本地，不需要后端。

## 后续计划

目前已经够用，接下来打算加一个「想读的书」清单。
