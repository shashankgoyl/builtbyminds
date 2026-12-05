-- BuiltByMinds: contact-form leads
-- Run once in Supabase → SQL Editor (or `supabase db push`).
-- Security model: the website can only INSERT new leads (anon key, RLS-checked).
-- Nobody can read, update or delete through the public API; view leads in the Supabase dashboard.

create table if not exists public.leads (
  id               uuid primary key default gen_random_uuid(),
  created_at       timestamptz not null default now(),
  name             text not null check (char_length(name) between 1 and 200),
  email            text not null check (char_length(email) <= 320 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  company          text check (char_length(company) <= 200),
  project_types    text[] not null default '{}' check (cardinality(project_types) <= 12),
  stage            text check (char_length(stage) <= 100),
  budget           text check (char_length(budget) <= 100),
  timeline         text check (char_length(timeline) <= 200),
  message          text not null check (char_length(message) between 1 and 5000),
  consent_given    boolean not null check (consent_given),          -- DPDP/GDPR: no consent, no row
  consent_at       timestamptz not null,
  consent_policy   text check (char_length(consent_policy) <= 200),  -- which Privacy Policy version was accepted
  marketing_opt_in boolean not null default false,
  source_page      text check (char_length(source_page) <= 500),
  country          text check (char_length(country) <= 8),
  user_agent       text check (char_length(user_agent) <= 500),
  status           text not null default 'new' check (status in ('new', 'contacted', 'proposal', 'won', 'lost', 'spam')),
  notes            text
);

comment on table public.leads is 'Project briefs submitted through builtbyminds website contact form. Personal data: keep per Privacy Policy retention rules (enquiries up to 24 months).';

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_status_idx on public.leads (status);

alter table public.leads enable row level security;

-- Lock everything down, then allow exactly one thing: anonymous inserts of fresh leads.
revoke all on public.leads from anon, authenticated;
grant insert on public.leads to anon;

drop policy if exists "Website can submit leads" on public.leads;
create policy "Website can submit leads"
  on public.leads
  for insert
  to anon
  with check (
    consent_given = true
    and status = 'new'
    and notes is null
    and created_at > now() - interval '5 minutes'
  );
