'use client';
import { useState } from 'react';
import { useLang } from '@/lib/context';
import { MOVIES, Movie } from '@/lib/data';
import MovieDetailModal from './MovieDetailModal';

const FILTERS = [
  { key: 'filter.all', cat: 'all' },
  { key: 'filter.kg', cat: 'kg' },
  { key: 'filter.world', cat: 'world' },
  { key: 'filter.child', cat: 'child' },
  { key: 'filter.new', cat: 'new' },
];

const badgeColors: Record<string, string> = {
  kg: 'linear-gradient(135deg,#C8391C,#D63347)',
  world: 'rgba(0,0,0,0.7)',
  child: 'var(--kid)',
  new: 'var(--std)',
};

export default function MoviesSection() {
  const { t } = useLang();
  const [activeCat, setActiveCat] = useState('all');
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const filtered = MOVIES.filter(m => activeCat === 'all' || m.cats.includes(activeCat));

  return (
    <section id="movies" style={{ padding: '60px 0 20px' }}>
      <div style={{ maxWidth: '1260px', margin: '0 auto', padding: '0 28px' }}>
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="text-xs tracking-[5px] uppercase whitespace-nowrap" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--gold)' }}>
            {t('section.movies')}
          </div>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, rgba(201,168,76,0.25), transparent)' }} />
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 flex-wrap mb-8">
          {FILTERS.map(f => (
            <button
              key={f.cat}
              onClick={() => setActiveCat(f.cat)}
              className="text-xs tracking-[2px] px-5 py-2 rounded transition-all duration-200 border cursor-pointer"
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                textTransform: 'uppercase',
                background: activeCat === f.cat ? 'var(--gold-dim)' : 'var(--d3)',
                borderColor: activeCat === f.cat ? 'var(--gold)' : 'rgba(255,255,255,0.06)',
                color: activeCat === f.cat ? 'var(--gold)' : 'var(--dim2)',
              }}
            >
              {t(f.key)}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px', marginBottom: '12px' }}>
          {filtered.map(movie => (
            <MovieCard
              key={movie.id}
              movie={movie}
              t={t}
              onClick={() => setSelectedMovie(movie)}
            />
          ))}
        </div>
      </div>

      {selectedMovie && (
        <MovieDetailModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
          onBook={() => {
            setSelectedMovie(null);
            document.getElementById('schedule')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />
      )}
    </section>
  );
}

function MovieCard({ movie, t, onClick }: { movie: Movie; t: (k: string) => string; onClick: () => void }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative rounded-lg overflow-hidden cursor-pointer transition-all duration-300 border"
      style={{
        borderColor: 'rgba(255,255,255,0.04)',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        boxShadow: hovered ? '0 28px 64px rgba(0,0,0,0.75)' : 'none',
      }}
    >
      {/* Badge */}
      <div
        className="absolute top-2 left-2 z-10 text-xs tracking-[1px] px-2 py-1 rounded"
        style={{
          fontFamily: 'JetBrains Mono, monospace',
          background: badgeColors[movie.badge.type],
          color: movie.badge.type === 'world' ? 'var(--gold-l)' : '#fff',
          border: movie.badge.type === 'world' ? '1px solid rgba(201,168,76,0.3)' : 'none',
        }}
      >
        {movie.badge.text}
      </div>

      {/* Poster */}
      <div className="relative overflow-hidden" style={{ height: '230px' }}>
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover transition-all duration-500"
          style={{ filter: hovered ? 'brightness(1)' : 'brightness(0.75)', transform: hovered ? 'scale(1.06)' : 'scale(1)' }}
        />
        {/* Play overlay */}
        <div
          className="absolute inset-0 flex items-center justify-center transition-all duration-300 z-[2]"
          style={{ background: hovered ? 'rgba(0,0,0,0.4)' : 'rgba(0,0,0,0)' }}
        >
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center text-xl text-black transition-all duration-300"
            style={{
              background: 'rgba(201,168,76,0.92)',
              opacity: hovered ? 1 : 0,
              transform: hovered ? 'scale(1)' : 'scale(0.65)',
            }}
          >▶</div>
        </div>
      </div>

      {/* Info */}
      <div style={{ padding: '14px', background: 'var(--d3)' }}>
        <div className="text-sm font-bold leading-tight mb-1" style={{ color: 'var(--text)' }}>{movie.title}</div>
        <div className="text-xs leading-relaxed mb-2" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--dim)', letterSpacing: '1px' }}>{movie.sub}</div>
        <div className="flex items-center justify-between">
          <span className="text-xs px-2 py-0 rounded" style={{ fontFamily: 'JetBrains Mono, monospace', background: 'var(--red-d)', color: '#fff' }}>{movie.age}</span>
          <span className="text-xs" style={{ color: 'var(--gold)' }}>{movie.stars}</span>
        </div>
        <button
          onClick={e => e.stopPropagation()}
          className="block w-full text-center text-xs tracking-[2px] py-2 mt-3 rounded transition-all duration-200 cursor-pointer border uppercase"
          style={{ fontFamily: 'JetBrains Mono, monospace', background: 'rgba(26,95,160,0.15)', borderColor: 'rgba(26,95,160,0.3)', color: 'var(--std-l)' }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(26,95,160,0.35)'; (e.currentTarget as HTMLElement).style.color = '#fff'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(26,95,160,0.15)'; (e.currentTarget as HTMLElement).style.color = 'var(--std-l)'; }}
        >
          ▶ {t('btn.trailer')}
        </button>
      </div>
    </div>
  );
}
