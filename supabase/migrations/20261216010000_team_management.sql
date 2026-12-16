create table if not exists public.team_members (
  id text primary key check (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null check (length(name) between 1 and 120),
  role text not null check (length(role) between 1 and 160),
  bio text not null check (length(bio) between 1 and 2000),
  image text not null,
  image_alt text not null,
  linkedin_url text not null default '',
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.team_members enable row level security;

drop policy if exists "Team profiles are public" on public.team_members;
create policy "Team profiles are public"
on public.team_members for select to anon, authenticated
using (true);

drop policy if exists "Admins manage team profiles" on public.team_members;
create policy "Admins manage team profiles"
on public.team_members for all to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

drop trigger if exists team_members_set_updated_at on public.team_members;
create trigger team_members_set_updated_at
before update on public.team_members
for each row execute function public.set_updated_at();

grant select on public.team_members to anon, authenticated;
grant insert, update, delete on public.team_members to authenticated;

insert into public.team_members (
  id, name, role, bio, image, image_alt, linkedin_url, display_order
)
values
  (
    'alex-johnson',
    'Alex Johnson',
    'Managing Partner',
    'Leads corporate growth advisory and structured capital mandates, bringing over 14 years of investment banking and real-sector credit experience.',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=85',
    'Portrait of Alex Johnson, Managing Partner at Metro Finance Limited',
    '',
    0
  ),
  (
    'amaka-okafor',
    'Amaka Okafor',
    'Director, Capital Advisory',
    'Heads debt capital markets and syndicated facility structuring for mid-market logistics, energy, and industrial borrowers.',
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=85',
    'Portrait of Amaka Okafor, Director of Capital Advisory',
    '',
    1
  ),
  (
    'tunde-balogun',
    'Tunde Balogun',
    'Principal, Growth Strategy',
    'Partners with founder-led operators to strengthen unit economics, treasury controls, and expansion readiness prior to capital raises.',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=85',
    'Portrait of Tunde Balogun, Principal of Growth Strategy',
    '',
    2
  ),
  (
    'zainab-ibrahim',
    'Zainab Ibrahim',
    'Head of Credit Structuring',
    'Designs asset-backed lending structures, collateral frameworks, and risk-mitigated repayment schedules matched to cash conversion cycles.',
    'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1200&q=85',
    'Portrait of Zainab Ibrahim, Head of Credit Structuring',
    '',
    3
  ),
  (
    'chidi-nwosu',
    'Chidi Nwosu',
    'Vice President, Transactions',
    'Manages lender due diligence, financial modelling, and transaction execution across agribusiness and manufacturing clients.',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=85',
    'Portrait of Chidi Nwosu, Vice President of Transactions',
    '',
    4
  ),
  (
    'kofi-mensah',
    'Kofi Mensah',
    'Senior Associate, Portfolio',
    'Supports post-close financial reporting, covenant monitoring, and ongoing treasury advisory for portfolio partners.',
    'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1200&q=85',
    'Portrait of Kofi Mensah, Senior Associate',
    '',
    5
  )
on conflict (id) do nothing;
