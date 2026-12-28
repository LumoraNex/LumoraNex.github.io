import React from 'react';
import { HardDrive, Lock, Mail, Wallet } from 'lucide-react';

export const TrustStrip: React.FC = () => {
  const pillars = [
    {
      icon: HardDrive,
      title: 'Local Processing',
      detail: 'Files, OCR, and form profiles never leave your device.',
    },
    {
      icon: Lock,
      title: 'Minimal / Opt-In Permissions',
      detail: 'Zero background telemetry, zero silent cloud sync.',
    },
    {
      icon: Wallet,
      title: 'One-Time Pricing / No Subscriptions',
      detail: 'Free extensions and fair one-time licenses with free trials.',
    },
  ];

  return (
    <section id="privacy" className="mx-auto mt-16 max-w-6xl px-4 pb-14 sm:px-6">
      <div className="glass-card rounded-2xl p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {pillars.map(({ icon: Icon, title, detail }) => (
            <div key={title} className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl accent-soft-bg accent-text">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-slate-200/80 pt-5 text-xs text-slate-500 sm:flex-row dark:border-slate-800 dark:text-slate-400">
          <p>
            This page sets no cookies, runs no analytics, and loads zero third-party scripts.
          </p>
          <a
            href="mailto:mahfuzvirtual@gmail.com"
            className="inline-flex items-center gap-1.5 font-semibold accent-text hover:underline"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>mahfuzvirtual@gmail.com</span>
          </a>
        </div>
      </div>

      <p className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400">
        © {new Date().getFullYear()} LumoraNex • Store links &amp; local media managed in{' '}
        <code className="rounded bg-slate-200/70 px-1.5 py-0.5 font-mono text-[11px] text-slate-700 dark:bg-slate-800 dark:text-slate-300">
          src/data/products.json
        </code>
      </p>
    </section>
  );
};
