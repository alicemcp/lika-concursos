-- Cada pessoa só enxerga e grava as próprias linhas.
create table public.respostas (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  questao_id text not null check (char_length(questao_id) <= 40),
  resultado text not null check (resultado in ('a', 'e', 'b')),
  respondida_em timestamptz not null
);
create index respostas_por_usuario on public.respostas (user_id, respondida_em, id);

create table public.progresso (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  dados jsonb not null check (pg_column_size(dados) < 200000)
);

alter table public.respostas enable row level security;
alter table public.progresso enable row level security;

revoke all on public.respostas, public.progresso from anon, authenticated;
grant select, insert on public.respostas to authenticated;
grant select, insert, update on public.progresso to authenticated;

create policy "ler as proprias respostas" on public.respostas
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "gravar as proprias respostas" on public.respostas
  for insert to authenticated with check ((select auth.uid()) = user_id);

create policy "ler o proprio progresso" on public.progresso
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "criar o proprio progresso" on public.progresso
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "atualizar o proprio progresso" on public.progresso
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
