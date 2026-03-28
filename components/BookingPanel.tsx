'use client';
import { SelectedSeats } from './HallSection';

interface Props {
  selected: SelectedSeats;
  total: number;
  onBook: () => void;
  t: (k: string) => string;
}

const tagColors = {
  std: { border: 'var(--std)', color: 'var(--std-l)' },
  vip: { border: 'var(--vip)', color: 'var(--vip-l)' },
  kid: { border: 'var(--kid)', color: 'var(--kid-l)' },
};

const shortLabel = { vip: 'VIP', std: 'СТД', kid: 'БАЛ' };

export default function BookingPanel({ selected, total, onBook, t }: Props) {
  const keys = Object.keys(selected).sort();

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[300] transition-transform duration-[400ms]"
      style={{
        background: 'linear-gradient(to top, rgba(5,6,8,0.99), rgba(5,6,8,0.96))',
        borderTop: '1px solid rgba(201,168,76,0.25)',
        padding: '16px 20px 20px',
        backdropFilter: 'blur(24px)',
        transform: 'translateY(0)',
      }}
    >
      <div className="flex items-center gap-5 flex-wrap" style={{ maxWidth: '1260px', margin: '0 auto' }}>
        {/* Seats */}
        <div className="flex-1" style={{ minWidth: '160px' }}>
          <div className="text-xs tracking-[3px] uppercase mb-2" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--gold)' }}>
            {t('bp.seats')}
          </div>
          <div className="flex gap-1 flex-wrap">
            {keys.map(k => {
              const type = selected[k];
              const c = tagColors[type];
              return (
                <span
                  key={k}
                  className="text-xs px-2 py-1 rounded"
                  style={{ fontFamily: 'JetBrains Mono, monospace', border: `1px solid ${c.border}`, color: c.color }}
                >
                  {k} ({shortLabel[type]})
                </span>
              );
            })}
          </div>
        </div>

        {/* Price - СОМ */}
        <div className="text-center">
          <div className="text-xs tracking-[2px]" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--dim)' }}>{t('bp.total')}</div>
          <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '44px', color: 'var(--gold)', letterSpacing: '2px', lineHeight: '1.1' }}>
            {total.toLocaleString()} <span style={{ fontSize: '18px' }}>СОМ</span>
          </div>
        </div>

        {/* Book button */}
        <button
          onClick={onBook}
          className="relative overflow-hidden border-none text-white cursor-pointer transition-all duration-300"
          style={{
            fontFamily: 'Bebas Neue, sans-serif',
            fontSize: '20px',
            letterSpacing: '4px',
            padding: '16px 48px',
            background: 'linear-gradient(135deg, var(--blue), var(--blue-l))',
            borderRadius: '4px',
            whiteSpace: 'nowrap',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
            (e.currentTarget as HTMLElement).style.boxShadow = '0 10px 32px rgba(26,58,110,0.65)';
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.transform = '';
            (e.currentTarget as HTMLElement).style.boxShadow = '';
          }}
        >
          {t('btn.buy')}
        </button>
      </div>
    </div>
  );
}
