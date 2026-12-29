-- Auth may attach app metadata after the initial INSERT. Resolve the identity
-- at first authenticated login, when both the marker and verified email exist.
drop trigger if exists bind_dairy_admin on auth.users;
drop function if exists private.bind_dairy_admin();

create function private.confirm_dairy_enrollment()
returns void language plpgsql security definer set search_path = '' as $$
begin
  if private.is_dairy_admin() then return; end if;
  update private.dairy_admins a set user_id = u.id, invite_hash = null
  from auth.users u
  where u.id = (select auth.uid()) and u.email_confirmed_at is not null
    and a.email = lower(u.email) and a.user_id is null
    and a.invite_hash = u.raw_app_meta_data->>'dairy_setup'
    and u.created_at <= a.expires_at;
  if not private.is_dairy_admin() then raise insufficient_privilege; end if;
end;
$$;
revoke all on function private.confirm_dairy_enrollment from public, anon, authenticated;
grant execute on function private.confirm_dairy_enrollment to authenticated;

create function public.confirm_dairy_enrollment()
returns void language sql security invoker set search_path = '' as $$
  select private.confirm_dairy_enrollment();
$$;
revoke all on function public.confirm_dairy_enrollment from public, anon, authenticated;
grant execute on function public.confirm_dairy_enrollment to authenticated;
