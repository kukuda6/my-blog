import type { APIContext } from 'astro';

export function GET({ site }: APIContext) {
  const base = (site ?? new URL('https://majestic-manatee-3e7384.netlify.app')).href.replace(/\/$/, '');
  const body = `User-agent: *
Allow: /

Sitemap: ${base}/sitemap-index.xml
`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
