import {url, key} from '@/lib/supabase';

export async function POST(request: Request) {
  const fail = () => Response.json({error: 'Unable to activate account'}, {status:400});
  if (request.headers.get('content-type') !== 'application/json') return fail();
  try {
    const {token, password} = await request.json();
    if (typeof token !== 'string' || !/^[a-f0-9]{64}$/.test(token) ||
        typeof password !== 'string' || password.length < 12 || Buffer.byteLength(password) > 72) return fail();
    const response = await fetch(url + '/functions/v1/activate-admin', {
      method:'POST', headers:{apikey:key, 'Content-Type':'application/json'},
      body: JSON.stringify({token, password}), cache:'no-store', signal:AbortSignal.timeout(20000)
    });
    if (!response.ok) return fail();
    const {email} = await response.json();
    if (typeof email !== 'string') return fail();
    return Response.json({email}, {headers:{'Cache-Control':'no-store'}});
  } catch {
    return fail();
  }
}
