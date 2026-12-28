import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const SCHEDULE_PATH = path.join(ROOT_DIR, 'promo', 'schedule-30-days.json');
const OUT_DIR = path.join(ROOT_DIR, 'promo', 'buffer-batches');

const OG_IMAGE_URL = 'https://lumoranex.github.io/og-image.png';
const DEFAULT_TIME = '10:00'; // Asia/Dhaka (+06:00), zero-padded 24-hr
const MAX_ROWS_PER_BATCH = 10;

// All 3 connected Buffer Free channels:
// 1. mahfuzvirtual (X)
// 2. MAHFUZUR RAHMAN Shanto (LinkedIn personal)
// 3. Virtual Tech (Facebook Page)
const BUFFER_CHANNELS = [
  { key: 'X', slug: 'x' },
  { key: 'LinkedIn', slug: 'linkedin' },
  { key: 'Facebook', slug: 'facebook-virtual-tech' },
];

function escapeCsv(value) {
  const str = value == null ? '' : String(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function resolveImageUrl(entry) {
  const media = entry.mediaPath ? String(entry.mediaPath) : '';
  // Buffer Bulk Upload CSV accepts direct public .jpg/.jpeg/.png (<5MB) only — NO .webp, NO .mp4.
  if (media.toLowerCase().endsWith('.mp4')) {
    return '';
  }
  if (entry.product === 'LumoraNex Ecosystem') {
    return OG_IMAGE_URL;
  }
  // Leave app-specific rows blank so crisp local PNG/MP4 media can be attached as Drafts
  return '';
}

function buildRows(entries, channelKey) {
  const out = [];
  for (const entry of entries) {
    if (entry.mode !== 'auto') continue;
    if (!Array.isArray(entry.channels) || !entry.channels.includes(channelKey)) continue;
    const text = `${entry.copy.trim()}\n\n${entry.ctaUrl}`;
    const imageUrl = resolveImageUrl(entry);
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
  // UTF-8 with BOM matching Buffer's official downloadable template
  const headers = ['Text', 'Image URL', 'Tags', 'Posting Time'];
  const lines = [headers.map(escapeCsv).join(',')];
  for (const row of rows) {
    lines.push(headers.map((h) => escapeCsv(row[h])).join(','));
  }
  fs.writeFileSync(filePath, `\uFEFF${lines.join('\n')}\n`, 'utf8');
}

function main() {
  const schedule = JSON.parse(fs.readFileSync(SCHEDULE_PATH, 'utf8'));
  fs.mkdirSync(OUT_DIR, { recursive: true });

  // Clean old batch CSVs before regenerating so no stale files remain
  for (const file of fs.readdirSync(OUT_DIR)) {
    if (file.endsWith('.csv')) {
      fs.unlinkSync(path.join(OUT_DIR, file));
    }
  }

  const windows = [
    { name: 'batch1-days01-14', minDay: 1, maxDay: 14 },
    { name: 'batch2-days15-30', minDay: 15, maxDay: 30 },
  ];

  const summary = [];
  for (const { key, slug } of BUFFER_CHANNELS) {
    for (const win of windows) {
      const subset = schedule.filter((e) => e.day >= win.minDay && e.day <= win.maxDay);
      const rows = buildRows(subset, key);
      for (let i = 0; i < rows.length; i += MAX_ROWS_PER_BATCH) {
        const chunk = rows.slice(i, i + MAX_ROWS_PER_BATCH);
        const partIdx = Math.floor(i / MAX_ROWS_PER_BATCH) + 1;
        const partSuffix = rows.length > MAX_ROWS_PER_BATCH ? `-part${partIdx}` : '';
        const filename = `${slug}-${win.name}${partSuffix}.csv`;
        const outPath = path.join(OUT_DIR, filename);
        writeBatchCsv(outPath, chunk);
        summary.push({
          filename,
          channel: key,
          rows: chunk.length,
          range: `${chunk[0].date} .. ${chunk[chunk.length - 1].date}`,
          ogRows: chunk.filter((r) => Boolean(r['Image URL'])).length,
          blankRows: chunk.filter((r) => !r['Image URL']).length,
        });
      }
    }
  }

  console.log('Generated Buffer CSV batches (UTF-8 BOM, no .webp URLs):');
  for (const s of summary) {
    console.log(
      `  - ${s.filename} | ${s.channel} | ${s.rows} rows (${s.range}) | og-image: ${s.ogRows} | blank (draft/media): ${s.blankRows}`,
    );
  }
}

main();
