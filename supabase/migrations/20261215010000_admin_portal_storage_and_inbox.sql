create index if not exists contact_submissions_created_at_idx
  on public.contact_submissions (created_at desc);

create index if not exists contact_submissions_status_created_at_idx
  on public.contact_submissions (status, created_at desc);

alter table public.contact_submissions
  drop constraint if exists contact_submissions_status_check;

alter table public.contact_submissions
  add constraint contact_submissions_status_check
  check (status in ('new', 'read', 'replied', 'archived'));

insert into storage.buckets (
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
)
values (
  'article-covers',
  'article-covers',
  true,
  8388608,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Article covers are public" on storage.objects;
create policy "Article covers are public"
on storage.objects for select to anon, authenticated
using (bucket_id = 'article-covers');

drop policy if exists "Admins upload article covers" on storage.objects;
create policy "Admins upload article covers"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'article-covers'
  and (select public.is_admin())
);

drop policy if exists "Admins update article covers" on storage.objects;
create policy "Admins update article covers"
on storage.objects for update to authenticated
using (
  bucket_id = 'article-covers'
  and (select public.is_admin())
)
with check (
  bucket_id = 'article-covers'
  and (select public.is_admin())
);

drop policy if exists "Admins delete article covers" on storage.objects;
create policy "Admins delete article covers"
on storage.objects for delete to authenticated
using (
  bucket_id = 'article-covers'
  and (select public.is_admin())
);
