import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

export const DEFAULT_SCHEDULE_PATH = path.join(ROOT_DIR, 'promo', 'schedule-30-days.json');
export const DEFAULT_OUTPUT_PATH = path.join(ROOT_DIR, 'promo', 'buffer-import.csv');

export function escapeCsvField(value) {
  const str = value == null ? '' : String(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function buildCsvRows(entries) {
  const header = ['Date', 'Channel', 'Text', 'Link', 'MediaHint'];
  const rows = [header.map(escapeCsvField).join(',')];

  for (const entry of entries) {
    if (entry.mode !== 'auto') continue;
    const channels = Array.isArray(entry.channels) && entry.channels.length > 0
      ? entry.channels
      : ['General'];

    for (const channel of channels) {
      const mediaHint = entry.mediaPath ? String(entry.mediaPath) : '';
      const row = [
        entry.date,
        channel,
        entry.copy,
        entry.ctaUrl,
        mediaHint,
      ];
      rows.push(row.map(escapeCsvField).join(','));
    }
  }

  return `${rows.join('\n')}\n`;
}

export function exportCsv(schedulePath = DEFAULT_SCHEDULE_PATH, outputPath = DEFAULT_OUTPUT_PATH) {
  const raw = fs.readFileSync(schedulePath, 'utf8');
  const entries = JSON.parse(raw);
  if (!Array.isArray(entries)) {
    throw new Error('Schedule JSON must be an array.');
  }

  const csvContent = buildCsvRows(entries);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, csvContent, 'utf8');
  return {
    outputPath,
    autoEntries: entries.filter((e) => e.mode === 'auto').length,
    rowCount: csvContent.trim().split('\n').length - 1,
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const scheduleArg = process.argv[2] || DEFAULT_SCHEDULE_PATH;
  const outputArg = process.argv[3] || DEFAULT_OUTPUT_PATH;
  const result = exportCsv(scheduleArg, outputArg);
  console.log(
    `Exported ${result.rowCount} rows from ${result.autoEntries} auto entries -> ${result.outputPath}`,
  );
}
