'use client';
import { useLang } from '@/lib/context';

export default function AboutSection() {
  const { t } = useLang();

  const amenities = [
    { icon: '🎬', nameKey: 'IMAX ЗАЛИ', descKey: 'amen.imax' },
    { icon: '🔊', nameKey: 'DOLBY ATMOS', descKey: 'amen.dolby' },
    { icon: '🚗', nameKey: 'ПАРКИНГ', descKey: 'amen.parking.desc' },
    { icon: '♿', nameKey: 'ЖЕТҮҮ', descKey: 'amen.access.desc' },
  ];

  const stats = [
    { num: '3', key: 'stat.halls' },
    { num: '22+', key: 'stat.years' },
    { num: '4K', key: 'stat.quality' },
  ];

  return (
    <section id="about" style={{ padding: '60px 0 20px' }}>
      <div style={{ maxWidth: '1260px', margin: '0 auto', padding: '0 28px' }}>
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="text-xs tracking-[5px] uppercase whitespace-nowrap" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--gold)' }}>
            {t('section.about')}
          </div>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, rgba(201,168,76,0.25), transparent)' }} />
        </div>

        {/* About grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '56px', alignItems: 'center', padding: '20px 0 44px' }}>
          {/* Image */}
          <div className="relative rounded-lg overflow-hidden" style={{ height: '360px' }}>
            <img
              src="https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800&q=80"
              alt="АЛА-ТОО Кинотеатр"
              className="w-full h-full object-cover"
              style={{ filter: 'brightness(0.75)' }}
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(201,168,76,0.1), transparent)' }} />
          </div>

          {/* Text */}
          <div>
            <div
              className="mb-5 leading-none"
              style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '54px', letterSpacing: '4px', color: 'var(--gold)' }}
            >
              АЛА-ТОО<br />КИНОТЕАТР
            </div>
            <p className="text-base leading-[1.9] mb-3" style={{ color: 'var(--dim2)' }}>{t('about.text1')}</p>
            <p className="text-base leading-[1.9]" style={{ color: 'var(--dim2)' }}>{t('about.text2')}</p>
            <div className="flex items-center gap-2 mt-4" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', color: 'var(--gold)', letterSpacing: '2px' }}>
              📍 г.Бишкек, пр. Чынгыза Айтматова 47А
            </div>

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '16px', marginTop: '28px' }}>
              {stats.map(s => (
                <div
                  key={s.key}
                  className="text-center rounded-lg border"
                  style={{ padding: '18px', background: 'var(--d3)', borderColor: 'rgba(201,168,76,0.1)' }}
                >
                  <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '40px', letterSpacing: '2px', color: 'var(--gold)', lineHeight: '1' }}>{s.num}</div>
                  <div className="text-xs tracking-[2px] mt-1" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--dim2)' }}>{t(s.key)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Amenities */}
        <div
          className="border-t"
          style={{ borderColor: 'rgba(255,255,255,0.04)', paddingTop: '40px', paddingBottom: '20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}
        >
          {amenities.map((a, i) => (
            <div
              key={i}
              className="text-center rounded-lg border transition-all duration-250"
              style={{ padding: '26px 16px', background: 'var(--d3)', borderColor: 'rgba(255,255,255,0.04)' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(201,168,76,0.2)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.04)'; (e.currentTarget as HTMLElement).style.transform = ''; }}
            >
              <div style={{ fontSize: '28px', marginBottom: '10px' }}>{a.icon}</div>
              <div className="text-xs tracking-[3px] uppercase mb-2" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--gold)' }}>{a.nameKey}</div>
              <div className="text-sm leading-relaxed" style={{ color: 'var(--dim2)' }}>{t(a.descKey)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
