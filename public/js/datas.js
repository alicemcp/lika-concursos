// Datas importantes dos concursos: o que avisar hoje e o que levar para a agenda do celular. Sem tela e sem rede.
// Os editais chamam as datas de prováveis. Ao mudar uma aqui, conferir no site da banca.
import { ajustesPadrao, entre, somar } from './plano.js';

const SITE = { enap: 'https://www.cebraspe.org.br/concursos/AGU_26_ENAP', anpd: 'https://www.cebraspe.org.br/concursos/anpd_26', agu: 'https://www.cebraspe.org.br/concursos/agu_26' };
const NOME = { enap: 'ENAP', anpd: 'ANPD', agu: 'Fazenda e AGU' };
// de: primeiro dia do aviso no app. ate: o prazo. agenda: quantos dias antes do prazo a agenda começa a lembrar.
// fazer: nome do botão que encerra o aviso. depois: o aviso começa antes se esta outra etapa já foi feita.
const DATAS = [
  { id: 'anpd-inscricao', c: 'anpd', nome: 'inscrição', de: '2026-12-28', ate: '2027-01-25', agenda: 5, fazer: 'Já me inscrevi', texto: 'Fecha às 18h do último dia, horário de Brasília. O pedido de isenção da taxa tem o mesmo prazo.' },
  { id: 'enap-inscricao', c: 'enap', nome: 'inscrição', de: '2027-01-06', ate: '2027-01-28', agenda: 5, fazer: 'Já me inscrevi', texto: 'O pedido de isenção da taxa é só de 6 a 12/01, até as 18h.' },
  { id: 'enap-pagamento', c: 'enap', nome: 'pagamento', de: '2027-01-29', ate: '2027-02-01', agenda: 3, fazer: 'Já paguei', depois: 'enap-inscricao', texto: 'R$ 96. Sem o pagamento, a inscrição não vale.' },
  { id: 'anpd-pagamento', c: 'anpd', nome: 'pagamento', de: '2027-01-26', ate: '2027-02-19', agenda: 3, fazer: 'Já paguei', depois: 'anpd-inscricao', texto: 'R$ 160. Sem o pagamento, a inscrição não vale.' },
  { id: 'enap-local', c: 'enap', nome: 'local de prova', de: '2027-03-05', ate: '2027-03-20', quando: 'Sai em 05/03', inicio: '2027-03-05', agenda: 0, fazer: 'Já vi o local', texto: 'Veja o endereço e planeje o caminho.' },
  { id: 'enap-prova', c: 'enap', nome: 'prova', agenda: 1, texto: 'À tarde, 4 horas. Confira o horário dos portões no site.' },
  { id: 'enap-recurso', c: 'enap', nome: 'recurso contra o gabarito', de: '2027-03-24', ate: '2027-03-25', agenda: 1, fazer: 'Resolvido', texto: 'O gabarito preliminar sai em 23/03, às 19h. Recurso de 24 a 25/03, das 10h às 18h.' },
  { id: 'anpd-local', c: 'anpd', nome: 'local de prova', de: '2027-04-02', ate: '2027-04-17', quando: 'Sai em 02/04', inicio: '2027-04-02', agenda: 0, fazer: 'Já vi o local', texto: 'Veja o endereço e planeje o caminho.' },
  { id: 'anpd-prova', c: 'anpd', nome: 'prova', agenda: 1, texto: 'À tarde, 5 horas. Confira o horário dos portões no site.' },
  { id: 'enap-resultado', c: 'enap', nome: 'resultado final', de: '2027-04-30', ate: '2027-05-10', quando: 'Sai em 30/04', inicio: '2027-04-30', agenda: 0, fazer: 'Já vi', texto: 'Quem passa pode se inscrever nas carreiras da AGU.' },
  { id: 'agu-inscricao', c: 'agu', nome: 'inscrição', de: '2027-05-11', ate: '2027-06-03', agenda: 5, fazer: 'Já me inscrevi', texto: 'Procuradoria da Fazenda e outras carreiras que pedem aprovação no ENAP. Veja no site também o prazo do pagamento.' },
];

const data = d => `${d.slice(8)}/${d.slice(5, 7)}`;
export const feita = (x, avisos) => !!x.fazer && !!avisos?.[x.id]?.f;

