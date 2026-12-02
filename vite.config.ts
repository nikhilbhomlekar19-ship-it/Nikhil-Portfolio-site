import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'

// Adds og:url / og:image / canonical only when the real public URL is known.
// Set VITE_SITE_URL at build time (see DEPLOY.md). Without it, no placeholder tags are emitted.
function socialMeta(siteUrl: string | undefined): Plugin {
  return {
    name: 'social-meta',
    transformIndexHtml() {
      if (!siteUrl) return []
      const base = siteUrl.replace(/\/$/, '')
      return [
        { tag: 'link', attrs: { rel: 'canonical', href: `${base}/` }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:url', content: `${base}/` }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:image', content: `${base}/og-image.png` }, injectTo: 'head' },
        { tag: 'meta', attrs: { name: 'twitter:image', content: `${base}/og-image.png` }, injectTo: 'head' },
      ]
    },
  }
}

// Preloads the two Latin font files so text renders in its final font and the hero does not reflow.
function preloadFonts(): Plugin {
  let base = '/'
  return {
    name: 'preload-fonts',
    configResolved(config) {
      base = config.base
    },
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        if (!ctx.bundle) return []
        return Object.keys(ctx.bundle)
          .filter((file) => /(public-sans|source-serif-4)-latin-wght-normal-.+\.woff2$/.test(file))
          .map((file) => ({
            tag: 'link',
            attrs: { rel: 'preload', as: 'font', type: 'font/woff2', crossorigin: true, href: `${base}${file}` },
            injectTo: 'head' as const,
          }))
      },
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  return {
    // '/' for Vercel/Netlify/custom domain. For GitHub Pages project sites use VITE_BASE=/<repo>/
    base: env.VITE_BASE || '/',
    plugins: [react(), preloadFonts(), socialMeta(env.VITE_SITE_URL)],
  }
})
