-- SIF Digital Office: private admin, letters, daily logs, registers and public enquiries.
-- Apply this migration in the Supabase SQL Editor before using /admin/office.

create extension if not exists pgcrypto;

create table if not exists public.sif_admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  role text not null default 'editor' check (role in ('owner','admin','manager','editor','viewer')),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create or replace function public.is_sif_office_user()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.sif_admin_users
    where user_id = auth.uid() and is_active = true
  );
$$;

create or replace function public.can_manage_sif_office()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.sif_admin_users
    where user_id = auth.uid() and is_active = true
      and role in ('owner','admin','manager','editor')
  );
$$;

create table if not exists public.office_letters (
  id uuid primary key default gen_random_uuid(),
  ref_no text not null unique,
  letter_date date not null default current_date,
  recipient text not null,
  recipient_title text,
  recipient_address text,
  subject text not null,
  body text not null,
  signatory text not null default 'Ajay Kashyap',
  signatory_title text not null default 'Founder & President',
  status text not null default 'draft' check (status in ('draft','approved','issued','archived')),
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.office_daily_logs (
  id uuid primary key default gen_random_uuid(),
  log_date date not null default current_date,
  category text not null,
  title text not null,
  details text not null,
  amount numeric(14,2),
  amount_type text check (amount_type in ('income','expense') or amount_type is null),
  evidence_note text,
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now()
);

create table if not exists public.office_register_entries (
  id uuid primary key default gen_random_uuid(),
  register_type text not null check (register_type in (
    'cash_book','donations','expenses','activities','volunteers','assets',
    'meetings','receipt_log','monthly_summary','document_checklist','project_tracker'
  )),
  entry_date date,
  title text not null,
  row_data jsonb not null default '{}'::jsonb,
  evidence_path text,
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.office_documents (
  id uuid primary key default gen_random_uuid(),
  file_name text not null,
  storage_path text not null unique,
  document_type text not null default 'other',
  notes text,
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now()
);

create table if not exists public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  subject text not null,
  message text not null,
  status text not null default 'new' check (status in ('new','in_progress','closed')),
  created_at timestamptz not null default now()
);

alter table public.sif_admin_users enable row level security;
alter table public.office_letters enable row level security;
alter table public.office_daily_logs enable row level security;
alter table public.office_register_entries enable row level security;
alter table public.office_documents enable row level security;
alter table public.contact_enquiries enable row level security;

drop policy if exists "SIF users read own admin membership" on public.sif_admin_users;
create policy "SIF users read own admin membership"
on public.sif_admin_users for select to authenticated
using (user_id = auth.uid());

drop policy if exists "SIF office users read letters" on public.office_letters;
create policy "SIF office users read letters"
on public.office_letters for select to authenticated
using (public.is_sif_office_user());

drop policy if exists "SIF office editors create letters" on public.office_letters;
create policy "SIF office editors create letters"
on public.office_letters for insert to authenticated
with check (public.can_manage_sif_office() and created_by = auth.uid());

drop policy if exists "SIF office editors update letters" on public.office_letters;
create policy "SIF office editors update letters"
on public.office_letters for update to authenticated
using (public.can_manage_sif_office()) with check (public.can_manage_sif_office());

drop policy if exists "SIF office users read daily logs" on public.office_daily_logs;
create policy "SIF office users read daily logs"
on public.office_daily_logs for select to authenticated
using (public.is_sif_office_user());

drop policy if exists "SIF office editors create daily logs" on public.office_daily_logs;
create policy "SIF office editors create daily logs"
on public.office_daily_logs for insert to authenticated
with check (public.can_manage_sif_office() and created_by = auth.uid());

drop policy if exists "SIF office users read register entries" on public.office_register_entries;
create policy "SIF office users read register entries"
on public.office_register_entries for select to authenticated
using (public.is_sif_office_user());

drop policy if exists "SIF office editors create register entries" on public.office_register_entries;
create policy "SIF office editors create register entries"
on public.office_register_entries for insert to authenticated
with check (public.can_manage_sif_office() and created_by = auth.uid());

drop policy if exists "SIF office users read documents" on public.office_documents;
create policy "SIF office users read documents"
on public.office_documents for select to authenticated
using (public.is_sif_office_user());

drop policy if exists "SIF office editors manage documents" on public.office_documents;
create policy "SIF office editors manage documents"
on public.office_documents for all to authenticated
using (public.can_manage_sif_office())
with check (public.can_manage_sif_office() and created_by = auth.uid());

drop policy if exists "Public can submit contact enquiries" on public.contact_enquiries;
create policy "Public can submit contact enquiries"
on public.contact_enquiries for insert to anon, authenticated
with check (
  length(trim(name)) between 2 and 120
  and length(trim(phone)) between 7 and 30
  and length(trim(subject)) between 2 and 120
  and length(trim(message)) between 5 and 5000
);

drop policy if exists "SIF office users read enquiries" on public.contact_enquiries;
create policy "SIF office users read enquiries"
on public.contact_enquiries for select to authenticated
using (public.is_sif_office_user());

insert into storage.buckets (id, name, public)
values ('sif-private-office', 'sif-private-office', false)
on conflict (id) do nothing;

drop policy if exists "SIF office users read private files" on storage.objects;
create policy "SIF office users read private files"
on storage.objects for select to authenticated
using (bucket_id = 'sif-private-office' and public.is_sif_office_user());

drop policy if exists "SIF office editors upload private files" on storage.objects;
create policy "SIF office editors upload private files"
on storage.objects for insert to authenticated
with check (bucket_id = 'sif-private-office' and public.can_manage_sif_office());

drop policy if exists "SIF office editors delete private files" on storage.objects;
create policy "SIF office editors delete private files"
on storage.objects for delete to authenticated
using (bucket_id = 'sif-private-office' and public.can_manage_sif_office());

-- After creating the first Supabase Auth user, add its UUID and email here.
-- Do not expose service-role keys in browser code.
-- insert into public.sif_admin_users (user_id, email, role)
-- values ('AUTH_USER_UUID', 'admin@example.org', 'owner');
