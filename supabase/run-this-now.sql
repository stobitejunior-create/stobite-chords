-- ---------- update 9: a featured artist on each song ----------
alter table public.songs add column if not exists featuring text not null default '';

-- ---------- update 10: singers (highest comfortable note) and each song's highest notes ----------
alter table public.songs add column if not exists peaks jsonb;

create or replace function public.protect_songs() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.updated < old.updated then return null; end if;
  if new.deleted and coalesce(new.title, '') = '' and coalesce(new.chart, '') = '' then
    new.title := old.title; new.artist := old.artist; new.key := old.key; new.tempo := old.tempo; new."time" := old."time";
    new.info := old.info; new.tags := old.tags; new.chart := old.chart; new.play_key := old.play_key; new.video := old.video;
    new.featuring := old.featuring; new.peaks := old.peaks;
  end if;
  if (to_jsonb(new) - 'updated' - 'updated_by') is distinct from (to_jsonb(old) - 'updated' - 'updated_by') then
    insert into public.history (tbl, team_id, row_id, row) values ('songs', old.team_id, old.id, to_jsonb(old));
  end if;
  return new;
end $$;

create table if not exists public.singers (
  team_id uuid not null references public.teams (id) on delete cascade,
  id text not null check (char_length(id) <= 64),
  name text not null default '' check (char_length(name) <= 80),
  top integer not null check (top between 0 and 127),
  updated bigint not null default 0,
  deleted boolean not null default false,
  updated_by uuid default auth.uid(),
  primary key (team_id, id)
);
alter table public.singers enable row level security;

drop policy if exists "members read singers" on public.singers;
create policy "members read singers" on public.singers for select using (public.is_member(team_id));
drop policy if exists "members add singers" on public.singers;
create policy "members add singers" on public.singers for insert with check (public.is_member(team_id));
drop policy if exists "members edit singers" on public.singers;
create policy "members edit singers" on public.singers for update using (public.is_member(team_id)) with check (public.is_member(team_id));

create or replace function public.protect_singers() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.updated < old.updated then return null; end if;
  if (to_jsonb(new) - 'updated' - 'updated_by') is distinct from (to_jsonb(old) - 'updated' - 'updated_by') then
    insert into public.history (tbl, team_id, row_id, row) values ('singers', old.team_id, old.id, to_jsonb(old));
  end if;
  return new;
end $$;
revoke all on function public.protect_singers() from public, anon;
drop trigger if exists protect_singers on public.singers;
create trigger protect_singers before update on public.singers for each row execute function public.protect_singers();
drop trigger if exists stamp_singers on public.singers;
create trigger stamp_singers before insert or update on public.singers for each row execute function public.stamp_editor();

do $$
begin
  begin alter publication supabase_realtime add table public.singers; exception when duplicate_object then null; end;
end $$;
