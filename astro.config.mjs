import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// 部署前把 site 改成你自己的网站地址（Netlify 分配的地址或自定义域名）
export default defineConfig({
  site: 'https://majestic-manatee-3e7384.netlify.app',
  output: 'static',
  // 保留行内元素之间的空格，避免中英文混排时文字粘连
  compressHTML: true,
  // 链接进入视口就提前预取页面，点击时几乎无需等待
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
  integrations: [sitemap()],
  image: {
    // 站内封面和头像都是自己写的 SVG（纯图形、不含脚本），允许 Astro 把它们转成 webp。
    // 如果你以后要处理来历不明的 SVG，请删掉这一项。
    dangerouslyProcessSVG: true,
  },
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      // 不写死默认颜色，由 CSS 根据深浅色主题切换
      defaultColor: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
