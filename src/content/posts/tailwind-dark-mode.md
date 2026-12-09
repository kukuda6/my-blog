---
title: 深色模式：跟随系统、记住选择、刷新不闪烁
date: 2026-12-06
summary: 深色模式最常见的两个坑：刷新时闪一下白屏，以及手动切换后又被系统设置覆盖。这篇文章记录我的做法。
tags:
  - CSS
  - 前端
draft: false
---

## 想要的效果

1. 第一次访问时，跟随系统的深浅色设置。
2. 手动切换后，记住选择，刷新页面保持不变。
3. 刷新时不能先白后黑。

## 刷新闪烁的原因

闪烁是因为主题是等页面加载完才用脚本设置的。浏览器先把默认的浅色背景画出来，脚本执行后再改成深色，中间就有一下白屏。

解决办法是把设置主题的脚本放在 `<head>` 里、并且不等待页面加载，让它在任何内容渲染之前就执行。

```html
<script is:inline>
  (function () {
    var stored = localStorage.getItem('theme');
    var dark = stored
      ? stored === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.classList.toggle('dark', dark);
  })();
</script>
```

## 让样式跟着类名走

颜色不要写死，而是定义成变量。深色模式只改变量的值，页面上的颜色就整体切换了。

```css
:root {
  --bg: #ffffff;
  --fg: #18181b;
  --accent: #4f46e5;
}

.dark {
  --bg: #0c0c0e;
  --fg: #e4e4e7;
  --accent: #818cf8;
}

body {
  background-color: var(--bg);
  color: var(--fg);
}
```

配合 Tailwind CSS 时，在样式文件里声明深色模式的变体，之后 `dark:` 前缀就会跟着 `html` 上的 `dark` 类名生效：

```css
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));
```

## 切换按钮

按钮做的事情只有三步：切换类名、写入本地存储、更新无障碍属性。

```js
button.addEventListener('click', () => {
  const dark = !document.documentElement.classList.contains('dark');
  document.documentElement.classList.toggle('dark', dark);
  localStorage.setItem('theme', dark ? 'dark' : 'light');
});
```

## 别忘了系统设置会变

用户可能在打开网页后去改系统的深浅色设置。如果用户没有手动选过主题，就继续跟随系统：

```js
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
  if (!localStorage.getItem('theme')) {
    document.documentElement.classList.toggle('dark', event.matches);
  }
});
```

手动选过之后，就以用户的选择为准，不再被系统覆盖。
