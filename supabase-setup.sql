-- Sigeon Pex Gaming: run this entire file in Supabase SQL Editor.
create table if not exists public.player_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique,
  created_at timestamptz not null default now(),
  constraint username_format check (username ~ '^[A-Za-z0-9_]{3,18}$')
);
create table if not exists public.game_scores (
  id bigint generated always as identity primary key,
  game_id text not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  score bigint not null check (score >= 0),
  updated_at timestamptz not null default now(),
  unique(game_id,user_id)
);
alter table public.player_profiles enable row level security;
alter table public.game_scores enable row level security;
drop policy if exists "Public can read player profiles" on public.player_profiles;
create policy "Public can read player profiles" on public.player_profiles for select using (true);
drop policy if exists "Players can create own profile" on public.player_profiles;
create policy "Players can create own profile" on public.player_profiles for insert with check (auth.uid() = id);
drop policy if exists "Players can update own profile" on public.player_profiles;
create policy "Players can update own profile" on public.player_profiles for update using (auth.uid() = id) with check (auth.uid() = id);
drop policy if exists "Anyone can read game scores" on public.game_scores;
create policy "Anyone can read game scores" on public.game_scores for select using (true);
drop policy if exists "Players can submit own scores" on public.game_scores;
create policy "Players can submit own scores" on public.game_scores for insert with check (auth.uid() = user_id);
drop policy if exists "Players can update own scores" on public.game_scores;
create policy "Players can update own scores" on public.game_scores for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create or replace function public.create_player_profile()
returns trigger language plpgsql security definer set search_path = public
as $$
declare chosen_username text;
begin
  chosen_username := new.raw_user_meta_data ->> 'username';
  if chosen_username is null or chosen_username !~ '^[A-Za-z0-9_]{3,18}$' then
    raise exception 'Username must be 3-18 letters, numbers or underscores.';
  end if;
  insert into public.player_profiles(id, username) values(new.id, chosen_username);
  return new;
end;
$$;
drop trigger if exists on_auth_user_created_player_profile on auth.users;
create trigger on_auth_user_created_player_profile
after insert on auth.users for each row execute procedure public.create_player_profile();

-- Usernames are unique regardless of capitalization.
create unique index if not exists player_profiles_username_lower_unique
on public.player_profiles (lower(username));

-- Keep each player's personal best; a later lower score cannot erase it.
create or replace function public.keep_personal_best()
returns trigger language plpgsql
as $$
begin
  if new.score < old.score then
    new.score := old.score;
  end if;
  new.updated_at := now();
  return new;
end;
$$;
drop trigger if exists keep_game_score_personal_best on public.game_scores;
create trigger keep_game_score_personal_best
before update on public.game_scores
for each row execute procedure public.keep_personal_best();

-- Explicit API permissions required by Supabase's Data API.
grant usage on schema public to anon, authenticated;
grant select on public.player_profiles to anon, authenticated;
grant insert, update on public.player_profiles to authenticated;
grant select on public.game_scores to anon, authenticated;
grant insert, update on public.game_scores to authenticated;
