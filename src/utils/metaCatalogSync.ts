import fs from 'fs';
import path from 'path';
import * as defaultExporter from './metaCatalogExport.ts';
import type { MetaCatalogPayload, MetaCatalogRow } from './metaCatalogExport.ts';

export interface MetaExporterModule {
  normalizeBaseUrl: (rawUrl?: string) => string;
  buildMetaCatalogRows: (baseUrl?: string) => MetaCatalogRow[];
  buildMetaCatalogPayload: (baseUrl?: string) => MetaCatalogPayload;
  buildMetaCatalogCsv: (baseUrl?: string) => string;
  buildMetaCatalogXlsxBuffer: (baseUrl?: string) => Promise<Buffer>;
}

export interface MetaSyncResult {
  synced: boolean;
  skipped?: boolean;
  mode: 'graph_api_batch' | 'graph_api_batch_and_feed' | 'feed_only';
  catalogVersion: string;
  totalItems: number;
  syncedAt: string;
  batchHandles?: string[];
  feedUploadId?: string;
  message: string;
  error?: string;
}

interface MetaSyncState {
  lastSyncedVersion: string | null;
  lastSyncedAt: string | null;
  lastResult: MetaSyncResult | null;
}

const syncState: MetaSyncState = {
  lastSyncedVersion: null,
  lastSyncedAt: null,
  lastResult: null,
};

let inflightSync: Promise<MetaSyncResult> | null = null;

export async function writeStaticMetaCatalogFiles(
  targetDir: string,
  baseUrl?: string,
  exporter: MetaExporterModule = defaultExporter
): Promise<{ version: string; totalItems: number; files: string[] }> {
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  const origin = exporter.normalizeBaseUrl(baseUrl || process.env.PUBLIC_BASE_URL);
  const payload = exporter.buildMetaCatalogPayload(origin);
  const csv = exporter.buildMetaCatalogCsv(origin);
  const xlsxBuffer = await exporter.buildMetaCatalogXlsxBuffer(origin);

  const csvPath = path.join(targetDir, 'meta-catalog.csv');
  const xlsxPath = path.join(targetDir, 'meta-catalog.xlsx');
  const jsonPath = path.join(targetDir, 'catalog.json');

  fs.writeFileSync(csvPath, csv, 'utf8');
  fs.writeFileSync(xlsxPath, xlsxBuffer);
  fs.writeFileSync(jsonPath, JSON.stringify(payload, null, 2), 'utf8');

  return {
    version: payload.version,
    totalItems: payload.totalItems,
    files: [csvPath, xlsxPath, jsonPath],
  };
}

export function isMetaGraphSyncConfigured(): boolean {
  return Boolean(
    (process.env.META_CATALOG_ID || '').trim() &&
      (process.env.META_ACCESS_TOKEN || '').trim()
  );
}

