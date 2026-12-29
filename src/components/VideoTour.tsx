'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Play } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const photos = ['field', 'palms', 'herd'] as const;

export default function VideoTour() {
  const { t } = useLanguage();
  const [current, setCurrent] = useState(0);
  const start = useRef(0);
  function move(step: number) {
    setCurrent(n => (n + step + photos.length) % photos.length);
  }
  return (
    <section id="tour" className="wrap split gallery">
      <div>
        <h2>{t('tourTitle')}</h2>
        <p aria-live="polite">{t(photos[current])}</p>
        <div className="actions">
          <button className="icon" aria-label={t('previous')} onClick={() => move(-1)}><ArrowLeft /></button>
          {current + 1} / {photos.length}
          <button className="icon" aria-label={t('next')} onClick={() => move(1)}><ArrowRight /></button>
        </div>
        <a className="btn" href="https://www.instagram.com/reel/DSps6NcD8pK/" target="_blank" rel="noreferrer">
          <Play size={16}/>{t('watch')}
        </a>
      </div>
      <button className="deck" onClick={() => move(1)}
        onTouchStart={e => { start.current = e.touches[0].clientX; }}
        onTouchEnd={e => {
          const delta = e.changedTouches[0].clientX - start.current;
          if (Math.abs(delta) > 48) move(delta < 0 ? 1 : -1);
        }} aria-label={t('next')}>
        {photos.map((key,i) => <Image key={key} src={'/assets/farm-tour-' + (i+1) + '.jpg'}
          alt={i === current ? t(key) : ''} fill sizes="(max-width:760px) 88vw, 47vw"
          data-position={(i - current + photos.length) % photos.length} />)}
      </button>
    </section>
  );
}
