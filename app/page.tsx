'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import PromoTicker from '@/components/PromoTicker';
import HeroSlider from '@/components/HeroSlider';
import MoviesSection from '@/components/MoviesSection';
import ScheduleSection from '@/components/ScheduleSection';
import HallSection from '@/components/HallSection';
import SnacksSection from '@/components/SnacksSection';
import AboutSection from '@/components/AboutSection';
import Footer from '@/components/Footer';
import ConfirmModal from '@/components/ConfirmModal';
import { SelectedSeats } from '@/components/HallSection';
import { SNACKS, PRICES } from '@/lib/data';
import { useLang } from '@/lib/context';

const SN_PRICES = SNACKS.map(s => s.price);

export default function Home() {
  const { t } = useLang();
  const [snQty, setSnQty] = useState<number[]>(new Array(SNACKS.length).fill(0));
  const [confirmData, setConfirmData] = useState<{ selected: SelectedSeats; total: number } | null>(null);

  const handleSnackChange = (i: number, delta: number) => {
    setSnQty(prev => {
      const next = [...prev];
      next[i] = Math.max(0, next[i] + delta);
      return next;
    });
  };

  const handleBook = (selected: SelectedSeats) => {
    if (Object.keys(selected).length === 0) {
      alert(t('select.seat.alert'));
      document.getElementById('hall')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const seatTotal = Object.values(selected).reduce((s, type) => s + PRICES[type], 0);
    const snackTotal = snQty.reduce((s, q, i) => s + q * SN_PRICES[i], 0);
    setConfirmData({ selected, total: seatTotal + snackTotal });
  };

  return (
    <main>
      <Navbar />
      <div style={{ marginTop: 'var(--nav-h)' }}>
        <PromoTicker />
        <HeroSlider />
        <MoviesSection />
        <ScheduleSection />
        <HallSection snQty={snQty} snPrices={SN_PRICES} onBook={handleBook} />
        <SnacksSection qty={snQty} onChange={handleSnackChange} />
        <AboutSection />
        <Footer />
      </div>

      {confirmData && (
        <ConfirmModal
          selected={confirmData.selected}
          snQty={snQty}
          total={confirmData.total}
          onClose={() => {
            setConfirmData(null);
            setSnQty(new Array(SNACKS.length).fill(0));
          }}
        />
      )}
    </main>
  );
}
