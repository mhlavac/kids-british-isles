import { defineConfig } from 'vite'

// https://vitejs.dev/config/
export default defineConfig({
  // GitHub Pages deploys to https://<username>.github.io/<repo>/
  // Set base to match your repository name
  base: '/kids-british-isles/',

  build: {
    // Output directory for production build
    outDir: 'dist',

    // Generate source maps for debugging
    sourcemap: true,

    // Rollup options
    rollupOptions: {
      output: {
        // Ensure assets are properly chunked
        manualChunks: undefined,
      },
    },
  },
})
