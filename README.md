# Passeio com a Nocciola

App de estudo para o ENAP, Exame Nacional da Advocacia Pública, e o concurso da ANPD, os dois do Cebraspe. São passeios de 5, 10 ou 20 questões, com parada a cada 5, caderno de respostas por disciplina, erros das últimas 24 horas, 7 e 30 dias para reler ou refazer, e revisão em 3, 7, 16 e 35 dias. Questão errada volta depois de 10 minutos.

Não há etapa de compilação. A pasta `public/` é o site.

## Rodar e testar

- `npm start` abre em http://localhost:4173
- `npm test` confere as regras e o banco de questões

## Publicar

1. Na Vercel, importar este repositório. O `vercel.json` já define a pasta.
2. No Supabase, rodar os arquivos de `supabase/migrations/`, em ordem, no SQL Editor. Migração nova roda antes de publicar o código que depende dela.
3. Em Authentication, desligar novos cadastros e criar o usuário pelo painel.
4. Preencher `public/js/config.js` com a URL do projeto e a chave **publishable**. Ela é pública por natureza; quem protege os dados são as regras de acesso do banco. A chave **secret** nunca entra no repositório.

Sem o passo 4, o app funciona e guarda o progresso só no navegador.

## Cronograma

- `edital.js`: os programas dos dois editais. O da ANPD está item por item; o do ENAP, por eixo, com os tópicos resumidos.
- `matriz.js`: os assuntos de estudo e a quais itens de cada edital eles correspondem. O peso e a parte coincidente são estimativas.
- `pesos.js`: pontos de cada assunto. O ENAP não diz quantas questões caem por matéria: a divisão dos 80 pontos é estimada. Na ANPD, o edital só dá o total de cada bloco: a repartição por matéria é estimada, e a contagem vem de provas do Cebraspe para outros órgãos.
- `plano.js`: gera as sessões de 28/12/2026 até as provas, seis dias por semana, e refaz o que ficou para trás. O progresso fica na coluna `progresso.dados`, sem tabela nova.
- `telas-plano.js`: as telas Hoje, Agenda, Painel e Matriz.

O botão de praticar de cada bloco abre um passeio com as questões que faltam para a meta. Cada resposta e o tempo na tela entram sozinhos no registro do bloco. Chegar à meta conclui blocos de questões e de revisão; a teoria só fecha com um toque, porque o app não sabe se ela foi estudada. O formulário do bloco é para o que foi feito fora do app.

As horas seguem os pontos de cada matéria nas duas provas. Dentro da matéria, o que mais caiu na banca leva mais tempo. Uma matéria pode ter reforço: o dobro das horas, tiradas das que têm mais tempo. Português começa fora do estudo. Dá para religar em Plano, Agenda, Ajustar o cronograma, onde também mudam a folga e a divisão das horas.

As datas das provas são as prováveis e mudam em Plano, Agenda, Ajustar o cronograma.

## Datas importantes

`datas.js` tem os prazos do ENAP, da ANPD e das carreiras que pedem o ENAP. A tela inicial mostra o prazo aberto mais próximo até ser marcado como feito; a marca fica em `progresso.dados`. Com o app fechado, quem avisa é a agenda do celular: a tela de datas gera um arquivo `.ics` e um link do Google Agenda para cada data. Mudou uma data no edital, muda em `datas.js`, e quem já pôs na agenda precisa pôr de novo.

## Tela de fora

No celular que dobra, fechado, o app troca sozinho para um modo curto: 5 questões sem texto de apoio, tabela ou enunciado longo. As regras estão em `tela-de-fora.js`. A letra cresce até a questão ocupar o espaço. As respostas são as mesmas do app; só o passeio em andamento é separado, para não perder o que ficou aberto dentro.

## Pistache

Uma segunda cachorra aparece de vez em quando ao lado da Nocciola. `pistache.js` define os momentos, as chances e o intervalo mínimo de sete dias entre os sorteios. Ela nunca entra na tela de questão. Sete toques seguidos no pingente da Nocciola a chamam na hora. As imagens ficam em `img/pistache/` e só são baixadas quando ela aparece.

## Questões

Ficam em `public/js/questoes.js`. São autorais, feitas para o ENAP e para o cargo de Especialista, Cargo 2 Direito (ANPD), com base em fontes públicas, sem revisão de professor. O `id` de uma questão nunca muda, nem a ordem das alternativas, porque o histórico guarda o `id` e a posição da alternativa marcada.

O app já foi preparado para a Receita Federal. As questões dela continuam no arquivo, e as de Constitucional e Administrativo entram no treino do ENAP. O que já foi estudado continua no histórico do plano.


A tabela `questoes_privadas` guarda questões que só a dona da conta lê, depois do login. Elas entram por um arquivo JSON, em Casinha, Conta. O texto delas não entra neste repositório, nem em migração nem em teste.
