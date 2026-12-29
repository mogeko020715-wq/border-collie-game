import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { DEMO_FULL_ONLY_EVENT_IDS, DEMO_RANDOM_EVENT_IDS } from './src/game/edition'
import { demoContentFilter } from './scripts/demo-content-filter.mjs'

export default defineConfig(({ mode }) => {
  const demo = mode === 'demo' || mode === 'minitool-demo'
  const miniTool = mode === 'minitool' || mode === 'minitool-demo'
  return {
    base: './',
    define: {
      __MINI_TOOL__: miniTool ? 'true' : 'false',
    },
    plugins: [
      react(),
      ...(demo ? [demoContentFilter(DEMO_RANDOM_EVENT_IDS, DEMO_FULL_ONLY_EVENT_IDS)] : []),
      {
        name: 'mini-tool-classic-html',
        apply: 'build',
        transformIndexHtml: {
          order: 'post',
          handler(html) {
            return html
              .replace(/<script type="module" crossorigin /g, '<script defer ')
              .replace(/<link rel="modulepreload"[^>]*>/g, '')
          },
        },
      },
    ],
    build: {
      target: ['es2017', 'chrome61'],
      cssTarget: 'chrome61',
      modulePreload: false,
      outDir: miniTool ? 'dist-minitool' : 'dist',
      emptyOutDir: !demo,
      rollupOptions: {
        input: fileURLToPath(new URL(demo ? './demo.html' : './index.html', import.meta.url)),
        output: {
          format: 'iife',
          inlineDynamicImports: true,
        },
      },
    },
    server: {
      host: '127.0.0.1',
      port: 3001,
    },
  }
})
