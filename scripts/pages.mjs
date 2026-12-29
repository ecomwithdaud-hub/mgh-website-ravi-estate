// After the build, write one HTML file per page so each has its own title and link preview.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { PATHS, SITE, metaFor } from '../src/content.js';

const html = readFileSync('dist/index.html', 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const page = (path) => {
  const m = metaFor(path);
  const url = SITE + (path === '/' ? '/' : path);
  return html
    .replace(/<!--meta-->[\s\S]*<!--\/meta-->/, `<title>${esc(m.title)}</title>
<meta name="description" content="${esc(m.description)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(m.title)}">
<meta property="og:description" content="${esc(m.description)}">
<meta property="og:image" content="${SITE}/assets/${m.image}">
<meta name="twitter:card" content="summary_large_image">
${path ? `<meta property="og:url" content="${url}">\n<link rel="canonical" href="${url}">` : '<meta name="robots" content="noindex">'}`);
};

for (const path of PATHS) {
  mkdirSync('dist' + path, { recursive: true });
  writeFileSync(`dist${path === '/' ? '' : path}/index.html`, page(path));
}
writeFileSync('dist/404.html', page(''));
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PATHS.map((p) => `<url><loc>${SITE}${p}</loc></url>`).join('\n')}\n</urlset>\n`
);
console.log(`${PATHS.length} pages written`);
