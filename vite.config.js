import { defineConfig } from 'vite';

/**
 * Public origin of the production site, used for the canonical URL, Open Graph
 * tags, structured data, robots.txt and sitemap.xml. Override at build time
 * with SITE_URL=https://example.com npm run build.
 */
const SITE_URL = (process.env.SITE_URL || 'https://js-quiz.allofcode.com').replace(/\/+$/, '');

/**
 * Fills `%SITE_URL%` in index.html and emits robots.txt / sitemap.xml for that origin.
 * The sitemap has no <lastmod>: a build date would change on every deploy, even when
 * the page didn't, and search engines learn to ignore dates like that.
 */
function seo() {
  return {
    name: 'js-quiz-seo',
    transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', SITE_URL),
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
      });
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE_URL}/</loc></url>
</urlset>
`,
      });
    },
  };
}

export default defineConfig({
  plugins: [seo()],
  worker: { format: 'es' },
  build: { target: 'es2022' },
  server: { port: 5173 },
  preview: { port: 4173 },
});
