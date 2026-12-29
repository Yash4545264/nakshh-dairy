import { createClient } from 'npm:@supabase/supabase-js@2.121.0';

// This endpoint is called before sign-in. A high-entropy, single-use invitation
// authenticates the request. The browser never chooses the target email.
Deno.serve(async request => {
  const fail = () => Response.json({error: 'Setup unavailable'}, {status: 400});
  if (request.method !== 'POST') return fail();
  try {
    const { token, password } = await request.json();
    const bytes = new TextEncoder();
    if (typeof token !== 'string' || !/^[a-f0-9]{64}$/.test(token) ||
        typeof password !== 'string' || password.length < 12 || bytes.encode(password).length > 72) return fail();

    const digest = await crypto.subtle.digest('SHA-256', bytes.encode(token));
    const hex = Array.from(new Uint8Array(digest), n => n.toString(16).padStart(2, '0')).join('');
    const secret = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') || '{}').default
      || Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    const client = createClient(Deno.env.get('SUPABASE_URL')!, secret, {
      auth: {persistSession: false, autoRefreshToken: false}
    });
    const {data: email, error} = await client.rpc('dairy_invitation', {digest_hex: hex});
    if (error || !email) return fail();
    const result = await client.auth.admin.createUser({
      email, password, email_confirm: true, app_metadata: {dairy_setup: hex}
    });
    if (result.error || !result.data.user) return fail();
    return Response.json({email}, {headers: {'Cache-Control':'no-store'}});
  } catch {
    return fail();
  }
});
