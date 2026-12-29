'use client';

import Image from 'next/image';
import { ArrowRight, MapPin, Play } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Hero() {
  const { language, t } = useLanguage();
  const title = t('heroTitle').split(' ');
  const firstLine = title.splice(0, language === 'en' ? 2 : 1).join(' ');
  return (
    <section className="hero" id="home">
      <div className="scene">
        <Image src="/assets/sonai.webp" alt="" fill preload unoptimized />
      </div>
      <div className="wrap intro">
        <span className="kicker"><MapPin size={17}/>{t('location')}</span>
        <h1>{firstLine}<br/><em>{title.join(' ')}
          <svg viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden="true">
            <path d="M2 15 Q132 -11 297 11 Q303 14 294 14 Q152 4 4 18Z" fill="currentColor"/>
          </svg>
        </em></h1>
        <p>{t('heroSubtitle')}</p>
        <div className="actions">
          <a className="btn" href="#products">{t('productsTitle')}<ArrowRight size={19}/></a>
          <a className="tourLink" href="#tour"><span><Play fill="currentColor" size={14}/></span>{t('tourTitle')}</a>
        </div>
      </div>
      <svg className="wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path fill="white" d="M0 24 C330 105 530 0 846 38 S1230 74 1440 12 V80 H0Z"/>
      </svg>
    </section>
  );
}
