-- Run after both migrations in an isolated development database.
begin;
insert into auth.users (id, email, email_confirmed_at, created_at, raw_app_meta_data)
values ('ef249481-5d1c-4157-92b3-54cc7fb246fd','daily-test@example.invalid',now(),now(),'{"dairy_setup":"test-digest"}');
insert into private.dairy_admins(email, invite_hash) values ('daily-test@example.invalid','test-digest');
insert into public.orders (id,created_at,customer_name,phone,address,quantity,product)
select gen_random_uuid(), day_start + offset_time, 'Daily test', '9000000000', 'Test Village 414105', 1, 'milk'
from (select date_trunc('day', now() at time zone 'Asia/Kolkata') at time zone 'Asia/Kolkata' as day_start) as day
cross join (values (interval '-1 second'),(interval '0'),(interval '1 day')) as offsets(offset_time);

set local role authenticated;
select set_config('request.jwt.claim.sub','f2fbc47f-0452-4657-8a12-68830b537037',true);
do $$
begin
  if exists (select from public.orders) then raise exception 'Unapproved access'; end if;
  begin
    perform public.dairy_today();
    raise exception 'Dashboard should reject unapproved accounts';
  exception when insufficient_privilege then null;
  end;
end;
$$;
select set_config('request.jwt.claim.sub','ef249481-5d1c-4157-92b3-54cc7fb246fd',true);
select public.confirm_dairy_enrollment();
do $$
declare
  changed int;
begin
  if (select count(*) from public.orders where customer_name='Daily test') <> 1 then
    raise exception 'IST boundary error';
  end if;
  update public.orders set status='delivered' where customer_name='Daily test';
  get diagnostics changed = row_count;
  if changed <> 1 then raise exception 'Delivery not updated'; end if;
  update public.orders set status='new' where customer_name='Daily test';
  if found then raise exception 'Completed order reopened'; end if;
  if has_column_privilege('authenticated','public.orders','phone','update') then
    raise exception 'Unexpected permission';
  end if;
end;
$$;
rollback;
