import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const SCHEDULE_PATH = path.join(ROOT_DIR, 'promo', 'schedule-30-days.json');
const PRODUCTS_PATH = path.join(ROOT_DIR, 'site', 'src', 'data', 'products.json');
const OUT_DIR = path.join(ROOT_DIR, 'promo', 'buffer-batches');

const HUB_ORIGIN = 'https://lumoranex.github.io';
const DEFAULT_TIME = '10:00'; // Asia/Dhaka (+06:00), zero-padded 24-hr
const MAX_ROWS_PER_BATCH = 10;

// Map promo product labels -> products.json id for direct hosted media URLs
const PRODUCT_SLUG_MAP = {
  'LumoraNex Ecosystem': 'og-image',
  CoinPulse: 'coinpulse',
  'Offline PDF & Image Toolkit': 'offline-pdf-image-toolkit',
  SnapPolish: 'snappolish',
  'IDSheet Offline': 'idsheet-offline',
  'DockTray Offline Shelf': 'docktray-offline-shelf',
  'MarkCast Offline': 'markcast-offline',
  'SnapText Offline OCR': 'snaptext-offline-ocr',
  'QuickFill Offline': 'quickfill-offline',
};

// Channels managed by Buffer CSV Bulk Upload (Meta Suite handles FB/IG; Reddit is manual)
const BUFFER_CHANNELS = ['X', 'LinkedIn'];

function escapeCsv(value) {
  const str = value == null ? '' : String(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function resolveImageUrl(entry, productsById) {
  const media = entry.mediaPath ? String(entry.mediaPath) : '';
  // Buffer CSV Bulk Upload supports single direct image URL only (no .mp4 videos)
  if (media.toLowerCase().endsWith('.mp4')) {
    return '';
  }

  const slug = PRODUCT_SLUG_MAP[entry.product];
  if (slug === 'og-image') {
    return `${HUB_ORIGIN}/og-image.png`;
  }
  const prod = slug ? productsById.get(slug) : null;
  if (prod && prod.screenshots && prod.screenshots.length > 0) {
    const rel = prod.screenshots[0].src.replace(/^\.\//, '');
    return `${HUB_ORIGIN}/${rel}`;
  }
  return '';
}

function slugifyChannel(channel) {
  return channel.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

function buildRows(entries, productsById, channel) {
  const out = [];
  for (const entry of entries) {
    if (entry.mode !== 'auto') continue;
    if (!Array.isArray(entry.channels) || !entry.channels.includes(channel)) continue;
    const text = `${entry.copy.trim()}\n\n${entry.ctaUrl}`;
    const imageUrl = resolveImageUrl(entry, productsById);
    const tag = `day${String(entry.day).padStart(2, '0')}`;
    const postingTime = `${entry.date} ${DEFAULT_TIME}`;
    out.push({
      day: entry.day,
      date: entry.date,
      Text: text,
      'Image URL': imageUrl,
      Tags: tag,
      'Posting Time': postingTime,
    });
  }
  return out;
}

function writeBatchCsv(filePath, rows) {
  const headers = ['Text', 'Image URL', 'Tags', 'Posting Time'];
  const lines = [headers.join(',')];
  for (const row of rows) {
    lines.push(headers.map((h) => escapeCsv(row[h])).join(','));
  }
  fs.writeFileSync(filePath, `${lines.join('\n')}\n`, 'utf8');
}

function main() {
  const schedule = JSON.parse(fs.readFileSync(SCHEDULE_PATH, 'utf8'));
  const products = JSON.parse(fs.readFileSync(PRODUCTS_PATH, 'utf8'));
  const productsById = new Map(products.map((p) => [p.id, p]));

  fs.mkdirSync(OUT_DIR, { recursive: true });

  const windows = [
    { name: 'batch1-days01-14', minDay: 1, maxDay: 14 },
    { name: 'batch2-days15-30', minDay: 15, maxDay: 30 },
  ];

  const summary = [];
  for (const channel of BUFFER_CHANNELS) {
    const chSlug = slugifyChannel(channel);
    for (const win of windows) {
      const subset = schedule.filter((e) => e.day >= win.minDay && e.day <= win.maxDay);
      const rows = buildRows(subset, productsById, channel);
      for (let i = 0; i < rows.length; i += MAX_ROWS_PER_BATCH) {
        const chunk = rows.slice(i, i + MAX_ROWS_PER_BATCH);
        const partIdx = Math.floor(i / MAX_ROWS_PER_BATCH) + 1;
        const partSuffix = rows.length > MAX_ROWS_PER_BATCH ? `-part${partIdx}` : '';
        const filename = `${chSlug}-${win.name}${partSuffix}.csv`;
        const outPath = path.join(OUT_DIR, filename);
        writeBatchCsv(outPath, chunk);
        summary.push({
          filename,
          channel,
          rows: chunk.length,
          range: `${chunk[0].date} .. ${chunk[chunk.length - 1].date}`,
          blankImageRows: chunk.filter((r) => !r['Image URL']).length,
        });
      }
    }
  }

  console.log('Generated Buffer CSV batches:');
  for (const s of summary) {
    console.log(
      `  - ${s.filename} | ${s.channel} | ${s.rows} rows (${s.range}) | blank image (video/draft): ${s.blankImageRows}`,
    );
  }
}

main();
