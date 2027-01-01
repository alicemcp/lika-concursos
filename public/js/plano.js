// Cronograma: gera as sessões, reprograma o que ficou para trás e calcula o painel. Sem tela e sem rede.
import { ASSUNTOS, ASSUNTO, FORA, ITENS, classeDoItem, materia, valeu } from './matriz.js';
import { valor } from './pesos.js';

export const INICIO = '2026-12-28', HORAS_DIA = 4;
export const DIVISOES = {
  pesos: { nome: 'Pelos pontos e pelo que mais cai' },
  igual: { nome: 'Horas iguais para cada matéria' },
  pedida: { nome: '65% comuns, 20% ENAP, 15% ANPD', h: { comum: 0.65, enap: 0.20, anpd: 0.15 } },
  pontos: { nome: '35% comuns, 55% ENAP, 10% ANPD', h: { comum: 0.35, enap: 0.55, anpd: 0.10 } },
};
export const TIPOS = { t: 'Teoria', q: 'Questões', r: 'Revisão' };
export const STATUS = { c: 'Concluída', p: 'Parcial', n: 'Não realizada' };
const META = { t: 10, q: 20, r: 10 }; // questões por hora
export const meta = s => META[s.k] * s.h;
// Matérias com mais pontos entram antes quando o resto empata.
const ANTES = ['Direito Constitucional', 'Direito Administrativo', 'Direito Processual Civil', 'Direito Civil', 'Proteção de Dados Pessoais'];

export const ajustesPadrao = () => ({ folga: 0, divisao: 'pesos', enap: '2027-03-21', anpd: '2027-04-18', fora: false, sem: ['Língua Portuguesa'], reforco: [] });
export const MATERIAS = [...new Set(ASSUNTOS.map(a => a.d))];
// Matérias que a pessoa já domina ficam fora do cronograma, das porcentagens e das questões novas do passeio.
export const estuda = (cfg, d) => !cfg.sem.includes(d);

// ---------- datas, sempre como AAAA-MM-DD ----------
const num = d => Date.parse(`${d}T00:00:00Z`) / 864e5;
export const somar = (d, n) => new Date((num(d) + n) * 864e5).toISOString().slice(0, 10);
export const entre = (a, b) => num(b) - num(a);
export const diaSemana = d => new Date(`${d}T00:00:00Z`).getUTCDay();
export const segunda = d => somar(d, -((diaSemana(d) + 6) % 7));
export function diaLocal(t) {
  const x = new Date(t), z = n => String(n).padStart(2, '0');
  return `${x.getFullYear()}-${z(x.getMonth() + 1)}-${z(x.getDate())}`;
}
export const fim = cfg => cfg.enap > cfg.anpd ? cfg.enap : cfg.anpd;
export const util = (d, cfg) => d >= INICIO && d < fim(cfg) && diaSemana(d) !== cfg.folga && d !== cfg.enap && d !== cfg.anpd;

export const FASES = {
  dez: ['Construção da base', 0], jan: ['Ampliação do conteúdo', 0.25], fev: ['Consolidação', 0.5], mar: ['Revisões e reta final', 1], so: ['Reta final de uma prova só', 0.4],
};
export function fase(d, cfg) {
  if (d > cfg.enap || d > cfg.anpd) return 'so';
  return d < '2027-01-01' ? 'dez' : d < '2027-02-01' ? 'jan' : d < '2027-03-01' ? 'fev' : 'mar';
}
// Depois de uma prova, as horas dela passam para a que falta.
// Depois de uma prova, um assunto que só ela cobrava sai do cronograma.
export const serve = (a, d, cfg) => !(d > cfg.enap && a.classe === 'enap') && !(d > cfg.anpd && a.classe === 'anpd');
export function divisao(d, cfg, us) {
  if (cfg.divisao === 'igual') {
    const ms = new Set(us.filter(a => serve(a, d, cfg)).map(a => a.d));
    return Object.fromEntries([...ms].map(m => [m, 1 / ms.size]));
  }
  if (cfg.divisao === 'pesos') {
    const vs = us.filter(a => serve(a, d, cfg)), tudo = vs.reduce((s, a) => s + valor(a, d, cfg), 0), m = {};
    for (const a of vs) m[a.d] = (m[a.d] ?? 0) + valor(a, d, cfg) / tudo;
    return m;
  }
  if (d > cfg.enap) return { comum: 0.3, enap: 0, anpd: 0.7 };
  if (d > cfg.anpd) return { comum: 0.3, enap: 0.7, anpd: 0 };
  return DIVISOES[cfg.divisao].h;
}
// Parte das horas que vai para questões e revisão. depois: grupo que só cai na última prova.
function pratica(d, depois, cfg) {
  const f = fase(d, cfg);
  if (f === 'so') return entre(d, fim(cfg)) <= 14 ? 1 : 0.4;
  return f === 'mar' && depois ? 0.3 : FASES[f][1];
}

