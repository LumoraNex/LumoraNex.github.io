import React from 'react';
import { ArrowRight, Presentation } from 'lucide-react';
import type { Product } from '../types';

interface WorkflowsSectionProps {
  products: Product[];
  onJumpToProduct: (productId: string) => void;
}

const SHORT_LABELS: Record<string, string> = {
  'offline-pdf-image-toolkit': 'PDF Toolkit',
  'docktray-offline-shelf': 'DockTray',
  'markcast-offline': 'MarkCast',
  'snaptext-offline-ocr': 'SnapText',
  'quickfill-offline': 'QuickFill',
  'idsheet-offline': 'IDSheet',
  snappolish: 'SnapPolish',
  coinpulse: 'CoinPulse',
};

const PAIRINGS = [
  {
    id: 'present-record',
    title: 'Present & Record',
    description:
      'Annotate live calls with spotlight & whiteboard, polish screenshots with privacy blur, and keep assets docked at your edge.',
    productIds: ['markcast-offline', 'snappolish', 'docktray-offline-shelf'],
  },
  {
    id: 'forms-portals',
    title: 'Forms & Portals',
    description:
      'Snip text from locked web frames, autofill repetitive forms locally, and export exact-KB ID photos.',
    productIds: ['snaptext-offline-ocr', 'quickfill-offline', 'idsheet-offline'],
  },
  {
    id: 'docs-files',
    title: 'Docs & Files',
    description:
      'Merge, split, compress PDFs, batch-convert images, and stage files cleanly without touching cloud storage.',
    productIds: ['offline-pdf-image-toolkit', 'docktray-offline-shelf', 'idsheet-offline'],
  },
  {
    id: 'markets-tracking',
    title: 'Markets & Tracking',
    description:
      'Monitor Binance Spot & USDⓈ-M Futures, TradingView charts, RSI/MACD panels, and a local FIFO/LIFO/WAC SQLite ledger.',
    productIds: ['coinpulse'],
  },
];

export const WorkflowsSection: React.FC<WorkflowsSectionProps> = ({
  products,
  onJumpToProduct,
}) => {
  const byId = new Map(products.map((p) => [p.id, p]));

  return (
    <section id="workflows" className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-wider accent-text">
          Workflow Pairings
        </p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          Built to work together offline
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PAIRINGS.map((pair) => {
          const pairedProducts = pair.productIds
            .map((id) => byId.get(id))
            .filter((p): p is Product => Boolean(p));

          return (
            <div
              key={pair.id}
              className="glass-card flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="flex items-center -space-x-2">
                  {pairedProducts.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      title={`Jump to ${p.name}`}
                      onClick={() => onJumpToProduct(p.id)}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-white bg-white p-0.5 shadow-sm transition-transform hover:z-10 hover:scale-110 dark:border-slate-900 dark:bg-slate-800"
                    >
                      {p.logo ? (
                        <img
                          src={p.logo}
                          alt={p.name}
                          loading="lazy"
                          className="h-full w-full rounded-lg object-contain"
                        />
                      ) : (
                        <Presentation className="h-4 w-4 accent-text" />
                      )}
                    </button>
                  ))}
                </div>

                <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                  {pair.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {pair.description}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-200/70 pt-3.5 dark:border-slate-800">
                {pairedProducts.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onJumpToProduct(p.id)}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-100/90 px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition-colors hover:text-[var(--accent)] dark:bg-slate-800 dark:text-slate-200"
                  >
                    <span>{SHORT_LABELS[p.id] ?? p.name.split(' ')[0]}</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
