-- Run once in Supabase Dashboard > SQL Editor to enable admin-managed homepage updates.
create table if not exists public.latest_updates (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 300),
  href text not null check (char_length(href) between 1 and 300 and left(href, 1) = '/' and left(href, 2) <> '//'),
  position integer not null default 1,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.latest_updates enable row level security;
revoke all on public.latest_updates from anon, authenticated;
grant all on public.latest_updates to service_role;

insert into public.latest_updates (title, href, position, active)
select seed.title, seed.href, seed.position, true
from (values
  ('ITHS and Dr. C.V. Raman University, Vaishali, Bihar, sign an MoU for the Department of Clinical Embryology (2 December 2026).', '/partnerships/university-partners/', 1),
  ('ITHS and AISECT University, Hazaribagh, Jharkhand, sign an MoU for the Department of Clinical Embryology (3 December 2026).', '/partnerships/university-partners/', 2),
  ('Admissions {open for 2027-28}: explore courses and apply now.', '/apply/', 3)
) as seed(title, href, position)
where not exists (select 1 from public.latest_updates);
