import type { Plugin } from 'vite'

export function preloadChunk(entry: string): Plugin {
  return {
    name: 'preload-chunk',
    apply: 'build',
    transformIndexHtml(_html, { bundle = {} }) {
      const chunk = Object.values(bundle).find(
        (output) => output.type === 'chunk' && output.facadeModuleId?.endsWith(entry),
      )
      if (chunk?.type !== 'chunk') return []

      return [chunk.fileName, ...chunk.imports].map((file) => ({
        tag: 'link',
        attrs: { rel: 'modulepreload', crossorigin: true, href: `/${file}` },
        injectTo: 'head' as const,
      }))
    },
  }
}
