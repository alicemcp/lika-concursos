import test from 'node:test';
import assert from 'node:assert/strict';
import * as P from '../public/js/plano.js';
import * as N from '../public/js/nucleo.js';
import { CAIU, PONTOS, SEM_AMOSTRA, valor } from '../public/js/pesos.js';
import { ASSUNTOS, ASSUNTO, ITENS, classeDoItem, valeu } from '../public/js/matriz.js';

const D0 = P.INICIO, nada = new Set();
const ESTUDO = ASSUNTOS.filter(a => P.estuda(P.ajustesPadrao(), a.d));
const horas = (ss, f = () => true) => ss.filter(f).reduce((n, s) => n + s.h, 0);
const marcar = (p, f, st, t = 10, extra = {}) => P.sessoes(p).filter(f).reduce((q, s) => P.registrar(q, s, { st, ...extra }, t), p);

test('todo item dos editais tem assunto, e todo assunto tem item', () => {
  assert.ok(ITENS.length > 1000);
  assert.deepEqual(ITENS.filter(i => !i.assuntos.length).map(i => i.chave), []);
  assert.deepEqual(ASSUNTOS.filter(a => !a.itens).map(a => a.id), []);
  const chaves = new Set(ITENS.map(i => i.chave));
  for (const a of ASSUNTOS) {
    for (const r of a.refs) assert.ok(chaves.has(r), `${a.id} ${r}`);
    assert.equal(a.classe === 'parcial', !!a.junto, a.id);
  }
});

test('a classe vem do conteúdo, não do nome da matéria', () => {
  const k = c => classeDoItem(ITENS.find(i => i.chave === c));
  assert.equal(k('DC:13.1'), 'receita'); // Constitucional, mas só na Receita
  assert.equal(k('DA:13'), 'receita');
  assert.equal(k('et:2.1'), 'integral'); // Ética na ANPD, Lei 8.112 na Receita
  assert.equal(k('DA:18'), 'parcial');
  assert.equal(k('lp:7.1'), 'anpd');
});

for (const divisao of Object.keys(P.DIVISOES)) test(`cronograma completo com a divisão ${divisao}`, () => {
  const cfg = { ...P.ajustesPadrao(), divisao, reforco: [] }, ss = P.sessoes(P.novoPlano(D0, cfg));
  const dias = new Map(); for (const s of ss) dias.set(s.d, (dias.get(s.d) ?? 0) + s.h);
  for (let d = D0; d <= P.fim(cfg); d = P.somar(d, 1)) assert.equal(dias.get(d) ?? 0, P.util(d, cfg) ? 4 : 0, d);
  assert.ok(ss.every(s => s.h === 1 || s.h === 2));
  assert.equal(new Set(ss.map(s => s.id)).size, ss.length);
  const antes = ss.filter(s => s.d < cfg.receita), total = horas(antes);
  if (divisao === 'igual') {
    const por = f => ESTUDO.map(a => a.d).filter((d, i, v) => v.indexOf(d) === i).map(d => horas(ss, s => s.a.d === d && f(s.d))).filter(h => h);
    for (const [f, n] of [[d => d < cfg.receita, 16], [d => d > cfg.receita, 8]]) { const h = por(f); assert.equal(h.length, n); assert.ok(Math.max(...h) - Math.min(...h) <= 2, h.join()); }
  } else if (divisao === 'pesos') {
    for (const [f, dia] of [[d => d < cfg.receita, D0], [d => d > cfg.receita, '2027-03-22']]) {
      const us = ESTUDO.filter(a => valor(a, dia, cfg)), tudo = us.reduce((n, a) => n + valor(a, dia, cfg), 0), t = horas(ss, s => f(s.d));
      for (const m of new Set(us.map(a => a.d))) {
        const quer = t * us.filter(a => a.d === m).reduce((n, a) => n + valor(a, dia, cfg), 0) / tudo;
        assert.ok(Math.abs(horas(ss, s => s.a.d === m && f(s.d)) - quer) <= 2, m);
      }
    }
  } else for (const [g, x] of Object.entries(P.DIVISOES[divisao].h)) assert.ok(Math.abs(horas(antes, s => P.grupoDe(s.a) === g) - x * total) <= 2, g);
  assert.equal(horas(ss, s => s.d > cfg.receita && s.a.classe === 'receita'), 0);
  for (const a of ESTUDO) assert.ok(ss.some(s => s.u === a.id && s.k === 't' && (a.classe === 'anpd' || s.d < cfg.receita)), `${a.id} sem teoria`);
});

