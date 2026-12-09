// 站点信息：改成你自己的昵称、简介和联系方式
import avatar from './assets/images/avatar-github.jpg';
import ogCover from './assets/images/og-cover.svg';

export const SITE = {
  title: '我的博客',
  nickname: 'W.W',
  description: '记录我做过的项目、学习心得和每天的进步。',
  bio: '一个正在学习前端开发的人，喜欢把学到的东西写下来。',
  avatar,
  ogImage: ogCover,
  github: 'https://github.com/your-name',
  email: 'your-name@example.com',
} as const;

// 顶部导航
export const NAV = [
  { href: '/', label: '首页' },
  { href: '/projects', label: '项目' },
  { href: '/blog', label: '文章' },
  { href: '/archive', label: '归档' },
  { href: '/notes', label: '日志' },
  { href: '/about', label: '关于' },
  { href: '/search', label: '搜索' },
] as const;
