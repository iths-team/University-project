-- Allow the server-side admin dashboard and API routes to insert, read, and manage enquiry records.
grant insert, select, update, delete on table public.enquiries to service_role;
