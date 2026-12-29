'use client';

import { ArrowUp, MessageCircle, Phone, LockKeyhole } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Contact() {
  const { t, language } = useLanguage();
  return (
    <footer id="contact">
      <div className="wrap split">
        <div>
          <h2>{t('contactTitle')}</h2>
          <p>{t('farmAddress')}</p>
          <strong>{t('founderName')}</strong>
          <a className="phone" href="tel:+918788191082"><Phone size={17}/>+91 87881 91082</a>
          <a className="btn" href="https://wa.me/918788191082" target="_blank" rel="noreferrer">
            <MessageCircle size={19}/>{t('contactBtn')}
          </a>
        </div>
        <iframe loading="lazy" title={t('map')} src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15026.173663673528!2d74.8399429!3d19.3856622!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdc99949b7e1dd9%3A0x1e704e2289a19a7b!2sNAKSHH%20DAIRY%20FARMS!5e1!3m2!1sen!2sin!4v1716987654321!5m2!1sen!2sin" allowFullScreen/>
      </div>
      <div className="wrap end"><span>Naksh³ Dairy Farms</span><a className="admin-link" href="/admin"><LockKeyhole size={15}/>{language === 'mr' ? 'प्रशासक प्रवेश' : 'Admin login'}</a><a href="#home" aria-label={t('top')} className="icon"><ArrowUp/></a></div>
    </footer>
  );
}
