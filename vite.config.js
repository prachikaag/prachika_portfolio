import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// https://vitejs.dev/config/
// `vite build --mode streamlit` produces one self-contained HTML file
// (JS, CSS, 3D models, audio all inlined) for embedding in Streamlit.
export default defineConfig(({ mode }) => {
  const streamlit = mode === 'streamlit'
  return {
    plugins: streamlit ? [react(), viteSingleFile()] : [react()],
    assetsInclude: ['**/*.glb'],
    build: streamlit
      ? { outDir: 'streamlit_build', assetsInlineLimit: 100_000_000, chunkSizeWarningLimit: 100_000 }
      : {},
  }
})
