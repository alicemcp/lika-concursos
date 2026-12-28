-- Questões que só a dona da conta lê. O conteúdo é carregado pelo SQL Editor e nunca entra no repositório.
create table public.questoes_privadas (
  user_id uuid not null references auth.users (id) on delete cascade,
  id text not null check (length(id) <= 40),
  concurso text not null check (concurso in ('receita', 'anpd')),
  ordem integer not null,
  dados jsonb not null,
  primary key (user_id, id)
);

alter table public.questoes_privadas enable row level security;
revoke all on public.questoes_privadas from anon, authenticated;
grant select on public.questoes_privadas to authenticated;

create policy "ler as próprias questões" on public.questoes_privadas
  for select to authenticated using ((select auth.uid()) = user_id);
