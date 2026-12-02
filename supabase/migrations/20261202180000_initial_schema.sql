create schema if not exists extensions;
create extension if not exists pgcrypto with schema extensions;

create table public.students (
  id uuid primary key default gen_random_uuid(),
  classroom_id uuid not null,
  name text not null check (char_length(trim(name)) between 1 and 120),
  registration text not null unique check (char_length(trim(registration)) > 0),
  status text not null default 'active'
    check (status in ('active', 'inactive', 'transferred')),
  birth_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index students_classroom_id_idx on public.students (classroom_id);
create index students_status_idx on public.students (status);

revoke all on table public.students from anon, authenticated;
grant select on table public.students to anon, authenticated;
