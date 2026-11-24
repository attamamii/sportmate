-- ============================================================
-- SportMate — skema Supabase
-- Jalankan file ini di Supabase Studio > SQL Editor > New query.
-- Urutan: schema.sql dulu, lalu seed.sql (opsional, isi 9 sesi contoh).
-- ============================================================

-- ---------- 1. Tabel sesi olahraga ----------
create table if not exists public.sessions (
  id          text primary key,
  sport       text not null,
  title       text not null,
  location    text not null,
  day         text not null,
  time        text not null,
  level       text not null,
  quota       integer not null check (quota > 0),
  joined      integer not null default 0 check (joined >= 0),
  price       integer not null default 0,
  coach       text not null,
  icon        text not null,
  tint        text not null,
  description text not null,
  notes       text[] not null default '{}',
  is_published boolean not null default true,
  created_at  timestamptz not null default now()
);

-- ---------- 2. Pendaftar per sesi ----------
-- Nomor WA bersifat pribadi: tabel ini TIDAK bisa dibaca publik (lihat RLS).
create table if not exists public.session_participants (
  id         uuid primary key default gen_random_uuid(),
  session_id text not null references public.sessions(id) on delete cascade,
  name       text not null check (char_length(name) between 3 and 80),
  whatsapp   text not null check (whatsapp ~ '^(\+62|62|0)[0-9]{8,14}$'),
  level      text not null,
  created_at timestamptz not null default now()
);

create index if not exists session_participants_session_id_idx
  on public.session_participants (session_id);

-- ---------- 3. Pesan dari halaman kontak ----------
create table if not exists public.contact_messages (
  id         uuid primary key default gen_random_uuid(),
  name       text not null check (char_length(name) between 3 and 80),
  email      text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]{2,}$'),
  topic      text not null,
  message    text not null check (char_length(message) between 10 and 2000),
  created_at timestamptz not null default now()
);

-- ---------- 4. Trigger: tambah "joined" & cegah over-quota ----------
create or replace function public.register_participant()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  slot_left integer;
begin
  select quota - joined into slot_left
  from public.sessions
  where id = new.session_id
  for update;

  if slot_left is null then
    raise exception 'SESSION_NOT_FOUND';
  end if;

  if slot_left <= 0 then
    raise exception 'SESSION_FULL';
  end if;

  update public.sessions
     set joined = joined + 1
   where id = new.session_id;

  return new;
end;
$$;

drop trigger if exists on_participant_created on public.session_participants;
create trigger on_participant_created
  before insert on public.session_participants
  for each row execute function public.register_participant();

-- ---------- 5. Row Level Security ----------
alter table public.sessions             enable row level security;
alter table public.session_participants enable row level security;
alter table public.contact_messages     enable row level security;

-- Sesi: semua orang boleh baca yang sudah dipublikasikan.
drop policy if exists "sessions_read_public" on public.sessions;
create policy "sessions_read_public"
  on public.sessions for select
  using (is_published = true);

-- Pendaftar: siapa pun boleh insert (pengunjung anonim), tapi tidak boleh membaca.
drop policy if exists "participants_insert_public" on public.session_participants;
create policy "participants_insert_public"
  on public.session_participants for insert
  to anon, authenticated
  with check (true);

-- Pesan kontak: boleh insert, tidak boleh dibaca publik (admin pakai service role).
drop policy if exists "messages_insert_public" on public.contact_messages;
create policy "messages_insert_public"
  on public.contact_messages for insert
  to anon, authenticated
  with check (true);

-- Catatan: insert anonim tetap bisa di-spam. Untuk produksi serius,
-- pasang rate limit / CAPTCHA di depan endpoint (mis. Cloudflare Turnstile).
