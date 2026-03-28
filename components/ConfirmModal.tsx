'use client';
import { useEffect, useState } from 'react';
import { useLang } from '@/lib/context';
import { WA_NUMBER, SNACKS } from '@/lib/data';
import { SelectedSeats } from './HallSection';

interface Props {
  selected: SelectedSeats;
  snQty: number[];
  total: number;
  onClose: () => void;
}

export default function ConfirmModal({ selected, snQty, total, onClose }: Props) {
  const { t } = useLang();
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [step, setStep] = useState<'form' | 'done'>('form');

  const code = 'ALT-' + Math.floor(100000 + Math.random() * 900000);
  const keys = Object.keys(selected).sort();

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  // Format card number with spaces
  const formatCard = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const snackLine = snQty
    .map((q, i) => q > 0 ? `\n${SNACKS[i].icon} x${q}` : '')
    .join('');

  const waMsg = encodeURIComponent(
    `🎬 АЛА-ТОО Кинотеатр — Бронь\n` +
    `━━━━━━━━━━━━━━\n` +
    `🎟 Код: ${code}\n` +
    `💺 Орундар: ${keys.join(', ')}` +
    (snackLine ? `\n🍽 Тамак-аш:${snackLine}` : '') + `\n` +
    `💳 Жалпы: ${total.toLocaleString()} сом\n` +
    `━━━━━━━━━━━━━━\n` +
    `💳 Карта: ${cardNumber}\n` +
    (cardName ? `👤 Аты: ${cardName}\n` : '') +
    `━━━━━━━━━━━━━━\n` +
    `Ыраазычылык! Кинодон ырахат алыңыз 🍿`
  );
  const waUrl = `https://wa.me/${WA_NUMBER}?text=${waMsg}`;

  const canSend = cardNumber.replace(/\s/g, '').length === 16;

  return (
    <div
      className="fixed inset-0 z-[600] flex items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(8px)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="relative text-center rounded-lg overflow-hidden"
        style={{
          background: 'var(--d3)',
          border: '1px solid rgba(201,168,76,0.2)',
          padding: '44px 48px',
          maxWidth: '500px',
          width: '92%',
          maxHeight: '90vh',
          overflowY: 'auto',
        }}
      >
        {/* Gold top line */}
        <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: 'linear-gradient(to right, var(--gold), var(--gold-l), var(--gold))' }} />

        <span style={{ fontSize: '52px', display: 'block', marginBottom: '14px' }}>🎬</span>

        <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '32px', letterSpacing: '4px', color: 'var(--gold)', marginBottom: '8px' }}>
          БРОНЬ ЫРАСТАЛДЫ!
        </div>

        <div className="text-sm leading-[1.7] mb-4 italic" style={{ color: 'var(--dim2)' }}>
          {keys.length} орун · {total.toLocaleString()} сом
        </div>

        {/* Booking code */}
        <div
          className="text-xl tracking-[8px] rounded mb-5"
          style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--gold)', border: '1px dashed rgba(201,168,76,0.3)', padding: '12px 20px' }}
        >
          {code}
        </div>

        {step === 'form' ? (
          <>
            {/* Card form */}
            <div className="text-left mb-4">
              <div className="text-xs tracking-[3px] uppercase mb-3" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--gold)' }}>
                💳 Карта маалыматы
              </div>

              {/* Card number input */}
              <div className="mb-3">
                <div className="text-xs mb-1" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--dim2)' }}>
                  Карта номери *
                </div>
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="0000 0000 0000 0000"
                  value={cardNumber}
                  onChange={e => setCardNumber(formatCard(e.target.value))}
                  maxLength={19}
                  className="w-full rounded px-3 py-3 text-center outline-none transition-all duration-200"
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '18px',
                    letterSpacing: '3px',
                    background: 'var(--d4)',
                    border: canSend ? '1px solid var(--gold)' : '1px solid rgba(255,255,255,0.1)',
                    color: 'var(--text)',
                  }}
                />
              </div>

              {/* Cardholder name */}
              <div className="mb-4">
                <div className="text-xs mb-1" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--dim2)' }}>
                  Карта ээсинин аты-жөнү (милдеттүү эмес)
                </div>
                <input
                  type="text"
                  placeholder="IVAN IVANOV"
                  value={cardName}
                  onChange={e => setCardName(e.target.value.toUpperCase())}
                  className="w-full rounded px-3 py-2 outline-none transition-all duration-200"
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '14px',
                    letterSpacing: '2px',
                    background: 'var(--d4)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: 'var(--text)',
                  }}
                />
              </div>

              {/* Info box */}
              <div
                className="text-xs p-3 rounded mb-4"
                style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--dim2)', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                ⚡ WhatsApp баскычын басып, карта маалыматыңыз менен билдирүүнү жиберсеңиз, менеджер сиз менен байланышат
              </div>
            </div>

            {/* WhatsApp send button */}
            <a
              href={canSend ? waUrl : undefined}
              target="_blank"
              rel="noopener noreferrer"
              onClick={e => { if (!canSend) { e.preventDefault(); } else { setStep('done'); } }}
              className="inline-flex items-center justify-center gap-3 text-sm tracking-[2px] text-white no-underline rounded-full w-full mb-3 transition-all duration-200"
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                background: canSend ? 'var(--wa)' : 'rgba(37,211,102,0.3)',
                padding: '14px 28px',
                cursor: canSend ? 'pointer' : 'not-allowed',
                opacity: canSend ? 1 : 0.6,
              }}
            >
              <span style={{ fontSize: '18px' }}>💬</span>
              WhatsApp аркылуу жөнөтүү
            </a>

            {!canSend && (
              <div className="text-xs mb-3" style={{ color: 'var(--dim)', fontFamily: 'JetBrains Mono, monospace' }}>
                ↑ Карта номерин толтуруңуз
              </div>
            )}
          </>
        ) : (
          /* Success state */
          <div className="mb-5">
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>✅</div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--kid-l)', fontSize: '14px', lineHeight: '1.7' }}>
              WhatsApp билдирүүсү жиберилди!<br />
              Менеджер жакында байланышат.
            </div>
          </div>
        )}

        <button
          onClick={onClose}
          className="text-xs tracking-[3px] uppercase w-full rounded cursor-pointer transition-all duration-200"
          style={{ fontFamily: 'JetBrains Mono, monospace', padding: '12px 40px', background: 'transparent', border: '1px solid var(--gold)', color: 'var(--gold)' }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'var(--gold)'; (e.currentTarget as HTMLElement).style.color = '#000'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = 'var(--gold)'; }}
        >
          ЖАБУУ
        </button>
      </div>
    </div>
  );
}
