-- Questões que só a dona da conta lê. O app carrega o conteúdo de um arquivo; ele nunca entra no repositório.
create table public.questoes_privadas (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  id text not null check (length(id) <= 40),
  concurso text not null check (concurso in ('receita', 'anpd')),
  ordem integer not null,
  dados jsonb not null check (pg_column_size(dados) < 50000),
  primary key (user_id, id)
);
alter table public.questoes_privadas enable row level security;
revoke all on public.questoes_privadas from anon, authenticated;
grant select, insert, update on public.questoes_privadas to authenticated;
create policy "so as proprias questoes" on public.questoes_privadas
  for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
