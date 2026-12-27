select exists (
    select 1
    from public.user_roles
    where user_id = (select auth.uid())
      and role_string in ('STAFF', 'ADMIN')
  );