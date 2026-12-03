import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'electron-vite';

export default defineConfig({
  main: {
    build: {
      // Bundle everything (only Electron and Node's own modules stay outside): the installer
      // then carries just the built app, not node_modules (every package is a devDependency).
      externalizeDeps: false,
    },
  },
  preload: {
    build: {
      externalizeDeps: false,
      rollupOptions: { output: { format: 'cjs' } },
    },
  },
  renderer: {
    plugins: [react(), tailwindcss()],
    build: {
      // Fonts stay files, however small: the CSP allows fonts from the app bundle only
      // (`font-src 'self'`), so a font inlined as a data: URL would be blocked.
      assetsInlineLimit: (filePath) =>
        /\.(woff2?|ttf|otf|eot)$/i.test(filePath) ? false : undefined,
    },
    // `@/` is the renderer's source, as shadcn/ui's components import it (components.json).
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src/renderer/src', import.meta.url)) },
    },
  },
});
