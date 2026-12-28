import React, { useEffect } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X, Lock } from 'lucide-react';
import type { Product } from '../types';

interface LightboxModalProps {
  product: Product | null;
  index: number;
  onChangeIndex: (next: number) => void;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  product,
  index,
  onChangeIndex,
  onClose,
}) => {
  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((index + 1) % product.screenshots.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((index - 1 + product.screenshots.length) % product.screenshots.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, index, onChangeIndex, onClose]);

  if (!product || product.screenshots.length === 0) return null;

  const current = product.screenshots[index] ?? product.screenshots[0];
  const primaryStoreUrl =
    product.storeUrls.microsoftStore ||
    product.storeUrls.chromeWebStore ||
    product.storeUrls.edgeAddons;
  const primaryStoreLabel = product.storeUrls.microsoftStore
    ? 'Get on Microsoft Store'
    : product.storeUrls.chromeWebStore
      ? 'Get on Chrome Store'
      : product.storeUrls.edgeAddons
        ? 'Get on Edge Add-ons'
        : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} screenshot gallery`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200/60 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-200/80 px-5 py-3.5 dark:border-slate-800">
          <div className="flex items-center gap-3 min-w-0">
            {product.logo && (
              <img
                src={product.logo}
                alt={`${product.name} icon`}
                className="h-9 w-9 shrink-0 rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-800"
              />
            )}
            <div className="min-w-0">
              <h2 className="truncate text-sm font-bold text-slate-900 sm:text-base dark:text-white">
                {product.name}
              </h2>
              <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                {current.alt} ({index + 1} / {product.screenshots.length})
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Main image area */}
        <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-slate-100 p-3 sm:p-5 dark:bg-slate-950">
          <img
            src={current.src}
            alt={current.alt}
            className="max-h-[52vh] w-auto rounded-xl border border-slate-200/70 object-contain shadow-lg dark:border-slate-800"
          />

          {product.screenshots.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous screenshot"
                onClick={() =>
                  onChangeIndex((index - 1 + product.screenshots.length) % product.screenshots.length)
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-md backdrop-blur-md transition hover:scale-105 dark:bg-slate-800/90 dark:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next screenshot"
                onClick={() => onChangeIndex((index + 1) % product.screenshots.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-md backdrop-blur-md transition hover:scale-105 dark:bg-slate-800/90 dark:text-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* Thumbnail strip & footer */}
        <div className="border-t border-slate-200/80 px-5 py-3.5 dark:border-slate-800">
          {product.screenshots.length > 1 && (
            <div className="mb-3 flex items-center gap-2 overflow-x-auto pb-1">
              {product.screenshots.map((shot, idx) => (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => onChangeIndex(idx)}
                  aria-label={`View screenshot ${idx + 1}`}
                  className={`relative h-12 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                    idx === index
                      ? 'border-[var(--accent)] opacity-100'
                      : 'border-transparent opacity-60 hover:opacity-90'
                  }`}
                >
                  <img src={shot.src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {product.highlights.map((item) => (
                <span
                  key={item}
                  className="rounded-md bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              {product.privacyUrl && (
                <a
                  href={product.privacyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[var(--accent)] dark:text-slate-400"
                >
                  <Lock className="h-3.5 w-3.5" />
                  Privacy
                </a>
              )}
              {primaryStoreUrl && primaryStoreLabel && (
                <a
                  href={primaryStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg accent-bg px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors"
                >
                  {primaryStoreLabel}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