export const grupoDe = a => ['enap', 'anpd'].includes(a.classe) ? a.classe : 'comum';
const tamanho = a => a.peso * Math.sqrt(Math.max(1, a.itens));
export const idDe = s => `${s.d}|${s.u}|${s.k}`;
// Horas que contam como conteúdo visto: concluída vale o planejado; parcial, só o que foi feito.
export const vistas = (s, r) => r?.st === 'c' ? s.h : r?.st === 'p' ? Math.min(s.h, r.min / 60) : 0;

// Dobra a parte das matérias com reforço, tirando das que têm mais horas. No máximo metade do tempo.
function reforcar(ps, ms) {
  const alvo = ms.filter(m => ps[m]), outras = Object.keys(ps).filter(m => !alvo.includes(m)), antes = alvo.reduce((s, m) => s + ps[m], 0);
  if (!antes || !outras.length) return;
  const cresce = Math.max(1, Math.min(2, 0.5 / antes)), cabe = 1 - antes * cresce;
  for (const m of alvo) ps[m] *= cresce;
  let baixo = 0, teto = 1; // corta as maiores num mesmo teto, até a soma fechar
  for (let i = 0; i < 50; i++) { const t = (baixo + teto) / 2; if (outras.reduce((s, m) => s + Math.min(ps[m], t), 0) > cabe) teto = t; else baixo = t; }
  for (const m of outras) ps[m] = Math.min(ps[m], baixo);
}
const soma1 = o => Object.values(o).reduce((s, x) => s + x, 0);
// Divide n horas inteiras pelos pesos, com pelo menos uma para cada.
function repartir(us, n, peso) {
  const sobra = Math.max(0, n - us.length), soma = us.reduce((s, a) => s + peso(a), 0);
  const q = us.map(a => ({ a, x: sobra * peso(a) / soma }));
  const m = new Map(q.map(({ a, x }) => [a.id, 1 + Math.floor(x)]));
  let falta = sobra - q.reduce((s, { x }) => s + Math.floor(x), 0);
  for (const { a } of [...q].sort((p, o) => o.x % 1 - p.x % 1)) if (falta-- > 0) m.set(a.id, m.get(a.id) + 1);
  return m;
}

