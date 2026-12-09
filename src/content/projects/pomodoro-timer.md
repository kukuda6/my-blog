---
title: 专注钟
date: 2026-09-12
summary: 一个番茄工作法计时器，支持自定义专注和休息时长，结束后有提示音，并统计今天完成了几个番茄。
tech:
  - Vue
  - TypeScript
  - Vite
cover: ../../assets/images/cover-pomodoro.svg
github: https://github.com/your-name/pomodoro-timer
demo: https://pomodoro-timer.vercel.app
featured: true
status: 已完成
---

## 为什么做这个

学习时很容易被手机打断。我想做一个干净到只有一个按钮的计时器：按下开始，25 分钟后提醒我休息。

## 主要功能

- 自定义专注和休息时长。
- 倒计时结束后播放提示音。
- 统计当天完成的番茄数量。
- 页面标题同步显示剩余时间，切到别的标签页也能看到。

## 技术选择

用 Vue 写界面，TypeScript 做类型检查。计时用时间戳计算，而不是每秒减一，这样即使浏览器把页面切到后台，回来后时间也是准的。

## 遇到的问题

一开始用每秒减一的方式实现，切到后台后计时会变慢。改成记录开始时间、每次用当前时间减去开始时间后，问题解决。
