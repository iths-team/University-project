-- Run once in Supabase Dashboard > SQL Editor to make the existing chatbot editable in admin.
create table if not exists public.chatbot_config (
  id smallint primary key default 1 check (id = 1),
  title text not null default 'ITHS Admissions',
  subtitle text not null default 'Online • Instant Assistance',
  welcome_text text not null,
  welcome_actions jsonb not null default '[]'::jsonb check (jsonb_typeof(welcome_actions) = 'array'),
  fallback_text text not null,
  fallback_actions jsonb not null default '[]'::jsonb check (jsonb_typeof(fallback_actions) = 'array'),
  input_placeholder text not null default 'Ask about admissions, courses, fees...',
  updated_at timestamptz not null default now()
);

create table if not exists public.chatbot_topics (
  id uuid primary key default gen_random_uuid(),
  label text not null check (char_length(label) between 1 and 100),
  icon text not null default 'chat',
  keywords text[] not null default '{}',
  response text not null check (char_length(response) between 1 and 3000),
  actions jsonb not null default '[]'::jsonb check (jsonb_typeof(actions) = 'array'),
  position integer not null default 1,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.chatbot_config enable row level security;
alter table public.chatbot_topics enable row level security;
revoke all on public.chatbot_config, public.chatbot_topics from anon, authenticated;
grant all on public.chatbot_config, public.chatbot_topics to service_role;

insert into public.chatbot_config (id, title, subtitle, welcome_text, welcome_actions, fallback_text, fallback_actions, input_placeholder)
values (
  1,
  'ITHS Admissions',
  'Online • Instant Assistance',
  'Hello! Welcome to **Institute of Translational Health Science (ITHS)**.' || E'\n\n' || 'I am your admissions assistant. You can call or WhatsApp our admissions counselor directly, or choose a topic below to get instant information:',
  '[{"label":"Call Counselor","href":"tel:+917696614978"},{"label":"Chat on WhatsApp","href":"https://wa.me/917696614978?text=Hello%20ITHS%2C%20I%20would%20like%20to%20enquire%20about%20admissions"}]'::jsonb,
  'Thank you for your message! Our admissions counselors can give you precise details regarding admissions, fee structure, syllabus, and seat availability.' || E'\n\n' || 'Would you like to connect with a counselor right now?',
  '[{"label":"Call Admissions","href":"tel:+917696614978"},{"label":"Chat on WhatsApp","href":"https://wa.me/917696614978?text=Hello%20ITHS%2C%20I%20have%20a%20question%20regarding%20admissions"},{"label":"Submit Enquiry Form","href":"/enquire/"}]'::jsonb,
  'Ask about admissions, courses, fees...'
)
on conflict (id) do nothing;

insert into public.chatbot_topics (label, icon, keywords, response, actions, position, active)
select seed.label, seed.icon, seed.keywords, seed.response, seed.actions::jsonb, seed.position, true
from (values
  ('Call & WhatsApp Details', 'phone', array['call','phone','contact','number','whatsapp','wtsp','helpline'], 'You can reach our Admissions Team immediately:' || E'\n\n' || '• **Helpline:** +91 76966 14978' || E'\n' || '• **WhatsApp:** +91 76966 14978' || E'\n' || '• **Email:** admissions@ithsedu.in' || E'\n\n' || 'Our counselors are available Monday to Saturday to guide you with programme selection and admissions.', '[{"label":"Call Now","href":"tel:+917696614978"},{"label":"Open WhatsApp","href":"https://wa.me/917696614978?text=Hello%20ITHS%2C%20I%20would%20like%20to%20enquire%20about%20admissions"},{"label":"Enquire Online","href":"/enquire/"}]', 1),
  ('Health Science Programmes', 'book', array['course','programme','program','btech','msc','phd','embryology','cancer','tissue','stem cell'], 'ITHS offers specialised undergraduate, postgraduate, and doctoral degrees in translational health sciences, including:' || E'\n\n' || '• **B.Tech & M.Tech** in Tissue Engineering & Biotechnology' || E'\n' || '• **M.Sc** in Clinical Embryology & Assisted Reproductive Technology' || E'\n' || '• **M.Sc** in Cancer Biology & Molecular Oncology' || E'\n' || '• **M.Sc** in Molecular Medicine & Neuroscience' || E'\n' || '• **Ph.D.** Doctoral research programmes with advanced laboratory access.', '[{"label":"Explore All Programmes","href":"/programmes/"},{"label":"Course Directory","href":"/academics/"},{"label":"Apply Online","href":"/apply/"}]', 2),
  ('Scholarships & ITHS-SET', 'trophy', array['scholarship','set','fee','discount','exam'], 'ITHS-SET is an optional scholarship test run by ITHS, and anyone can take it. It is free and online, with 50 questions in 30 minutes. Scholarships go up to ₹1 Lakh, based on your score. Admission does not depend on ITHS-SET. The last date to apply is May 2027.', '[{"label":"About ITHS-SET","href":"/iths-set/#register"},{"label":"Scholarship Details","href":"/admissions/scholarships-iths-set/"},{"label":"Fee Enquiry","href":"/enquire/?topic=fees"}]', 3),
  ('Campuses & Hostels', 'university', array['campus','hostel','bhopal','hoshiarpur','mohali','shimla','location','where'], 'ITHS has state-of-the-art academic & research campuses equipped with modern research labs, student wellness studios, libraries, and safe residential hostel facilities at:' || E'\n\n' || '• **Bhopal Campus** (Scope Global Skills University)' || E'\n' || '• **Shimla Hills Campus** (Bahra University, Waknaghat)' || E'\n' || '• **Hoshiarpur Campus** (Rayat Bahra Professional University)' || E'\n' || '• **Mohali Campus** (Rayat Bahra University)', '[{"label":"View Campuses","href":"/campuses/"},{"label":"Campus Life","href":"/campus-life/"},{"label":"Book Campus Tour","href":"/contact/"}]', 4),
  ('Admissions 2027-28', 'graduation', array['admission','apply','date','eligibility','how to apply'], 'Admissions for Academic Session **2027-28** are currently OPEN!' || E'\n\n' || '**Simple 3-step admission process:**' || E'\n' || '1. Select your preferred health science programme.' || E'\n' || '2. Complete online application or register for ITHS-SET.' || E'\n' || '3. Verify documents and confirm your seat with our admissions office.', '[{"label":"Apply Online Now","href":"/apply/"},{"label":"Check Eligibility","href":"/admissions/eligibility/"},{"label":"How to Apply Guide","href":"/admissions/how-to-apply/"}]', 5)
) as seed(label, icon, keywords, response, actions, position)
where not exists (select 1 from public.chatbot_topics);
