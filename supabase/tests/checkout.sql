-- Run with psql in a development project after the migration.
begin;
set local role anon;
do $$
declare
  ref uuid := gen_random_uuid();
begin
  if has_table_privilege('anon','public.orders','SELECT')
    or has_table_privilege('anon','public.orders','INSERT')
    or has_table_privilege('anon','public.orders','UPDATE')
    or has_table_privilege('anon','public.orders','DELETE')
    then raise exception 'Guest access to orders'; end if;
  for i in 1..2 loop
    if public.place_order(ref,'Test Order','9000000000','Test village 414105','milk',2) is distinct from ref
      then raise exception 'Missing confirmation'; end if;
  end loop;
  begin
    perform public.place_order(gen_random_uuid(),'Test Order','9000000000','Test village 414105','milk',0);
    raise exception 'Expected invalid quantity to fail';
  exception when check_violation then null;
  end;
end;
$$;
rollback;
