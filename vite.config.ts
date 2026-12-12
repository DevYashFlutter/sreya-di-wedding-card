import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * The invitation's public web address, used for the WhatsApp/Facebook link
 * preview (it needs full https:// links).
 *
 * - Cloudflare (`npm run build:cloudflare`): left as a placeholder that
 *   worker/index.js replaces with the real address on every visit.
 * - Elsewhere: `SITE_URL`, or Netlify's `URL`, or the fallback below.
 */
const fixedSiteUrl = (process.env.SITE_URL || process.env.URL || 'https://nimble-haupia-3529b4.netlify.app').replace(/\/+$/, '');

// `base: './'` keeps every asset path relative, so the built `dist/` folder
// works on any static host.
export default defineConfig(({ mode }) => {
  const SITE_URL = mode === 'cloudflare' ? '__SITE_ORIGIN__' : fixedSiteUrl;
  return {
    plugins: [
      react(),
      {
        name: 'site-url',
        transformIndexHtml: (html: string) => html.replaceAll('%SITE_URL%', SITE_URL),
      },
    ],
    base: './',
    build: {
      target: 'es2019',
      assetsInlineLimit: 0,
    },
  };
});
