import test from 'node:test';
import assert from 'node:assert/strict';
import * as D from '../public/js/datas.js';
import { estadoInicial, juntar } from '../public/js/nucleo.js';

const xs = D.datas(), x = id => xs.find(y => y.id === id), ids = (hoje, avisos = {}) => D.abertas(xs, hoje, avisos).map(y => y.id), ok = { f: true, t: 1 };

test('o prazo aparece na janela, some quando é feito e quando passa', () => {
  assert.deepEqual(ids('2027-01-01'), ['anpd-inscricao']);
  assert.deepEqual(ids('2027-01-06'), ['anpd-inscricao', 'enap-inscricao']);
  assert.deepEqual(ids('2027-01-25', { 'enap-inscricao': ok }), ['anpd-inscricao', 'enap-pagamento']);
  assert.deepEqual(ids('2027-01-29'), ['enap-pagamento', 'anpd-pagamento']);
  assert.ok(!ids('2027-02-02').includes('enap-pagamento'));
  assert.equal(D.proxima(xs, '2027-01-01', {}).id, 'enap-inscricao');
  assert.equal(D.falta(x('enap-inscricao'), '2027-01-27'), 'é amanhã');
  assert.equal(D.falta(x('enap-inscricao'), '2027-01-28'), 'é hoje');
});

test('a prova segue a data do cronograma', () => {
  const p = D.datas({ enap: '2027-03-28' }).find(y => y.id === 'enap-prova');
  assert.equal(p.ate, '2027-03-28'); assert.equal(p.quando, 'Dia 28/03');
});

test('a agenda lembra até o prazo e nunca no passado', () => {
  assert.deepEqual(D.lembrete(x('enap-inscricao'), '2027-01-01'), { ini: '2027-01-23', vezes: 6 });
  assert.deepEqual(D.lembrete(x('enap-inscricao'), '2027-01-26'), { ini: '2027-01-27', vezes: 2 });
  assert.equal(D.lembrete(x('enap-inscricao'), '2027-01-28'), null);
  const u = new URL(D.linkDaAgenda(x('enap-inscricao'), '2027-01-01')).searchParams;
  assert.equal(u.get('dates'), '20270123T120000Z/20270123T121500Z');
  assert.equal(u.get('recur'), 'RRULE:FREQ=DAILY;COUNT=6');
});

test('o arquivo da agenda é válido e deixa de fora o que já foi feito', () => {
  const s = D.arquivoDaAgenda(xs, '2027-01-01', { 'anpd-inscricao': ok }), n = k => s.split(k).length - 1;
  assert.equal(n('BEGIN:VEVENT'), xs.length - 1); assert.equal(n('BEGIN:VALARM'), xs.length - 1);
  assert.ok(!s.includes('UID:anpd-inscricao@'));
  assert.ok(s.split('\r\n').every(l => !l.includes('\n') && Buffer.byteLength(l) <= 75));
  assert.ok(s.replace(/\r\n /g, '').includes('SUMMARY:ENAP: inscrição (até 28/01)'));
});

test('a marca de feito passa de um aparelho para o outro, e a mais nova vale', () => {
  const e = a => ({ ...estadoInicial(), avisos: a });
  assert.deepEqual(juntar(e({ a: { f: true, t: 2 } }), e({ a: { f: false, t: 1 }, b: ok })).avisos, { a: { f: true, t: 2 }, b: ok });
  assert.deepEqual(juntar(e({ a: ok }), { respostas: [] }).avisos, { a: ok });
});
