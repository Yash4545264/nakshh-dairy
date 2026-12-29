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

## Daily orders

Open `/admin` or use the footer link. The dashboard reloads every minute
while visible, with a manual refresh button. Dates follow Asia/Kolkata.
Only today's orders are visible. Confirming a delivery moves a new or
confirmed order to `delivered`. Prior dates require the Supabase dashboard.

Deploy the migrations in order and deploy the `activate-admin` Edge Function.
Its pre-login handler authenticates a 32-byte random invitation token, looks
up its SHA-256 hex digest via a service-only RPC and binds the new account
on first login. The email is chosen from the private invitation record.
Only the public URL and publishable key belong in the Next.js app.

For new staff, create a unique 64-character lowercase hex token with a
cryptographically secure generator. Store only the digest of its ASCII text
and the lowercase email in `private.dairy_admins`. Send the individual URL
`/admin#setup=<token>` privately. Unused invitations expire after 48 hours.
Do not commit links, addresses or passwords. Remove the membership row to
revoke access. Account creation by itself does not grant access to orders.
