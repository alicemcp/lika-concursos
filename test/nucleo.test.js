import test from 'node:test';
import assert from 'node:assert/strict';
import { BANK } from '../public/js/questoes.js';
import { EDITAL } from '../public/js/edital.js';
import { materia } from '../public/js/matriz.js';
import * as N from '../public/js/nucleo.js';
import { sincronizar } from '../public/js/nuvem.js';

const DIA = 864e5, T = Date.UTC(2027, 0, 13, 15);
const r = (id, q, res, t) => ({ id, q, r: res, t });

test('banco de questões é válido', () => {
  const ids = Object.values(BANK).flat().map(q => q.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const [c, qs] of Object.entries(BANK)) {
    assert.ok(qs.length >= 20);
    for (const q of qs) {
      const n = c === 'anpd' ? 2 : 5;
      assert.equal(q.alternativas?.length, c === 'anpd' ? undefined : 5, q.id);
      assert.ok(q.gabarito >= 0 && q.gabarito < n, q.id);
      for (const k of ['disciplina', 'enunciado', 'explicacao', 'fonte']) assert.ok(q[k]?.trim(), `${q.id} ${k}`);
      if (q.alternativas) assert.equal(new Set(q.alternativas).size, 5, `${q.id} alternativa repetida`);
      // Este texto vai direto para a página: o sinal de menor precisa estar escapado.
      for (const x of [q.enunciado, q.explicacao, ...(q.alternativas ?? [])]) assert.ok(!x.includes('<'), `${q.id} <`);
    }
  }
});

test('ENAP treina com as próprias questões e com as da Receita que servem', () => {
  const b = N.bancos(BANK), ds = new Set(b.enap.map(q => q.disciplina));
  for (const d of EDITAL.enap) assert.ok(b.enap.filter(q => materia(q.disciplina) === d.nome).length >= 10, d.nome);
  assert.ok(!ds.has('Legislação Aduaneira'));
  assert.ok(b.enap.every(q => q.alternativas.length === 5));
});

test('revisão volta em 3, 7, 16 e 35 dias e erro volta em 10 minutos', () => {
  let t = T; const rs = [];
  for (const d of [3, 7, 16, 35, 35]) {
    rs.push(r(String(rs.length), 'x', 'a', t));
    assert.equal(N.historico(rs).get('x').volta - t, d * DIA);
    t += d * DIA;
  }
  rs.push(r('z', 'x', 'e', t));
  assert.equal(N.historico(rs).get('x').volta - t, 6e5);
});

test('passeio mistura revisões e novas, sem repetir', () => {
  const b = BANK.receita, rs = b.slice(0, 8).map((q, i) => r(String(i), q.id, 'e', T - DIA + i));
  const p = N.montarPasseio(b, rs, 10, T);
  assert.equal(new Set(p).size, 10);
  assert.equal(p.filter(id => rs.some(x => x.q === id)).length, 5);
  assert.equal(new Set(N.montarPasseio(b, rs, 20, T)).size, 20);
  const cinco = N.montarPasseio(b, [], 5, T).map(id => b.find(q => q.id === id).disciplina);
  assert.equal(new Set(cinco).size, 5, 'as disciplinas se revezam');
});

test('disciplina só é avaliada com 5 respostas e branco não conta', () => {
  const b = [{ id: 'q', disciplina: 'D' }], rs = ['a', 'a', 'a', 'e', 'b'].map((x, i) => r(String(i), 'q', x, T + i));
  assert.equal(N.porDisciplina(b, rs)[0].s, 3);
  assert.deepEqual((({ p, s, b }) => [p, s, b])(N.porDisciplina(b, [...rs, r('9', 'q', 'a', T + 9)])[0]), [80, 2, 1]);
});

test('semana começa na segunda', () => {
  const qua = new Date(2027, 0, 13, 12), dom = new Date(2027, 0, 10, 23), seg = new Date(2027, 0, 11, 0, 1);
  assert.deepEqual(N.semana([r('1', 'x', 'a', +dom), r('2', 'x', 'a', +seg)], +qua), [true, false, false, false, false, false, false]);
});

