'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CheckCircle, LoaderCircle, Minus, Plus, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { normalizeDigits, normalizePhone, validateContact, type Product } from '@/lib/order';

export default function OrderModal({product, onClose}: {product: Product; onClose: () => void}) {
  const { t } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const [quantity, setQuantity] = useState(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<Parameters<typeof t>[0]>();
  const [saved, setSaved] = useState(false);
  const attempt = useRef({id: '', payload: ''});

  useEffect(() => {
    const modal = dialog.current!;
    modal.showModal();
    return () => modal.close();
  }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name')).trim();
    const phone = normalizePhone(String(data.get('phone')));
    const address = normalizeDigits(String(data.get('address')).trim());
    const invalid = validateContact(name, phone, address);
    setError(invalid);
    if (invalid) return;

    setBusy(true);
    try {
      const order = {name, phone, address, product, quantity};
      const payload = JSON.stringify(order);
      if (attempt.current.payload !== payload) attempt.current = {id: crypto.randomUUID(), payload};
      const id = attempt.current.id;
      const response = await fetch('/api/orders', {
        method: 'POST', headers: {'Content-Type':'application/json'},
        body: JSON.stringify({id, ...order}), signal: AbortSignal.timeout(15000)
      });
      if (response.ok && (await response.json()).id === id) setSaved(true);
      else if (response.status === 503) setError('unavailable');
      else if (response.status === 429) setError('limited');
      else setError('pending');
    } catch {
      setError('pending');
    } finally {
      setBusy(false);
    }
  }

  return (
    <dialog ref={dialog} aria-labelledby="order-title" onCancel={e => {
      e.preventDefault();
      if (!busy) onClose();
    }}>
      <div className="dialogTitle">
        <h3 id="order-title">{t('orderTitle')}</h3>
        <button className="icon" disabled={busy} aria-label={t('close')} onClick={onClose}><X size={20}/></button>
      </div>
      {saved ? <div className="receipt" role="status">
        <CheckCircle size={45}/>
        <p>{t('orderSuccess')}</p>
        <small>{t('reference')} · {attempt.current.id.slice(0,8)}</small>
        <button className="btn" onClick={onClose}>{t('close')}</button>
      </div> :
        <form onSubmit={submit}>
          <fieldset disabled={busy}>
            <div className="quantity">
              <strong>{t(product)}</strong>
              <button type="button" className="icon" aria-label={t('decrease')} disabled={quantity <= 1} onClick={() => setQuantity(quantity-1)}><Minus size={17}/></button>
              <output aria-label={t('quantityLabel')}>{quantity}</output>
              <button type="button" className="icon" aria-label={t('increase')} disabled={quantity >= 99} onClick={() => setQuantity(quantity+1)}><Plus size={17}/></button>
            </div>
            <label>{t('nameLabel')}<input name="name" autoComplete="name" required maxLength={100}/></label>
            <label>{t('phoneLabel')}<input name="phone" type="tel" autoComplete="tel" required maxLength={22}/></label>
            <label>{t('addressLabel')}<textarea name="address" autoComplete="street-address" required maxLength={500} rows={3}/></label>
            {error && <div role="alert">{t(error)}
              {error === 'pending' && <small>{t('reference')} · {attempt.current.id.slice(0,8)}</small>}
              {['pending','unavailable','limited'].includes(error) &&
                <a href="https://wa.me/918788191082" target="_blank" rel="noreferrer">{t('contactBtn')}</a>}
            </div>}
            <button type="submit" className="btn">{busy ? <><LoaderCircle className="animate-spin"/>{t('submitting')}</> : t('submitOrder')}</button>
          </fieldset>
        </form>}
    </dialog>
  );
}
