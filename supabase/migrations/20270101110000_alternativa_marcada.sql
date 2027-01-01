-- Qual alternativa foi marcada: 0 = A ou Certo, 1 = B ou Errado, até 4 = E. Vazio em branco e nas respostas antigas.
-- Rodar antes de publicar o app que lê esta coluna. O app antigo continua funcionando com ela.
alter table public.respostas add column if not exists marcada smallint check (marcada between 0 and 4);
