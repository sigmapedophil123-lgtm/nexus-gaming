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
