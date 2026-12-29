import test from 'node:test';
import assert from 'node:assert/strict';
import { BANK } from '../public/js/questoes.js';
import { ehTelaDeFora, ampliacao, faixaDasCameras, cabeNaTelaDeFora } from '../public/js/tela-de-fora.js';

const tela = (largura, altura, densidade, toque = true) => ehTelaDeFora({ largura, altura, densidade, toque });

test('modo curto liga na tela de fora, em qualquer proporção e tamanho de letra', () => {
  for (const d of [1.583, 1.8, 2, 2.25, 2.625]) assert.ok(tela(948 / d, 1048 / d, d), `cheia ${d}`);
  assert.ok(tela(396, 437, 2.4), 'o que o Z Flip 8 informa');
  assert.ok(tela(599, 530, 1.583), 'acima das câmeras');
  assert.ok(tela(530, 530, 1.583), 'quadrada');
  assert.ok(tela(599, 662, 3), 'aparelho que informa a densidade da tela de dentro');
});

test('modo curto não liga no celular aberto nem no computador', () => {
  assert.ok(!tela(360, 840, 3), 'padrão');
  assert.ok(!tela(327, 763, 3.3), 'letra maior');
  assert.ok(!tela(277, 646, 3.9), 'letra máxima');
  assert.ok(!tela(840, 360, 3), 'deitado');
  assert.ok(!tela(360, 420, 3), 'tela dividida entre dois apps');
  assert.ok(!tela(375, 667, 2), 'celular pequeno comum');
  assert.ok(!tela(1920, 1080, 1, false), 'computador');
});

test('faixa das câmeras só é reservada quando o app passa por trás delas', () => {
  assert.equal(faixaDasCameras({ largura: 592, altura: 524 }), 0, 'captura do Z Flip 8');
  assert.equal(faixaDasCameras({ largura: 592, altura: 654 }), 131, 'expandido');
  assert.equal(faixaDasCameras({ largura: 524, altura: 524 }), 0, 'quadrado');
  assert.equal(faixaDasCameras({ largura: 330, altura: 524 }), 0, 'vertical');
});

test('a letra volta ao tamanho de leitura na tela de fora', () => {
  assert.equal(ampliacao(592), 1.48);
  assert.equal(ampliacao(396), 1);
  assert.equal(ampliacao(948), 2);
});

test('só entra questão curta, e sobra banco para os dois concursos', () => {
  const curta = { enunciado: 'x'.repeat(100) };
  assert.ok(cabeNaTelaDeFora(curta));
  assert.ok(!cabeNaTelaDeFora({ ...curta, texto: 'apoio' }));
  assert.ok(!cabeNaTelaDeFora({ enunciado: 'a\n```\nb\n```' }));
  assert.ok(!cabeNaTelaDeFora({ enunciado: 'x'.repeat(241) }));
  assert.ok(!cabeNaTelaDeFora({ ...curta, alternativas: ['x'.repeat(41)] }));
  for (const [c, qs] of Object.entries(BANK)) assert.ok(qs.filter(cabeNaTelaDeFora).length >= 100, c);
});
