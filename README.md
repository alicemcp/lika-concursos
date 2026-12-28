# Passeio com a Nocciola

App de estudo para os concursos da Receita Federal (FGV) e da ANPD (Cebraspe). São passeios de 5, 10 ou 20 questões, com parada a cada 5, caderno de respostas por disciplina e revisão em 3, 7, 16 e 35 dias. Questão errada volta depois de 10 minutos.

Não há etapa de compilação. A pasta `public/` é o site.

## Rodar e testar

- `npm start` abre em http://localhost:4173
- `npm test` confere as regras e o banco de questões

## Publicar

1. Na Vercel, importar este repositório. O `vercel.json` já define a pasta.
2. No Supabase, rodar os arquivos de `supabase/migrations/`, em ordem, no SQL Editor.
3. Em Authentication, desligar novos cadastros e criar o usuário pelo painel.
4. Preencher `public/js/config.js` com a URL do projeto e a chave **publishable**. Ela é pública por natureza; quem protege os dados são as regras de acesso do banco. A chave **secret** nunca entra no repositório.

Sem o passo 4, o app funciona e guarda o progresso só no navegador.

## Questões

Ficam em `public/js/questoes.js`. São autorais, feitas para os cargos de Analista-Tributário (Receita) e Especialista, Cargo 2 Direito (ANPD), com base em fontes públicas, sem revisão de professor. O `id` de uma questão nunca muda, porque o histórico depende dele.


A tabela `questoes_privadas` guarda questões que só a dona da conta lê, depois do login. Elas entram por um arquivo JSON, em Casinha, Conta. O texto delas não entra neste repositório, nem em migração nem em teste.
