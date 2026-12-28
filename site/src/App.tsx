import { useEffect, useMemo, useState } from 'react';
import { Lock } from 'lucide-react';
import productsData from './data/products.json';
import type { FilterKey, Product } from './types';
import { Header } from './components/Header';
import { ProductCard } from './components/ProductCard';
import { TrustStrip } from './components/TrustStrip';

const products = productsData as Product[];

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'windows', label: 'Windows 11' },
  { key: 'extension', label: 'Chrome / Edge' },
  { key: 'free', label: 'Free' },
];

export function App() {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [isDark, setIsDark] = useState<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const filteredProducts = useMemo(() => {
    switch (filter) {
      case 'windows':
        return products.filter((p) => p.platform === 'windows');
      case 'extension':
        return products.filter((p) => p.platform === 'extension');
      case 'free':
        return products.filter((p) => p.isFree);
      default:
        return products;
    }
  }, [filter]);

  const countFor = (key: FilterKey) => {
    switch (key) {
      case 'windows':
        return products.filter((p) => p.platform === 'windows').length;
      case 'extension':
        return products.filter((p) => p.platform === 'extension').length;
      case 'free':
        return products.filter((p) => p.isFree).length;
      default:
        return products.length;
    }
  };

  return (
    <div id="top" className="min-h-screen bg-slate-50/70 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      <Header isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16">
        {/* Hero */}
        <section className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-200/80 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#0284C7] shadow-xs backdrop-blur-md dark:border-sky-500/30 dark:bg-slate-900/75 dark:text-sky-300">
            <Lock className="h-3.5 w-3.5" />
            <span>LumoraNex 8-Product Offline Ecosystem</span>
          </div>

          <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            Privacy-First Offline Utilities{' '}
            <span className="bg-gradient-to-r from-[#0284C7] to-sky-500 bg-clip-text text-transparent">
              — Zero Cloud, Zero Subscriptions
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Lightweight desktop apps for Windows 11 and free browser extensions for Chrome &amp;
            Edge. Everything runs strictly on your own device and local storage.
          </p>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter products"
            className="mt-8 inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-slate-200/80 bg-white/75 p-1.5 shadow-xs backdrop-blur-lg dark:border-slate-800/80 dark:bg-slate-900/70"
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
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium transition-all ${
                    active
                      ? 'bg-[#0284C7] text-white shadow-sm shadow-sky-500/25'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                  }`}
                >
                  <span>{label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[11px] font-semibold ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-200/70 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {countFor(key)}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Product Grid */}
        <section id="ecosystem" className="mt-12">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Trust Strip */}
        <TrustStrip />

        {/* Zero-tracking Footer Note */}
        <footer className="mt-8 text-center text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          <p>
            No analytics scripts, no cookies, and zero tracking on this page. Built as a static,
            privacy-respecting hub for the LumoraNex offline utility ecosystem.
          </p>
          <p className="mt-1.5">
            © {new Date().getFullYear()} LumoraNex • Store links are managed centrally in{' '}
            <code className="rounded bg-slate-200/70 px-1.5 py-0.5 font-mono text-[11px] text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              src/data/products.json
            </code>
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
