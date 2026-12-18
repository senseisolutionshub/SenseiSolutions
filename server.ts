import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import type { ViteDevServer } from 'vite';
import * as staticMetaExporter from './src/utils/metaCatalogExport.ts';
import {
  getMetaSyncStatus,
  syncCatalogWithMeta,
  writeStaticMetaCatalogFiles,
  type MetaExporterModule,
} from './src/utils/metaCatalogSync.ts';

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

function resolveRequestBaseUrl(req: Request): string {
  const configured = (process.env.PUBLIC_BASE_URL || '').trim();
  if (configured) {
    return configured;
  }
  const forwardedProto = req.get('x-forwarded-proto')?.split(',')[0]?.trim();
  const proto = forwardedProto || req.protocol || 'https';
  const host = req.get('x-forwarded-host')?.split(',')[0]?.trim() || req.get('host');
  if (host) {
    return `${proto}://${host}`;
  }
  return 'https://senseisolutions.in';
}

async function startServer() {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json());

  let viteServer: ViteDevServer | null = null;
  let lastWrittenVersion: string | null = null;

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    viteServer = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
  }

  const getExporter = async (): Promise<MetaExporterModule> => {
    if (!isProduction && viteServer) {
      for (const filePath of [
        path.resolve('src/data/catalogData.ts'),
        path.resolve('src/utils/metaCatalogExport.ts'),
      ]) {
        const modNode = viteServer.moduleGraph.getModuleById(filePath);
        if (modNode) {
          viteServer.moduleGraph.invalidateModule(modNode);
        }
      }
      const mod = await viteServer.ssrLoadModule('/src/utils/metaCatalogExport.ts');
      return mod as unknown as MetaExporterModule;
    }
    return staticMetaExporter;
  };

  const syncIfCatalogChanged = async (_requestBaseUrl?: string, force = false) => {
    const exporter = await getExporter();
    const canonicalOrigin = exporter.normalizeBaseUrl(
      process.env.PUBLIC_BASE_URL || 'https://senseisolutions.in'
    );
    const payload = exporter.buildMetaCatalogPayload(canonicalOrigin);

    if (force || lastWrittenVersion !== payload.version) {
      if (!isProduction) {
        await writeStaticMetaCatalogFiles(path.resolve('public'), canonicalOrigin, exporter);
      }
      lastWrittenVersion = payload.version;
      const syncResult = await syncCatalogWithMeta({
        baseUrl: canonicalOrigin,
        force,
        exporter,
      });
      console.log(`[Meta Catalog Sync] ${syncResult.message}`);
      return syncResult;
    }

    return null;
  };

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.get(['/api/catalog', '/catalog.json'], async (req: Request, res: Response) => {
    try {
      const baseUrl = resolveRequestBaseUrl(req);
      const exporter = await getExporter();
      const payload = exporter.buildMetaCatalogPayload(baseUrl);
      void syncIfCatalogChanged(baseUrl);
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.setHeader('ETag', `"${payload.version}"`);
      res.setHeader('X-Catalog-Version', payload.version);
      res.setHeader('X-Catalog-Count', String(payload.totalItems));
      res.json(payload);
    } catch (err) {
      console.error('Failed to build catalog JSON:', err);
      res.status(500).json({ error: 'Failed to generate catalog JSON' });
    }
  });

  app.get(['/api/meta-catalog.csv', '/meta-catalog.csv'], async (req: Request, res: Response) => {
    try {
      const baseUrl = resolveRequestBaseUrl(req);
      const exporter = await getExporter();
      const payload = exporter.buildMetaCatalogPayload(baseUrl);
      const csv = exporter.buildMetaCatalogCsv(baseUrl);
      void syncIfCatalogChanged(baseUrl);
      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader('Content-Disposition', 'inline; filename="sensei-solutions-meta-catalog.csv"');
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.setHeader('ETag', `"${payload.version}"`);
      res.setHeader('X-Catalog-Version', payload.version);
      res.setHeader('X-Catalog-Count', String(payload.totalItems));
      res.status(200).send(csv);
    } catch (err) {
      console.error('Failed to generate Meta catalog CSV file:', err);
      res.status(500).json({ error: 'Failed to generate CSV catalog file' });
    }
  });

  app.get(['/api/meta-catalog.xlsx', '/meta-catalog.xlsx'], async (req: Request, res: Response) => {
    try {
      const baseUrl = resolveRequestBaseUrl(req);
      const exporter = await getExporter();
      const payload = exporter.buildMetaCatalogPayload(baseUrl);
      const buffer = await exporter.buildMetaCatalogXlsxBuffer(baseUrl);
      void syncIfCatalogChanged(baseUrl);
      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      );
      res.setHeader(
        'Content-Disposition',
        'attachment; filename="sensei-solutions-meta-catalog.xlsx"'
      );
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.setHeader('ETag', `"${payload.version}"`);
      res.setHeader('X-Catalog-Version', payload.version);
      res.setHeader('X-Catalog-Count', String(payload.totalItems));
      res.status(200).send(buffer);
    } catch (err) {
      console.error('Failed to generate Meta catalog Excel file:', err);
      res.status(500).json({ error: 'Failed to generate Excel catalog file' });
    }
  });

  app.get('/api/meta-catalog/status', async (req: Request, res: Response) => {
    try {
      const baseUrl = resolveRequestBaseUrl(req);
      const exporter = await getExporter();
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.json(getMetaSyncStatus(baseUrl, exporter));
    } catch (err) {
      console.error('Failed to retrieve Meta catalog sync status:', err);
      res.status(500).json({ error: 'Failed to retrieve Meta catalog sync status' });
    }
  });

  app.post('/api/meta-catalog/sync', async (req: Request, res: Response) => {
    const syncSecret = (process.env.META_SYNC_SECRET || '').trim();
    if (syncSecret) {
      const authHeader = req.get('authorization') || '';
      if (authHeader !== `Bearer ${syncSecret}`) {
        res.status(401).json({ error: 'Unauthorized Meta catalog sync request' });
        return;
      }
    }

    try {
      const baseUrl = resolveRequestBaseUrl(req);
      const result = await syncIfCatalogChanged(baseUrl, true);
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.status(result && result.error ? 502 : 200).json(result);
    } catch (err) {
      console.error('Failed to sync Meta catalog:', err);
      res.status(500).json({ error: 'Failed to sync Meta catalog' });
    }
  });

  if (isProduction) {
    const distDir = path.resolve('dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else if (viteServer) {
    app.use(viteServer.middlewares);

    // Watch catalogData.ts in local dev (when file watching is enabled) for instant sync on save
    if (process.env.DISABLE_HMR !== 'true') {
      const catalogFilePath = path.resolve('src/data/catalogData.ts');
      if (fs.existsSync(catalogFilePath)) {
        let debounceTimer: ReturnType<typeof setTimeout> | null = null;
        fs.watch(catalogFilePath, () => {
          if (debounceTimer) clearTimeout(debounceTimer);
          debounceTimer = setTimeout(() => {
            void syncIfCatalogChanged(process.env.PUBLIC_BASE_URL, true).catch((err) => {
              console.error('[Meta Catalog Sync] Watch sync error:', err);
            });
          }, 300);
        });
      }
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Sensei Solutions server listening on http://0.0.0.0:${PORT}`);
    void syncIfCatalogChanged(process.env.PUBLIC_BASE_URL, true).catch((err) => {
      console.error('[Meta Catalog Sync] Startup sync error:', err);
    });
  });
}

startServer().catch((err) => {
  console.error('Server startup error:', err);
  process.exit(1);
});
