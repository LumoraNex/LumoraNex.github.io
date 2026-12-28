import React from 'react';
import { ArrowDown, ShieldCheck, Globe } from 'lucide-react';

interface HeroProps {
  onExploreAll: () => void;
  onExploreFree: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreAll, onExploreFree }) => {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-10 pt-10 sm:px-6 sm:pb-14 sm:pt-14">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left column */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border accent-ring accent-soft-bg px-3.5 py-1.5 text-xs font-semibold accent-text">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Local-First Software</span>
          </div>

          <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-[54px] dark:text-white">
            Offline utilities that{' '}
            <span className="accent-text">stay on your device.</span>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Fast desktop apps for Windows 11 and free browser extensions for Chrome &amp; Edge.
            Process PDFs, ID photos, screenshots, OCR, and form autofill strictly on local storage
            — zero cloud uploads, zero telemetry.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onExploreAll}
              className="inline-flex items-center gap-2 rounded-xl accent-bg px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5"
            >
              <span>Explore 8 Apps</span>
              <ArrowDown className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onExploreFree}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white/90 px-5 py-3 text-sm font-semibold text-slate-800 shadow-xs transition-all hover:border-[var(--accent)] hover:text-[var(--accent)] dark:border-slate-700/80 dark:bg-slate-900/80 dark:text-slate-100"
            >
              <Globe className="h-4 w-4" />
              <span>Free Browser Extensions</span>
            </button>
          </div>

          {/* Compact stat strip */}
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-200/80 pt-5 text-xs font-semibold text-slate-600 sm:text-[13px] dark:border-slate-800 dark:text-slate-300">
            <span>8 Products</span>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <span>Windows 11 + Chrome / Edge</span>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <span className="accent-text">Zero Cloud Uploads</span>
          </div>
        </div>

        {/* Right column: fanned collage of 3 real app screenshots */}
        <div className="relative mx-auto w-full max-w-lg lg:col-span-6 lg:max-w-none">
          <div className="relative h-[280px] sm:h-[340px] lg:h-[370px]">
            {/* Back-left card */}
            <div className="absolute left-0 top-2 w-[68%] -rotate-3 overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-xl transition-transform duration-300 hover:z-30 hover:rotate-0 hover:scale-[1.03] dark:border-slate-700/80 dark:bg-slate-900">
              <img
                src="./media/offline-pdf-image-toolkit/thumb-01.webp"
                alt="Offline PDF & Image Toolkit dashboard preview"
                className="aspect-[16/10] w-full rounded-xl object-cover"
              />
            </div>

            {/* Middle-right card */}
            <div className="absolute right-0 top-14 z-10 w-[68%] rotate-2 overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-xl transition-transform duration-300 hover:z-30 hover:rotate-0 hover:scale-[1.03] dark:border-slate-700/80 dark:bg-slate-900">
              <img
                src="./media/snaptext-offline-ocr/thumb-01.webp"
                alt="SnapText Offline OCR snip overlay preview"
                className="aspect-[16/10] w-full rounded-xl object-cover"
              />
            </div>

            {/* Front-bottom card */}
            <div className="absolute bottom-0 left-[12%] z-20 w-[72%] -rotate-1 overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-2xl transition-transform duration-300 hover:z-30 hover:rotate-0 hover:scale-[1.03] dark:border-slate-700/80 dark:bg-slate-900">
              <img
                src="./media/idsheet-offline/thumb-01.webp"
                alt="IDSheet Offline print sheet preview"
                className="aspect-[16/10] w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
