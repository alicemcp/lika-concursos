import { juntarPlanos } from './plano.js';
import { juntarAvisos } from './datas.js';
import { contador, juntarPistache } from './pistache.js';
// Regras do app, sem tela e sem rede, para poder testar.
const MIN = 60e3, DIA = 864e5;
export const TAMANHOS = [['Pouca', 5], ['Média', 10], ['Muita', 20]];
export const LOJA = [['bandana', 'Bandana', 5], ['oculos', 'Óculos de leitura', 10], ['laco', 'Laço', 15], ['bola', 'Bolinha', 20]];
export const INTERVALOS = [3, 7, 16, 35];

export function estadoInicial() {
  return {
    respostas: [], // { id, q, r: 'a' acerto | 'e' erro | 'b' em branco, t, m: alternativa marcada, s: já enviada }. Em branco e nas respostas de antes de 01/2027 não há m.
    ajustes: { c: 'enap', en: 0, calm: false, on: [], t: 0 },
    comprados: [],
    notas: [], // { id, texto, t, fora }
    avisos: {}, // datas importantes já resolvidas: { id: { f, t } }, em datas.js
    pistache: contador(), // aparições raras, em pistache.js
    plano: null, // cronograma, em plano.js
    passeio: null, // { c, qs, i, pick, inicio }
    curto: null, // o mesmo, para a tela de fora: não mexe no passeio que ficou aberto dentro
  };
}

export const resultado = (questao, escolha) => escolha < 0 ? 'b' : escolha === questao.gabarito ? 'a' : 'e';
export const responder = (questao, escolha) => ({ r: resultado(questao, escolha), ...escolha >= 0 && { m: escolha } });

// O ENAP usa as questões próprias e as da Receita que cobram a mesma matéria, também com cinco alternativas.
// As outras da Receita saem do treino, mas continuam existindo para o histórico.
const SERVE_AO_ENAP = ['Direito Constitucional', 'Direito Administrativo'];
export function bancos(todas) {
  const de = c => todas[c] ?? [];
  return { enap: [...de('enap'), ...de('receita').filter(q => SERVE_AO_ENAP.includes(q.disciplina))], anpd: de('anpd') };
}

// Petiscos vêm das respostas menos as compras, para dois aparelhos nunca discordarem.
export function petiscos(e) {
  const gasto = LOJA.reduce((s, [k, , p]) => s + (e.comprados.includes(k) ? p : 0), 0);
  return Math.max(0, e.respostas.length - gasto);
}

export function historico(respostas) {
  const m = new Map();
  for (const x of [...respostas].sort((a, b) => a.t - b.t)) {
    const h = m.get(x.q) ?? { a: 0, e: 0, b: 0, nivel: 0 };
    h[x.r]++;
    h.ultimo = x.r;
    h.t = x.t;
    if (x.r === 'e') { h.erro = x.t; h.marcada = x.m; }
    if (x.r === 'a') {
      h.nivel = Math.min(h.nivel + 1, INTERVALOS.length);
      h.volta = x.t + INTERVALOS[h.nivel - 1] * DIA;
    } else {
      h.nivel = 0;
      h.volta = x.t + 10 * MIN;
    }
    m.set(x.q, h);
  }
  return m;
}

// Revisões vencidas ocupam até metade do passeio enquanto houver questão nova.
// Reveza as disciplinas, para um passeio não ficar preso em uma só.
function alternar(questoes) {
  const vez = {};
  return questoes.map(q => [vez[q.disciplina] = (vez[q.disciplina] ?? 0) + 1, q])
    .sort((a, b) => a[0] - b[0]).map(x => x[1]);
}

export function montarPasseio(banco, respostas, n, agora) {
  const h = historico(respostas);
  const porVolta = (a, b) => h.get(a.id).volta - h.get(b.id).volta;
  const novas = alternar(banco.filter(q => !h.has(q.id)));
  const vistas = banco.filter(q => h.has(q.id)).sort(porVolta);
  const vencidas = vistas.filter(q => h.get(q.id).volta <= agora);
  const futuras = vistas.filter(q => h.get(q.id).volta > agora);
  const primeiras = vencidas.slice(0, Math.floor(n / 2));
  const resto = [...novas, ...vencidas.slice(primeiras.length), ...futuras];
  return [...primeiras, ...resto].slice(0, n).map(q => q.id);
}

export function vencidas(banco, respostas, agora) {
  const h = historico(respostas);
  return banco.filter(q => h.has(q.id) && h.get(q.id).volta <= agora).length;
}

// O que ela marcou no último erro. Se o gabarito foi corrigido depois e agora é a marcada, não há o que mostrar.
export const marcada = (questao, h) => h?.marcada === questao.gabarito ? undefined : h?.marcada;

