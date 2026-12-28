import React from 'react';
import { ArrowUpRight, Eye, Images, Lock, Presentation } from 'lucide-react';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  highlighted: boolean;
  onPreview: (product: Product, startIndex?: number) => void;
}

const statusMeta: Record<Product['status'], { dot: string; text: string; bg: string }> = {
  live: {
    dot: 'bg-emerald-500',
    text: 'text-emerald-700 dark:text-emerald-300',
    bg: 'bg-emerald-50/90 ring-emerald-200/80 dark:bg-emerald-500/15 dark:ring-emerald-400/30',
  },
  'in-review': {
    dot: 'bg-amber-500',
    text: 'text-amber-700 dark:text-amber-300',
    bg: 'bg-amber-50/90 ring-amber-200/80 dark:bg-amber-500/15 dark:ring-amber-400/30',
  },
  'launching-soon': {
    dot: 'bg-slate-400',
    text: 'text-slate-600 dark:text-slate-300',
    bg: 'bg-slate-100/90 ring-slate-200/90 dark:bg-slate-800/80 dark:ring-slate-700/80',
  },
};

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  highlighted,
  onPreview,
}) => {
  const status = statusMeta[product.status];
  const hasShots = product.screenshots.length > 0;
  const hasAnyStoreUrl = Boolean(
    product.storeUrls.microsoftStore ||
      product.storeUrls.chromeWebStore ||
      product.storeUrls.edgeAddons,
  );

  return (
    <article
      id={`product-${product.id}`}
      className={`glass-card group flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-200 hover:-translate-y-0.5 ${
        highlighted ? 'card-highlight' : ''
      }`}
    >
      {/* 16:10 Real Screenshot Thumbnail */}
      <button
        type="button"
        disabled={!hasShots}
        onClick={() => hasShots && onPreview(product, 0)}
        className={`relative block aspect-[16/10] w-full overflow-hidden border-b border-slate-200/70 bg-slate-100 text-left dark:border-slate-800/80 dark:bg-slate-900 ${
          hasShots ? 'cursor-pointer' : 'cursor-default'
        }`}
        aria-label={hasShots ? `Preview ${product.name} screenshots` : `${product.name} preview coming soon`}
      >
        {product.thumb ? (
          <>
            <img
              src={product.thumb}
              alt={`${product.name} screenshot`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
            />
            <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-slate-900/75 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
              <Images className="h-3 w-3" />
              {product.screenshots.length} shots
            </span>
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-white to-slate-200/60 px-6 text-center dark:from-slate-900 dark:via-slate-800/80 dark:to-slate-900">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-500 shadow-xs dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
              <Presentation className="h-6 w-6" />
            </div>
            <p className="mt-3 text-xs font-semibold text-slate-600 dark:text-slate-300">
              Screenshots arriving at submission
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400 dark:text-slate-500">
              Partner Center draft reserved
            </p>
          </div>
        )}
      </button>

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              {product.logo ? (
                <img
                  src={product.logo}
                  alt={`${product.name} icon`}
                  loading="lazy"
                  className="h-11 w-11 shrink-0 rounded-xl border border-slate-200/80 bg-white object-contain p-1 shadow-xs dark:border-slate-700/70 dark:bg-slate-800"
                  width={44}
                  height={44}
                />
              ) : (
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 accent-soft-bg accent-text shadow-xs dark:border-slate-700/70">
                  <Presentation className="h-5 w-5" />
                </div>
              )}

              <div className="min-w-0">
                <h3 className="truncate text-[16px] font-bold tracking-tight text-slate-900 dark:text-white">
                  {product.name}
                </h3>
                <p className="truncate text-xs font-medium text-slate-500 dark:text-slate-400">
                  {product.platformLabel}
                </p>
              </div>
            </div>

            <span
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${status.bg} ${status.text}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
              {product.statusLabel}
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-lg border border-slate-200/80 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold text-slate-700 dark:border-slate-700/70 dark:bg-slate-800/70 dark:text-slate-200">
              {product.priceLabel}
            </span>
            {hasShots && (
              <button
                type="button"
                onClick={() => onPreview(product, 0)}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-semibold accent-text transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <Eye className="h-3 w-3" />
                Preview
              </button>
            )}
          </div>

          <p className="mt-2.5 line-clamp-2 text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">
            {product.description}
          </p>

          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {product.highlights.map((chip) => (
              <span
                key={chip}
                className="rounded-md bg-slate-100/90 px-2 py-1 text-[11px] font-medium text-slate-600 dark:bg-slate-800/80 dark:text-slate-300"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-200/70 pt-3.5 dark:border-slate-800/80">
          {product.storeUrls.microsoftStore && (
            <a
              href={product.storeUrls.microsoftStore}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg accent-bg px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors"
            >
              Microsoft Store
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          {product.storeUrls.chromeWebStore && (
            <a
              href={product.storeUrls.chromeWebStore}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg accent-bg px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors"
            >
              Chrome Store
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          {product.storeUrls.edgeAddons && (
            <a
              href={product.storeUrls.edgeAddons}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg accent-bg px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors"
            >
              Edge Add-ons
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          {!hasAnyStoreUrl && (
            <span className="inline-flex items-center rounded-lg border border-dashed border-slate-300 px-3 py-1.5 text-[11px] font-medium text-slate-500 dark:border-slate-700 dark:text-slate-400">
              {product.status === 'launching-soon' ? 'Coming soon' : 'Store review pending'}
            </span>
          )}

          {product.privacyUrl && (
            <a
              href={product.privacyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 transition-colors hover:text-[var(--accent)] dark:text-slate-400"
            >
              <Lock className="h-3 w-3" />
              Privacy Policy
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