function bancoFalso() {
  const linhas = new Map(); let prog = null, colunas = [];
  return {
    linhas,
    from: tab => tab === 'respostas' ? {
      select(c) { colunas = c.split(','); return this; }, order() { return this; },
      async range(a, b) { return { data: [...linhas.values()].sort((x, y) => x.respondida_em < y.respondida_em ? -1 : 1).slice(a, b + 1).map(x => Object.fromEntries(colunas.map(c => [c, x[c] ?? null]))) }; },
      async upsert(xs) { for (const x of xs) if (!linhas.has(x.id)) linhas.set(x.id, x); return {}; },
    } : {
      select() { return this; },
      async maybeSingle() { return { data: prog }; },
      async upsert(x) { prog = structuredClone(x); return {}; },
    },
  };
}
const aparelho = () => { const o = { e: N.estadoInicial() }; o.sync = db => sincronizar(() => o.e, e => { o.e = e; }, db); return o; };

test('dois aparelhos chegam ao mesmo progresso', async () => {
  const db = bancoFalso(), A = aparelho(), B = aparelho();
  for (let i = 0; i < 1203; i++) A.e.respostas.push(r(`a${i}`, 'rf-001', 'a', T + i));
  A.e.comprados.push('oculos'); A.e.notas.push({ id: 'n1', texto: 'oi', t: T });
  B.e.respostas.push(r('b1', 'rf-002', 'e', T + 5)); B.e.comprados.push('laco'); B.e.notas.push({ id: 'n2', texto: 'x', t: T + 1 });
  await A.sync(db); await B.sync(db); await A.sync(db);
  assert.equal(db.linhas.size, 1204);
  for (const o of [A, B]) {
    assert.equal(o.e.respostas.length, 1204);
    assert.ok(o.e.respostas.every(x => x.s));
    assert.equal(N.petiscos(o.e), 1204 - 25);
    assert.equal(o.e.notas.length, 2);
  }
  A.e.notas = A.e.notas.map(n => ({ ...n, texto: '', fora: true }));
  await A.sync(db); await B.sync(db); await A.sync(db);
  assert.ok(B.e.notas.every(n => n.fora));
});

test('sincronizar no meio do passeio não solta as respostas dele', async () => {
  const db = bancoFalso(), A = aparelho();
  A.e.respostas.push({ ...r('a', 'rf-001', 'a', T), p: 'passeio-1' });
  await A.sync(db); await A.sync(db);
  assert.equal(A.e.respostas[0].p, 'passeio-1');
});

test('a contagem da Pistache vai para a conta', async () => {
  const db = bancoFalso(), A = aparelho(), B = aparelho();
  A.e.pistache = { n: 10, estreia: T, ultima: T };
  await A.sync(db); await B.sync(db);
  assert.deepEqual(B.e.pistache, A.e.pistache);
});

test('a resposta guarda a alternativa marcada, menos em branco', () => {
  assert.deepEqual(N.responder({ gabarito: 0 }, 2), { r: 'e', m: 2 });
  assert.deepEqual(N.responder({ gabarito: 0 }, 0), { r: 'a', m: 0 });
  assert.deepEqual(N.responder({ gabarito: 0 }, -1), { r: 'b' });
});

test('a alternativa marcada chega ao outro aparelho e resposta antiga continua sem ela', async () => {
  const db = bancoFalso(), A = aparelho(), B = aparelho();
  A.e.respostas.push(r('velha', 'en-001', 'e', T), { ...r('nova', 'en-001', 'e', T + 1), m: 0 });
  await A.sync(db); await B.sync(db);
  assert.deepEqual(B.e.respostas.map(x => x.m), [undefined, 0]);
  assert.ok(!('m' in B.e.respostas[0]));
});

