import { products, validateContact } from '@/lib/order';

// Public guest checkout key. No elevated keys or user session are needed.
const url = process.env.SUPABASE_URL || 'https://ypgrgjffoipfmierburr.supabase.co';
const key = process.env.SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_h57BP9g2I8usPFWDycpigg_GQrhafkk';
const fail = (status: number) => Response.json({error: 'Order not confirmed'}, {status});

export async function POST(request: Request) {
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') return fail(415);
  if (Number(request.headers.get('content-length')) > 8192) return fail(413);
  const data = await request.json().catch(() => null);
  if (!data || typeof data !== 'object') return fail(400);
  const {id, name, phone, address, product, quantity} = data;
  if (typeof id !== 'string' || !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(id)
    || typeof name !== 'string' || typeof phone !== 'string' || typeof address !== 'string'
    || validateContact(name, phone, address) || !products.includes(product)
    || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) return fail(400);

  try {
    const result = await fetch(url + '/rest/v1/rpc/place_order', {
      method: 'POST', cache: 'no-store', signal: AbortSignal.timeout(10000),
      headers: {apikey: key, 'Content-Type':'application/json'},
      body: JSON.stringify({p_id:id, p_name:name, p_phone:phone, p_address:address, p_product:product, p_quantity:quantity})
    });
    if (result.status === 429) return fail(429);
    if ([401,403,404].includes(result.status)) return fail(503);
    if (!result.ok || await result.json() !== id) return fail(502);
    return Response.json({id}, {status:201});
  } catch {
    return fail(502);
  }
}
