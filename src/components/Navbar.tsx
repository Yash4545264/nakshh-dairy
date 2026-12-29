'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Languages, Menu, ShoppingBag, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const links = [
    ['home', t('home')], ['products', t('productsTitle')], ['about', t('aboutTitle')],
    ['tour', t('tourTitle')], ['contact', t('contactTitle')]
  ];

  return (
    <header onKeyDown={e => { if (e.key === 'Escape') setOpen(false); }}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <div className="wrap bar">
        <a href="#home" className="brand" onClick={() => setOpen(false)}>
          <Image src="/assets/logo.jpg" width={76} height={76} alt="" preload />
          <span>Naksh³<small>Dairy Farms</small></span>
        </a>
        <button className="menu icon" aria-expanded={open} aria-controls="navigation"
          aria-label={open ? t('close') : t('menu')} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" className={open ? 'open' : ''}>
          {links.map(([id, label]) => <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
        <div className="actions">
          <button className="language" onClick={() => setLanguage(language === 'en' ? 'mr' : 'en')}>
            <Languages size={18} />{language === 'en' ? 'मराठी' : 'English'}
          </button>
          <a className="btn" aria-label={t('orderNow')} href="#products" onClick={() => setOpen(false)}>
            <ShoppingBag size={17} /><span>{t('orderNow')}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
