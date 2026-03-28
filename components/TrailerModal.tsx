'use client';
import { useEffect } from 'react';

interface Props { url: string; title: string; onClose: () => void; }

export default function TrailerModal({ url, title, onClose }: Props) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[800] flex items-center justify-center transition-opacity duration-300"
      style={{ background: 'rgba(0,0,0,0.94)', opacity: 1 }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="relative" style={{ width: 'min(900px, 94vw)' }}>
        <div
          className="text-center mb-4 tracking-[4px]"
          style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '28px', color: 'var(--gold)' }}
        >
          {title}
        </div>
        <button
          onClick={onClose}
          className="absolute text-3xl bg-transparent border-none text-white cursor-pointer opacity-70 hover:opacity-100 transition-opacity"
          style={{ top: '-48px', right: 0 }}
        >✕</button>
        <div
          className="w-full rounded-lg overflow-hidden"
          style={{ aspectRatio: '16/9', background: '#000', boxShadow: '0 20px 80px rgba(0,0,0,.8)' }}
        >
          <iframe
            src={url + '?autoplay=1'}
            className="w-full h-full border-none"
            allowFullScreen
            allow="autoplay"
          />
        </div>
      </div>
    </div>
  );
}
