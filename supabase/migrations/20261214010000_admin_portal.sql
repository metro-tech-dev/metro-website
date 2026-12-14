create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null check (length(title) between 1 and 180),
  category text not null check (length(category) between 1 and 80),
  excerpt text not null check (length(excerpt) between 1 and 500),
  body text[] not null check (cardinality(body) > 0),
  image text not null,
  image_alt text not null,
  author_name text not null,
  author_role text not null,
  read_time text not null default '5 min read',
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint published_articles_have_date check (status <> 'published' or published_at is not null)
);

create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (length(full_name) between 1 and 160),
  role text not null default '',
  company text not null check (length(company) between 1 and 180),
  location text not null,
  email text not null check (length(email) <= 320),
  phone text not null default '',
  service text not null,
  message text not null check (length(message) between 1 and 10000),
  status text not null default 'new' check (status in ('new', 'read', 'archived')),
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists articles_set_updated_at on public.articles;
create trigger articles_set_updated_at
before update on public.articles
for each row execute function public.set_updated_at();

alter table public.admin_users enable row level security;
alter table public.articles enable row level security;
alter table public.contact_submissions enable row level security;

drop policy if exists "Admins can read their own membership" on public.admin_users;
create policy "Admins can read their own membership"
on public.admin_users for select to authenticated
using (user_id = (select auth.uid()));

drop policy if exists "Published articles are public" on public.articles;
create policy "Published articles are public"
on public.articles for select to anon, authenticated
using (status = 'published' or (select public.is_admin()));

drop policy if exists "Admins manage articles" on public.articles;
create policy "Admins manage articles"
on public.articles for all to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

drop policy if exists "Visitors can submit contact forms" on public.contact_submissions;
create policy "Visitors can submit contact forms"
on public.contact_submissions for insert to anon, authenticated
with check (
  status = 'new'
  and created_at <= now()
  and length(trim(full_name)) > 0
  and length(trim(company)) > 0
  and length(trim(message)) > 0
);

drop policy if exists "Admins can read submissions" on public.contact_submissions;
create policy "Admins can read submissions"
on public.contact_submissions for select to authenticated
using ((select public.is_admin()));

drop policy if exists "Admins can update submissions" on public.contact_submissions;
create policy "Admins can update submissions"
on public.contact_submissions for update to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

grant select on public.articles to anon, authenticated;
grant insert, update, delete on public.articles to authenticated;
grant insert on public.contact_submissions to anon, authenticated;
grant select, update on public.contact_submissions to authenticated;
grant select on public.admin_users to authenticated;
