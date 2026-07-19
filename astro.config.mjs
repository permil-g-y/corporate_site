// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO(要確認): 正式ドメイン確定後に差し替える(sitemap / OGP の絶対URLに使用)
const SITE_URL = 'https://dacho.example.com';

export default defineConfig({
  site: SITE_URL,
  integrations: [sitemap()],
  trailingSlash: 'never',
  build: {
    format: 'file',
    inlineStylesheets: 'auto',
  },
});
