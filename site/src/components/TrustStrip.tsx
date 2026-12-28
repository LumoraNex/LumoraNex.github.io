import React from 'react';
import { HardDrive, Mail, ShieldOff, CloudOff } from 'lucide-react';

export const TrustStrip: React.FC = () => {
  const items = [
    { icon: CloudOff, label: 'Zero Cloud Uploads' },
    { icon: ShieldOff, label: 'Zero Telemetry' },
    { icon: HardDrive, label: 'Local Files & Storage' },
  ];

  return (
    <section
      aria-label="Privacy guarantees"
      className="mt-14 rounded-2xl border border-slate-200/80 bg-white/70 px-5 py-5 backdrop-blur-lg dark:border-slate-800/80 dark:bg-slate-900/60"
    >
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-medium text-slate-700 dark:text-slate-200">
        {items.map(({ icon: Icon, label }) => (
          <div key={label} className="inline-flex items-center gap-2">
            <Icon className="h-4 w-4 text-[#0284C7] dark:text-sky-400" />
            <span>{label}</span>
          </div>
        ))}
        <a
          href="mailto:mahfuzvirtual@gmail.com"
          className="inline-flex items-center gap-2 text-[#0284C7] transition-colors hover:text-[#0369A1] dark:text-sky-400 dark:hover:text-sky-300"
        >
          <Mail className="h-4 w-4" />
          <span>Support: mahfuzvirtual@gmail.com</span>
        </a>
      </div>
    </section>
  );
};