// Gera as sessões de `desde` até a última prova. `antes` são as sessões mantidas; `criticas`, matérias com acerto baixo.
export function gerar(cfg, desde, antes = [], reg = {}, criticas = new Set()) {
  const dias = [];
  for (let d = desde < INICIO ? INICIO : desde; d < fim(cfg); d = somar(d, 1)) if (util(d, cfg)) dias.push(d);
  if (!dias.length) return [];
  const est = new Map(), G = {};
  for (const a of [...ASSUNTOS.filter(a => estuda(cfg, a.d)), ...cfg.fora ? FORA : []]) est.set(a.id, { a, feita: 0, vezes: 0, ultimo: null, perdida: false, resta: 0 });
  const us = [...est.values()].map(e => e.a), porMateria = !DIVISOES[cfg.divisao].h, grupo = a => porMateria ? a.d : grupoDe(a);
  const peso = cfg.divisao === 'pesos' ? a => valor(a, INICIO, cfg) : tamanho;
  const primeira = cfg.enap < cfg.anpd ? cfg.enap : cfg.anpd, ultima = cfg.enap > cfg.anpd ? 'enap' : 'anpd';
  const partes = [somar(primeira, -1), somar(primeira, 1)].map(d => divisao(d, cfg, us)), parte = (d, g) => partes[d > primeira ? 1 : 0][g] ?? 0;
  const total = Object.fromEntries(us.map(a => [grupo(a), 0])), etapa = fase(dias[0], cfg) === 'so';
  // O que já foi feito conta; uma sessão de hoje ainda sem registro conta como se fosse acontecer.
  for (const s of [...antes].sort((x, y) => x.d < y.d ? -1 : 1)) {
    const r = reg[idDe(s)], e = est.get(s.u);
    if (!e) continue;
    const h = !r?.st && s.d === somar(desde, -1) && s.aberta ? s.h : vistas(s, r);
    if (h) { e.ultimo = s.d; if (s.k === 't') e.feita += h; else e.vezes++; }
    if (h < s.h && s.k !== 't') e.perdida = true;
    else if (h && s.k !== 't') e.perdida = false;
    if ((fase(s.d, cfg) === 'so') === etapa) total[grupo(e.a)] += h;
  }
  // Matéria de poucos pontos ainda recebe uma hora por assunto não visto, enquanto couber tudo.
  if (cfg.divisao === 'pesos') partes.forEach((ps, i) => {
    const h = HORAS_DIA * dias.filter(d => i ? d > primeira : d < primeira).length, dia = i ? somar(primeira, 1) : INICIO, falta = {};
    for (const e of est.values()) if (!e.feita && ps[e.a.d] && (i || e.a.classe !== ultima) && serve(e.a, dia, cfg)) falta[e.a.d] = (falta[e.a.d] ?? 0) + 1;
    if (!h || soma1(falta) > h) return;
    for (const g in falta) ps[g] = Math.max(ps[g], falta[g] / h);
    const t = soma1(ps);
    for (const g in ps) ps[g] /= t;
  });
  if (porMateria) for (const ps of partes) reforcar(ps, cfg.reforco);
  for (const g of Object.keys(total)) {
    const es = [...est.values()].filter(e => grupo(e.a) === g), depois = es.every(e => e.a.classe === ultima);
    // Matéria com assunto da primeira prova fecha a teoria até ela, se ainda der tempo.
    const prazo = porMateria && !depois && dias[0] < primeira ? dias.filter(d => d < primeira) : dias;
    const cap = f => prazo.reduce((s, d) => s + parte(d, g) * HORAS_DIA * f(d), 0);
    const tudo = cap(() => 1), folgada = cap(d => 1 - pratica(d, depois, cfg)), feita = es.reduce((s, e) => s + e.feita, 0);
    const novas = es.filter(e => !e.feita).length, aperto = folgada < novas * 1.2;
    const alvo = repartir(es.map(e => e.a), Math.floor(feita + (aperto ? Math.min(tudo * 0.85, novas * 1.25) : folgada)), peso);
    for (const e of es) e.resta = tudo ? Math.max(0, Math.ceil(alvo.get(e.a.id) - e.feita)) : 0;
    G[g] = { es, depois, aperto, praticaAte: 0, praticada: 0, alvoMateria: {} };
    for (const e of es) G[g].alvoMateria[e.a.d] = (G[g].alvoMateria[e.a.d] ?? 0) + e.feita + e.resta;
  }

  const saida = [];
  let virou = etapa;
  for (const d of dias) {
    if (!virou && fase(d, cfg) === 'so') { virou = true; for (const g in total) total[g] = 0; }
    const usadas = new Set(), doDia = new Set();
    for (const s of antes) if (s.d === d) { usadas.add(est.get(s.u)?.a.d); doDia.add(s.u); }
    let livre = HORAS_DIA - antes.filter(s => s.d === d).reduce((s, x) => s + x.h, 0);
    for (const g in G) G[g].praticaAte += G[g].aperto ? 0 : parte(d, g) * HORAS_DIA * pratica(d, G[g].depois, cfg);
    let bloco = 0;
    while (livre > 0) {
      const soma = Object.values(total).reduce((s, x) => s + x, 0), querer = bloco++ ? 1 : 2;
      const ordem = Object.keys(G).filter(g => parte(d, g) > 0).sort((x, y) => (parte(d, y) * (soma + querer) - total[y]) - (parte(d, x) * (soma + querer) - total[x]));
      let feito = null;
      for (const g of ordem) if (feito = escolher(G[g], d, Math.min(querer, livre))) { total[g] += feito.h; break; }
      if (!feito) break;
      saida.push(feito); livre -= feito.h;
      usadas.add(est.get(feito.u).a.d); doDia.add(feito.u);
    }

    function escolher(gr, d, h) {
      const vale = gr.es.filter(e => serve(e.a, d, cfg) && !doDia.has(e.a.id));
      let teoria = vale.filter(e => e.resta > 0);
      const antes = teoria.filter(e => e.a.classe !== ultima);
      if (porMateria && antes.length) teoria = antes;
      const vez = vale.filter(e => e.ultimo && e.ultimo < d);
      const naPratica = vez.length && gr.praticada + 1 <= gr.praticaAte && pratica(d, gr.depois, cfg) < 1;
      const outra = xs => { const o = xs.filter(e => !usadas.has(e.a.d)); return o.length ? o : xs; };
      if (teoria.length && !naPratica) {
        const falta = {};
        for (const e of gr.es) falta[e.a.d] = (falta[e.a.d] ?? 0) + e.resta;
        const razao = e => falta[e.a.d] / gr.alvoMateria[e.a.d], pri = e => (ANTES.indexOf(e.a.d) + 1) || 99;
        const e = outra(teoria).reduce((m, x) => razao(x) > razao(m) + 1e-9 || (Math.abs(razao(x) - razao(m)) < 1e-9 && pri(x) < pri(m)) ? x : m);
        const horas = Math.min(h, e.resta);
        e.resta -= horas; e.ultimo = d;
        return { d, u: e.a.id, k: 't', h: horas };
      }
      if (!vez.length) return null;
      const nota = e => (e.perdida ? 1e3 : 0) + entre(e.ultimo, d) * Math.sqrt(peso(e.a)) * (criticas.has(e.a.d) ? 2 : 1) / (1 + e.vezes / 2);
      const e = outra(vez).reduce((m, x) => nota(x) > nota(m) ? x : m), k = e.vezes % 2 ? 'r' : 'q';
      const horas = k === 'r' ? 1 : h;
      e.vezes++; e.ultimo = d; e.perdida = false; gr.praticada += horas;
      return { d, u: e.a.id, k, h: horas };
    }
  }
  return saida;
}

