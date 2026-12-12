import { build, defineConfig } from 'vite'
import { dirname, resolve } from 'node:path'
import { mkdtemp, rm } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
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
            ssr: resolve(rootDir, 'src/App.jsx'),
            outDir,
            rollupOptions: { output: { entryFileNames: 'home.mjs' } },
          },
        })
        const { default: Home } = await import(pathToFileURL(resolve(outDir, 'home.mjs')).href)
        const markup = renderToString(createElement(Home))
        const root = '<div id="root"></div>'
        if (!html.includes(root)) throw new Error('Homepage mount point is missing')
        return html.replace(root, () => `<div id="root">${markup}</div>`)
      } finally {
        await rm(outDir, { recursive: true, force: true })
      }
    },
  }
}

export default defineConfig({
  plugins: [...components(), tailwindcss(), prerenderHome()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(rootDir, 'index.html'),
        'medical-tourism-marketing': resolve(
          rootDir,
          'medical-tourism-marketing/index.html',
        ),
      },
    },
  },
})
