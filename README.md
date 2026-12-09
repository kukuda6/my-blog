# 我的博客

一个中文个人博客：展示做过的项目、记录学习心得和每天的进步。

- 技术栈：Astro 7 + Tailwind CSS 4，纯静态页面
- 内容：全部用 Markdown 写，放在 `src/content/` 里
- 站内搜索、按年归档、图片自动压缩成 webp，评论可选（用环境变量开关）
- 没有数据库、没有后台、不需要登录，也不依赖任何付费服务或密钥

## 一、本地运行

需要先装好 Node.js（22.23.4 或更高版本，推荐 24）。

打开终端，进入项目文件夹，依次执行下面三条命令：

```bash
npm install
npm run dev
```

看到 `Local http://localhost:4321/` 就说明启动成功了，用浏览器打开这个地址即可预览。

改了内容或代码后保存，页面会自动刷新，不用重启。

### 其他命令

| 命令 | 作用 |
| --- | --- |
| `npm run build` | 生成正式网站，并自动生成搜索索引，产物在 `dist/` 文件夹 |
| `npm run preview` | 在本地预览构建好的网站（搜索功能要在这里才能用） |
| `npm run check` | 检查代码有没有类型错误 |

## 二、目录结构

```
src/
  consts.ts            昵称、简介、联系方式、导航菜单（改这里）
  content.config.ts    内容字段的规则（一般不用改）
  content/
    posts/             文章
    projects/          项目
    notes/             日志
  assets/images/       头像、封面图（构建时自动压缩成 webp）
  layouts/             页面骨架（页头、页脚、SEO 标签）
  components/          卡片、目录、主题切换、评论区等零件
  pages/               每个网址对应的页面
  styles/global.css    颜色变量和正文样式
public/
  favicon.svg          网站图标
```

## 三、怎么加内容

文件名用英文小写加短横线，例如 `my-first-post.md`。**文件名就是网址**：放在 `src/content/posts/my-first-post.md` 的文章，网址就是 `/blog/my-first-post`。

文件开头用两行 `---` 包起来的部分叫 frontmatter，用来写标题、日期这些信息；下面正常写 Markdown 正文。

### 新增一篇文章

新建 `src/content/posts/my-first-post.md`，粘贴下面的内容再改：

````markdown
---
title: 文章标题
date: 2026-12-10
summary: 一两句话概括这篇文章讲什么，会显示在列表页。
tags:
  - 前端
  - 随笔
cover: ../../assets/images/cover-astro.svg   # 可选，封面图；不需要就删掉这一行
draft: false                     # true 表示草稿，不会出现在网站里
---

## 小标题

正文从这里开始写。

```js
console.log('代码会有高亮');
```
````

### 新增一个项目

新建 `src/content/projects/my-project.md`：

```markdown
---
title: 项目名称
date: 2026-12-10
summary: 一句话介绍这个项目。
tech:
  - TypeScript
  - React
cover: ../../assets/images/cover-notes-app.svg
github: https://github.com/your-name/my-project   # 可选
demo: https://my-project.vercel.app               # 可选
featured: true                                    # true 才会显示在首页精选
status: 持续维护                                   # 可选，例如：已完成 / 持续维护
---

## 为什么做这个

正文从这里开始写。
```

### 新增一条日志

新建 `src/content/notes/daily-2026-12-10.md`：

```markdown
---
date: 2026-12-10
tags:      # 可选，不需要就留空
  - 前端
---

今天做了什么、学会了什么，写一两句话就行。
```

### 字段写错会怎样

构建时会直接报错，并告诉你是哪个文件、哪个字段有问题。常见的两种情况：

- 必填字段漏写了（比如文章没有 `summary`）
- 日期格式不对，要写成 `2026-12-10` 这种形式

### 换头像和封面图

把你的图片（jpg、png、svg 都行）放进 `src/assets/images/`，然后：

- 封面图：在内容文件的 `cover:` 里写相对路径，例如 `../../assets/images/my-cover.jpg`
- 头像：打开 `src/consts.ts`，在最上面加一行 `import avatar from './assets/images/my-avatar.jpg';`，再把 `avatar` 字段改成 `avatar`

构建时 Astro 会自动把图片压缩成 webp，不用自己处理。

## 四、改成你自己的信息

打开 `src/consts.ts`，改这几项：

| 字段 | 说明 |
| --- | --- |
| `nickname` | 你的昵称，显示在页头和首页 |
| `title` | 网站名字 |
| `description` | 网站简介，用在搜索结果和分享卡片上 |
| `bio` | 首页的一句话简介 |
| `github` | 你的 GitHub 主页地址 |
| `email` | 你的邮箱 |
| `avatar` | 头像图片，用 `import` 从 `src/assets/images/` 引入 |

