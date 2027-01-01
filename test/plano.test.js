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
  assert.ok(ITENS.length > 400);
  assert.deepEqual(ITENS.filter(i => i.folha && !i.assuntos.length).map(i => i.chave), []);
  assert.deepEqual(ASSUNTOS.filter(a => !a.itens).map(a => a.id), []);
  const chaves = new Set(ITENS.map(i => i.chave));
  for (const a of ASSUNTOS) {
    for (const r of a.refs) assert.ok(chaves.has(r), `${a.id} ${r}`);
    assert.equal(a.classe === 'parcial', !!a.junto, a.id);
  }
});

test('a classe vem do conteúdo, não do nome da matéria', () => {
  const k = c => classeDoItem(ITENS.find(i => i.chave === c));
  assert.equal(k('DC:6.1'), 'enap'); // Constitucional, mas só no ENAP
  assert.equal(k('DA:8.1'), 'enap');
  assert.equal(k('et:2.1'), 'integral'); // Ética na ANPD, Lei 8.112 no ENAP
  assert.equal(k('TG:8'), 'integral'); // LINDB: Teoria do Direito no ENAP, Regulação na ANPD
  assert.equal(k('DD:1.2'), 'parcial');
  assert.equal(k('lp:7.1'), 'anpd');
});

for (const divisao of Object.keys(P.DIVISOES)) test(`cronograma completo com a divisão ${divisao}`, () => {
  const cfg = { ...P.ajustesPadrao(), divisao, reforco: [] }, ss = P.sessoes(P.novoPlano(D0, cfg));
  const dias = new Map(); for (const s of ss) dias.set(s.d, (dias.get(s.d) ?? 0) + s.h);
  for (let d = D0; d <= P.fim(cfg); d = P.somar(d, 1)) assert.equal(dias.get(d) ?? 0, P.util(d, cfg) ? 4 : 0, d);
  assert.ok(ss.every(s => s.h === 1 || s.h === 2));
  assert.equal(new Set(ss.map(s => s.id)).size, ss.length);
  const antes = ss.filter(s => s.d < cfg.enap), total = horas(antes);
  if (divisao === 'igual') {
    const por = f => ESTUDO.map(a => a.d).filter((d, i, v) => v.indexOf(d) === i).map(d => horas(ss, s => s.a.d === d && f(s.d))).filter(h => h);
    for (const [f, n] of [[d => d < cfg.enap, 13], [d => d > cfg.enap, 8]]) { const h = por(f); assert.equal(h.length, n); assert.ok(Math.max(...h) - Math.min(...h) <= 2, h.join()); }
  } else if (divisao === 'pesos') {
    for (const [f, dia] of [[d => d < cfg.enap, D0], [d => d > cfg.enap, '2027-03-22']]) {
      const us = ESTUDO.filter(a => valor(a, dia, cfg)), tudo = us.reduce((n, a) => n + valor(a, dia, cfg), 0), t = horas(ss, s => f(s.d));
      for (const m of new Set(us.map(a => a.d))) {
        const quer = t * us.filter(a => a.d === m).reduce((n, a) => n + valor(a, dia, cfg), 0) / tudo;
        assert.ok(Math.abs(horas(ss, s => s.a.d === m && f(s.d)) - quer) <= 2, m);
      }
    }
  } else for (const [g, x] of Object.entries(P.DIVISOES[divisao].h)) assert.ok(Math.abs(horas(antes, s => P.grupoDe(s.a) === g) - x * total) <= 2, g);
  assert.equal(horas(ss, s => s.d > cfg.enap && s.a.classe === 'enap'), 0);
  for (const a of ESTUDO) assert.ok(ss.some(s => s.u === a.id && s.k === 't' && (a.classe === 'anpd' || s.d < cfg.enap)), `${a.id} sem teoria`);
});

