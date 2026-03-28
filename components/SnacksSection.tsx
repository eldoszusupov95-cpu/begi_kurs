'use client';
import { useLang } from '@/lib/context';
import { SNACKS } from '@/lib/data';

interface Props {
  qty: number[];
  onChange: (i: number, delta: number) => void;
}

export default function SnacksSection({ qty, onChange }: Props) {
  const { t } = useLang();

  return (
    <section id="snacks" style={{ padding: '60px 0 20px' }}>
      <div style={{ maxWidth: '1260px', margin: '0 auto', padding: '0 28px' }}>
        <div className="flex items-center gap-4 mb-8">
          <div className="text-xs tracking-[5px] uppercase whitespace-nowrap" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--gold)' }}>
            {t('section.snacks')}
          </div>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, rgba(201,168,76,0.25), transparent)' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '14px', marginBottom: '52px' }}>
          {SNACKS.map(snack => (
            <div
              key={snack.id}
              className="text-center rounded-lg transition-all duration-200 border cursor-default"
              style={{
                padding: '18px 14px',
                background: qty[snack.id] > 0 ? 'rgba(201,168,76,0.06)' : 'var(--d3)',
                borderColor: qty[snack.id] > 0 ? 'var(--gold)' : 'rgba(255,255,255,0.05)',
              }}
            >
              <div style={{ fontSize: '34px', marginBottom: '9px' }}>{snack.icon}</div>
              <div className="text-sm font-semibold mb-1" style={{ color: 'var(--text)' }}>{t(snack.key)}</div>
              <div className="text-xs" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--gold)' }}>{snack.price} сом</div>
              <div className="flex items-center justify-center gap-2 mt-3">
                <button
                  onClick={() => onChange(snack.id, -1)}
                  className="w-7 h-7 flex items-center justify-center text-base rounded border cursor-pointer transition-all"
                  style={{ background: 'var(--d5)', borderColor: 'rgba(255,255,255,0.1)', color: 'var(--text)' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--gold)'; (e.currentTarget as HTMLElement).style.color = 'var(--gold)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)'; (e.currentTarget as HTMLElement).style.color = 'var(--text)'; }}
                >−</button>
                <span className="text-sm min-w-[18px] text-center" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{qty[snack.id]}</span>
                <button
                  onClick={() => onChange(snack.id, 1)}
                  className="w-7 h-7 flex items-center justify-center text-base rounded border cursor-pointer transition-all"
                  style={{ background: 'var(--d5)', borderColor: 'rgba(255,255,255,0.1)', color: 'var(--text)' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--gold)'; (e.currentTarget as HTMLElement).style.color = 'var(--gold)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)'; (e.currentTarget as HTMLElement).style.color = 'var(--text)'; }}
                >+</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