test('o caderno mostra a marcada do último erro, só quando ela foi guardada', () => {
  const q = { id: 'x', disciplina: 'D', gabarito: 0 }, marcou = rs => N.marcada(q, N.historico(rs).get('x'));
  const e1 = { ...r('1', 'x', 'e', T), m: 2 }, e2 = { ...r('2', 'x', 'e', T + 1), m: 3 };
  assert.equal(marcou([e1, e2]), 3);
  assert.equal(marcou([e1, { ...r('3', 'x', 'a', T + 2), m: 0 }]), 2, 'o acerto depois não apaga');
  assert.equal(marcou([r('0', 'x', 'e', T)]), undefined, 'resposta antiga');
  assert.equal(marcou([e1, r('0', 'x', 'e', T + 1)]), undefined, 'não usa a marcada de outro erro');
  assert.equal(marcou([{ ...e1, m: 0 }]), undefined, 'gabarito corrigido depois');
  assert.equal(N.erros([q], [e1])[0].m, 2);
});

test('falha de rede não perde respostas', async () => {
  const A = aparelho(); A.e.respostas.push(r('a', 'rf-001', 'a', T));
  await assert.rejects(A.sync({ from: () => ({ select() { return this; }, order() { return this; }, range: async () => ({ error: new Error('rede') }) }) }));
  assert.equal(A.e.respostas.length, 1);
});

test('arquivo de questões só passa no formato certo', () => {
  const q = { id: 'x-001', concurso: 'receita', disciplina: 'D', enunciado: 'E', alternativas: ['a', 'b', 'c', 'd', 'e'], gabarito: 4, explicacao: 'X', fonte: 'F' };
  const [l] = N.lerArquivo(JSON.stringify([q]));
  assert.equal(l.concurso, 'receita');
  assert.equal(l.dados.gabarito, 4);
  assert.equal(l.dados.id, undefined);
  for (const ruim of [[], [q, q], [{ ...q, gabarito: 5 }], [{ ...q, fonte: '' }], [{ ...q, concurso: 'x' }], {}]) assert.throws(() => N.lerArquivo(JSON.stringify(ruim)));
  assert.throws(() => N.lerArquivo('não é json'));
});

test('comando da prova vira um item só e sai de baixo da afirmação', () => {
  const s = c => N.separarComando(`Afirmação.\n\nComando da prova: ${c}`);
  assert.deepEqual(s('Em relação ao texto, julgue os itens que se seguem.'), { item: 'Afirmação.', comando: 'Em relação ao texto, julgue o item a seguir.' });
  assert.equal(s('Julgue os próximos itens, relativos à lei.').comando, 'Julgue o item a seguir, relativo à lei.');
  assert.equal(s('Sobre preços, julgue o seguinte item.').comando, 'Sobre preços, julgue o seguinte item.');
  assert.deepEqual(N.separarComando('Sem comando.'), { item: 'Sem comando.', comando: '' });
});

test('erros ficam por período até virarem acerto', () => {
  const b = ['hoje', 'semana', 'mes', 'velho', 'acertou', 'branco'].map(id => ({ id, disciplina: 'D' }));
  const rs = [r('1', 'hoje', 'e', T - DIA), r('2', 'semana', 'e', T - DIA - 1), r('3', 'mes', 'e', T - 30 * DIA), r('4', 'velho', 'e', T - 90 * DIA),
    r('5', 'acertou', 'e', T - 5), r('6', 'acertou', 'a', T - 4), r('7', 'branco', 'e', T - 40 * DIA), r('8', 'branco', 'b', T)];
  const x = N.erros(b, rs), ids = l => l.map(y => y.q.id), p = (i, l = x) => N.errosPorPeriodo(l, i, T);
  assert.deepEqual(ids(x), ['hoje', 'semana', 'mes', 'branco', 'velho'], 'em branco não resolve e a data é a do erro');
  assert.deepEqual(p().grupos.map(g => g.length), [1, 2, 3, 5]);
  assert.deepEqual(ids(p(1).lista), ['hoje', 'semana']);
  assert.equal(p(undefined).i, 0);
  assert.equal(p(0, x.slice(3)).i, 3, 'período vazio cai no menor que tem erro');
  assert.deepEqual(p(0, []).lista, []);
});