「关于」页面的技能列表在 `src/pages/about.astro` 里，直接改文字就行。

## 五、搜索和归档

- 搜索页地址是 `/search`，从顶部导航的「搜索」进入。输入关键词会实时出结果，网址会带上 `?q=关键词`，带关键词的网址可以直接发给别人。
- 搜索索引是 `npm run build` 之后自动生成的，所以开发模式（`npm run dev`）下搜索页会提示「索引还没有生成」。要真正搜索，先 `npm run build`，再 `npm run preview`。
- 归档页地址是 `/archive`，按年份列出全部文章。
- 不想让某块内容出现在搜索结果里，给它加上 `data-pagefind-ignore`；不想让整个页面被搜到，给页面的 `BaseLayout` 传 `searchable={false}`。

## 六、评论（Giscus，可选）

评论区用的是 Giscus，评论内容存在你 GitHub 仓库的 Discussions 里，不需要数据库和服务器。

默认是关的：没有配置时，文章底部不会出现评论区。

开启步骤：

1. 在 GitHub 上给博客仓库打开 Discussions 功能，仓库要设为公开（Public）。
2. 打开 [giscus.app](https://giscus.app)，按页面提示填仓库名和分类，页面最后会给你一段代码，里面有四个 `data-` 开头的值。
3. 把项目根目录的 `.env.example` 复制一份改名为 `.env`，填上这四个值：

```bash
cp .env.example .env
```

`.env` 里的内容（等号右边换成你自己的值）：

```
PUBLIC_GISCUS_REPO=你的用户名/仓库名
PUBLIC_GISCUS_REPO_ID=R_kgDOxxxxxxx
PUBLIC_GISCUS_CATEGORY=Announcements
PUBLIC_GISCUS_CATEGORY_ID=DIC_kwDOxxxxxxx
```

4. 重新执行 `npm run build`（或重启 `npm run dev`），文章底部就会出现评论区。

部署到 Vercel 时，还要在 Vercel 项目的 **Settings → Environment Variables** 里填上这四个变量，然后重新部署一次。

不想用评论了，把 `.env` 里这四行清空再重新构建即可。

## 七、部署到 Vercel

Vercel 会自动识别 Astro 项目，不需要任何额外配置，全程免费。

### 第 1 步：把项目传到 GitHub

在项目文件夹里依次执行（`你的用户名` 换成你自己的，仓库名也可以自己定）：

```bash
git init
git add .
git commit -m "初始化博客"
git branch -M main
git remote add origin https://github.com/你的用户名/my-blog.git
git push -u origin main
```

如果提示要登录 GitHub，按提示在浏览器里授权即可。

### 第 2 步：在 Vercel 导入

1. 打开 [vercel.com](https://vercel.com)，用 GitHub 账号登录。
2. 点右上角 **Add New…** → **Project**。
3. 在列表里找到刚才的仓库，点 **Import**。
4. 页面上的设置保持默认（Framework Preset 会自动显示 Astro），直接点 **Deploy**。

等一分钟左右，Vercel 会给你一个网址，例如 `https://my-blog-xxxx.vercel.app`，点开就是你的博客。

### 第 3 步：改网站地址

部署完成后，打开 `astro.config.mjs`，把 `site` 改成 Vercel 给你的网址（或者你自己的域名）：

```js
site: 'https://my-blog-xxxx.vercel.app',
```

保存后重新提交推送，Vercel 会自动重新部署。这一步是为了让站点地图和 RSS 里的链接指向正确的地址。

### 之后怎么更新网站

以后每次改完内容，在项目文件夹里执行：

```bash
git add .
git commit -m "新增一篇文章"
git push
```

推送之后 Vercel 会自动重新构建并更新网站，不用再手动操作。

## 八、常见问题

**搜索页提示「索引还没有生成」？**
搜索索引是构建之后才有的。先执行 `npm run build`，再执行 `npm run preview`，然后打开 `http://localhost:4321/search`。

**评论区不显示？**
没有配置环境变量时评论区是隐藏的，按上面「六、评论」那一节配置好再重新构建。

**页面刷新时颜色闪一下？**
不会。主题在页面内容渲染之前就确定了。

**手机上是深色，刷新后变成浅色？**
点右上角的月亮/太阳按钮手动切换一次，之后会一直记住你的选择。

**想换强调色？**
在 `src/styles/global.css` 里改 `--accent` 的值，浅色和深色各一个。