test('os pontos de cada edital se repartem inteiros, e o que mais cai pesa mais', () => {
  const soma = c => ASSUNTOS.reduce((n, a) => n + a.pontos[c], 0), v = (u, c) => ASSUNTO.get(u).pontos[c];
  assert.ok(Math.abs(soma('receita') - 220) < 1e-9); assert.ok(Math.abs(soma('anpd') - 120) < 1e-9);
  const lados = Object.keys(PONTOS).map(b => b < 'a');
  assert.ok(lados.includes(true) && lados.includes(false));
  for (const c of ['receita', 'anpd']) {
    for (const u of [...Object.keys(CAIU[c]), ...SEM_AMOSTRA[c]]) assert.ok(v(u, c) > 0, `${u} fora do edital ${c}`);
    assert.ok(SEM_AMOSTRA[c].every(u => !CAIU[c][u]));
  }
  assert.ok(v('x3', 'receita') > 2 * v('x1', 'receita')); assert.ok(v('a11', 'receita') > v('a2', 'receita'));
});

test('reforço dobra as horas das matérias escolhidas e tira das maiores', () => {
  const cfg = P.ajustesPadrao(), por = c => { const m = {}; for (const s of P.sessoes(P.novoPlano(D0, c))) if (s.d < c.receita) m[s.a.d] = (m[s.a.d] ?? 0) + s.h; return m; };
  const sem = por({ ...cfg, reforco: [] }), com = por(cfg);
  for (const m of cfg.reforco) assert.ok(Math.abs(com[m] - 2 * sem[m]) <= 2, `${m} ${com[m]}`);
  for (const m of Object.keys(sem)) if (!cfg.reforco.includes(m) && !/^Legislação/.test(m)) assert.ok(Math.abs(com[m] - sem[m]) <= 2, `${m} ${sem[m]} ${com[m]}`);
  const ss = P.sessoes(P.novoPlano(D0));
  for (const m of cfg.reforco) {
    const ds = ss.filter(s => s.a.d === m).map(s => s.d);
    assert.ok(ds[0] < '2027-01-08' && P.entre(ds.at(-1), cfg.receita) < 14, m);
  }
  assert.doesNotThrow(() => P.gerar({ ...cfg, reforco: P.MATERIAS }, D0));
});

test('plano guardado antes do reforço se refaz e mantém o que foi marcado', () => {
  const { reforco, ...velho } = P.ajustesPadrao();
  let p = P.novoPlano(D0, { ...velho, reforco: [] });
  const b = JSON.parse(p.base); b.splice(6, 1);
  p = { ...p, cfg: velho, base: JSON.stringify(b) };
  p = marcar(p, s => s.d === D0, 'c'); p = marcar(p, s => s.d === '2026-12-29' && s.k === 't' && s.h === 1, 'p');
  const r = structuredClone(p.r), hoje = '2026-12-29', n = P.atualizar(p, hoje, nada, 20), ss = P.sessoes(n);
  assert.deepEqual(n.r, r); assert.deepEqual(n.cfg.reforco, reforco);
  for (const id of Object.keys(r)) assert.equal(ss.find(s => s.id === id)?.r.st, r[id].st);
  for (let d = hoje; d < P.fim(n.cfg); d = P.somar(d, 1)) assert.equal(horas(ss, s => s.d === d), P.util(d, n.cfg) ? 4 : 0, d);
  assert.equal(P.atualizar(n, hoje, nada, 30), n);
});

