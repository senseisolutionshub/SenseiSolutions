import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import {
  syncCatalogWithMeta,
  writeStaticMetaCatalogFiles,
} from '../src/utils/metaCatalogSync.ts';

async function main() {
  const baseUrl = process.env.PUBLIC_BASE_URL || 'https://senseisolutions.in';
  const publicDir = path.resolve('public');
  const distDir = path.resolve('dist');

  const publicExport = await writeStaticMetaCatalogFiles(publicDir, baseUrl);
  console.log(
    `[Meta Catalog Sync] Updated public/ feed files (${publicExport.totalItems} items, version ${publicExport.version}).`
  );

  if (fs.existsSync(distDir)) {
    const distExport = await writeStaticMetaCatalogFiles(distDir, baseUrl);
    console.log(
      `[Meta Catalog Sync] Updated dist/ feed files (${distExport.totalItems} items, version ${distExport.version}).`
    );
  }

  const syncResult = await syncCatalogWithMeta({ baseUrl, force: true });
  console.log(`[Meta Catalog Sync] ${syncResult.message}`);
  if (syncResult.error) {
    console.error(`[Meta Catalog Sync] Error: ${syncResult.error}`);
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('[Meta Catalog Sync] Fatal error:', err);
  process.exit(1);
});
