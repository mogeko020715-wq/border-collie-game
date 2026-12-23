import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const demo = mode === 'demo'
  return {
    base: './',
    define: {
      __MINI_TOOL__: 'true',
    },
    plugins: [
      react(),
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
      outDir: 'dist',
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
