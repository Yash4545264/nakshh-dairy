'use client';

import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';

export default function About() {
  const { t } = useLanguage();
  return (
    <section id="about" className="story">
      <div className="wrap split">
        <Image src="/assets/owner-sketch.png" alt={t('founderName')} width={460} height={460} sizes="(max-width: 760px) 75vw, 35vw"/>
        <div>
          <h2>{t('aboutTitle')}</h2>
          <p>{t('aboutText')}</p>
          <h3>{t('founderTitle')}</h3>
          <blockquote>{t('founderMessage')}</blockquote>
          <strong>{t('founderName')}</strong> · {t('founderRole')}
        </div>
      </div>
    </section>
  );
}
