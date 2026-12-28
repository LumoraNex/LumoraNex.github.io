import React from 'react';
import { Moon, Sun, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isDark, onToggleTheme }) => {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/75 backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-950/75">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-slate-900 transition-opacity hover:opacity-85 dark:text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0284C7] to-sky-400 text-white shadow-sm shadow-sky-500/30">
            <ShieldCheck className="h-5 w-5" strokeWidth={2.2} />
          </span>
          <div className="leading-tight">
            <span className="block text-[15px] font-semibold tracking-tight">LumoraNex</span>
            <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Offline Utility Ecosystem
            </span>
          </div>
        </a>

        <div className="flex items-center gap-3">
          <a
            href="#ecosystem"
            className="hidden text-sm font-medium text-slate-600 transition-colors hover:text-[#0284C7] sm:inline-block dark:text-slate-300 dark:hover:text-sky-400"
          >
            8 Utilities
          </a>
          <a
            href="mailto:mahfuzvirtual@gmail.com"
            className="hidden text-sm font-medium text-slate-600 transition-colors hover:text-[#0284C7] sm:inline-block dark:text-slate-300 dark:hover:text-sky-400"
          >
            Support
          </a>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/90 bg-white/90 text-slate-700 shadow-xs transition-all hover:border-sky-300 hover:text-[#0284C7] dark:border-slate-700/80 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-sky-500/60 dark:hover:text-sky-300"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};
