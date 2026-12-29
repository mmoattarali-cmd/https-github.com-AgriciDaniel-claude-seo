// Writes finished HTML for every page into dist/, so search engines, link
// previews and slow phones get real content before any JavaScript runs.
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { loadEnv } from 'vite'

const root = path.resolve(import.meta.dirname, '..')
const dist = path.join(root, 'dist')
const { render, getSeo, prerenderPaths, site } = await import(
  pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href
)
const template = await readFile(path.join(dist, 'index.html'), 'utf8')
const siteUrl = loadEnv('production', root).VITE_SITE_URL?.replace(/\/$/, '')

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const fonts = (await readdir(path.join(dist, 'assets')))
  .filter((f) => /(playfair-display|dm-sans)-latin-wght-normal.*\.woff2$/.test(f))
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`)

function head(url) {
  const seo = getSeo(url)
  const image = `${siteUrl ?? ''}/images/hero-1400.webp`
  const tags = [
    `<title>${escape(seo.title)}</title>`,
    `<meta name="description" content="${escape(seo.description)}" />`,
    `<meta name="robots" content="${seo.noindex ? 'noindex' : 'index, follow'}" />`,
    ...fonts,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="en_PK" />`,
    `<meta property="og:site_name" content="${escape(site.name)}" />`,
    `<meta property="og:title" content="${escape(seo.title)}" />`,
    `<meta property="og:description" content="${escape(seo.description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ]
  // Canonical URLs must be absolute, so they wait until the domain is known.
  if (siteUrl) {
    tags.push(`<link rel="canonical" href="${siteUrl}${url}" />`, `<meta property="og:url" content="${siteUrl}${url}" />`)
  }
  if (url === '/') {
    const data = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: site.name,
      description: site.description,
      areaServed: { '@type': 'Country', name: site.country },
    }
    if (siteUrl) data.url = `${siteUrl}/`
    tags.push(`<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`)
  }
  return tags.join('\n    ')
}

const page = (url) =>
  template
    .replace(/<!--seo-->[\s\S]*<!--\/seo-->/, () => head(url))
    .replace('<!--app-->', () => render(url))

const paths = prerenderPaths()
for (const url of paths) {
  const dir = path.join(dist, url)
  await mkdir(dir, { recursive: true })
  await writeFile(path.join(dir, 'index.html'), page(url))
}
await writeFile(path.join(dist, '404.html'), page('/not-found/'))
await rm(path.join(root, 'dist-ssr'), { recursive: true })
console.log(`Prerendered ${paths.length} pages and 404.html`)
