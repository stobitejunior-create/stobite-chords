-- ---------- update 11: which singer each login is ----------
alter table public.team_members add column if not exists singer_id text check (char_length(singer_id) <= 64);

-- Leaders can set it for anyone in their team; everyone else only for themselves. '' = not a singer.
create or replace function public.set_member_singer(t uuid, u uuid, singer text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'Not signed in'; end if;
  if not is_member(t) or not (u = auth.uid() or is_leader(t)) then raise exception 'Only the leader can choose this'; end if;
  update team_members set singer_id = left(coalesce(singer, ''), 64) where team_id = t and user_id = u;
  if not found then raise exception 'That login is no longer in the team'; end if;
end $$;
revoke all on function public.set_member_singer(uuid, uuid, text) from public, anon;
grant execute on function public.set_member_singer(uuid, uuid, text) to authenticated;

notify pgrst, 'reload schema';
