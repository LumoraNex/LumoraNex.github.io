import { useEffect, useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import productsData from './data/products.json';
import type { AccentKey, FilterKey, Product } from './types';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { LightboxModal } from './components/LightboxModal';
import { WorkflowsSection } from './components/WorkflowsSection';
import { TrustStrip } from './components/TrustStrip';

const products = productsData as Product[];

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'windows', label: 'Windows 11' },
  { key: 'extension', label: 'Chrome / Edge' },
  { key: 'free', label: 'Free' },
  { key: 'live', label: 'Live Now' },
];

function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function App() {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [query, setQuery] = useState('');
  const [isDark, setIsDark] = useState<boolean>(() => readStorage('lumoranex-theme') === 'dark');
  const [accent, setAccent] = useState<AccentKey>(() => {
    const saved = readStorage('lumoranex-accent');
    return saved === 'green' || saved === 'orange' ? saved : 'blue';
  });
  const [lightboxProduct, setLightboxProduct] = useState<Product | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem('lumoranex-theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    document.documentElement.dataset.accent = accent;
    try {
      window.localStorage.setItem('lumoranex-accent', accent);
    } catch {
      // ignore storage errors
    }
  }, [accent]);

  const countFor = (key: FilterKey) => {
    switch (key) {
      case 'windows':
        return products.filter((p) => p.platform === 'windows').length;
      case 'extension':
        return products.filter((p) => p.platform === 'extension').length;
      case 'free':
        return products.filter((p) => p.isFree).length;
      case 'live':
        return products.filter((p) => p.status === 'live').length;
      default:
        return products.length;
    }
  };

  const filteredProducts = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return products.filter((p) => {
      if (filter === 'windows' && p.platform !== 'windows') return false;
      if (filter === 'extension' && p.platform !== 'extension') return false;
      if (filter === 'free' && !p.isFree) return false;
      if (filter === 'live' && p.status !== 'live') return false;
      if (!needle) return true;
      const haystack = `${p.name} ${p.tagline} ${p.description} ${p.platformLabel} ${p.highlights.join(' ')}`.toLowerCase();
      return haystack.includes(needle);
    });
  }, [filter, query]);

  const scrollToApps = (nextFilter: FilterKey) => {
    setFilter(nextFilter);
    setQuery('');
    document.getElementById('apps')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleJumpToProduct = (productId: string) => {
    setFilter('all');
    setQuery('');
    setHighlightedId(productId);
    window.setTimeout(() => {
      document.getElementById(`product-${productId}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }, 60);
    window.setTimeout(() => {
      setHighlightedId((prev) => (prev === productId ? null : prev));
    }, 2600);
  };

  return (
    <div
      id="top"
      className="min-h-screen bg-slate-50/70 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100"
    >
      <Header
        isDark={isDark}
        accent={accent}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onChangeAccent={setAccent}
      />

      <main>
        <Hero
          onExploreAll={() => scrollToApps('all')}
          onExploreFree={() => scrollToApps('free')}
        />

        {/* Filterable Product Showcase */}
        <section id="apps" className="mx-auto max-w-6xl scroll-mt-20 px-4 sm:px-6">
          <div className="flex flex-col gap-4 border-b border-slate-200/80 pb-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
            <div
              role="tablist"
              aria-label="Filter products"
              className="flex flex-wrap items-center gap-1.5"
            >
              {FILTERS.map(({ key, label }) => {
                const active = filter === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(key)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                      active
                        ? 'accent-bg text-white shadow-sm'
                        : 'border border-slate-200/80 bg-white/85 text-slate-600 hover:border-[var(--accent)] hover:text-[var(--accent)] dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300'
                    }`}
                  >
                    <span>{label}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold ${
                        active
                          ? 'bg-white/25 text-white'
                          : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                      }`}
                    >
                      {countFor(key)}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="product-search"
                name="product-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search apps..."
                aria-label="Search LumoraNex apps"
                className="w-full rounded-xl border border-slate-200/90 bg-white/90 py-2 pl-9 pr-8 text-sm text-slate-800 shadow-xs outline-none transition-colors placeholder:text-slate-400 focus:border-[var(--accent)] dark:border-slate-800 dark:bg-slate-900/85 dark:text-slate-100"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  highlighted={highlightedId === product.id}
                  onPreview={(p, startIdx = 0) => {
                    setLightboxProduct(p);
                    setLightboxIndex(startIdx);
                  }}
                />
              ))}
            </div>
          ) : (
            <div className="glass-card mt-6 rounded-2xl p-10 text-center">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                No apps match “{query}”.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setFilter('all');
                }}
                className="mt-3 rounded-lg accent-bg px-4 py-2 text-xs font-semibold text-white"
              >
                Reset filters
              </button>
            </div>
          )}
        </section>

        <WorkflowsSection products={products} onJumpToProduct={handleJumpToProduct} />
        <TrustStrip />
      </main>

      <LightboxModal
        product={lightboxProduct}
        index={lightboxIndex}
        onChangeIndex={setLightboxIndex}
        onClose={() => setLightboxProduct(null)}
      />
    </div>
  );
}

export default App;
