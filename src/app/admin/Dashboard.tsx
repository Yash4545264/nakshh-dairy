'use client';

import Link from 'next/link';
import {useState, useEffect, useCallback, useRef, type FormEvent} from 'react';
import {createClient} from '@supabase/supabase-js';
import {ArrowLeft, Check, LogOut, RefreshCw, Phone, LockKeyhole} from 'lucide-react';
import {useLanguage} from '@/context/LanguageContext';
import type {Product} from '@/lib/order';
import styles from './admin.module.css';

type Order = {
  id:string; product:Product; quantity:number; status:'new'|'confirmed'|'delivered'|'cancelled';
  customer_name:string; phone:string; address:string; created_at:string;
};
type Daily = {date:string; orders:Order[]};
const zone = 'Asia/Kolkata';
const filters = ['all','pending','delivered','cancelled'] as const;
const isOpen = (order:Order) => ['new','confirmed'].includes(order.status);
const shortDate = new Intl.DateTimeFormat('sv-SE',{timeZone:zone});

export default function Dashboard({url,publishableKey}:{url:string;publishableKey:string}) {
  const {language,setLanguage,t} = useLanguage();
  const mr = language === 'mr';
  const tr = (en:string, marathi:string) => mr ? marathi : en;
  const [client] = useState(() => createClient(url,publishableKey,{auth:{
    storage:typeof window === 'undefined' ? undefined : window.sessionStorage,
    detectSessionInUrl:false, storageKey:'naksh-staff'
  }}));
  const [invite,setInvite] = useState('');
  const [email,setEmail] = useState('');
  const [ready,setReady] = useState(false);
  const [signedIn,setSignedIn] = useState(false);
  const [data,setData] = useState<Daily>();
  const [busy,setBusy] = useState(false);
  const [saving,setSaving] = useState('');
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState('');
  const [filter,setFilter] = useState<typeof filters[number]>('all');
  const sequence = useRef(0);
  const prompt = useRef<HTMLDialogElement>(null);
  const [choice,choose] = useState<Order>();
  const labels = {
    all:tr('All','सर्व'), pending:tr('Pending','बाकी'), delivered:tr('Completed','पूर्ण'),
    cancelled:tr('Cancelled','रद्द'), new:tr('New','नवीन'), confirmed:tr('Confirmed','निश्चित')
  };
  const messages:Record<string,string> = {
    access:tr('Unable to load orders. Check your connection and admin access.','ऑर्डर दिसत नाहीत. इंटरनेट आणि प्रवेश तपासा.'),
    auth:tr('Check your email and password and try again.','ईमेल आणि पासवर्ड तपासून पुन्हा प्रयत्न करा.'),
    setup:tr('Setup failed. The link may have expired or already been used. Try signing in if you already set your password.','लिंकची मुदत संपली असेल किंवा ती आधीच वापरली असेल. पासवर्ड तयार केला असल्यास लॉग इन करा.'),
    password:tr('Use matching passwords with at least 12 characters and at most 72 bytes.','दोन्ही पासवर्ड समान असावेत. किमान १२ अक्षरे आणि जास्तीत जास्त ७२ बाइट वापरा.'),
    update:tr('Completion could not be verified. Refresh to check the current status.','ऑर्डरची पूर्तता तपासता आली नाही. स्थिती पाहण्यासाठी रिफ्रेश करा.')
  };

  useEffect(() => {
    const code = new URLSearchParams(window.location.hash.slice(1)).get('setup');
    if (code) {
      setInvite(code);
      history.replaceState(null,'',location.pathname);
    }
    const {data: {subscription}} = client.auth.onAuthStateChange((event,session) => {
      if (!session || event === 'SIGNED_OUT') {
        sequence.current++;
        setData(undefined);
        setLoading(false);
      }
      setSignedIn(!!session);
      setReady(true);
    });
    return () => subscription.unsubscribe();
  }, [client]);

  const reload = useCallback(async () => {
    const request = ++sequence.current;
    setLoading(true);
    const enrollment = await client.rpc('confirm_dairy_enrollment');
    const result = enrollment.error ? enrollment : await client.rpc('dairy_today');
    if (request !== sequence.current) return;
    setLoading(false);
    if (result.error || !result.data) {
      setData(undefined);
      setError('access');
      return;
    }
    setData(result.data as Daily);
    setError('');
  }, [client]);

  useEffect(() => {
    if (!signedIn || invite) return;
    const refresh = () => { if (!document.hidden) void reload(); };
    const start = setTimeout(refresh,0);
    const timer = setInterval(refresh,60000);
    document.addEventListener('visibilitychange',refresh);
    return () => {
      clearTimeout(start);
      clearInterval(timer);
      document.removeEventListener('visibilitychange',refresh);
    };
  }, [signedIn,invite,reload]);

  async function login(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const password = String(form.get('password'));
    if (invite && (password !== form.get('repeat') || new TextEncoder().encode(password).length > 72)) {
      setError('password'); return;
    }
    setBusy(true);
    setError('');
    let account = email.trim();
    try {
      if (invite) {
        const response = await fetch('/api/admin/activate', {
          method:'POST',headers:{'Content-Type':'application/json'},
          body:JSON.stringify({token:invite,password})
        });
        if (!response.ok) {setError('setup'); return;}
        account = (await response.json()).email;
        setEmail(account);
        setInvite('');
      }
      const result = await client.auth.signInWithPassword({email:account,password});
      if (result.error) setError('auth');
    } catch { setError(invite ? 'setup' : 'auth'); }
    finally { setBusy(false); }
  }

  async function complete() {
    if (!choice || saving) return;
    const id = choice.id;
    setSaving(id);
    const result = await client.from('orders').update({status:'delivered'}).eq('id',id)
      .in('status',['new','confirmed']).select('id,status').single();
    setSaving('');
    prompt.current?.close();
    choose(undefined);
    if (result.error || result.data?.id !== id || result.data.status !== 'delivered') {
      setError('update'); return;
    }
    sequence.current++;
    setLoading(false);
    setError('');
    setData(old => old && ({...old,orders:old.orders.map(o=>o.id===id ? {...o,status:'delivered'} : o)}));
  }

  const rows = data?.orders ?? [];
  const filtered = (tab:typeof filter) => rows.filter(o=>tab==='all'||(tab==='pending'?isOpen(o):o.status===tab));
  const locale = mr ? 'mr-IN' : 'en-IN';
  const formatTime = new Intl.DateTimeFormat(locale,{timeZone:zone,hour:'numeric',minute:'2-digit'});
  const action = tr('Mark complete','पूर्ण करा');
  const title = invite ? tr('Set your password','पासवर्ड तयार करा') : tr('Admin login','प्रशासक प्रवेश');
  const notice = error && <p role="alert" className={styles.error}>{messages[error]}</p>;
  return <main className={styles.page}>
    <div className={styles.top}>
      <Link href="/"><ArrowLeft size={17}/> Naksh³ Dairy Farms</Link>
      <button onClick={()=>setLanguage(mr?'en':'mr')}>{mr?'English':'मराठी'}</button>
      {signedIn && <button onClick={async()=>{
        setData(undefined); setError(''); setSignedIn(false); setEmail(''); setFilter('all');
        await client.auth.signOut({scope:'local'});
        sessionStorage.removeItem('naksh-staff');
        window.location.replace('/admin');
      }}><LogOut size={17}/>{tr('Log out','बाहेर पडा')}</button>}
    </div>
    {!ready ? <p role="status">{tr('Loading…','लोड होत आहे…')}</p> :
      !signedIn || invite ? <form className={styles.login} onSubmit={login} key={invite?'setup':'login'}>
        <LockKeyhole size={25}/><h1>{title}</h1>
        {!invite && <label>{tr('Email','ईमेल')}<input type="email" name="email" autoComplete="username" value={email}
          onChange={e=>setEmail(e.target.value)} required/></label>}
        <label>{invite?tr('New password · 12+ characters','नवीन पासवर्ड · किमान १२ अक्षरे'):tr('Password','पासवर्ड')}
          <input type="password" name="password" autoComplete={invite?'new-password':'current-password'} minLength={invite?12:1} required/></label>
        {invite && <label>{tr('Repeat password','पासवर्ड पुन्हा द्या')}<input type="password" name="repeat" autoComplete="new-password" required/></label>}
        {notice}
        <button className="btn" disabled={busy}>{busy?'…':invite?tr('Activate account','खाते सुरू करा'):tr('Sign in','लॉग इन करा')}</button>
        {invite && <a href="/admin">{tr('Already activated? Sign in','खाते सुरू आहे? लॉग इन करा')}</a>}
      </form> :
      <section>
        <div className={styles.heading}>
          <div>
            <h1>{tr('Today’s orders','आजच्या ऑर्डर')}</h1>
            <p>{new Date((data?.date||shortDate.format(new Date()))+'T12:00:00+05:30').toLocaleDateString(locale,
              {timeZone:zone,weekday:'long',day:'numeric',month:'long',year:'numeric'})} · IST</p>
          </div>
          <button className="icon" aria-label={tr('Refresh','रिफ्रेश')} onClick={reload} disabled={loading||!!saving}>
            <RefreshCw size={19} className={loading?'animate-spin':''}/>
          </button>
        </div>
        {notice}
        {data && <>
          <div className={styles.filters}>{filters.map(f=>
            <button key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{labels[f]} <b>{filtered(f).length}</b></button>
          )}</div>
          {!filtered(filter).length && <p role="status">{tr('No orders in this view today.','आज या विभागात कोणतीही ऑर्डर नाही.')}</p>}
          {filtered(filter).map(order=><div className={styles.row} key={order.id}>
            <div>
              <small>#{order.id.slice(0,8)} · {formatTime.format(new Date(order.created_at))}</small>
              <h2>{t(order.product)} × {order.quantity}</h2>
              <span data-status={order.status}>{labels[order.status]}</span>
            </div>
            <div>
              <strong>{order.customer_name}</strong>
              <p>{order.address}</p>
              <a href={'tel:+91'+order.phone}><Phone size={15}/>{order.phone}</a>
            </div>
            {isOpen(order) && <button className="btn" disabled={!!saving} onClick={()=>{
              choose(order);prompt.current?.showModal();
            }}><Check size={17}/>{action}</button>}
          </div>)}
        </>}
        <dialog ref={prompt} aria-labelledby="complete-title" onCancel={e=>{if(saving)e.preventDefault();else choose(undefined);}}>
          {choice && <>
            <h3 id="complete-title">{tr('Delivery completed?','वितरण पूर्ण झाले का?')}</h3>
            <p>{choice.customer_name} · {t(choice.product)} × {choice.quantity} · #{choice.id.slice(0,8)}</p>
            <button className="btn" disabled={!!saving} onClick={complete}>{saving?'…':action}</button>
            <button className={styles.cancel} disabled={!!saving} onClick={()=>{prompt.current?.close();choose(undefined);}}>{tr('Cancel','रद्द करा')}</button>
          </>}
        </dialog>
      </section>}
  </main>;
}
