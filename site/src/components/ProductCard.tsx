import React from 'react';
import { ArrowUpRight, CheckCircle2, Clock, FileText, Globe, Layers } from 'lucide-react';
import type { Product } from '../types';
import { ProductIcon } from './ProductIcon';

interface ProductCardProps {
  product: Product;
}

const statusStyles: Record<Product['status'], string> = {
  live: 'bg-sky-50 text-[#0284C7] ring-sky-200/80 dark:bg-sky-500/15 dark:text-sky-300 dark:ring-sky-400/30',
  'in-review':
    'bg-amber-50 text-amber-700 ring-amber-200/80 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-400/30',
  'launching-soon':
    'bg-slate-100 text-slate-600 ring-slate-200/90 dark:bg-slate-800/80 dark:text-slate-300 dark:ring-slate-700/80',
};

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const hasStoreLink = Boolean(
    product.links.microsoftStore || product.links.chromeWebStore || product.links.edgeAddons,
  );

  return (
    <article className="glass-card group flex h-full flex-col justify-between rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500/12 to-sky-600/20 text-[#0284C7] ring-1 ring-sky-500/20 dark:from-sky-400/15 dark:to-sky-500/25 dark:text-sky-300 dark:ring-sky-400/25">
            <ProductIcon icon={product.icon} />
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${statusStyles[product.status]}`}
          >
            {product.status === 'live' ? (
              <CheckCircle2 className="h-3 w-3" />
            ) : (
              <Clock className="h-3 w-3" />
            )}
            {product.statusLabel}
          </span>
        </div>

        <div className="mt-4">
          <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {product.platform === 'windows' ? (
              <Layers className="h-3 w-3 text-[#0284C7] dark:text-sky-400" />
            ) : (
              <Globe className="h-3 w-3 text-[#0284C7] dark:text-sky-400" />
            )}
            <span>{product.platformLabel}</span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span className="normal-case tracking-normal font-semibold text-slate-700 dark:text-slate-200">
              {product.priceLabel}
            </span>
          </div>

          <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
            {product.name}
          </h3>
          <p className="mt-0.5 text-sm font-medium text-[#0284C7] dark:text-sky-400">
            {product.tagline}
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {product.description}
          </p>
        </div>

        <ul className="mt-4 space-y-1.5">
          {product.highlights.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#0284C7]/75 dark:bg-sky-400/80" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {product.ids && (product.ids.chromeWebStoreId || product.ids.edgeAddonsId) && (
          <div className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50/80 p-2.5 text-[11px] font-mono text-slate-600 dark:border-slate-700/70 dark:bg-slate-900/60 dark:text-slate-300">
            {product.ids.chromeWebStoreId && (
              <div className="truncate">
                <span className="font-sans font-semibold text-slate-500 dark:text-slate-400">
                  CWS:{' '}
                </span>
                {product.ids.chromeWebStoreId}
              </div>
            )}
            {product.ids.edgeAddonsId && (
              <div className="truncate mt-0.5">
                <span className="font-sans font-semibold text-slate-500 dark:text-slate-400">
                  Edge:{' '}
                </span>
                {product.ids.edgeAddonsId}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-200/70 pt-4 dark:border-slate-800/80">
        {product.links.microsoftStore && (
          <a
            href={product.links.microsoftStore}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0284C7] px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#0369A1]"
          >
            Microsoft Store
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        )}
        {product.links.chromeWebStore && (
          <a
            href={product.links.chromeWebStore}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0284C7] px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#0369A1]"
          >
            Chrome Store
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        )}
        {product.links.edgeAddons && (
          <a
            href={product.links.edgeAddons}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50/80 px-3 py-2 text-xs font-semibold text-[#0284C7] transition-colors hover:bg-sky-100 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300 dark:hover:bg-sky-500/20"
          >
            Edge Add-ons
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        )}
        {product.links.gist && (
          <a
            href={product.links.gist}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/80 px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-sky-300 hover:text-[#0284C7] dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-sky-500/50 dark:hover:text-sky-300"
          >
            <FileText className="h-3.5 w-3.5" />
            Release Notes &amp; Privacy
            <ArrowUpRight className="h-3 w-3" />
          </a>
        )}
        {!hasStoreLink && (
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-slate-300 px-3 py-1.5 text-[11px] font-medium text-slate-500 dark:border-slate-700 dark:text-slate-400">
            {product.status === 'launching-soon'
              ? 'Store link coming at launch'
              : 'Store link pending update in products.json'}
          </span>
        )}
      </div>
    </article>
  );
};
