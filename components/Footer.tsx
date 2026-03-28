'use client';
import { useLang } from '@/lib/context';
import { WA_NUMBER } from '@/lib/data';

export default function Footer() {
  const { t } = useLang();

  return (
    <footer style={{ background: 'var(--d2)', borderTop: '1px solid rgba(255,255,255,0.04)', padding: '56px 24px 32px', marginTop: '24px' }}>
      <div style={{ maxWidth: '1260px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '48px' }}>
        {/* Brand */}
        <div>
          <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '36px', letterSpacing: '10px', color: 'var(--gold)', marginBottom: '10px' }}>АЛА-ТОО</div>
          <div className="text-xs tracking-[2px] mb-3" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--dim)' }}>{t('footer.tagline')}</div>
          <div className="text-sm leading-[1.8]" style={{ color: 'var(--dim2)' }}
            dangerouslySetInnerHTML={{ __html: t('footer.desc') + '<br/>+7 915 035-35-19<br/>info@manascinema.com' }} />
          <a
            href={`https://wa.me/${WA_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs tracking-[2px] text-white no-underline rounded-full mt-3 transition-all duration-200"
            style={{ background: 'var(--wa)', padding: '8px 16px', fontFamily: 'JetBrains Mono, monospace' }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
          >
            💬 WhatsApp
          </a>
          <div className="flex gap-2 mt-4">
            {['📘', '📸', '📱'].map((icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-full border flex items-center justify-center text-lg no-underline transition-all duration-200"
                style={{ borderColor: 'rgba(255,255,255,0.1)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--gold)'; (e.currentTarget as HTMLElement).style.background = 'rgba(201,168,76,0.1)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)'; (e.currentTarget as HTMLElement).style.background = ''; }}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        <div>
          <div className="text-xs tracking-[3px] uppercase mb-4" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--gold)' }}>{t('footer.links')}</div>
          {[
            { href: '#movies', key: 'nav.movies' },
            { href: '#schedule', key: 'nav.schedule' },
            { href: '#snacks', key: 'nav.snacks' },
            { href: '#about', key: 'nav.about' },
          ].map(link => (
            <a
              key={link.key}
              href={link.href}
              className="block text-sm mb-2 no-underline transition-colors duration-200"
              style={{ color: 'var(--dim2)' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--dim2)')}
            >
              {t(link.key)}
            </a>
          ))}
        </div>

        {/* Hours */}
        <div>
          <div className="text-xs tracking-[3px] uppercase mb-4" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--gold)' }}>{t('footer.worktime')}</div>
          <div className="text-sm leading-[1.8] whitespace-pre-line" style={{ color: 'var(--dim2)' }}>{t('footer.hours')}</div>
        </div>
      </div>

      <div
        className="text-center text-xs tracking-[2px] mt-8 pt-6"
        style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--dim)', borderTop: '1px solid rgba(255,255,255,0.04)' }}
      >
        © 2026 АЛА-ТОО Кинотеатр — Бишкек · Бардык укуктар корголгон
      </div>
    </footer>
  );
}