// Erros que ainda não viraram acerto, do mais recente para o mais antigo. Deixar em branco depois não resolve o erro.
export function erros(banco, respostas) {
  const h = historico(respostas);
  return banco.filter(q => h.get(q.id)?.erro && h.get(q.id).ultimo !== 'a')
    .map(q => ({ q, t: h.get(q.id).erro, m: marcada(q, h.get(q.id)) })).sort((a, b) => b.t - a.t);
}

// Cada período inclui os menores. Sem escolha, ou se o escolhido esvaziou, vale o menor que tem erro.
export const PERIODOS = [['24 h', 1], ['7 dias', 7], ['30 dias', 30], ['Todos', Infinity]];
export function errosPorPeriodo(lista, escolhido, agora) {
  const grupos = PERIODOS.map(([, dias]) => lista.filter(x => agora - x.t <= dias * DIA));
  const i = grupos[escolhido]?.length ? escolhido : grupos.findIndex(g => g.length);
  return { i, grupos, lista: grupos[i] ?? [] };
}

export const SITUACAO = ['Focar mais', 'Quase lá', 'Indo bem', 'Poucas respostas'];
export function porDisciplina(banco, respostas) {
  const h = historico(respostas), m = {};
  for (const q of banco) {
    const x = h.get(q.id);
    if (!x) continue;
    const d = m[q.disciplina] ??= { nome: q.disciplina, a: 0, e: 0, b: 0 };
    d.a += x.a; d.e += x.e; d.b += x.b;
  }
  return Object.values(m).map(d => {
    const n = d.a + d.e, p = n ? Math.round(d.a / n * 100) : 0;
    return { ...d, n, p, s: n < 5 ? 3 : p < 60 ? 0 : p < 80 ? 1 : 2 };
  }).sort((x, y) => x.s - y.s || x.p - y.p);
}

// Segunda a domingo, no fuso do aparelho.
export function semana(respostas, agora) {
  const seg = new Date(agora);
  seg.setHours(0, 0, 0, 0);
  seg.setDate(seg.getDate() - (seg.getDay() + 6) % 7);
  return Array.from({ length: 7 }, (_, i) => {
    const de = new Date(seg), ate = new Date(seg);
    de.setDate(seg.getDate() + i);
    ate.setDate(seg.getDate() + i + 1);
    return respostas.some(x => x.t >= +de && x.t < +ate);
  });
}

// O Cebraspe manda julgar vários itens de uma vez. Aqui aparece um por tela, então o comando vem antes dele e no singular.
export function separarComando(enunciado) {
  const [item, comando = ''] = enunciado.split('\n\nComando da prova: ');
  return { item, comando: comando.replace(/(julgue) os (?:próximos |seguintes )?itens(?: que se seguem| a seguir| seguintes| subsequentes| subsecutivos)?/i, '$1 o item a seguir').replace(/(o item a seguir, )relativos/, '$1relativo') };
}

// Confere um arquivo de questões antes de gravar na conta. Lança erro se algo estiver fora do formato.
export function lerArquivo(texto) {
  const qs = JSON.parse(texto), ids = new Set();
  if (!Array.isArray(qs) || !qs.length) throw new Error('vazio');
  return qs.map(({ id, concurso, ...dados }, ordem) => {
    const n = concurso === 'anpd' ? 2 : 5;
    const ok = typeof id === 'string' && /^[a-z0-9]+-\d+$/.test(id) && id.length <= 40 && !ids.has(id) && ['enap', 'receita', 'anpd'].includes(concurso)
      && ['disciplina', 'enunciado', 'explicacao', 'fonte'].every(k => typeof dados[k] === 'string' && dados[k].trim())
      && (concurso === 'anpd' ? !dados.alternativas : dados.alternativas?.length === 5 && dados.alternativas.every(a => typeof a === 'string'))
      && Number.isInteger(dados.gabarito) && dados.gabarito >= 0 && dados.gabarito < n;
    if (!ok) throw new Error('formato');
    ids.add(id);
    return { id, concurso, ordem, dados };
  });
}

// Junta o que está neste aparelho com o que veio do servidor, sem perder nada.
export function juntar(local, remoto) {
  const r = new Map(local.respostas.map(x => [x.id, x]));
  for (const x of remoto.respostas) r.set(x.id, { ...r.get(x.id), ...x, s: true });
  const notas = new Map(local.notas.map(x => [x.id, x]));
  for (const x of remoto.notas ?? []) if (x.fora || !notas.has(x.id)) notas.set(x.id, x);
  return {
    ...local,
    respostas: [...r.values()].sort((a, b) => a.t - b.t),
    notas: [...notas.values()].sort((a, b) => a.t - b.t),
    comprados: [...new Set([...local.comprados, ...(remoto.comprados ?? [])])],
    avisos: juntarAvisos(local.avisos, remoto.avisos),
    pistache: juntarPistache(local.pistache, remoto.pistache),
    plano: juntarPlanos(local.plano, remoto.plano),
    ajustes: (remoto.ajustes?.t ?? -1) > local.ajustes.t ? { ...local.ajustes, ...remoto.ajustes } : local.ajustes,
  };
}
