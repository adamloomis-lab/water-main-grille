// Build-time static prerender. Runs after `vite build` (client) and
// `vite build --ssr` (server bundle). For every route it server-renders the
// React tree, bakes the route's <title>, meta, canonical, OG/Twitter and
// JSON-LD into <head>, and writes dist/<route>/index.html. Then emits
// sitemap.xml and robots.txt.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')
const DIST = join(ROOT, 'dist')

const { render, getPageMeta, ALL_ROUTES, SITE_URL } = await import(
  join(ROOT, 'dist-server', 'entry-server.js')
)

const template = readFileSync(join(DIST, 'index.html'), 'utf-8')

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

function headBlock(meta) {
  const tags = [
    `<link rel="canonical" href="${esc(meta.canonical)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="The Water Main Grille" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${esc(meta.canonical)}" />`,
    `<meta property="og:image" content="${esc(meta.ogImage)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="The brick storefront of The Water Main Grille on Main Street in Wadsworth, Ohio" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${esc(meta.ogImage)}" />`,
  ]
  for (const node of meta.jsonLd) {
    tags.push(
      `<script type="application/ld+json">${JSON.stringify(node).replace(/</g, '\\u003c')}</script>`,
    )
  }
  return tags.join('\n    ')
}

function buildPage(route) {
  const meta = getPageMeta(route)
  const appHtml = render(route)

  return template
    .replace(
      /<meta\s+name="robots"[^>]*>/,
      meta.noindex
        ? `<meta name="robots" content="noindex, follow" />`
        : `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    )
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace(
      /<meta\s+name="description"[^>]*>/,
      `<meta name="description" content="${esc(meta.description)}" />`,
    )
    .replace('<!--SEO_HEAD-->', headBlock(meta))
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
}

let count = 0
for (const route of ALL_ROUTES) {
  const page = buildPage(route)
  const outPath = route === '/' ? join(DIST, 'index.html') : join(DIST, route, 'index.html')
  mkdirSync(dirname(outPath), { recursive: true })
  writeFileSync(outPath, page)
  count++
}

// Real 404: Netlify serves dist/404.html with a 404 status for any path that has
// no prerendered file (there is no SPA catch-all rewrite in netlify.toml).
writeFileSync(join(DIST, '404.html'), buildPage('/page-not-found'))

const today = new Date().toISOString().slice(0, 10)
const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  ALL_ROUTES.map((r) => {
    const loc = `${SITE_URL}${r === '/' ? '/' : `${r}/`}`
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`
  }).join('\n') +
  `\n</urlset>\n`
writeFileSync(join(DIST, 'sitemap.xml'), sitemap)

const robots = `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
writeFileSync(join(DIST, 'robots.txt'), robots)

console.log(`✓ Prerendered ${count} routes + sitemap.xml + robots.txt`)
