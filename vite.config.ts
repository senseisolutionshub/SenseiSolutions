import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';
import {
  syncCatalogWithMeta,
  writeStaticMetaCatalogFiles,
} from './src/utils/metaCatalogSync.ts';

function metaCatalogBuildPlugin(): Plugin {
  return {
    name: 'meta-catalog-build-export',
    async closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const publicDir = path.resolve(__dirname, 'public');
      const baseUrl = process.env.PUBLIC_BASE_URL || 'https://senseisolutions.in';

      if (fs.existsSync(publicDir)) {
        await writeStaticMetaCatalogFiles(publicDir, baseUrl);
      }
      if (fs.existsSync(distDir)) {
        const result = await writeStaticMetaCatalogFiles(distDir, baseUrl);
        console.log(
          `[Meta Catalog Build] Exported ${result.totalItems} items (v${result.version}) to dist/`
        );
      }

      const syncResult = await syncCatalogWithMeta({ baseUrl, force: true });
      console.log(`[Meta Catalog Build] ${syncResult.message}`);
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), metaCatalogBuildPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
