-- A conta passa a aceitar questões reais do ENAP. As da Receita continuam guardadas.
alter table public.questoes_privadas drop constraint questoes_privadas_concurso_check;
alter table public.questoes_privadas add constraint questoes_privadas_concurso_check check (concurso in ('enap', 'receita', 'anpd'));