test('a teoria de um assunto vem antes das questões dele', () => {
  const visto = new Set();
  for (const s of P.sessoes(P.novoPlano(D0))) { if (s.k === 't') visto.add(s.u); else assert.ok(visto.has(s.u), s.id); }
});

test('sessão comum vale para os dois sem duplicar as horas', () => {
  let p = P.novoPlano(D0);
  const alvo = P.sessoes(p).filter(s => s.d <= '2027-01-02');
  p = marcar(p, s => s.d <= '2027-01-02', 'c');
  const f = c => P.painel(p, '2027-01-02', c, []);
  assert.equal(f(null).real, 24);
  const so = c => horas(alvo, s => s.a.classe === c);
  const dobro = alvo.reduce((n, s) => n + s.h * (valeu(s.a, 'receita') + valeu(s.a, 'anpd') - 1), 0);
  assert.ok(Math.abs(f('receita').real + f('anpd').real - dobro - 24) < 1e-9);
  assert.ok(f('receita').real <= 24 - so('anpd'));
});

test('concluir o previsto não mexe no cronograma', () => {
  let p = marcar(P.novoPlano(D0), s => s.d === D0, 'c');
  assert.equal(P.atualizar(p, D0, nada, 20), p);
  assert.deepEqual(P.atualizar(p, P.somar(D0, 1), nada, 20).s, p.s);
});

test('o que ficou para trás volta, sem passar da prova nem de quatro horas por dia', () => {
  let p = P.novoPlano(D0);
  p = marcar(p, s => s.d === D0, 'n');
  const u = P.sessoes(p).filter(s => s.d === D0).map(s => s.u);
  p = P.atualizar(p, D0, nada, 20);
  let ss = P.sessoes(p);
  for (const id of u) assert.ok(ss.some(s => s.u === id && s.k === 't' && s.d > D0), id);
  // Duas semanas sem abrir o app.
  p = P.atualizar(p, '2027-01-12', nada, 30); ss = P.sessoes(p);
  assert.ok(ss.every(s => s.d < P.fim(p.cfg)));
  for (let d = '2027-01-12'; d < P.fim(p.cfg); d = P.somar(d, 1)) assert.equal(horas(ss, s => s.d === d), P.util(d, p.cfg) ? 4 : 0, d);
  for (const a of ESTUDO) assert.ok(ss.some(s => s.u === a.id && s.k === 't' && s.d >= '2027-01-12'), a.id);
  assert.ok(P.painel(p, '2027-01-12', null, []).pendentes.length > 20);
  assert.equal(P.atualizar(p, '2027-01-12', nada, 40), p, 'refaz uma vez só');
  // Marcar depois o que tinha sido feito devolve o tempo.
  const tarde = marcar(p, s => s.d === '2026-12-29', 'c', 50);
  assert.notEqual(P.atualizar(tarde, '2027-01-12', nada, 60), tarde);
});

test('chegando perto da prova, avisa o que não coube', () => {
  const p = P.atualizar(P.novoPlano(D0), '2027-03-15', nada, 5), ss = P.sessoes(p);
  assert.ok(ss.every(s => s.d < P.fim(p.cfg)));
  const futuras = new Set(ss.filter(s => s.d >= '2027-03-15').map(s => s.u));
  assert.ok(ESTUDO.some(a => a.classe === 'receita' && !futuras.has(a.id)));
  assert.ok(P.painel(p, '2027-03-15', 'receita', []).semEspaco.length > 0);
});

test('parcial desconta só o que foi feito', () => {
  let p = P.novoPlano(D0);
  const s = P.sessoes(p).find(x => x.d === D0 && x.h === 1);
  p = P.atualizar(P.registrar(p, s, { st: 'p', min: 30 }, 5), D0, nada, 6);
  const d = P.painel(p, D0, null, []);
  assert.equal(d.real, 0.5); assert.equal(d.pendentes.length, 1); assert.ok(d.pendentes[0].volta > D0);
});

