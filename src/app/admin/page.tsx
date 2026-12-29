import type { Metadata } from 'next';
import {url, key} from '@/lib/supabase';
import Dashboard from './Dashboard';

export const metadata: Metadata = {
  title:'Daily orders | Naksh³ Dairy Farms',
  robots:{index:false,follow:false},
  referrer:'no-referrer'
};

export default function Admin() {
  return <Dashboard url={url} publishableKey={key}/>;
}
