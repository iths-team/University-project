-- Add an optional address field for homepage admissions enquiries.
alter table public.enquiries
  add column if not exists address text check (address is null or char_length(address) <= 300);
