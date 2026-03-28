'use client';
import { useEffect, useState } from 'react';
import { Movie } from '@/lib/data';
import { useLang } from '@/lib/context';
import TrailerModal from './TrailerModal';

interface Props { movie: Movie; onClose: () => void; onBook: () => void; }

const badgeStyle: Record<string, string> = {
  kg: 'background:linear-gradient(135deg,#C8391C,#D63347);color:#fff',
  world: 'background:rgba(0,0,0,0.7);color:var(--gold-l);border:1px solid rgba(201,168,76,0.3)',
  child: 'background:var(--kid);color:#fff',
  new: 'background:var(--std);color:#fff',
};

export default function MovieDetailModal({ movie, onClose, onBook }: Props) {
  const { t } = useLang();
  const [trailerOpen, setTrailerOpen] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <>
      <div
        className="fixed inset-0 z-[700] flex items-center justify-center transition-opacity duration-300"
        style={{ background: 'rgba(0,0,0,0.92)' }}
        onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      >
        <div
          className="relative w-[94vw] max-w-[860px] rounded-xl overflow-hidden"
          style={{ background: 'var(--d3)', border: '1px solid rgba(201,168,76,0.15)' }}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-5 text-2xl bg-transparent border-none cursor-pointer z-10 transition-colors"
            style={{ color: 'var(--dim2)' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--dim2)')}
          >✕</button>

          <div className="grid" style={{ gridTemplateColumns: 'min(280px, 40%) 1fr' }}>
            {/* Poster */}
            <div className="relative overflow-hidden" style={{ minHeight: '380px' }}>
              <img src={movie.poster} alt={movie.title} className="w-full h-full object-cover" style={{ position: 'absolute', inset: 0 }} />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, transparent 60%, var(--d3))' }} />
            </div>

            {/* Info */}
            <div className="p-10 flex flex-col gap-4">
              {/* Badges */}
              <div className="flex gap-2 flex-wrap">
                <span className="text-xs tracking-[2px] px-2 py-1 rounded" style={{ fontFamily: 'JetBrains Mono, monospace', background: 'var(--red-d)', color: '#fff' }}>{movie.age}</span>
                <span className="text-xs tracking-[2px] px-2 py-1 rounded" style={{ fontFamily: 'JetBrains Mono, monospace', background: 'var(--gold-dim)', border: '1px solid rgba(201,168,76,0.3)', color: 'var(--gold)' }}>{movie.genre}</span>
                <span className="text-xs tracking-[2px] px-2 py-1 rounded" style={{ fontFamily: 'JetBrains Mono, monospace', background: 'var(--d5)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--dim2)' }}>{movie.country}</span>
              </div>

              {/* Title */}
              <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '52px', letterSpacing: '3px', color: 'var(--text)', lineHeight: '.95' }}>
                {movie.title}
              </div>

              {/* Sub */}
              <div className="text-xs tracking-[2px]" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--dim)' }}>{movie.sub}</div>

              {/* Stars */}
              <div className="text-lg tracking-[3px]" style={{ color: 'var(--gold)' }}>{movie.stars}</div>

              {/* Desc */}
              <div className="text-base leading-relaxed flex-1" style={{ color: 'var(--dim2)' }}>{movie.desc}</div>

              {/* Buttons */}
              <div className="flex gap-3 flex-wrap">
                <button
                  onClick={() => setTrailerOpen(true)}
                  className="flex items-center gap-2 px-6 py-3 text-xs tracking-[2px] rounded transition-all cursor-pointer"
                  style={{ fontFamily: 'JetBrains Mono, monospace', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.15)', color: 'var(--text)' }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.14)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.07)')}
                >
                  ▶ {t('btn.trailer')}
                </button>
                <button
                  onClick={onBook}
                  className="px-6 py-3 text-xs tracking-[2px] text-white rounded transition-all cursor-pointer border-none"
                  style={{ fontFamily: 'JetBrains Mono, monospace', background: 'linear-gradient(135deg, var(--blue), var(--blue-l))' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(26,58,110,.5)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = ''; (e.currentTarget as HTMLElement).style.boxShadow = ''; }}
                >
                  {t('btn.book')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {trailerOpen && <TrailerModal url={movie.trailer} title={movie.title} onClose={() => setTrailerOpen(false)} />}
    </>
  );
}
