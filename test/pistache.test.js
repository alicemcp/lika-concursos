import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { CENAS, contador, escolher, contarPasseio, registrar, juntarPistache, podeAparecer } from '../public/js/pistache.js';

const DIA = 864e5, T = Date.UTC(2027, 0, 20, 15), HOJE = '2027-01-20';
const provas = { enap: '2027-03-21', anpd: '2027-04-18' };
const veterana = { ...contador(), n: 10, estreia: T - 30 * DIA, ultima: T - 30 * DIA };
const ve = (momento, o = {}) => escolher(momento, { estado: veterana, agora: T, hoje: HOJE, provas, sorte: () => 0, ...o });
// Maior número sorteado que ainda traz a Pistache, para conferir a chance.
const chance = (momento, o) => { let k = 0; for (let i = 0; i < 1200; i++) k += !!ve(momento, { ...o, sorte: () => i / 1200 }); return k / 1200; };
const fim = o => ({ tipo: 'fim', tamanho: 20, n: 20, a: 15, e: 5, ...o });
const perto = (x, y) => assert.ok(Math.abs(x - y) < 0.002, `${x} deveria ser ${y}`);

test('estreia no 10º passeio, uma vez só, sem sorteio', () => {
  let estado = contador();
  const azar = () => 0.999;
  for (let i = 1; i <= 10; i++) {
    estado = contarPasseio(estado);
    assert.equal(ve(fim({ tamanho: 5, n: 5 }), { estado, sorte: azar }), i < 10 ? null : 'estreia');
  }
  estado = registrar(estado, 'estreia', T);
  assert.equal(ve(fim({ tamanho: 5, n: 5 }), { estado: contarPasseio(estado), sorte: azar }), null);
});

test('antes da estreia nenhum sorteio a traz', () => {
  for (const tipo of ['pausa', 'mimo', 'casa']) assert.equal(ve({ tipo }, { estado: contador() }), null);
  assert.equal(ve(fim(), { estado: contador() }), null);
});

test('chances de cada momento', () => {
  perto(chance(fim()), 1 / 12);
  perto(chance(fim({ tamanho: 10, n: 10, a: 10, e: 0 })), 1 / 4);
  perto(chance({ tipo: 'pausa' }), 1 / 15);
  perto(chance({ tipo: 'mimo' }), 1 / 6);
  perto(chance({ tipo: 'casa' }), 1 / 30);
});

test('passeio curto, interrompido ou todo em branco não traz ninguém', () => {
  assert.equal(ve(fim({ tamanho: 5, n: 5, a: 5, e: 0 })), null);
  assert.equal(ve(fim({ tamanho: 10, n: 10, a: 9, e: 1 })), null);
  assert.equal(ve(fim({ n: 15, a: 15, e: 0 })), null);
  assert.equal(ve(fim({ a: 0, e: 0 })), 'vinte');
});

test('sem erro ganha do passeio de 20, e a casinha alterna triste e brava', () => {
  assert.equal(ve(fim({ a: 20, e: 0 })), 'semErro');
  const dois = (...xs) => () => xs.shift();
  assert.equal(ve({ tipo: 'casa' }, { sorte: dois(0, 0.1) }), 'petisco');
  assert.equal(ve({ tipo: 'casa' }, { sorte: dois(0, 0.9) }), 'brava');
});

test('sorteios respeitam sete dias; segredo e prova não', () => {
  const em = d => ({ estado: { ...veterana, ultima: T - d * DIA } });
  for (const m of [fim(), fim({ a: 20, e: 0 }), { tipo: 'pausa' }, { tipo: 'mimo' }, { tipo: 'casa' }]) {
    assert.equal(ve(m, em(6.9)), null);
    assert.ok(ve(m, em(7)));
  }
  assert.equal(ve({ tipo: 'segredo' }, { ...em(0), sorte: () => 0.999 }), 'segredo');
  assert.equal(registrar(veterana, 'segredo', T).ultima, veterana.ultima, 'o segredo não gasta a vez do sorteio');
  assert.equal(registrar(veterana, 'pausa', T).ultima, T);
});

test('véspera e dia das duas provas, nas datas do cronograma', () => {
  const em = (hoje, p = provas) => ve({ tipo: 'inicio' }, { hoje, provas: p, estado: contador(), sorte: () => 0.999 });
  assert.deepEqual(['2027-03-19', '2027-03-20', '2027-03-21', '2027-03-22'].map(d => em(d)), [null, 'vespera', 'prova', null]);
  assert.deepEqual(['2027-04-17', '2027-04-18'].map(d => em(d)), ['vespera', 'prova']);
  assert.equal(em('2027-05-01', { ...provas, enap: '2027-05-02' }), 'vespera');
});

test('nunca aparece na questão nem enquanto se escreve um pensamento', () => {
  for (const v of ['questao', 'foraQuestao', 'nota']) assert.ok(!podeAparecer(v), v);
  for (const v of ['home', 'fim', 'pausa', 'casa', 'foraInicio', 'foraFim']) assert.ok(podeAparecer(v), v);
});

test('dois aparelhos não repetem a estreia', () => {
  const a = { n: 10, estreia: T, ultima: T }, b = { n: 4, estreia: 0, ultima: 0 };
  assert.deepEqual(juntarPistache(a, b), a);
  assert.deepEqual(juntarPistache(b, a), a);
  assert.deepEqual(juntarPistache(a, undefined), a);
});

test('cada cena tem imagem das duas e fala curta', () => {
  for (const [k, c] of Object.entries(CENAS)) {
    assert.ok(existsSync(new URL(`../public/img/pistache/${c.pistache}.webp`, import.meta.url)), k);
    assert.ok(existsSync(new URL(`../public/img/${c.nocciola}.webp`, import.meta.url)), k);
    assert.ok(c.fala.length <= 36, `${k}: ${c.fala.length}`);
  }
});
