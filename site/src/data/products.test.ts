import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import products from './products.json';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SITE_DIR = path.resolve(__dirname, '..', '..');
const ROOT_DIR = path.resolve(SITE_DIR, '..');
const PUBLIC_DIR = path.join(SITE_DIR, 'public');

describe('LumoraNex catalog, media & promo schedule', () => {
  it('contains 8 unique products with valid statuses and HTTPS links', () => {
    expect(products).toHaveLength(8);
    const seenIds = new Set<string>();
    const validStatuses = new Set(['live', 'in-review', 'launching-soon']);

    for (const p of products) {
      expect(seenIds.has(p.id)).toBe(false);
      seenIds.add(p.id);
      expect(validStatuses.has(p.status)).toBe(true);
      expect(p.name.trim().length).toBeGreaterThan(0);

      for (const url of [
        p.storeUrls.microsoftStore,
        p.storeUrls.chromeWebStore,
        p.storeUrls.edgeAddons,
        p.privacyUrl,
      ]) {
        if (url !== null) {
          expect(url.startsWith('https://')).toBe(true);
          expect(url.includes('/empty-title/')).toBe(false);
        }
      }
    }
  });

  it('verifies every referenced logo, thumb, and screenshot exists in site/public', () => {
    for (const p of products) {
      if (p.logo) {
        const rel = p.logo.replace(/^\.\//, '').split('?')[0];
        expect(fs.existsSync(path.join(PUBLIC_DIR, rel)), `Missing logo: ${rel}`).toBe(true);
      }
      if (p.thumb) {
        const rel = p.thumb.replace(/^\.\//, '').split('?')[0];
        expect(fs.existsSync(path.join(PUBLIC_DIR, rel)), `Missing thumb: ${rel}`).toBe(true);
      }
      for (const shot of p.screenshots) {
        const rel = shot.src.replace(/^\.\//, '').split('?')[0];
        expect(fs.existsSync(path.join(PUBLIC_DIR, rel)), `Missing shot: ${rel}`).toBe(true);
        expect(shot.alt.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('includes favicon and OG brand assets in site/public', () => {
    for (const name of ['favicon.svg', 'favicon.ico', 'apple-touch-icon.png', 'og-image.png']) {
      expect(fs.existsSync(path.join(PUBLIC_DIR, name)), `Missing ${name}`).toBe(true);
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
