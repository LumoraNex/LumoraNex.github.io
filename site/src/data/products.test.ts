import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import products from './products.json';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..', '..', '..');

describe('LumoraNex catalog & promo schedule', () => {
  it('contains all 8 products with valid statuses', () => {
    expect(products).toHaveLength(8);
    const validStatuses = new Set(['live', 'in-review', 'launching-soon']);
    for (const p of products) {
      expect(validStatuses.has(p.status)).toBe(true);
      expect(p.name.trim().length).toBeGreaterThan(0);
    }
  });

  it('has 30 sequential promo dates from 2026-12-29 to 2027-01-27 with non-empty copy', () => {
    const schedulePath = path.join(ROOT_DIR, 'promo', 'schedule-30-days.json');
    const schedule = JSON.parse(fs.readFileSync(schedulePath, 'utf8'));

    expect(schedule).toHaveLength(30);
    const start = new Date('2026-12-29T00:00:00Z');

    schedule.forEach((entry: Record<string, unknown>, idx: number) => {
      const expected = new Date(start);
      expected.setUTCDate(start.getUTCDate() + idx);
      const expectedIso = expected.toISOString().slice(0, 10);

      expect(entry.day).toBe(idx + 1);
      expect(entry.date).toBe(expectedIso);
      expect(['auto', 'manual']).toContain(entry.mode);
      expect(typeof entry.copy).toBe('string');
      expect((entry.copy as string).trim().length).toBeGreaterThan(0);
      expect(typeof entry.ctaUrl).toBe('string');
      expect((entry.ctaUrl as string).includes('utm_')).toBe(true);
      expect(entry.posted).toBe(false);
    });
  });
});
