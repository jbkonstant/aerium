-- Statystyki bez śledzenia osób: ile osób dziennie, ile zalogowanych, które strony.
-- Adresu IP nie zapisujemy. Służy tylko do dziennego skrótu z losowym dodatkiem, który znika następnego dnia,
-- więc potem nie da się sprawdzić, czyj to był skrót, ani połączyć wizyt z różnych dni.
create schema if not exists prywatne;
revoke all on schema prywatne from public, anon, authenticated;
create table if not exists prywatne.sol (dzien date primary key, s uuid not null default gen_random_uuid());
create table if not exists prywatne.osoby (dzien date, konto boolean, kto bytea, primary key (dzien, konto, kto));
create table if not exists prywatne.strony (dzien date, co text, ile int not null default 1, primary key (dzien, co));
-- Kraj podaje serwer pośredniczący (nagłówek cf-ipcountry); zapisujemy tylko liczbę osób z kraju w danym dniu, bez związku ze skrótem.
create table if not exists prywatne.kraje (dzien date, kraj text, ile int not null default 1, primary key (dzien, kraj));
alter table prywatne.kraje enable row level security;
alter table prywatne.sol enable row level security;
alter table prywatne.osoby enable row level security;
alter table prywatne.strony enable row level security;

-- Właściciel strony: konto z tym potwierdzonym adresem.
create or replace function prywatne.wlasciciel() returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from auth.users where id = auth.uid() and lower(email) = 'jkonstantynowicz@wp.pl' and email_confirmed_at is not null)
$$;

create or replace function public.licz(p text) returns void language plpgsql security definer set search_path = '' as $$
declare
  d date := (now() at time zone 'Europe/Warsaw')::date;
  h json := nullif(current_setting('request.headers', true), '')::json;
  z uuid;
  k text := upper(coalesce(h->>'cf-ipcountry', ''));
begin
  if p is null or length(p) > 60 or p !~ '^[a-z]+(-[a-z0-9]+){0,2}$' or prywatne.wlasciciel() then return; end if;
  delete from prywatne.sol where dzien < d;
  insert into prywatne.sol (dzien) values (d) on conflict do nothing;
  select s into z from prywatne.sol where dzien = d;
  -- shortcut: sztywne limity dzienne chronią bazę przed zapchaniem, podnieś je przy ponad 20 000 osób dziennie
  if (select count(*) from prywatne.osoby where dzien = d) < 40000 then
    insert into prywatne.osoby values (d, false, sha256(convert_to(z || coalesce(h->>'cf-connecting-ip', split_part(h->>'x-forwarded-for', ',', 1), '') || coalesce(h->>'user-agent', ''), 'UTF8'))) on conflict do nothing;
    if found then
      insert into prywatne.kraje values (d, case when k ~ '^[A-Z]{2}$' then k else 'XX' end) on conflict (dzien, kraj) do update set ile = kraje.ile + 1;
    end if;
    if auth.uid() is not null then
      insert into prywatne.osoby values (d, true, sha256(convert_to(z::text || auth.uid(), 'UTF8'))) on conflict do nothing;
    end if;
  end if;
  update prywatne.strony set ile = ile + 1 where dzien = d and co = p;
  if not found and (select count(*) from prywatne.strony where dzien = d) < 500 then
    insert into prywatne.strony values (d, p) on conflict (dzien, co) do update set ile = strony.ile + 1;
  end if;
end $$;

-- Odczyt tylko dla właściciela. Każdy inny dostaje pustą odpowiedź.
create or replace function public.statystyki(p_dni int) returns json language plpgsql stable security definer set search_path = '' as $$
declare
  d date := (now() at time zone 'Europe/Warsaw')::date;
  od date := d - least(greatest(p_dni, 1), 366) + 1;
begin
  if not prywatne.wlasciciel() then return null; end if;
  return json_build_object(
    'konta', (select count(*) from auth.users where email_confirmed_at is not null),
    'nowe', (select count(*) from auth.users where email_confirmed_at is not null and (created_at at time zone 'Europe/Warsaw')::date >= od),
    'dni', (select json_agg(json_build_array(g::date, (select count(*) from prywatne.osoby where dzien = g::date and not konto), (select count(*) from prywatne.osoby where dzien = g::date and konto)) order by g) from generate_series(od::timestamp, d::timestamp, '1 day') g),
    'strony', (select coalesce(json_agg(json_build_array(co, n) order by n desc, co), '[]') from (select co, sum(ile) n from prywatne.strony where dzien >= od group by co order by n desc, co limit 30) x),
    'kraje', (select coalesce(json_agg(json_build_array(kraj, n) order by n desc, kraj), '[]') from (select kraj, sum(ile) n from prywatne.kraje where dzien >= od group by kraj order by n desc, kraj limit 20) y));
end $$;

revoke all on function prywatne.wlasciciel() from public;
revoke all on function public.licz(text), public.statystyki(int) from public, anon, authenticated;
grant execute on function public.licz(text) to anon, authenticated;
grant execute on function public.statystyki(int) to authenticated;