// As provas seguem a data ajustada no cronograma.
export function datas(cfg) {
  const c = { ...ajustesPadrao(), ...cfg };
  return DATAS.map(x => x.ate ? x : { ...x, ate: c[x.c], de: somar(c[x.c], -7), quando: `Dia ${data(c[x.c])}` })
    .map(x => ({ ...x, titulo: `${NOME[x.c]}: ${x.nome}`, site: SITE[x.c], quando: x.quando ?? `${x.de.slice(5) === x.ate.slice(5) ? 'Dia' : 'Até'} ${data(x.ate)}` }))
    .sort((a, b) => dia(a) < dia(b) ? -1 : dia(a) > dia(b) ? 1 : 0);
}
// O dia que importa: o da publicação, quando é algo que sai; senão, o prazo.
const dia = x => x.inicio ?? x.ate;

export function situacao(x, hoje, avisos) {
  if (feita(x, avisos)) return 'feita';
  if (hoje > x.ate) return 'passou';
  return hoje >= x.de || (x.depois && avisos?.[x.depois]?.f) ? 'aberta' : 'futura';
}
export const abertas = (xs, hoje, avisos) => xs.filter(x => situacao(x, hoje, avisos) === 'aberta').sort((a, b) => a.ate < b.ate ? -1 : 1);
export const proxima = (xs, hoje, avisos) => xs.filter(x => situacao(x, hoje, avisos) === 'futura').sort((a, b) => a.de < b.de ? -1 : 1)[0];

export function falta(x, hoje) {
  if (x.inicio && hoje >= x.inicio) return 'já saiu';
  const n = entre(hoje, dia(x));
  return n < 0 ? 'já passou' : n === 0 ? 'é hoje' : n === 1 ? 'é amanhã' : `faltam ${n} dias`;
}

// ---------- agenda do celular ----------
// Um lembrete por dia, às 9h de Brasília (12h em UTC, sem horário de verão), até o prazo.
export function lembrete(x, hoje) {
  const fim = dia(x), planejado = somar(fim, -x.agenda), amanha = somar(hoje, 1), ini = planejado < amanha ? amanha : planejado;
  return ini > fim ? null : { ini, vezes: entre(ini, fim) + 1 };
}
const hora = (d, h) => `${d.replaceAll('-', '')}T${h}00Z`;
const tituloNaAgenda = x => `${x.titulo} (${x.quando.toLowerCase()})`;
const detalhes = x => `${x.texto} ${x.site}`;

export function linkDaAgenda(x, hoje) {
  const l = lembrete(x, hoje);
  if (!l) return null;
  const q = new URLSearchParams({ action: 'TEMPLATE', text: tituloNaAgenda(x), dates: `${hora(l.ini, '1200')}/${hora(l.ini, '1215')}`, details: detalhes(x) });
  if (l.vezes > 1) q.set('recur', `RRULE:FREQ=DAILY;COUNT=${l.vezes}`);
  return `https://calendar.google.com/calendar/render?${q}`;
}

const limpo = s => s.replace(/[\\;,]/g, c => `\\${c}`);
// O formato limita a linha a 75 bytes; a continuação começa com espaço.
function dobrar(linha) {
  const b = new TextEncoder(), partes = [''];
  for (const c of linha) {
    if (b.encode(partes.at(-1) + c).length > 74) partes.push(' ');
    partes[partes.length - 1] += c;
  }
  return partes.join('\r\n');
}
export function arquivoDaAgenda(xs, hoje, avisos) {
  const eventos = xs.filter(x => !feita(x, avisos)).flatMap(x => {
    const l = lembrete(x, hoje);
    return l ? ['BEGIN:VEVENT', `UID:${x.id}@lika-concursos`, `DTSTAMP:${hora(hoje, '0000')}`, `DTSTART:${hora(l.ini, '1200')}`, `DTEND:${hora(l.ini, '1215')}`,
      ...l.vezes > 1 ? [`RRULE:FREQ=DAILY;COUNT=${l.vezes}`] : [], `SUMMARY:${limpo(tituloNaAgenda(x))}`, `DESCRIPTION:${limpo(detalhes(x))}`,
      'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${limpo(x.titulo)}`, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT'] : [];
  });
  return `${['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//lika-concursos//datas//PT', 'METHOD:PUBLISH', ...eventos, 'END:VCALENDAR'].map(dobrar).join('\r\n')}\r\n`;
}

// Junta o que foi marcado em dois aparelhos: em cada aviso vale a marca mais nova.
export function juntarAvisos(a = {}, b = {}) {
  const m = { ...a };
  for (const k in b) if (!(m[k]?.t >= b[k].t)) m[k] = b[k];
  return m;
}
