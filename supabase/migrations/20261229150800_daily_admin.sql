-- Invitation secrets are generated separately. Only their digests are kept.
create table private.dairy_admins (
  email text primary key check (email = lower(email)),
  invite_hash text unique,
  expires_at timestamptz not null default now() + interval '48 hours',
  user_id uuid unique references auth.users(id) on delete cascade,
  check ((invite_hash is null) <> (user_id is null))
);
alter table private.dairy_admins enable row level security;
revoke all on private.dairy_admins from public, anon, authenticated;
grant usage on schema private to authenticated, service_role;
grant select, update (invite_hash, user_id) on private.dairy_admins to service_role;

-- Only the enrollment Edge Function can look up a valid invitation.
create function public.dairy_invitation(digest_hex text)
returns text language sql security invoker set search_path = '' as $$
  select email from private.dairy_admins
  where invite_hash = digest_hex and expires_at > now() and user_id is null;
$$;
revoke all on function public.dairy_invitation from public, anon, authenticated;
grant execute on function public.dairy_invitation to service_role;

-- Bind the Auth identity and consume the invitation within the Auth transaction.
-- Only the Auth admin API may set raw_app_meta_data. Client metadata is ignored.
create function private.bind_dairy_admin()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  update private.dairy_admins set user_id = new.id, invite_hash = null
  where invite_hash = new.raw_app_meta_data->>'dairy_setup'
    and email = lower(new.email) and expires_at > now() and user_id is null;
  if not found then raise exception 'Invalid or expired invitation'; end if;
  return new;
end;
$$;
revoke all on function private.bind_dairy_admin from public, anon, authenticated;
create trigger bind_dairy_admin after insert on auth.users
  for each row when (new.raw_app_meta_data ? 'dairy_setup')
  execute function private.bind_dairy_admin();

create function private.is_dairy_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select from private.dairy_admins where user_id = (select auth.uid()));
$$;
revoke all on function private.is_dairy_admin from public, anon, authenticated;
grant execute on function private.is_dairy_admin to authenticated;

create index orders_daily on public.orders(created_at desc, id);
grant select, update(status) on public.orders to authenticated;
create policy daily_read on public.orders for select to authenticated
  using ((select private.is_dairy_admin())
    and created_at >= (date_trunc('day', now() at time zone 'Asia/Kolkata') at time zone 'Asia/Kolkata')
    and created_at < ((date_trunc('day', now() at time zone 'Asia/Kolkata') + interval '1 day') at time zone 'Asia/Kolkata'));
create policy daily_complete on public.orders for update to authenticated
  using ((select private.is_dairy_admin()) and status in ('new','confirmed')
    and created_at >= (date_trunc('day', now() at time zone 'Asia/Kolkata') at time zone 'Asia/Kolkata')
    and created_at < ((date_trunc('day', now() at time zone 'Asia/Kolkata') + interval '1 day') at time zone 'Asia/Kolkata'))
  with check ((select private.is_dairy_admin()) and status = 'delivered');

create function public.dairy_today()
returns jsonb language plpgsql stable security invoker set search_path = '' as $$
begin
  if not private.is_dairy_admin() then raise insufficient_privilege; end if;
  return jsonb_build_object(
    'date', (now() at time zone 'Asia/Kolkata')::date,
    'orders', coalesce((
      select jsonb_agg(to_jsonb(d) order by d.created_at desc, d.id) from (
        select id, created_at, customer_name, phone, address, product, quantity, status
        from public.orders
      ) d
    ), '[]'::jsonb)
  );
end;
$$;
revoke all on function public.dairy_today from public, anon, authenticated;
grant execute on function public.dairy_today to authenticated;