test('os pontos de cada edital se repartem inteiros, e o que mais cai pesa mais', () => {
  const soma = c => ASSUNTOS.reduce((n, a) => n + a.pontos[c], 0), v = (u, c) => ASSUNTO.get(u).pontos[c];
  assert.ok(Math.abs(soma('enap') - 80) < 1e-9); assert.ok(Math.abs(soma('anpd') - 120) < 1e-9);
  const lados = Object.keys(PONTOS).map(b => b < 'a');
  assert.ok(lados.includes(true) && lados.includes(false));
  for (const c of ['enap', 'anpd']) {
    for (const u of [...Object.keys(CAIU[c]), ...SEM_AMOSTRA[c]]) assert.ok(v(u, c) > 0, `${u} fora do edital ${c}`);
    assert.ok(SEM_AMOSTRA[c].every(u => !CAIU[c][u]));
  }
  assert.ok(v('a7', 'anpd') > 2 * v('a5', 'anpd'));
  const antes = ASSUNTOS.reduce((n, a) => n + valor(a, D0, P.ajustesPadrao()), 0);
  assert.ok(Math.abs(antes - 340) < 1e-9, 'até a prova, o ENAP vale 220 e a ANPD, 120');
});

test('reforço dobra as horas das matérias escolhidas e tira das maiores', () => {
  const cfg = { ...P.ajustesPadrao(), reforco: ['Direito Civil', 'Direitos Humanos'] }, por = c => { const m = {}; for (const s of P.sessoes(P.novoPlano(D0, c))) if (s.d < c.enap) m[s.a.d] = (m[s.a.d] ?? 0) + s.h; return m; };
  const sem = por({ ...cfg, reforco: [] }), com = por(cfg);
  for (const m of cfg.reforco) assert.ok(Math.abs(com[m] - 2 * sem[m]) <= 2, `${m} ${com[m]}`);
  for (const m of Object.keys(sem)) if (!cfg.reforco.includes(m) && !['Direito Administrativo', 'Direito Constitucional', 'Direito Processual Civil', 'Proteção de Dados Pessoais'].includes(m)) assert.ok(Math.abs(com[m] - sem[m]) <= 2, `${m} ${sem[m]} ${com[m]}`);
  const ss = P.sessoes(P.novoPlano(D0, cfg));
  for (const m of cfg.reforco) {
    const ds = ss.filter(s => s.a.d === m).map(s => s.d);
    assert.ok(ds[0] < '2027-01-08' && P.entre(ds.at(-1), cfg.enap) < 14, m);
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
  const dobro = alvo.reduce((n, s) => n + s.h * (valeu(s.a, 'enap') + valeu(s.a, 'anpd') - 1), 0);
  assert.ok(Math.abs(f('enap').real + f('anpd').real - dobro - 24) < 1e-9);
  assert.ok(f('enap').real <= 24 - so('anpd'));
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
  assert.ok(ESTUDO.some(a => a.classe === 'enap' && !futuras.has(a.id)));
  assert.ok(P.painel(p, '2027-03-15', 'enap', []).semEspaco.length > 0);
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
  assert.equal(new Set(ss.filter(s => s.a.classe === 'fora').map(s => s.u)).size, 2);
  const inv = P.gerar({ ...P.ajustesPadrao(), enap: '2027-05-01' }, D0);
  assert.ok(inv.some(s => s.d > '2027-04-18' && ASSUNTO.get(s.u).classe === 'enap'));
  assert.ok(!inv.some(s => s.d > '2027-04-18' && ASSUNTO.get(s.u).classe === 'anpd'));
});

test('painel junta passeio e questões de fora e aponta o assunto crítico', () => {
  let p = P.novoPlano(D0);
  const s = P.sessoes(p).find(x => x.a.classe === 'enap');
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
  for (const k of ['enap', 'anpd', 'comuns', 'exclusivos']) assert.ok(Math.abs(d[k] - 100) < 1e-6, k);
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

test('Português fica fora do estudo e pode voltar', () => {
  let p = P.novoPlano(D0);
  const fora = ['Língua Portuguesa'], tem = () => new Set(P.sessoes(p).map(s => s.a.d));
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

test('plano da época da Receita vira ENAP sem perder o que foi estudado', () => {
  const cfg = { folga: 0, divisao: 'pesos', receita: '2027-03-21', anpd: '2027-04-25', fora: false, sem: ['Língua Portuguesa', 'Língua Inglesa'], reforco: ['Fluência em Dados'] };
  const s = [['2026-12-28', 'l1', 't', 2], ['2026-12-28', 'c1', 't', 1], ['2026-12-28', 'k1', 't', 1], ['2026-12-29', 'x3', 't', 2], ['2027-01-04', 'b2', 't', 2], ['2027-01-04', 'sumiu', 't', 2]];
  const reg = (d, u, st, min) => [`${d}|${u}|t`, { d, u, k: 't', h: 2, st, min, q: 0, a: 0, obs: '', t: 1 }];
  const velho = { t: 1, cfg, rev: '2026-12-29', base: JSON.stringify([0, 'pesos', '2027-03-21', '2027-04-25', false, cfg.sem, cfg.reforco]), f: 0, s, r: Object.fromEntries([reg('2026-12-28', 'l1', 'c', 120), reg('2026-12-28', 'k1', 'n', 0)]) };
  const hoje = '2027-01-01', n = P.atualizar(velho, hoje, nada, 9), ss = P.sessoes(n), d = P.painel(n, hoje, null, []);
  assert.deepEqual(n.r, velho.r);
  assert.deepEqual(n.cfg, { ...P.ajustesPadrao(), anpd: '2027-04-25' });
  assert.equal(d.real, 2); assert.equal(P.painel(n, hoje, 'enap', []).real, 0);
  assert.deepEqual(d.pendentes.map(x => x.u), ['c1'], 'a Receita não cobra o que ficou para trás');
  assert.deepEqual(ss.filter(x => x.a.classe === 'receita').map(x => x.u).sort(), ['k1', 'l1']);
  for (let x = hoje; x < P.fim(n.cfg); x = P.somar(x, 1)) assert.equal(horas(ss, y => y.d === x), P.util(x, n.cfg) ? 4 : 0, x);
  assert.equal(P.atualizar(n, hoje, nada, 10), n);
});

test('passeio aberto do plano registra questões, acertos e tempo sozinho', () => {
  let p = P.novoPlano(D0);
  const s = P.sessoes(p).find(x => x.k === 'q'), n = P.meta(s), ler = () => P.sessoes(p).find(x => x.id === s.id);
  const responder = (r, seg = 30) => { p = P.praticar(p, s, { seg }, 5); p = P.praticar(p, s, { r }, 5); };
  p = P.praticar(p, s, { seg: 10 }, 5);
  assert.equal(ler().r, null, 'abrir sem responder não marca nada');
  responder('a', 20); responder('e'); responder('b');
  assert.equal(ler().r.st, 'p');
  assert.deepEqual([ler().r.pq, ler().r.pa, ler().r.pe, ler().r.seg, ler().r.min], [3, 1, 1, 90, 2]);
  assert.equal(P.faltamNaMeta(s, ler().r), n - 3);
  assert.equal(P.painel(p, s.d, null, []).questoes, 0, 'o painel conta o passeio pelas respostas, não duas vezes');
  for (let i = 3; i < n; i++) responder('a');
  assert.equal(ler().r.st, 'c');
  assert.equal(ler().r.min, Math.round(n / 2));
  p = P.registrar(p, s, { min: 60 }, 6);
  responder('a', 60);
  assert.equal(ler().r.min, 61, 'o tempo anotado à mão não se perde');
  assert.equal(P.faltamNaMeta(s, ler().r), 0);
});

test('praticar não conclui a teoria, e concluir à mão aproveita o tempo medido', () => {
  let p = P.novoPlano(D0);
  const t = P.sessoes(p).find(x => x.k === 't'), q = P.sessoes(p).find(x => x.k === 'q');
  for (let i = 0; i < P.meta(t); i++) p = P.praticar(p, t, { r: 'a', seg: 60 }, 5);
  const x = P.sessoes(p).find(y => y.id === t.id);
  assert.equal(x.r, null); assert.equal(x.pratica.pq, P.meta(t));
  assert.deepEqual(P.atualizar(p, D0, nada, 6).s, p.s, 'praticar hoje não refaz o cronograma');
  p = P.registrar(p, t, { st: 'c' }, 7);
  assert.equal(p.r[t.id].min, t.h * 60);
  p = P.registrar(P.praticar(p, q, { r: 'e', seg: 600 }, 8), q, { st: 'c' }, 9);
  assert.equal(p.r[q.id].min, 10);
});
