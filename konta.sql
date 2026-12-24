-- Postępy uczniów. Każdy widzi i zmienia wyłącznie swój wiersz.
create table public.postepy (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  j text not null check (length(j) < 400000),
  t timestamptz not null default now()
);
alter table public.postepy enable row level security;
create policy "tylko swoje" on public.postepy for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
revoke all on public.postepy from anon;
grant select, insert, update, delete on public.postepy to authenticated;
