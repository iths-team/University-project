-- Contact and admissions enquiry storage.
-- Run this once in Supabase Dashboard > SQL Editor.
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  form_type text not null check (form_type in ('contact', 'admissions')),
  full_name text not null check (char_length(full_name) between 2 and 100),
  phone text not null check (char_length(phone) between 10 and 20),
  email text check (email is null or char_length(email) <= 254),
  address text check (address is null or char_length(address) <= 300),
  programme text,
  campus text,
  city text,
  state text,
  level text,
  topic text,
  enquiring_as text,
  consent boolean not null default false,
  consent_whatsapp boolean not null default false,
  age smallint check (age is null or age between 1 and 100),
  guardian_name text,
  guardian_phone text,
  guardian_consent boolean not null default false,
  message text check (message is null or char_length(message) <= 1500),
  created_at timestamptz not null default now()
);

-- Keep this constraint upgrade safe for projects that already have the table.
alter table public.enquiries drop constraint if exists enquiries_form_type_check;
alter table public.enquiries add constraint enquiries_form_type_check
  check (form_type in ('contact', 'admissions', 'iths_set'));


alter table public.enquiries enable row level security;

-- Website visitors may submit enquiries, but cannot read or change stored records.
grant insert on table public.enquiries to anon, authenticated;
grant select, update, delete on table public.enquiries to service_role;

drop policy if exists "Allow public enquiry submissions" on public.enquiries;
create policy "Allow public enquiry submissions"
  on public.enquiries
  for insert
  to anon, authenticated
  with check (true);

-- Online applications and their private supporting documents.
-- Keep applicant records and files inaccessible to public client roles.
create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  full_name text not null check (char_length(full_name) between 2 and 100),
  phone text not null check (phone ~ '^[6-9][0-9]{9}$'),
  email text not null check (char_length(email) <= 254),
  programme text not null,
  course text not null,
  campus text not null check (campus in ('bhopal', 'shimla', 'hoshiarpur', 'mohali', 'cvru', 'aisect')),
  status text not null default 'received' check (status in ('received', 'under_review', 'documents_required', 'shortlisted', 'accepted', 'rejected', 'withdrawn')),
  consent boolean not null check (consent),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.application_documents (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references public.applications(id) on delete cascade,
  original_name text not null,
  storage_path text not null unique,
  mime_type text not null,
  size_bytes bigint not null check (size_bytes between 1 and 5242880),
  created_at timestamptz not null default now()
);


alter table public.applications enable row level security;
alter table public.application_documents enable row level security;
revoke all on public.applications from anon, authenticated;
revoke all on public.application_documents from anon, authenticated;
grant all on public.applications, public.application_documents to service_role;

create or replace function public.set_application_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists applications_updated_at on public.applications;
create trigger applications_updated_at
  before update on public.applications
  for each row execute function public.set_application_updated_at();

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('application-documents', 'application-documents', false, 5242880, array['application/pdf', 'image/jpeg', 'image/png'])
on conflict (id) do update set public = false, file_size_limit = 5242880, allowed_mime_types = excluded.allowed_mime_types;

-- Only the server-side service role can access applicant records and private files.
drop policy if exists "Application documents service access" on storage.objects;
create policy "Application documents service access"
  on storage.objects for all to service_role
  using (bucket_id = 'application-documents')
  with check (bucket_id = 'application-documents');
