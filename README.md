# Naksh³ Dairy Farms

Bilingual Next.js storefront with a guest checkout for one product per order.
Run `npm ci` and `npm run dev` on Node 22 or newer. Run `npm run lint`
and `npm run build` before shipping. Deploy with a Next.js server so
`POST /api/orders` runs. Static export cannot handle checkout.

## Receiving orders

Open the [orders table](https://supabase.com/dashboard/project/ypgrgjffoipfmierburr/editor)
in Supabase and sort by `created_at` descending. New orders have status
`new`. Search by the first eight characters of the UUID shown to the customer
and confirm their details before arranging delivery. Update status to
`confirmed`, `delivered`, or `cancelled`. The form collects requests only.
Staff handle pricing, payment and phone follow-up.

## Configuration

The default target is the Nakshh Dairy project in Mumbai. Its publishable
key only enables guest checkout. Never substitute a service or secret key.
For development with isolated data, apply the SQL in `supabase/migrations`
to a separate project and set both `SUPABASE_URL` and
`SUPABASE_PUBLISHABLE_KEY` in `.env.local` before starting the server.
Without overrides the checkout saves real orders, including from previews.

The API validates the contact information, product and quantity. The database
checks these again and accepts only new orders through `place_order`. Guests
cannot read, update or delete orders. Matching retries reuse an order UUID.
Five new orders per phone number are allowed per ten minutes. This does not
verify phone ownership. Consider bot protection before advertising widely.

Run `supabase/tests/checkout.sql` in a development SQL session to exercise
guest privileges, retries and validation inside a transaction that rolls back.
