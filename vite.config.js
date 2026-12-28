import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import pkg from './package.json' with { type: 'json' };

// base './' => funciona en https://usuario.github.io/cualquier-repo/
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react(), ...(mode === 'single' ? [viteSingleFile()] : [])],
  define: { __PYODIDE_VERSION__: JSON.stringify(pkg.devDependencies.pyodide) },
  build: mode === 'single' ? { outDir: 'dist-preview' } : {},
}));
