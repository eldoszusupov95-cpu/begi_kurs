'use client';
import { useState, useCallback } from 'react';
import { useLang } from '@/lib/context';
import { HALL_ROWS, PRICES } from '@/lib/data';
import BookingPanel from './BookingPanel';

export type SeatType = 'vip' | 'std' | 'kid';
export type SelectedSeats = Record<string, SeatType>;

interface Props {
  snQty: number[];
  snPrices: number[];
  onBook: (selected: SelectedSeats) => void;
}

export default function HallSection({ snQty, snPrices, onBook }: Props) {
  const { t } = useLang();
  const [selected, setSelected] = useState<SelectedSeats>({});

  const toggleSeat = useCallback((key: string, type: SeatType) => {
    setSelected(prev => {
      const next = { ...prev };
      if (next[key]) delete next[key];
      else next[key] = type;
      return next;
    });
  }, []);

  const total = Object.values(selected).reduce((s, t) => s + PRICES[t], 0)
    + snQty.reduce((s, q, i) => s + q * snPrices[i], 0);

  const hasAnything = Object.keys(selected).length > 0 || snQty.some(q => q > 0);

  return (
    <section id="hall" style={{ padding: '40px 0 20px' }}>
      <div style={{ maxWidth: '1260px', margin: '0 auto', padding: '0 28px' }}>
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="text-xs tracking-[5px] uppercase whitespace-nowrap" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--gold)' }}>
            {t('section.hall')}
          </div>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, rgba(201,168,76,0.25), transparent)' }} />
        </div>

        {/* Screen */}
        <div className="text-center mb-12">
          <div
            className="block mx-auto mb-3 rounded"
            style={{ width: 'min(640px, 80%)', height: '5px', background: 'linear-gradient(to right,transparent,var(--gold-l),var(--gold),var(--gold-l),transparent)', boxShadow: '0 0 50px rgba(201,168,76,0.5), 0 0 100px rgba(201,168,76,0.18)' }}
          />
          <div className="text-xs tracking-[7px] uppercase" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'rgba(201,168,76,0.4)' }}>
            {t('screen')}
          </div>
        </div>

        {/* Hall */}
        <div className="overflow-x-auto pb-3">
          <div className="flex flex-col items-center gap-[9px]" style={{ minWidth: 'max-content', margin: '0 auto' }}>
            {HALL_ROWS.map(row => {
              const mid = Math.ceil(row.s / 2);
              const seats = Array.from({ length: row.s }, (_, i) => i + 1);
              return (
                <div key={row.l} className="flex items-center gap-3">
                  <div className="text-xs text-center w-5" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--dim)' }}>{row.l}</div>
                  <div className="flex gap-[6px] items-center">
                    {seats.map(i => {
                      const isGap = i === mid + 1;
                      const occ = row.o.includes(i);
                      const key = `${row.l}-${i}`;
                      const sel = !!selected[key];
                      return (
                        <div key={i} className="flex items-center gap-[6px]">
                          {isGap && <div style={{ width: '18px' }} />}
                          <div
                            className={`seat ${row.t}${occ ? ' occ' : ''}${sel ? ' sel' : ''}`}
                            onClick={() => !occ && toggleSeat(key, row.t)}
                            title={!occ ? `${key} · ${PRICES[row.t]} сом` : 'Ээленген'}
                          />
                        </div>
                      );
                    })}
                  </div>
                  <div className="text-xs text-center w-5" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--dim)' }}>{row.l}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Legend */}
        <div className="flex gap-6 justify-center flex-wrap my-7">
          {[
            { type: 'std', color: 'var(--std)', label: t('legend.std') },
            { type: 'vip', color: 'var(--vip)', label: t('legend.vip') },
            { type: 'kid', color: 'var(--kid)', label: t('legend.kid') },
            { type: 'occ', color: 'var(--occ-b)', label: t('legend.occ') },
          ].map(item => (
            <div key={item.type} className="flex items-center gap-2 text-xs" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--dim2)' }}>
              <div style={{ width: '22px', height: '20px', borderRadius: '4px 4px 2px 2px', border: `1px solid ${item.color}`, background: 'var(--d4)' }} />
              {item.label}
            </div>
          ))}
        </div>
      </div>

      {hasAnything && (
        <BookingPanel
          selected={selected}
          total={total}
          onBook={() => onBook(selected)}
          t={t}
        />
      )}
    </section>
  );
}
