import React from 'react';
import { Moon, Sun } from 'lucide-react';
import type { AccentKey } from '../types';

interface HeaderProps {
  isDark: boolean;
  accent: AccentKey;
  onToggleTheme: () => void;
  onChangeAccent: (accent: AccentKey) => void;
}

const ACCENTS: { key: AccentKey; label: string; color: string }[] = [
  { key: 'blue', label: 'Ocean Blue accent', color: '#0284C7' },
  { key: 'green', label: 'Emerald Green accent', color: '#059669' },
  { key: 'orange', label: 'Warm Orange accent', color: '#EA580C' },
];

export const Header: React.FC<HeaderProps> = ({
  isDark,
  accent,
  onToggleTheme,
  onChangeAccent,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/75 bg-white/80 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 text-slate-900 transition-opacity hover:opacity-85 dark:text-white"
        >
          <img
            src="./favicon.svg"
            alt="LumoraNex logo"
            className="h-9 w-9 rounded-xl shadow-xs"
            width={36}
            height={36}
          />
          <div className="leading-tight">
            <span className="block text-[15px] font-bold tracking-tight">LumoraNex</span>
            <span className="hidden text-[11px] font-medium text-slate-500 sm:block dark:text-slate-400">
              Offline Utility Ecosystem
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          <a
            href="#apps"
            className="text-sm font-medium text-slate-600 transition-colors hover:text-[var(--accent)] dark:text-slate-300"
          >
            Apps
          </a>
          <a
            href="#workflows"
            className="text-sm font-medium text-slate-600 transition-colors hover:text-[var(--accent)] dark:text-slate-300"
          >
            Workflows
          </a>
          <a
            href="#privacy"
            className="text-sm font-medium text-slate-600 transition-colors hover:text-[var(--accent)] dark:text-slate-300"
          >
            Privacy
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          {/* Accent switcher dots */}
          <div
            role="group"
            aria-label="Accent color"
            className="flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/85 px-2 py-1.5 shadow-xs dark:border-slate-700/80 dark:bg-slate-900/80"
          >
            {ACCENTS.map((item) => {
              const active = accent === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  title={item.label}
                  aria-label={item.label}
                  aria-pressed={active}
                  onClick={() => onChangeAccent(item.key)}
                  className={`h-4 w-4 rounded-full transition-transform hover:scale-110 ${
                    active ? 'ring-2 ring-slate-900 ring-offset-2 dark:ring-white dark:ring-offset-slate-900' : 'opacity-70 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: item.color }}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/90 bg-white/90 text-slate-700 shadow-xs transition-all hover:border-[var(--accent)] hover:text-[var(--accent)] dark:border-slate-700/80 dark:bg-slate-900/80 dark:text-slate-200"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};
