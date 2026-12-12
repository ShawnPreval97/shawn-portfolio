import { build, defineConfig } from 'vite'
import { dirname, resolve } from 'node:path'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { createElement } from 'react'
import { renderToString, renderToStaticMarkup } from 'react-dom/server'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import mdx from '@mdx-js/rollup'

const rootDir = dirname(fileURLToPath(import.meta.url))
const components = () => [
  { enforce: 'pre', ...mdx() },
  react({ include: /\.(jsx|js|mdx|md|tsx|ts)$/ }),
]

// Render the same React tree for browsers and crawlers, including the
// production asset URLs. The temporary server bundle is never published.
function prerenderHome() {
  const pages = new Map()
  return {
    name: 'prerender-home',
    apply: 'build',
    async transformIndexHtml(html, ctx) {
      if (ctx.filename !== resolve(rootDir, 'index.html')) return
      const outDir = await mkdtemp(resolve(rootDir, '.prerender-'))
      try {
        await build({
          configFile: false,
          plugins: components(),
          publicDir: false,
          logLevel: 'warn',
          build: {
            ssr: resolve(rootDir, 'PortfolioPages.jsx'),
            outDir,
            rollupOptions: { output: { entryFileNames: 'home.mjs' } },
          },
        })
        const { default: PortfolioPage, Home } = await import(pathToFileURL(resolve(outDir, 'home.mjs')).href)
        const css = Array.from(html.matchAll(/<link rel="stylesheet"[^>]*href="([^"]+)"/g), m => m[1])
        if (!css.length) throw new Error('Missing portfolio styles')
        pages.clear()
        for (const slug of PortfolioPage.slugs) {
          const page = renderToStaticMarkup(createElement(PortfolioPage, { slug, css }))
          pages.set(slug, '<!doctype html>' + page)
        }
        const markup = renderToString(createElement(Home))
        const root = '<div id="root"></div>'
        if (!html.includes(root)) throw new Error('Homepage mount point is missing')
        return html.replace(root, () => `<div id="root">${markup}</div>`)
      } finally {
        await rm(outDir, { recursive: true, force: true })
      }
    },
    generateBundle: {
      order: 'post',
      async handler(_, bundle) {
        const client = Object.values(bundle).find(file=>file.type==='chunk' && file.name==='portfolioClient')
        if (!client) throw new Error('Missing site analytics and calculator script')
        const withClient = html => html.replace('</body>', '<script type="module" src="/'+client.fileName+'"></script></body>')
        for(const file of Object.values(bundle)) {
          if(file.type==='asset' && file.fileName.endsWith('.html')) file.source=withClient(file.source)
        }
        this.emitFile({type:'asset',fileName:'shawn-social.jpg',source:await readFile(resolve(rootDir,'shawn-social.jpg'))})
        this.emitFile({type:'asset',fileName:'mark.svg',source:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="9" fill="#faf9f5"/><text x="5" y="47" font-size="43" font-weight="bold" font-family="Georgia,serif" font-style="italic" letter-spacing="-4" fill="#1e211f">SP</text><circle cx="55" cy="44" r="4" fill="#ae381b"/></svg>'})
        if (!pages.size) throw new Error('No portfolio pages rendered')
        for (const [slug, source] of pages) {
          this.emitFile({ type: 'asset', fileName: slug + '/index.html', source: withClient(source) })
        }
        const base = await readFile(resolve(rootDir, 'public/sitemap.xml'), 'utf8')
        const urls = Array.from(pages.keys(), slug =>
          '  <url><loc>https://shawnpreval.org/' + slug + '/</loc></url>'
        )
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml',
          source: base.replace('</urlset>', [...urls, '</urlset>'].join('\n')) })
      },
    },
  }
}

export default defineConfig({
  plugins: [...components(), tailwindcss(), prerenderHome()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(rootDir, 'index.html'),
        portfolioClient: resolve(rootDir, 'portfolio-client.js'),
        'medical-tourism-marketing': resolve(
          rootDir,
          'medical-tourism-marketing/index.html',
        ),
      },
    },
  },
})