// ---------- plano guardado: { t, cfg, rev, base, f, s: [[d, u, k, h]], r: { id: registro } } ----------
const abrir = p => p.s.map(([d, u, k, h]) => ({ d, u, k, h }));
const fechar = ss => ss.map(s => [s.d, s.u, s.k, s.h]);
// f: quantas sessões passadas estavam sem registro quando o cronograma foi refeito.
// base muda quando algo pede um cronograma novo: ajuste trocado ou sessão que não foi concluída.
const base = (cfg, r) => JSON.stringify([cfg.folga, cfg.divisao, `enap ${cfg.enap}`, cfg.anpd, !!cfg.fora, [...cfg.sem].sort(), [...cfg.reforco].sort(), ...Object.values(r).filter(x => x.st && x.st !== 'c').map(x => `${idDe(x)}${x.st}${x.min}`).sort()]);

export function novoPlano(hoje, cfg = ajustesPadrao()) {
  return { t: 1, cfg, rev: hoje, base: base(cfg, {}), f: 0, s: fechar(gerar(cfg, hoje)), r: {} };
}

// Todas as sessões, com o registro de cada uma. Registro de uma sessão que saiu do plano continua valendo.
export function sessoes(p) {
  const m = new Map(abrir(p).map(s => [idDe(s), s]));
  for (const x of Object.values(p.r)) if (x.st && !m.has(idDe(x))) m.set(idDe(x), { d: x.d, u: x.u, k: x.k, h: x.h });
  return [...m].filter(([, s]) => ASSUNTO.has(s.u)).map(([id, s]) => ({ ...s, id, a: ASSUNTO.get(s.u), r: p.r[id]?.st ? p.r[id] : null, pratica: p.r[id]?.pq ? p.r[id] : null })).sort((x, y) => x.d < y.d ? -1 : x.d > y.d ? 1 : 0);
}
export const pendentes = (ss, hoje) => ss.filter(s => s.a.classe !== 'receita' && (s.r ? s.r.st !== 'c' : s.d < hoje));

// Plano guardado por uma versão anterior. O da época da Receita perde as sessões dela que não foram registradas.
function migrar(p) {
  if (p.cfg.enap && p.cfg.sem && p.cfg.reforco) return p;
  const { receita, ...cfg } = { ...ajustesPadrao(), ...p.cfg }, existe = m => MATERIAS.includes(m);
  const s = p.s.filter(([d, u, k]) => p.r[idDe({ d, u, k })]?.st || (ASSUNTO.has(u) && ASSUNTO.get(u).classe !== 'receita'));
  return { ...p, s, cfg: { ...cfg, sem: cfg.sem.filter(existe), reforco: cfg.reforco.filter(existe) } };
}