test('trocar a folga, as datas e as matérias extras refaz tudo', () => {
  let p = P.novoPlano(D0);
  p = P.atualizar({ ...p, cfg: { ...p.cfg, folga: 3, anpd: '2027-05-02', fora: true } }, D0, nada, 9);
  const ss = P.sessoes(p);
  assert.ok(ss.every(s => P.diaSemana(s.d) !== 3 && s.d !== '2027-03-21'));
  assert.ok(ss.some(s => s.d > '2027-04-18'));
  assert.equal(new Set(ss.filter(s => s.a.classe === 'fora').map(s => s.u)).size, 4);
  const inv = P.gerar({ ...P.ajustesPadrao(), receita: '2027-05-01' }, D0);
  assert.ok(inv.some(s => s.d > '2027-04-18' && ASSUNTO.get(s.u).classe === 'receita'));
  assert.ok(!inv.some(s => s.d > '2027-04-18' && ASSUNTO.get(s.u).classe === 'anpd'));
});

test('painel junta passeio e questões de fora e aponta o assunto crítico', () => {
  let p = P.novoPlano(D0);
  const s = P.sessoes(p).find(x => x.a.classe === 'receita');
  p = P.registrar(p, s, { st: 'c', q: 10, a: 3 }, 5);
  const rs = [...Array(4).fill({ c: 'anpd', d: 'LGPD', r: 'a' }), { c: 'anpd', d: 'Normas da ANPD', r: 'e' }, { c: 'anpd', d: 'LGPD', r: 'b' }];
  const d = P.painel(p, D0, null, rs);
  assert.equal(d.questoes, 15); assert.equal(d.acerto, 47);
  assert.deepEqual(d.criticos.map(x => x.nome), [s.a.d]);
  assert.equal(P.painel(p, D0, 'anpd', rs).questoes, 5);
  assert.deepEqual([...P.criticasDe(rs, p)], [s.a.d]);
});

test('edital inteiro concluído dá 100%', () => {
  const p = marcar(P.novoPlano(D0), () => true, 'c'), d = P.painel(p, '2027-04-18', null, []);
  for (const k of ['receita', 'anpd', 'comuns', 'exclusivos']) assert.ok(Math.abs(d[k] - 100) < 1e-6, k);
});

test('dois aparelhos somam os registros e ficam com o cronograma mais novo', () => {
  const p = P.novoPlano(D0), [x, y] = P.sessoes(p);
  const a = P.atualizar(P.registrar(p, x, { st: 'n' }, 5), D0, nada, 6), b = P.registrar(p, y, { st: 'c' }, 7);
  const j = N.juntar({ ...N.estadoInicial(), plano: a }, { respostas: [], plano: b }).plano, k = P.juntarPlanos(b, a);
  assert.deepEqual(j.r, k.r); assert.deepEqual(j.s, a.s); assert.equal(Object.keys(j.r).length, 2);
  assert.equal(P.juntarPlanos(null, undefined), null);
  assert.equal(P.juntarPlanos(p, undefined), p);
  assert.ok(JSON.stringify(marcar(p, () => true, 'c', 1, { obs: 'x'.repeat(60) })).length < 150000);
});

test('Português e Inglês ficam fora do estudo e podem voltar', () => {
  let p = P.novoPlano(D0);
  const fora = ['Língua Portuguesa', 'Língua Inglesa'], tem = () => new Set(P.sessoes(p).map(s => s.a.d));
  assert.ok(fora.every(m => !tem().has(m)));
  assert.ok(P.painel(p, D0, null, []).materias.every(m => !fora.includes(m.nome)));
  p = P.atualizar({ ...p, cfg: { ...p.cfg, sem: [] } }, D0, nada, 9);
  assert.ok(P.MATERIAS.every(m => tem().has(m)));
  // Cronograma guardado antes desta opção existir.
  const { sem, ...velho } = P.ajustesPadrao();
  p = P.atualizar({ ...p, cfg: velho }, D0, nada, 10);
  assert.ok(fora.every(m => !tem().has(m)));
  assert.deepEqual(P.gerar({ ...P.ajustesPadrao(), sem: P.MATERIAS }, D0), []);
});
