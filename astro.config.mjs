// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// 現在は GitHub Pages のプロジェクトページ（サブパス /website/）で先行公開中。
// Phase 4 で独自ドメイン codeforsoka.org（ルート配信）へ移行する際は
//   site: 'https://codeforsoka.org', base: '/'（または削除）に変更し、public/CNAME を追加する。
// BaseLayout はベースパスを考慮して URL を生成しているため、この2値の変更だけで移行できる。
export default defineConfig({
  site: 'https://codeforsoka.github.io',
  base: '/website',
  integrations: [tailwind(), sitemap()],
});
