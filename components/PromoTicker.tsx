'use client';
import { useLang } from '@/lib/context';
import { PROMOS } from '@/lib/data';

export default function PromoTicker() {
  const { lang } = useLang();
  const items = PROMOS[lang];
  const all = [...items, ...items];

  return (
    <div className="h-9 overflow-hidden flex items-center" style={{ background: 'linear-gradient(135deg, var(--gold), var(--gold-l))' }}>
      <div className="ticker-track">
        {all.map((text, i) => (
          <span
            key={i}
            className="text-xs tracking-[3px] text-black uppercase flex-shrink-0 px-10"
            style={{ fontFamily: 'JetBrains Mono, monospace' }}
          >
            <span className="mr-3">✦</span>{text}
          </span>
        ))}
      </div>
    </div>
  );
}
