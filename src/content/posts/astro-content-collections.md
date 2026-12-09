---
title: 用 Astro 内容集合管理博客内容
date: 2026-12-02
summary: 内容集合把 Markdown 文件变成带类型的数据：字段写错、日期格式不对，构建时就会报错。这篇文章记录我是怎么配置它的。
tags:
  - Astro
  - 前端
cover: ../../assets/images/cover-astro.svg
draft: false
---

## 什么是内容集合

内容集合（Content Collections）是 Astro 管理内容的方式。把文章放进固定的文件夹，再用一个配置文件描述每篇文章应该有哪些字段，Astro 就会在构建时把这些 Markdown 读成结构化的数据。

好处很直接：不用手写数据，也不用担心某个字段漏写。字段缺失或类型不对时，构建会直接失败并指出是哪个文件。

## 定义集合

在 `src/content.config.ts` 里声明三个集合：文章、项目和日志。

```ts
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
```

`z.coerce.date()` 的意思是：frontmatter 里写 `2026-12-02` 这样的字符串，会自动转成日期对象，后面排序和格式化都能直接用。

## 读取内容

查询用的是 `getCollection`，它返回数组，可以传一个筛选函数。

```ts
import { getCollection } from 'astro:content';

// 草稿不展示
const posts = await getCollection('posts', ({ data }) => !data.draft);

// 按发布时间倒序
posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
```

## 渲染正文

frontmatter 用来存元信息，正文则用 `render` 渲染成组件。

```astro
---
import { render } from 'astro:content';

const { Content, headings } = await render(post);
---

<h1>{post.data.title}</h1>
<Content />
```

`headings` 里是正文中的各级标题，可以直接拿来生成文章右侧的目录，不用自己再解析一遍 Markdown。

## 小结

内容集合让「写内容」和「写页面」分开：写文章时只管 Markdown，页面里只管怎么展示。这样以后想改版式，不用动任何一篇内容。
