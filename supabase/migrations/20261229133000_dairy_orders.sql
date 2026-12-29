create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to anon;

create table public.orders (
  id uuid primary key,
  created_at timestamptz not null default now(),
  customer_name text not null check (length(trim(customer_name)) between 2 and 100),
  phone text not null check (phone ~ '^[6-9][0-9]{9}$'),
  address text not null check (length(address) <= 500 and address ~ '(^|[^0-9])[1-9][0-9]{5}([^0-9]|$)' and address ~ '[a-zA-Zऀ-ॿ]'),
  product text not null check (product in ('milk','ghee','dahi','lassi')),
  quantity integer not null check (quantity between 1 and 99),
  status text not null default 'new' check (status in ('new','confirmed','delivered','cancelled'))
);
create index orders_phone_time on public.orders (phone, created_at desc);
alter table public.orders enable row level security;
revoke all on public.orders from public, anon, authenticated;

-- Guest checkout has only one capability. The private implementation reads
-- enough to deduplicate retries and limit bursts, and returns no customer data.
create function private.place_order(
  p_id uuid, p_name text, p_phone text, p_address text, p_product text, p_quantity integer
) returns uuid language plpgsql security definer set search_path = '' as $$
begin
  if p_phone is null or p_phone !~ '^[6-9][0-9]{9}$' then
    raise sqlstate 'PT400' using message = 'Invalid phone';
  end if;
  perform pg_advisory_xact_lock(hashtextextended(p_phone, 0));
  if exists (select 1 from public.orders where id = p_id and customer_name = p_name
             and phone = p_phone and address = p_address and product = p_product and quantity = p_quantity)
    then return p_id;
  end if;
  if (select count(*) from public.orders where phone = p_phone
      and created_at > now() - interval '10 minutes') >= 5 then
    raise sqlstate 'PT429' using message = 'Please try later';
  end if;
  insert into public.orders (id,customer_name,phone,address,product,quantity)
    values (p_id,p_name,p_phone,p_address,p_product,p_quantity);
  return p_id;
end;
$$;
revoke all on function private.place_order from public, anon, authenticated;
grant execute on function private.place_order to anon;

create function public.place_order(
  p_id uuid, p_name text, p_phone text, p_address text, p_product text, p_quantity integer
) returns uuid language sql security invoker set search_path = '' as $$
  select private.place_order(p_id,p_name,p_phone,p_address,p_product,p_quantity);
$$;
revoke all on function public.place_order from public, anon, authenticated;
grant execute on function public.place_order to anon;
