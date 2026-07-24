// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// 独自ドメイン運用のため base は不要。デプロイ先の本番URLを指定。
export default defineConfig({
  site: 'https://codeforsoka.org',
  integrations: [tailwind(), sitemap()],
});
