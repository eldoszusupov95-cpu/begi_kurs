'use client';
import { useState, useEffect } from 'react';
import { useLang } from '@/lib/context';
import { Lang } from '@/lib/data';

export default function Navbar() {
  const { lang, setLang, t } = useLang();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const navLinks = [
    { href: '#movies', key: 'nav.movies' },
    { href: '#schedule', key: 'nav.schedule' },
    { href: '#snacks', key: 'nav.snacks' },
    { href: '#about', key: 'nav.about' },
  ];

  const langs: { code: Lang; label: string }[] = [
    { code: 'ky', label: 'КЫР' },
    { code: 'ru', label: 'РУС' },
    { code: 'en', label: 'ENG' },
  ];

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-[500] flex items-center justify-between px-6 lg:px-8 transition-all duration-300"
        style={{
          height: 'var(--nav-h)',
          background: scrolled ? 'rgba(5,6,8,0.98)' : 'rgba(5,6,8,0.95)',
          borderBottom: '1px solid rgba(201,168,76,0.12)',
          backdropFilter: 'blur(24px)',
        }}
      >
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 no-underline">
          <div
            className="w-10 h-10 flex items-center justify-center text-lg rounded-xl"
            style={{ background: 'linear-gradient(135deg, var(--blue), var(--blue-l))', boxShadow: '0 4px 16px rgba(30,74,158,.4)' }}
          >
            🎬
          </div>
          <span
            className="text-2xl tracking-[6px]"
            style={{ fontFamily: 'Bebas Neue, sans-serif', background: 'linear-gradient(135deg, var(--gold), var(--gold-l))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
          >
            АЛА-ТОО
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden lg:flex gap-8 list-none">
          {navLinks.map(link => (
            <li key={link.key}>
              <a
                href={link.href}
                className="text-xs tracking-[3px] uppercase no-underline transition-colors duration-200"
                style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--dim2)' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--dim2)')}
              >
                {t(link.key)}
              </a>
            </li>
          ))}
          <li>
            <a
              href="tel:+79150353519"
              className="text-xs tracking-[1px] no-underline px-3 py-1 rounded transition-all duration-200"
              style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--gold)', border: '1px solid var(--gold-dim)' }}
            >
              +7 915 035-35-19
            </a>
          </li>
        </ul>

        {/* Lang + Dark/Light + hamburger */}
        <div className="flex items-center gap-2">
          {langs.map(l => (
            <button
              key={l.code}
              onClick={() => setLang(l.code)}
              className="text-xs tracking-[2px] px-2 py-1 rounded transition-all duration-200 border cursor-pointer hidden sm:block"
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                background: lang === l.code ? 'var(--gold-dim)' : 'transparent',
                borderColor: lang === l.code ? 'var(--gold)' : 'rgba(255,255,255,0.06)',
                color: lang === l.code ? 'var(--gold)' : 'var(--dim)',
              }}
            >
              {l.label}
            </button>
          ))}

          {/* Dark/Light toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-base cursor-pointer border transition-all duration-200"
            style={{
              background: 'transparent',
              borderColor: 'rgba(255,255,255,0.08)',
              color: 'var(--dim2)',
            }}
            title={darkMode ? 'Жарык режим' : 'Түн режим'}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--gold)'; (e.currentTarget as HTMLElement).style.color = 'var(--gold)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)'; (e.currentTarget as HTMLElement).style.color = 'var(--dim2)'; }}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>

          {/* Hamburger — mobile */}
          <button
            className="flex lg:hidden flex-col gap-[5px] cursor-pointer p-2 bg-transparent border-none"
            onClick={() => setMobileOpen(true)}
            aria-label="Меню"
          >
            <span className="block w-6 h-[2px]" style={{ background: 'var(--text)' }} />
            <span className="block w-6 h-[2px]" style={{ background: 'var(--text)' }} />
            <span className="block w-6 h-[2px]" style={{ background: 'var(--text)' }} />
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className="fixed inset-0 z-[490] flex flex-col items-center justify-center gap-7 transition-opacity duration-300"
        style={{
          background: 'rgba(5,6,8,0.98)',
          backdropFilter: 'blur(24px)',
          opacity: mobileOpen ? 1 : 0,
          pointerEvents: mobileOpen ? 'all' : 'none',
        }}
      >
        {/* Close button */}
        <button
          className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center text-2xl bg-transparent border-none cursor-pointer rounded-full transition-all duration-200"
          style={{ color: 'var(--dim2)', border: '1px solid rgba(255,255,255,0.1)' }}
          onClick={() => setMobileOpen(false)}
        >✕</button>

        {/* Logo in mobile menu */}
        <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '28px', letterSpacing: '8px', background: 'linear-gradient(135deg, var(--gold), var(--gold-l))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          🎬 АЛА-ТОО
        </div>

        {/* Nav links */}
        {navLinks.map(link => (
          <a
            key={link.key}
            href={link.href}
            onClick={() => setMobileOpen(false)}
            className="text-4xl tracking-[6px] no-underline transition-colors duration-200"
            style={{ fontFamily: 'Bebas Neue, sans-serif', color: 'var(--dim2)' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--dim2)')}
          >
            {t(link.key)}
          </a>
        ))}

        {/* Phone */}
        <a
          href="tel:+79150353519"
          className="text-sm tracking-[2px] no-underline px-4 py-2 rounded"
          style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--gold)', border: '1px solid var(--gold-dim)' }}
        >
          +7 915 035-35-19
        </a>

        {/* Lang switcher */}
        <div className="flex gap-3 mt-2">
          {langs.map(l => (
            <button
              key={l.code}
              onClick={() => { setLang(l.code); setMobileOpen(false); }}
              className="text-xs tracking-[2px] px-4 py-2 rounded border cursor-pointer transition-all"
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                background: lang === l.code ? 'var(--gold-dim)' : 'transparent',
                borderColor: lang === l.code ? 'var(--gold)' : 'rgba(255,255,255,0.1)',
                color: lang === l.code ? 'var(--gold)' : 'var(--dim2)',
              }}
            >
              {l.label}
            </button>
          ))}
        </div>

        {/* Dark/Light in mobile */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="text-xs tracking-[2px] px-4 py-2 rounded border cursor-pointer"
          style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--dim2)', borderColor: 'rgba(255,255,255,0.1)' }}
        >
          {darkMode ? '☀️ Жарык режим' : '🌙 Түн режим'}
        </button>
      </div>
    </>
  );
}
