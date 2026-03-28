'use client';
import { useState, useMemo } from 'react';
import { useLang } from '@/lib/context';

const TIMES = [
  { time: '11:40', hall: 'Зал 1' },
  { time: '14:00', hall: 'Зал 2' },
  { time: '16:20', hall: 'Зал 1' },
  { time: '18:30', hall: 'VIP' },
  { time: '20:45', hall: 'Зал 2' },
  { time: '23:00', hall: 'Зал 1' },
];

const MONTHS: Record<string, string[]> = {
  ky: ['Янв','Фев','Мар','Апр','Май','Июн','Июл','Авг','Сен','Окт','Ноя','Дек'],
  ru: ['Янв','Фев','Мар','Апр','Май','Июн','Июл','Авг','Сен','Окт','Ноя','Дек'],
  en: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
};

export default function ScheduleSection() {
  const { t, lang } = useLang();
  const [activeDate, setActiveDate] = useState(0);
  const [activeTime, setActiveTime] = useState(2);

  const dates = useMemo(() => {
    const now = new Date();
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(now);
      d.setDate(now.getDate() + i);
      return { day: d.getDate(), month: MONTHS[lang][d.getMonth()] };
    });
  }, [lang]);

  return (
    <section id="schedule" style={{ padding: '60px 0 20px' }}>
      <div style={{ maxWidth: '1260px', margin: '0 auto', padding: '0 28px' }}>
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="text-xs tracking-[5px] uppercase whitespace-nowrap" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--gold)' }}>
            {t('section.schedule')}
          </div>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, rgba(201,168,76,0.25), transparent)' }} />
        </div>

        {/* Date tabs */}
        <div className="flex gap-2 mb-7 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
          {dates.map((d, i) => (
            <button
              key={i}
              onClick={() => setActiveDate(i)}
              className="flex-shrink-0 py-3 px-5 rounded text-center cursor-pointer transition-all duration-200 border"
              style={{
                minWidth: '80px',
                background: activeDate === i ? 'var(--gold-dim)' : 'var(--d3)',
                borderColor: activeDate === i ? 'var(--gold)' : 'rgba(255,255,255,0.06)',
                color: activeDate === i ? 'var(--gold)' : 'var(--dim2)',
              }}
            >
              <span className="block text-2xl leading-none" style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '2px' }}>{d.day}</span>
              <span className="text-xs tracking-[2px]" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--dim)' }}>{d.month}</span>
            </button>
          ))}
        </div>

        {/* Time buttons */}
        <div className="flex gap-2 flex-wrap mb-12">
          {TIMES.map((item, i) => (
            <button
              key={i}
              onClick={() => setActiveTime(i)}
              className="relative text-sm tracking-[2px] py-3 px-6 rounded transition-all duration-200 border cursor-pointer"
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                background: activeTime === i ? 'var(--gold)' : 'var(--d3)',
                borderColor: activeTime === i ? 'var(--gold)' : 'rgba(255,255,255,0.07)',
                color: activeTime === i ? '#000' : 'var(--dim2)',
                fontWeight: activeTime === i ? 700 : 400,
              }}
            >
              {item.time}
              <span
                className="absolute text-xs px-1"
                style={{
                  top: '-9px', right: '4px',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '8px',
                  background: 'var(--d5)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: 'var(--dim2)',
                  letterSpacing: '1px',
                  borderRadius: '2px',
                }}
              >
                {item.hall}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