export async function syncCatalogWithMeta(options?: {
  baseUrl?: string;
  force?: boolean;
  exporter?: MetaExporterModule;
}): Promise<MetaSyncResult> {
  if (inflightSync) {
    return inflightSync;
  }

  const run = async (): Promise<MetaSyncResult> => {
    const exporter = options?.exporter || defaultExporter;
    const origin = exporter.normalizeBaseUrl(options?.baseUrl || process.env.PUBLIC_BASE_URL);
    const payload = exporter.buildMetaCatalogPayload(origin);
    const now = new Date().toISOString();

    const catalogId = (process.env.META_CATALOG_ID || '').trim();
    const accessToken = (process.env.META_ACCESS_TOKEN || '').trim();
    const productFeedId = (process.env.META_PRODUCT_FEED_ID || '').trim();
    const graphVersion = (process.env.META_GRAPH_API_VERSION || 'v22.0').trim();

    if (!catalogId || !accessToken) {
      const result: MetaSyncResult = {
        synced: false,
        mode: 'feed_only',
        catalogVersion: payload.version,
        totalItems: payload.totalItems,
        syncedAt: now,
        message:
          'Live Meta feed endpoints (/meta-catalog.csv, /meta-catalog.xlsx, /api/catalog) are up to date. Set META_CATALOG_ID and META_ACCESS_TOKEN to enable instant Graph API push.',
      };
      syncState.lastResult = result;
      return result;
    }

    if (!options?.force && syncState.lastSyncedVersion === payload.version) {
      return {
        synced: true,
        skipped: true,
        mode: productFeedId ? 'graph_api_batch_and_feed' : 'graph_api_batch',
        catalogVersion: payload.version,
        totalItems: payload.totalItems,
        syncedAt: syncState.lastSyncedAt || now,
        message: `Meta Catalog is already synced at version ${payload.version} (${payload.totalItems} items).`,
      };
    }

    try {
      const batchEndpoint = `https://graph.facebook.com/${encodeURIComponent(
        graphVersion
      )}/${encodeURIComponent(catalogId)}/items_batch`;

      const batchBody = {
        item_type: 'PRODUCT_ITEM',
        allow_upsert: true,
        requests: payload.items.map((item) => ({
          method: 'UPDATE',
          data: {
            id: item.id,
            title: item.title,
            description: item.description,
            availability: item.availability,
            condition: item.condition,
            price: item.price,
            link: item.link,
            image_link: item.image_link,
            brand: item.brand,
            google_product_category: item.google_product_category,
            fb_product_category: item.fb_product_category,
            custom_label_0: item.custom_label_0,
            custom_label_1: item.custom_label_1,
          },
        })),
      };

      const batchRes = await fetch(batchEndpoint, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(batchBody),
      });

      const batchJson = (await batchRes.json().catch(() => ({}))) as {
        handles?: string[];
        error?: { message?: string };
      };

      if (!batchRes.ok) {
        const errMessage =
          batchJson.error?.message || `Meta Graph API responded with HTTP ${batchRes.status}`;
        const failedResult: MetaSyncResult = {
          synced: false,
          mode: productFeedId ? 'graph_api_batch_and_feed' : 'graph_api_batch',
          catalogVersion: payload.version,
          totalItems: payload.totalItems,
          syncedAt: now,
          message: 'Meta Graph API batch sync failed.',
          error: errMessage,
        };
        syncState.lastResult = failedResult;
        return failedResult;
      }

      let feedUploadId: string | undefined;
      if (productFeedId) {
        const feedEndpoint = `https://graph.facebook.com/${encodeURIComponent(
          graphVersion
        )}/${encodeURIComponent(productFeedId)}/uploads`;
        const feedRes = await fetch(feedEndpoint, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            url: `${origin}/meta-catalog.csv`,
          }),
        });
        if (feedRes.ok) {
          const feedJson = (await feedRes.json().catch(() => ({}))) as { id?: string };
          feedUploadId = feedJson.id;
        }
      }

      syncState.lastSyncedVersion = payload.version;
      syncState.lastSyncedAt = now;

      const successResult: MetaSyncResult = {
        synced: true,
        mode: productFeedId ? 'graph_api_batch_and_feed' : 'graph_api_batch',
        catalogVersion: payload.version,
        totalItems: payload.totalItems,
        syncedAt: now,
        batchHandles: batchJson.handles,
        feedUploadId,
        message: `Successfully pushed ${payload.totalItems} catalog items to Meta Catalog (${catalogId}).`,
      };
      syncState.lastResult = successResult;
      return successResult;
    } catch (err) {
      const errMessage = err instanceof Error ? err.message : 'Unknown network error';
      const failedResult: MetaSyncResult = {
        synced: false,
        mode: productFeedId ? 'graph_api_batch_and_feed' : 'graph_api_batch',
        catalogVersion: payload.version,
        totalItems: payload.totalItems,
        syncedAt: now,
        message: 'Meta Graph API sync request failed.',
        error: errMessage,
      };
      syncState.lastResult = failedResult;
      return failedResult;
    }
  };

  inflightSync = run().finally(() => {
    inflightSync = null;
  });

  return inflightSync;
}

export function getMetaSyncStatus(
  baseUrl?: string,
  exporter: MetaExporterModule = defaultExporter
) {
  const payload = exporter.buildMetaCatalogPayload(baseUrl || process.env.PUBLIC_BASE_URL);
  return {
    catalogVersion: payload.version,
    totalItems: payload.totalItems,
    graphApiConfigured: isMetaGraphSyncConfigured(),
    inSyncWithGraphApi:
      isMetaGraphSyncConfigured() && syncState.lastSyncedVersion === payload.version,
    lastSyncedVersion: syncState.lastSyncedVersion,
    lastSyncedAt: syncState.lastSyncedAt,
    lastResult: syncState.lastResult,
  };
}
