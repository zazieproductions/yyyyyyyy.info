/**
 * vite.config.js — optional DX wrapper, not required for production artifact.
 * Keeps index.html as-is, preserves inline generative CSS unminified.
 */
export default {
  server: {
    port: 5173,
    open: false,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    // Keep index.html entry, no bundling of inline <style> (preserve readability)
    rollupOptions: {
      input: {
        main: './index.html'
      }
    },
    minify: false
  },
  esbuild: {
    // Don't minify HTML/CSS inside index for archival clarity
    minify: false
  },
  preview: {
    port: 4173
  }
}
