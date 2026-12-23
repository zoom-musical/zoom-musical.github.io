-- Zoom Musical: notas de todos los visitantes (ranking general)
-- Se pega una sola vez en Supabase > SQL Editor > Run.

create table if not exists public.votos (
  dispositivo uuid        not null,
  album       text        not null check (char_length(album) between 1 and 60),
  nota        numeric(2,1) not null check (nota >= 0.1 and nota <= 5),
  actualizado timestamptz not null default now(),
  primary key (dispositivo, album)
);

-- Nadie puede leer ni escribir la tabla directamente desde la pagina.
alter table public.votos enable row level security;
revoke all on public.votos from anon, authenticated;

-- Dejar o cambiar la nota de un disco (una por navegador y disco).
-- Con p_nota = null se quita el voto.
create or replace function public.votar(p_dispositivo uuid, p_album text, p_nota numeric)
returns void language plpgsql security definer set search_path = public as $$
begin
  if p_nota is null then
    delete from public.votos where dispositivo = p_dispositivo and album = p_album;
  else
    insert into public.votos (dispositivo, album, nota)
    values (p_dispositivo, p_album, round(p_nota, 1))
    on conflict (dispositivo, album)
    do update set nota = excluded.nota, actualizado = now();
  end if;
end $$;

-- Ranking: promedio y cantidad de votos por disco (sin datos de nadie).
create or replace function public.ranking()
returns table (album text, promedio numeric, votos bigint)
language sql security definer set search_path = public as $$
  select album, round(avg(nota), 2), count(*) from public.votos group by album;
$$;

revoke all on function public.votar(uuid, text, numeric) from public;
revoke all on function public.ranking() from public;
grant execute on function public.votar(uuid, text, numeric) to anon;
grant execute on function public.ranking() to anon;
