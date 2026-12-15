import ExcelJS from 'exceljs';
import { CATALOG_SERVICES } from '../data/catalogData.ts';

export interface MetaCatalogRow {
  id: string;
  title: string;
  description: string;
  availability: string;
  condition: string;
  price: string;
  link: string;
  image_link: string;
  brand: string;
  google_product_category: string;
  fb_product_category: string;
  custom_label_0: string;
  custom_label_1: string;
}

export const META_CATALOG_HEADERS: (keyof MetaCatalogRow)[] = [
  'id',
  'title',
  'description',
  'availability',
  'condition',
  'price',
  'link',
  'image_link',
  'brand',
  'google_product_category',
  'fb_product_category',
  'custom_label_0',
  'custom_label_1',
];

export function normalizeBaseUrl(rawUrl?: string): string {
  const fallback = 'https://senseisolutions.in';
  const trimmed = (rawUrl || fallback).trim().replace(/\/+$/, '');
  if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) {
    return `https://${trimmed}`;
  }
  return trimmed;
}

export function buildMetaCatalogRows(baseUrl?: string): MetaCatalogRow[] {
  const origin = normalizeBaseUrl(baseUrl);
  return CATALOG_SERVICES.map((item) => ({
    id: item.metaId,
    title: item.name,
    description: item.description,
    availability: item.availability,
    condition: item.condition,
    price: `${item.price.toFixed(2)} INR`,
    link: `${origin}/${item.linkHash}`,
    image_link: `${origin}${item.imagePath}`,
    brand: item.brand,
    google_product_category: item.googleProductCategory,
    fb_product_category: item.fbProductCategory,
    custom_label_0: item.category,
    custom_label_1: item.timeline,
  }));
}

export function computeCatalogVersion(rows: MetaCatalogRow[]): string {
  const serialized = JSON.stringify(rows);
  let h1 = 0xdeadbeef ^ serialized.length;
  let h2 = 0x41c6ce57 ^ serialized.length;
  for (let i = 0; i < serialized.length; i++) {
    const ch = serialized.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return `${(h2 >>> 0).toString(16).padStart(8, '0')}${(h1 >>> 0).toString(16).padStart(8, '0')}`;
}

export interface MetaCatalogPayload {
  brand: string;
  currency: string;
  version: string;
  updatedAt: string;
  totalItems: number;
  items: MetaCatalogRow[];
}

export function buildMetaCatalogPayload(baseUrl?: string): MetaCatalogPayload {
  const items = buildMetaCatalogRows(baseUrl);
  return {
    brand: 'Sensei Solutions',
    currency: 'INR',
    version: computeCatalogVersion(items),
    updatedAt: new Date().toISOString(),
    totalItems: items.length,
    items,
  };
}

function escapeCsvCell(value: string): string {
  if (/[",\r\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export function buildMetaCatalogCsv(baseUrl?: string): string {
  const rows = buildMetaCatalogRows(baseUrl);
  const headerLine = META_CATALOG_HEADERS.join(',');
  const dataLines = rows.map((row) =>
    META_CATALOG_HEADERS.map((col) => escapeCsvCell(row[col])).join(',')
  );
  return [headerLine, ...dataLines].join('\r\n');
}

export async function buildMetaCatalogXlsxBuffer(baseUrl?: string): Promise<Buffer> {
  const rows = buildMetaCatalogRows(baseUrl);
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'Sensei Solutions';
  workbook.created = new Date();
  workbook.modified = new Date();

  const sheet = workbook.addWorksheet('Meta Catalog', {
    views: [{ state: 'frozen', ySplit: 1 }],
  });

  sheet.columns = [
    { header: 'id', key: 'id', width: 26 },
    { header: 'title', key: 'title', width: 42 },
    { header: 'description', key: 'description', width: 64 },
    { header: 'availability', key: 'availability', width: 14 },
    { header: 'condition', key: 'condition', width: 12 },
    { header: 'price', key: 'price', width: 16 },
    { header: 'link', key: 'link', width: 42 },
    { header: 'image_link', key: 'image_link', width: 54 },
    { header: 'brand', key: 'brand', width: 18 },
    { header: 'google_product_category', key: 'google_product_category', width: 26 },
    { header: 'fb_product_category', key: 'fb_product_category', width: 24 },
    { header: 'custom_label_0', key: 'custom_label_0', width: 22 },
    { header: 'custom_label_1', key: 'custom_label_1', width: 16 },
  ];

  const headerRow = sheet.getRow(1);
  headerRow.font = { bold: true, color: { argb: 'FFFFFFFF' } };
  headerRow.fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FF065F46' },
  };
  headerRow.alignment = { vertical: 'middle', horizontal: 'left' };

  for (const row of rows) {
    const added = sheet.addRow(row);
    added.alignment = { vertical: 'top', wrapText: true };
  }

  const arrayBuffer = await workbook.xlsx.writeBuffer();
  return Buffer.from(arrayBuffer);
}
