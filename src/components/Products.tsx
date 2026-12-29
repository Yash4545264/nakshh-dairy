'use client';

import { useState, type PointerEvent } from 'react';
import Image from 'next/image';
import { ArrowUpRight, Sprout } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { products, type Product } from '@/lib/order';
import OrderModal from './OrderModal';

function tilt(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') return;
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  card.style.setProperty('--rx', (0.5 - (event.clientY - rect.top) / rect.height) * 12 + 'deg');
  card.style.setProperty('--ry', ((event.clientX - rect.left) / rect.width - 0.5) * 14 + 'deg');
}

export default function Products() {
  const { t } = useLanguage();
  const [selected, select] = useState<Product | null>(null);
  return (
    <section id="products" className="wrap catalog">
      <div className="ornament"><Sprout size={26}/></div>
      <h2>{t('productsTitle')}</h2>
      <div className="gridProducts">
        {products.map(key => (
          <article key={key} onPointerMove={tilt}>
            <div className="card">
              <div className="productImage">
                <Image src={'/assets/product-' + key + '.jpg'} alt="" fill
                  sizes="(max-width:560px) 90vw, (max-width:950px) 44vw, 23vw" />
              </div>
              <h3>{t(key)}</h3>
              <p>{t(`${key}Desc`)}</p>
              <button className="buy" onClick={() => select(key)} aria-label={t('orderNow') + ' · ' + t(key)}>
                {t('orderNow')}<ArrowUpRight size={19}/>
              </button>
            </div>
          </article>
        ))}
      </div>
      {selected && <OrderModal product={selected} onClose={() => select(null)} />}
    </section>
  );
}
