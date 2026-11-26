import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import svgr from 'vite-plugin-svgr'
import { preloadChunk } from './build/preload-chunk.ts'

const entryRoutes = new Set(['/', '/nfts/$id'])
const ENTRY_CHUNK_LIMIT_KB = 600

const fromRoot = (path: string) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  plugins: [
    tanstackRouter({
      autoCodeSplitting: true,
      codeSplittingOptions: {
        splitBehavior: ({ routeId }) => (entryRoutes.has(routeId) ? [] : undefined),
      },
    }),
    react(),
    preloadChunk('src/mocks/browser.ts'),
    svgr(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': fromRoot('./src'),
      'tough-cookie': fromRoot('./src/mocks/cookie-jar.ts'),
    },
  },
  build: {
    chunkSizeWarningLimit: ENTRY_CHUNK_LIMIT_KB,
  },
})
