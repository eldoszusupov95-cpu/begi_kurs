'use client';
import { useState, useEffect } from 'react';
import { useLang } from '@/lib/context';
import { HERO_SLIDES } from '@/lib/data';
import TrailerModal from './TrailerModal';

export default function HeroSlider() {
  const { t } = useLang();
  const [current, setCurrent] = useState(0);
  const [trailerUrl, setTrailerUrl] = useState('');
  const [trailerTitle, setTrailerTitle] = useState('');

  useEffect(() => {
    const timer = setInterval(() => setCurrent(c => (c + 1) % HERO_SLIDES.length), 6000);
    return () => clearInterval(timer);
  }, []);

  const openTrailer = (url: string, title: string) => { setTrailerUrl(url); setTrailerTitle(title); };

  return (
    <>
      <div className="relative overflow-hidden" style={{ height: '620px' }}>
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={idx}
            className="absolute inset-0 transition-opacity duration-[1400ms]"
            style={{ opacity: current === idx ? 1 : 0, pointerEvents: current === idx ? 'all' : 'none' }}
          >
            {/* BG */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url('${slide.bg}')`, animation: 'kzoom 20s ease-in-out infinite alternate' }}
            />
            {/* Overlay */}
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(120deg,rgba(0,0,0,.78) 0%,rgba(0,0,0,.35) 55%,rgba(0,0,0,.12) 100%), linear-gradient(to bottom,rgba(0,0,0,.08) 0%,rgba(5,6,8,.85) 85%,#050608 100%)' }}
            />
            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-end" style={{ padding: '0 72px 72px', maxWidth: '700px' }}>
              <div
                className="text-xs tracking-[5px] uppercase mb-4 flex items-center gap-3"
                style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--gold)' }}
              >
                <span className="block w-7 h-px" style={{ background: 'var(--gold)' }} />
                {slide.label}
              </div>
              <div
                className="text-white mb-3 leading-[.95]"
                style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '86px', letterSpacing: '4px', textShadow: '0 6px 40px rgba(0,0,0,.7)' }}
              >
                {slide.movie.title}
              </div>
              <div
                className="mb-6 tracking-[2px] text-xs"
                style={{ fontFamily: 'JetBrains Mono, monospace', color: 'rgba(255,255,255,0.5)' }}
              >
                {slide.movie.sub}
              </div>
              <div className="text-base mb-7 leading-[1.7] max-w-[440px]" style={{ color: 'rgba(255,255,255,0.7)' }}>
                {slide.movie.desc}
              </div>
              <div className="flex gap-3 items-center">
                <button
                  onClick={() => openTrailer(slide.movie.trailer, slide.movie.title)}
                  className="flex items-center gap-2 px-8 py-3 text-xs tracking-[3px] transition-all duration-300 rounded cursor-pointer"
                  style={{ fontFamily: 'JetBrains Mono, monospace', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.3)', color: '#fff', backdropFilter: 'blur(10px)' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.2)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.1)'; }}
                >
                  <span className="w-6 h-6 rounded-full flex items-center justify-center text-black text-xs font-bold" style={{ background: 'var(--gold)' }}>▶</span>
                  {t('btn.trailer')}
                </button>
                <button
                  onClick={() => document.getElementById('schedule')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-8 py-3 text-xs tracking-[3px] text-white rounded transition-all duration-300 cursor-pointer border-none"
                  style={{ fontFamily: 'JetBrains Mono, monospace', background: 'linear-gradient(135deg, var(--blue), var(--blue-l))' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 10px 28px rgba(26,58,110,.6)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = ''; (e.currentTarget as HTMLElement).style.boxShadow = ''; }}
                >
                  {t('btn.book')}
                </button>
              </div>
            </div>

            {/* Rating badge */}
            <div className="absolute bottom-20 right-18 text-right hidden lg:flex flex-col items-end gap-2" style={{ right: '72px', bottom: '72px' }}>
              <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '32px', color: 'var(--gold)' }}>★ {slide.movie.rating}</div>
              <div className="text-xs tracking-[3px]" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--dim2)' }}>РЕЙТИНГ</div>
            </div>
          </div>
        ))}

        {/* Arrows */}
        {['prev', 'next'].map(dir => (
          <button
            key={dir}
            onClick={() => setCurrent(c => dir === 'next' ? (c + 1) % HERO_SLIDES.length : (c - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
            className="absolute top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center text-xl text-white z-10 transition-all duration-300 cursor-pointer border"
            style={{ [dir === 'prev' ? 'left' : 'right']: '24px', background: 'rgba(0,0,0,0.5)', borderColor: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(10px)' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(201,168,76,0.25)'; (e.currentTarget as HTMLElement).style.borderColor = 'var(--gold)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(0,0,0,0.5)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.12)'; }}
          >
            {dir === 'prev' ? '‹' : '›'}
          </button>
        ))}

        {/* Dots */}
        <div className="absolute bottom-7 right-[72px] flex gap-2 items-center">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="h-2 rounded-full border-none cursor-pointer transition-all duration-300"
              style={{ width: current === i ? '28px' : '8px', background: current === i ? 'var(--gold)' : 'rgba(255,255,255,0.3)' }}
            />
          ))}
        </div>
      </div>

      {trailerUrl && <TrailerModal url={trailerUrl} title={trailerTitle} onClose={() => setTrailerUrl('')} />}

      <style>{`
        @keyframes kzoom { from { transform: scale(1.07); } to { transform: scale(1.14); } }
      `}</style>
    </>
  );
}
