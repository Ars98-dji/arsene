// Turns the single-page app into real HTML pages that search engines can read,
// and writes sitemap.xml and robots.txt. Runs after `vite build` and the SSR build.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = path.resolve('dist');
const { render, pages, SITE } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href);
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const setMeta = (html, re, value) => html.replace(re, (_m, before, after) => before + esc(value) + after);

for (const page of pages) {
  const url = SITE + (page.path === '/' ? '/' : page.path);
  let html = template.replace('<div id="root"></div>', `<div id="root">${render(page.path)}</div>`);
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(page.title)}</title>`);
  html = setMeta(html, /(<link rel="canonical" href=")[^"]*(")/, url);
  html = setMeta(html, /(<meta property="og:url" content=")[^"]*(")/, url);
  if (page.path !== '/') {
    html = setMeta(html, /(<meta property="og:title" content=")[^"]*(")/, page.title);
    html = setMeta(html, /(<meta name="description" content=")[^"]*(")/, page.description);
    html = setMeta(html, /(<meta property="og:description" content=")[^"]*(")/, page.description);
    if (page.image) html = setMeta(html, /(<meta property="og:image" content=")[^"]*(")/, page.image);
  }
  const file = page.path === '/' ? 'index.html' : page.path.slice(1) + '.html';
  fs.mkdirSync(path.dirname(path.join(dist, file)), { recursive: true });
  fs.writeFileSync(path.join(dist, file), html);
}

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    pages.map((p) => `  <url><loc>${SITE}${p.path}</loc><lastmod>${today}</lastmod><priority>${p.path === '/' ? '1.0' : '0.8'}</priority></url>`).join('\n') +
    `\n</urlset>\n`,
);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
fs.rmSync('dist-ssr', { recursive: true, force: true });
console.log(`prerendered ${pages.length} pages, sitemap.xml and robots.txt`);