// Refaz do dia seguinte em diante. Quando os ajustes mudam ou o dia virou, refaz também o que falta de hoje.
export function atualizar(p, hoje, criticas, agora) {
  p = migrar(p);
  const b = base(p.cfg, p.r), virou = hoje > p.rev, ss = sessoes(p);
  const f = ss.filter(s => s.d < hoje && !s.r).length, perdeu = f !== p.f;
  if (b === p.base && !perdeu) return virou ? { ...p, rev: hoje } : p;
  const ajuste = JSON.stringify(JSON.parse(b).slice(0, 7)) !== JSON.stringify(JSON.parse(p.base).slice(0, 7));
  const comHoje = ajuste || perdeu, desde = comHoje ? hoje : somar(hoje, 1);
  const antes = ss.filter(s => s.d < desde || s.r).map(s => ({ ...s, aberta: !s.r && s.d === hoje }));
  const novas = gerar(p.cfg, desde, antes, p.r, criticas);
  return { ...p, t: agora, rev: hoje, base: b, f, s: fechar([...antes, ...novas]) };
}

export function registrar(p, s, dados, agora) {
  const id = idDe(s), velho = p.r[id];
  const r = { d: s.d, u: s.u, k: s.k, h: s.h, st: null, min: 0, q: 0, a: 0, obs: '', ...velho, ...dados, t: agora };
  // Sem tempo anotado, vale o que o passeio mediu; se não houve passeio, o planejado. A teoria é lida fora do app: vale o planejado.
  const medido = s.k !== 't' && r.pq ? r.seg / 60 : null;
  if (dados.st && dados.min == null) r.min = dados.st === 'n' ? 0 : medido ?? s.h * (dados.st === 'c' ? 60 : 30);
  r.min = Math.min(600, Math.max(0, Math.round(r.min) || 0));
  r.q = Math.min(500, Math.max(0, Math.round(r.q) || 0));
  r.a = Math.min(r.q, Math.max(0, Math.round(r.a) || 0));
  r.obs = String(r.obs).slice(0, 300);
  return { ...p, r: { ...p.r, [id]: r } };
}

// Passeio aberto a partir de uma sessão. Cada resposta ('a', 'e' ou 'b') e o tempo na tela entram sozinhos no registro.
// pq, pa, pe e seg ficam separados de q e a, que são as questões de fora do app: o painel já conta as do passeio pelas respostas.
// Chegar à meta conclui questões e revisão. Teoria não, porque o app não sabe se ela foi estudada.
export function praticar(p, s, { r: res, seg = 0 }, agora) {
  const v = p.r[idDe(s)] ?? {}, conta = (k, sim) => (v[k] ?? 0) + (sim ? 1 : 0);
  const dados = { pq: conta('pq', res), pa: conta('pa', res === 'a'), pe: conta('pe', res === 'e'), seg: (v.seg ?? 0) + Math.max(0, seg) };
  if (s.k !== 't' && dados.pq) {
    dados.st = v.st === 'c' || dados.pq >= meta(s) ? 'c' : 'p';
    // Soma só o tempo novo, para não apagar o que foi anotado à mão.
    dados.min = Math.round(dados.seg / 60) + (v.st ? v.min - Math.round((v.pq ? v.seg : 0) / 60) : 0);
  }
  return registrar(p, s, dados, agora);
}
export const faltamNaMeta = (s, r) => Math.max(0, Math.ceil(meta(s)) - (r?.pq ?? 0));

// Dois aparelhos: vale o cronograma mais recente, e os registros se somam.
export function juntarPlanos(a, b) {
  if (!a || !b) return a ?? b ?? null;
  const novo = b.t > a.t || (b.t === a.t && b.rev < a.rev) ? b : a, r = { ...a.r };
  for (const [id, x] of Object.entries(b.r)) if (!r[id] || x.t > r[id].t) r[id] = x;
  return { ...novo, r };
}

// ---------- painel ----------
const soma = (xs, f) => xs.reduce((s, x) => s + f(x), 0);
// c: 'enap', 'anpd' ou null para os dois. respostas: [{ c, d: matéria no banco, r }].
export function painel(p, hoje, c, respostas) {
  const todas = sessoes(p), v = s => c ? valeu(s.a, c) : 1, ss = todas.filter(s => v(s) > 0);
  const real = s => (s.r?.min ?? 0) / 60 * v(s);
  const vista = new Map(), falta = new Map();
  for (const s of todas) if (s.k === 't') {
    vista.set(s.u, (vista.get(s.u) ?? 0) + vistas(s, s.r));
    if (!s.r && s.d >= hoje) falta.set(s.u, (falta.get(s.u) ?? 0) + s.h);
  }
  const avanco = u => { const f = vista.get(u) ?? 0; return f ? f / (f + (falta.get(u) ?? 0)) : 0; };
  const pct = itens => itens.length ? 100 * soma(itens, i => soma(i.assuntos, avanco) / i.assuntos.length) / itens.length : 0;
  const folhas = ITENS.filter(i => i.folha && i.assuntos.some(u => estuda(p.cfg, ASSUNTO.get(u).d))), daClasse = f => folhas.filter(i => f(classeDoItem(i)));
  const comum = k => k === 'integral' || k === 'parcial';

  const M = new Map();
  const linha = d => M.get(d) ?? M.set(d, { nome: d, a: 0, e: 0, prevista: 0, real: 0, n: 0, feito: 0 }).get(d);
  for (const a of ASSUNTOS) if (estuda(p.cfg, a.d) && (!c || valeu(a, c))) { const l = linha(a.d), w = Math.max(1, a.itens); l.n += w; l.feito += w * avanco(a.id); }
  for (const s of ss) { const l = linha(s.a.d); l.prevista += s.h * v(s); l.real += real(s); if (s.r?.q) { l.a += s.r.a; l.e += s.r.q - s.r.a; } }
  for (const x of respostas) if ((!c || x.c === c) && x.r !== 'b') linha(materia(x.d))[x.r]++;
  const materias = [...M.values()].map(l => { const q = l.a + l.e; return { ...l, q, acerto: q ? Math.round(100 * l.a / q) : null, pct: l.n ? 100 * l.feito / l.n : 0 }; });
  const q = soma(materias, l => l.q), a = soma(materias, l => l.a);

  const semanas = new Map();
  for (const s of ss) { const k = segunda(s.d), x = semanas.get(k) ?? semanas.set(k, { d: k, prevista: 0, real: 0 }).get(k); x.prevista += s.h * v(s); x.real += real(s); }
  const pend = pendentes(ss, hoje).map(s => ({ ...s, volta: s.d <= hoje ? todas.find(x => x.d >= hoje && !x.r && x.u === s.u && x.id !== s.id)?.d : undefined }));
  const marcados = new Set(todas.filter(s => s.k === 't' && (vistas(s, s.r) || (!s.r && s.d >= hoje))).map(s => s.u));
  return {
    ate: soma(ss.filter(s => s.d <= hoje), s => s.h * v(s)), prevista: soma(ss, s => s.h * v(s)), real: soma(ss, real),
    enap: pct(folhas.filter(i => i.c === 'enap')), anpd: pct(folhas.filter(i => i.c === 'anpd')),
    comuns: pct(daClasse(comum)), exclusivos: pct(daClasse(k => !comum(k))),
    questoes: q, acerto: q ? Math.round(100 * a / q) : null, materias, semanas: [...semanas.values()].sort((x, y) => x.d < y.d ? -1 : 1),
    criticos: materias.filter(l => l.q >= 5 && l.acerto < 60).sort((x, y) => x.acerto - y.acerto),
    semEspaco: ASSUNTOS.filter(x => estuda(p.cfg, x.d) && (!c || valeu(x, c)) && !marcados.has(x.id)),
    revisoes: ss.filter(s => s.k !== 't' && !s.r && s.d >= hoje).slice(0, 5), pendentes: pend,
  };
}

export function criticasDe(respostas, p) {
  const m = {};
  const add = (d, a, e) => { const x = m[d] ??= [0, 0]; x[0] += a; x[1] += e; };
  for (const x of respostas) if (x.r !== 'b') add(materia(x.d), x.r === 'a' ? 1 : 0, x.r === 'e' ? 1 : 0);
  for (const r of Object.values(p?.r ?? {})) if (r.st && r.q) add(ASSUNTO.get(r.u)?.d, r.a, r.q - r.a);
  return new Set(Object.entries(m).filter(([, [a, e]]) => a + e >= 5 && a / (a + e) < 0.6).map(([d]) => d));
}
