import { BANK, PROVAS } from './questoes.js';
import { mostrar, buscarPistache } from './nocciola.js';
import * as N from './nucleo.js';
import * as nuvem from './nuvem.js';
import * as P from './plano.js';
import * as TP from './telas-plano.js';
import { ASSUNTO, materia, valeu } from './matriz.js';
import { EDITAL } from './edital.js';
import * as F from './tela-de-fora.js';
import * as D from './datas.js';
import * as X from './pistache.js';

const CHAVE = 'passeio-v1', BLOCO = 5;
const $ = (q, e = document) => e.querySelector(q);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const plu = (n, a, b) => `${n} ${n === 1 ? a : b}`;
const novoId = () => crypto.randomUUID();
const PRIVADAS = 'passeio-privadas-v1';
let TODAS, QUESTAO, CONCURSO;
// As questões da conta vêm primeiro. O texto delas é escapado porque não passa pelo repositório.
function usarPrivadas(qs) {
  const limpas = qs.map(q => ({ ...q, ...Object.fromEntries(['disciplina', 'enunciado', 'explicacao', 'fonte', 'texto'].map(k => [k, esc(q[k] ?? '')])), alternativas: q.alternativas?.map(esc) }));
  const tudo = Object.fromEntries(Object.entries(BANK).map(([c, b]) => [c, [...limpas.filter(q => q.c === c), ...b]]));
  TODAS = N.bancos(tudo);
  QUESTAO = new Map(Object.values(tudo).flat().map(q => [q.id, q]));
  CONCURSO = new Map(Object.entries(TODAS).flatMap(([c, qs]) => qs.map(q => [q.id, c])));
}
usarPrivadas([]);
// Trecho entre ``` é tabela ou código e mantém o alinhamento.
const enunciado = q => N.separarComando(q.enunciado).item.replace(/\n?```\n([\s\S]*?)\n```\n?/g, '<pre tabindex="0">$1</pre>');
const comando = q => { const { comando: c } = N.separarComando(q.enunciado); return c ? `<p class="comando">${c}</p>` : ''; };
const apoio = q => q.texto ? `<details class="apoio"><summary>Ler o texto de apoio</summary><div>${q.texto}</div></details>` : '';

let E = N.estadoInicial();
const tela = { v: 'home', rascunho: '', disc: '', fim: null, conta: null, aviso: '', erro: '', carga: '', plano: TP.estadoTela(), fora: 'foraInicio', pequena: false, inteiro: false };
// Na tela de fora, o passeio curto tem estado próprio. As respostas, os petiscos e a revisão são os mesmos.
const fora = () => tela.pequena && !tela.inteiro;
const vista = () => fora() ? tela.fora : tela.v;
const emCurso = () => fora() ? E.curto : E.passeio;

// ---------- guardar ----------
function carregar() {
  try { usarPrivadas(JSON.parse(localStorage.getItem(PRIVADAS)) ?? []); } catch { /* cópia ilegível: a conta manda outra */ }
  try {
    const o = JSON.parse(localStorage.getItem(CHAVE));
    if (!o) return;
    const base = N.estadoInicial();
    E = { ...base, ...o, ajustes: { ...base.ajustes, ...o.ajustes } };
    for (const k of ['passeio', 'curto']) if (E[k] && !E[k].qs.every(id => QUESTAO.has(id))) E[k] = null;
  } catch { /* sem armazenamento: segue só na memória */ }
}
function guardar() {
  try { localStorage.setItem(CHAVE, JSON.stringify(E)); tela.erro = ''; }
  catch { tela.erro = 'Este navegador não está guardando o progresso.'; }
}
// ---------- cronograma ----------
const hoje = () => P.diaLocal(Date.now());
const respondidas = () => E.respostas.flatMap(x => { const q = QUESTAO.get(x.q); return q && CONCURSO.has(x.q) ? [{ c: CONCURSO.get(x.q), d: q.disciplina, r: x.r }] : []; });
function emDia() {
  E.plano ??= P.novoPlano(hoje());
  const novo = P.atualizar(E.plano, hoje(), P.criticasDe(respondidas(), E.plano), Date.now());
  if (novo !== E.plano) { E.plano = novo; guardar(); }
}
// Questão nova do passeio só vem de matéria que está no estudo. O que já foi respondido continua voltando para revisão.
function bancoDoPasseio() {
  const cfg = { ...P.ajustesPadrao(), ...E.plano?.cfg }, h = N.historico(E.respostas);
  const qs = banco().filter(q => h.has(q.id) || P.estuda(cfg, materia(q.disciplina)));
  return qs.length ? qs : banco();
}
const doBanco = s => ['enap', 'anpd'].filter(c => valeu(s.a, c)).sort((a, b) => valeu(s.a, b) - valeu(s.a, a))
  .map(c => [c, TODAS[c].filter(q => materia(q.disciplina) === s.a.d)]).find(x => x[1].length);
const ctxPlano = () => ({ hoje: hoje(), estado: tela.plano, esc, respostas: respondidas(), questoes: paraPraticar, emCurso: E.passeio?.s && P.idDe(E.passeio.s) });
// O passeio aberto do plano tem o tamanho do que falta para a meta. Meta cumprida: vale a energia escolhida.
const paraPraticar = s => Math.min(P.faltamNaMeta(s, s.pratica) || N.TAMANHOS[aj().en][1], doBanco(s)?.[1].length ?? 0);
// Tempo na tela de questão, somado à sessão do plano. Pausa, parada e app escondido não contam; cada toque soma no máximo cinco minutos.
const TETO = 300;
let marco = null;
function cronometrar() {
  const agora = Date.now(), s = E.passeio?.s;
  const contou = !!(s && marco);
  if (contou) E.plano = P.praticar(E.plano, s, { seg: Math.min(TETO, (agora - marco) / 1000) }, agora);
  marco = s && vista() === 'questao' && !document.hidden ? agora : null;
  return contou;
}
function ajustar(o) { E.ajustes = { ...E.ajustes, ...o, t: Date.now() }; }

// ---------- datas importantes ----------
const datas = () => D.datas(E.plano?.cfg);
const acoesDaData = x => `<div class="row"><a class="botao" href="${x.site}" target="_blank" rel="noopener">Abrir o site</a>${x.fazer ? `<button data-feito="${x.id}">${x.fazer}</button>` : ''}</div>`;
// Na tela inicial entra um prazo por vez, o mais próximo. Os outros ficam na lista.
function avisoDaVez() {
  const xs = datas(), A = D.abertas(xs, hoje(), E.avisos), x = A[0], p = D.proxima(xs, hoje(), E.avisos);
  const ver = t => `<button class="link" data-go="datas">${t}</button>`;
  if (!x) return p ? ver(`Próxima data: ${p.titulo}, ${D.falta({ ate: p.inicio ?? (p.fazer ? p.de : p.ate) }, hoje())}`) : '';
  return `<section class="aviso" aria-label="Data importante"><div class="topo"><p><b>${x.titulo}</b><br>${x.quando}, ${D.falta(x, hoje())}.</p>${ver(A.length > 1 ? `Mais ${A.length - 1}` : 'Todas')}</div>${acoesDaData(x)}</section>`;
}
// Na tela de fora só cabe uma linha, então ela avisa na última semana.
function falaUrgente() {
  const x = D.abertas(datas(), hoje(), E.avisos)[0];
  return x && !x.inicio && P.entre(hoje(), x.ate) <= 7 ? `${x.titulo}, ${D.falta(x, hoje())}` : '';
}

// ---------- visita rara, em pistache.js ----------
const FICA = 7000, SAI = 450;
let dupla = null, pedido = 0, relogio, saudada = '';
const quieta = () => aj().calm || matchMedia('(prefers-reduced-motion: reduce)').matches;
const espera = ms => new Promise(ok => setTimeout(ok, ms));
async function convidar(momento) {
  const onde = vista();
  if (dupla || !X.podeAparecer(onde)) return;
  const cena = X.escolher(momento, { estado: E.pistache, agora: Date.now(), hoje: hoje(), provas: { ...P.ajustesPadrao(), ...E.plano?.cfg } });
  if (!cena) return;
  const meu = ++pedido;
  let src;
  try { [src] = await Promise.all([buscarPistache(X.CENAS[cena].pistache), momento.tipo !== 'segredo' && !quieta() && espera(700)]); } catch { return; }
  if (dupla || meu !== pedido || vista() !== onde) return;
  dupla = { cena, src, vista: onde, saindo: false };
  E.pistache = X.registrar(E.pistache, cena, Date.now());
  if (momento.tipo === 'inicio') saudada = hoje();
  guardar();
  pintar();
  // Com menos movimento, ela fica parada até a tela mudar.
  if (!quieta()) relogio = setTimeout(() => { dupla.saindo = true; pintar(); relogio = setTimeout(() => { dupla = null; pintar(); }, SAI); }, FICA);
}
// Na véspera e no dia da prova, uma vez a cada abertura do app.
function saudar() { if (saudada !== hoje() && ['home', 'foraInicio'].includes(vista())) convidar({ tipo: 'inicio' }); }

// O segredo: sete toques seguidos no pingente. Na tela de fora o palco fica atrás do resto, por isso vale a posição do toque.
let toques = 0, ultimoToque = 0;
document.addEventListener('click', ev => {
  if (!X.podeAparecer(vista()) || ev.target.closest('button, a, input, label, summary') || !(fora() || ev.target.closest('.palco'))) return;
  const r = $('.pingente').getBoundingClientRect();
  if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) return;
  toques = ev.timeStamp - ultimoToque < 1500 ? toques + 1 : 1;
  ultimoToque = ev.timeStamp;
  if (toques >= 7) { toques = 0; convidar({ tipo: 'segredo' }); }
});

let rodando = false, denovo = false;
async function sincronizar() {
  if (!nuvem.ligada || !tela.conta) return false;
  if (rodando) { denovo = true; return false; }
  rodando = true;
  let ok = false;
  try {
    await nuvem.sincronizar(() => E, e => { E = e; guardar(); });
    const qs = await nuvem.questoesPrivadas();
    if (qs && tela.conta) {
      usarPrivadas(qs);
      try { localStorage.setItem(PRIVADAS, JSON.stringify(qs)); } catch { /* sem espaço: ficam só na memória */ }
      if (E.curto && !E.curto.qs.every(id => QUESTAO.has(id))) { E.curto = null; if (tela.fora === 'foraQuestao') { tela.fora = 'foraInicio'; if (fora()) desenhar(); } }
      if (E.passeio && !E.passeio.qs.every(id => QUESTAO.has(id))) { E.passeio = null; if (['questao', 'parada', 'nota', 'pausa'].includes(tela.v)) { tela.v = 'home'; desenhar(); } }
    }
    tela.aviso = 'Progresso salvo na conta.';
    ok = true;
  } catch { tela.aviso = 'Sem conexão com a conta. O progresso está salvo aqui e será enviado depois.'; }
  rodando = false;
  if (['home', 'datas', 'caderno', 'casa', 'plano', 'foraInicio'].includes(vista()) && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) desenhar();
  if (denovo) { denovo = false; return sincronizar(); }
  return ok;
}

// ---------- telas ----------
// Ajuste guardado quando o outro concurso ainda era a Receita.
const aj = () => TODAS[E.ajustes.c] ? E.ajustes : { ...E.ajustes, c: 'enap' }, banco = () => TODAS[aj().c];
const total = () => E.passeio.qs.length;
const botao = (k, v, t, n) => `<button data-set="${k}" data-val="${v}" aria-pressed="${aj()[k] == v}">${t}${n ? `<br><small style="color:inherit">${n}</small>` : ''}</button>`;
const concurso = () => `<div class="row" role="group" aria-label="Concurso">${botao('c', 'enap', 'ENAP')}${botao('c', 'anpd', 'ANPD')}</div>`;
const contagem = x => `${plu(x.a, 'acerto', 'acertos')}, ${plu(x.e, 'erro', 'erros')}${x.b ? `, ${x.b} em branco` : ''}`;
const ha = t => { const h = Math.floor((Date.now() - t) / 36e5); return h < 1 ? 'há menos de 1 h' : h < 24 ? `há ${h} h` : `há ${plu(Math.floor(h / 24), 'dia', 'dias')}`; };
const opcao = (q, i) => q.alternativas ? `${'ABCDE'[i]}, ${q.alternativas[i]}` : ['Certo', 'Errado'][i];
const resposta = q => opcao(q, q.gabarito);
// Questão para ler, sem responder. Fechada mostra um resumo; aberta, tudo. m: o que ela marcou no último erro, se foi guardado.
const paraLer = (q, chave, nota, m, certa = '') => `<details data-q="${chave}${q.id}"><summary><span class="soft">${q.disciplina}</span><span class="resumo">${enunciado(q).replace(/<pre[\s\S]*?<\/pre>/g, ' […] ')}</span>${certa}<span class="cnt">${nota}</span></summary>${apoio(q)}${comando(q)}<div class="inteiro">${enunciado(q)}</div>${q.alternativas ? `<ul class="alts">${q.alternativas.map((x, i) => `<li${i === q.gabarito ? ' class="right"' : i === m ? ' class="wrong"' : ''}><b>${'ABCDE'[i]}</b><span>${x}</span></li>`).join('')}</ul>` : ''}<div class="fb">${m != null ? `<p class="marcou"><b>No último erro, você marcou:</b> ${opcao(q, m)}</p>` : ''}<b>Resposta certa: ${resposta(q)}</b><p>${q.explicacao}</p><small style="color:inherit">${q.fonte}</small></div></details>`;
const CALENDARIO = '<svg viewBox="0 0 64 64" aria-hidden="true"><g transform="rotate(-4 32 32)"><rect x="5" y="12" width="54" height="48" rx="9" class="base"/><rect x="5" y="9" width="54" height="47" rx="9" class="capa"/><path d="M9 23h46v23a7 7 0 0 1-7 7H16a7 7 0 0 1-7-7z" class="folha-c"/><path d="M15 28h7v6h-7zM25 28h7v6h-7zM35 28h7v6h-7zM45 28h6v6h-6zM15 37h7v6h-7zM45 37h6v6h-6zM15 46h7v4h-7zM25 46h7v4h-7z" class="dias"/><path d="M26 39l6 6 11-13" class="visto"/><path d="M18 5v10M46 5v10" class="argola"/></g></svg>';
const REFAZ = 20, MOSTRA = 5;
const errosAgora = () => N.errosPorPeriodo(N.erros(banco(), E.respostas), tela.periodo, Date.now());
function meusErros() {
  const { i, grupos, lista } = errosAgora(), n = lista.length, ver = tela.todosErros ? lista : lista.slice(0, MOSTRA);
  if (!n) return '<section class="sessao"><h3>Meus erros</h3><p>Nenhum erro esperando por você.</p></section>';
  const antigos = grupos[3].length > grupos[2].length;
  return `<section class="erros"><div class="cabeca"><div class="calendario">${CALENDARIO}<b aria-hidden="true">${n}</b></div><div><h3>Meus erros</h3><p class="soft">${plu(n, 'erro', 'erros')} em ${['24&nbsp;h', '7&nbsp;dias', '30&nbsp;dias', 'todo o caderno'][i]}</p></div></div>
<div class="periodos" role="group" aria-label="Quando errei">${N.PERIODOS.slice(0, 3).map(([nome], k) => `${k ? `<i class="${k <= i ? 'on' : ''}"></i>` : ''}<button data-periodo="${k}" aria-pressed="${k === i}" ${grupos[k].length ? '' : 'disabled'}>${nome}${grupos[k].length ? ` <b>${grupos[k].length}</b>` : ''}</button>`).join('')}</div>
<button class="go" data-do="refazer">${n === 1 ? 'Refazer a que errei' : n <= REFAZ ? `Refazer as ${n} que errei` : `Refazer ${REFAZ} das ${n}`}</button>
${antigos ? `<button class="link" data-periodo="3" aria-pressed="${i === 3}">${i === 3 ? 'Mostrando todos os erros' : `Ver todos os ${grupos[3].length} erros`}</button>` : ''}</section>
<div><h3>Ver sem responder</h3><p class="soft">Toque na questão para ler tudo e a explicação.</p></div>
<div class="qs">${ver.map(({ q, t, m }) => paraLer(q, 'e-', `Errou ${ha(t)}`, m, `${m != null ? `<span class="certa marcou"><b>Você marcou:</b> ${opcao(q, m)}</span>` : ''}<span class="certa"><b>Certa:</b> ${resposta(q)}</span>`)).join('')}</div>
${n > ver.length ? `<button data-do="maisErros">Mostrar mais ${n - ver.length}</button>` : ''}
<small>Quando você acerta, a questão sai desta lista e continua em Questões respondidas.</small>`;
}
const doPasseio = () => E.respostas.filter(x => x.p === E.passeio?.inicio);
const barra = (p, max = 100) => `<div><i style="width:${p / max * 100}%"></i></div>`;

const FALA_MIMO = { bandana: 'Olha a minha bandana!', oculos: 'Agora leio até a letra miúda.', laco: 'Fiquei chique de laço?', bola: 'Minha bolinha! Joga para mim?' };
const TELAS = {
  home() {
    const p = E.passeio, dias = N.semana(E.respostas, Date.now()), k = dias.filter(Boolean).length;
    const rev = N.vencidas(banco(), E.respostas, Date.now()), notas = E.notas.filter(n => !n.fora);
    return ['idle', 'Oi. Uma volta curta já conta.', `${avisoDaVez()}<h1>Vamos dar uma volta?</h1>
${p ? `<button class="go" data-do="voltar">Continuar: ${p.i + 1} de ${total()}</button><p class="soft">Ou comece outro. Os petiscos já ganhos ficam com você.</p>` : ''}
${concurso()}
<div><p style="font-weight:600;margin-bottom:8px">Quanta energia você tem agora?</p><div class="row en">${N.TAMANHOS.map((e, i) => botao('en', i, e[0], `${e[1]} questões`)).join('')}</div></div>
<button ${p ? '' : 'class="go"'} data-do="comecar">${p ? 'Começar outro' : 'Começar'}</button>
${rev ? `<p class="soft">${plu(rev, 'questão pronta', 'questões prontas')} para rever. A Nocciola mistura algumas no passeio.</p>` : ''}
<div class="week" role="img" aria-label="Dias com passeio nesta semana: ${k}">${['S', 'T', 'Q', 'Q', 'S', 'S', 'D'].map((d, i) => `<div class="${dias[i] ? 'on' : ''}">${d}</div>`).join('')}</div>
<p class="soft">${k ? `${plu(k, 'dia', 'dias')} com passeio nesta semana. ` : ''}Dia sem passeio não tira nada.</p>
${notas.length ? `<details><summary>Coisas que guardei para você (${notas.length})</summary><ul>${notas.map(n => `<li>${esc(n.texto)}</li>`).join('')}</ul><button data-do="limpar">Limpar lista</button></details>` : ''}`];
  },

  datas() {
    const xs = datas(), de = s => xs.filter(x => s.includes(D.situacao(x, hoje(), E.avisos)));
    const vivas = [...D.abertas(xs, hoje(), E.avisos), ...de(['futura'])], velhas = de(['feita', 'passou']);
    return ['think', 'Eu farejo os prazos.', `<h2>Datas importantes</h2>
<p>O app avisa na tela inicial. Para o celular avisar com o app fechado, ponha as datas na agenda: o lembrete toca às 9h nos dias finais de cada prazo.</p>
${vivas.some(x => D.lembrete(x, hoje())) ? `<button class="go" data-do="agenda">Pôr todas na agenda</button><small>Baixa um arquivo. Abra-o e escolha a agenda do celular. Se não abrir, use o link de cada data, abaixo.</small>${tela.agenda ? '<p role="status">Arquivo baixado. Falta abrir e salvar na agenda.</p>' : ''}` : ''}
${vivas.map(x => { const l = D.linkDaAgenda(x, hoje()), aberta = D.situacao(x, hoje(), E.avisos) === 'aberta'; return `<article class="sessao"><h3>${x.titulo}</h3><p><b>${x.quando}</b>, ${D.falta(x, hoje())}.${!aberta && x.fazer && !x.inicio && !x.depois ? ` Abre em ${x.de.slice(8)}/${x.de.slice(5, 7)}.` : ''}</p><p class="soft">${x.texto}</p>${aberta ? acoesDaData(x) : ''}${l ? `<a class="botao link" href="${esc(l)}" target="_blank" rel="noopener">Pôr no Google Agenda</a>` : ''}</article>`; }).join('') || '<p>Nenhuma data pela frente.</p>'}
${velhas.length ? `<details><summary>Resolvidas e passadas (${velhas.length})</summary>${velhas.map(x => `<div class="item"><p><b>${x.titulo}</b>, ${D.feita(x, E.avisos) ? 'feito' : 'já passou'}.</p>${D.feita(x, E.avisos) ? `<button class="link" data-feito="${x.id}">Desfazer</button>` : ''}</div>`).join('')}</details>` : ''}
<small>Os editais chamam estas datas de prováveis. Confira no site da banca antes de cada prazo.</small>`];
  },

  questao() {
    const p = E.passeio, b = QUESTAO.get(p.qs[p.i]), ce = p.c === 'anpd', d = p.pick != null, r = d && N.resultado(b, p.pick), ok = r === 'a';
    const o = ce ? ['Certo', 'Errado'] : b.alternativas, b0 = p.i - p.i % BLOCO, ult = p.i + 1 >= total();
    return [ok ? 'happy' : r === 'e' ? 'ops' : 'think', '', `
<div class="trail" role="img" aria-label="Questão ${p.i + 1} de ${total()}">${Array.from({ length: Math.min(BLOCO, total() - b0) }, (_, i) => `<i class="${b0 + i < p.i + (d ? 1 : 0) ? 'on' : ''}"></i>`).join('')}<small>${p.i + 1} de ${total()}</small></div>
<div><p class="soft">${b.disciplina}</p>${apoio(b)}${comando(b)}<div class="enunciado">${enunciado(b)}</div></div>
<div class="opt">${o.map((x, i) => `<button data-pick="${i}" ${d ? 'disabled' : ''} class="${d ? (i === b.gabarito ? 'right' : i === p.pick ? 'wrong' : '') : ''}">${ce ? x : `<b>${'ABCDE'[i]}</b><span>${x}</span>`}</button>`).join('')}${ce && !d ? '<button data-pick="-1" class="link">Deixar em branco</button>' : ''}</div>
${d ? `<div class="fb ${ok ? '' : 'n'}" role="status"><b>${ok ? 'Você acertou.' : r === 'b' ? `Em branco, sem desconto. O item está ${o[b.gabarito].toLowerCase()}.` : 'Ainda não.'}${ce && r !== 'b' ? (ok ? ' +1 ponto' : ' −1 ponto, como no Cebraspe') : ''}</b><p>${b.explicacao}</p><small style="color:inherit">${b.fonte}</small></div>
<button class="go" data-do="proxima">${ult ? 'Terminar o passeio' : (p.i + 1) % BLOCO ? 'Próxima' : 'Ir para a parada'}</button>` : ''}
<div class="row"><button data-do="anotar">Guardar um pensamento</button><button data-do="pausar">Pausa</button></div>`];
  },

  parada() {
    return ['happy', 'Parada. Água para nós duas.', `<h1>${E.passeio.i} de ${total()} feitas</h1>
<p style="font-size:19px">Você já ganhou <b>${plu(doPasseio().length, 'petisco', 'petiscos')}</b> neste passeio. Faltam ${total() - E.passeio.i} questões.</p>
<button class="go" data-do="voltar">Mais ${Math.min(BLOCO, total() - E.passeio.i)} questões</button><button data-do="terminar">Terminar aqui</button>
<p class="soft">Terminar aqui também conta como passeio.</p>`];
  },

  nota() {
    return ['birra', 'Xô, distração. Deixa comigo.', `<h2>O que apareceu na sua cabeça?</h2>
<textarea id="nota" rows="4" maxlength="500" aria-label="Pensamento para guardar" placeholder="Ex.: responder a mensagem da Carla">${esc(tela.rascunho)}</textarea>
<button class="go" data-do="guardarNota">Guardar e voltar à questão</button><button class="link" data-do="voltar">Voltar sem guardar</button>`];
  },

  pausa() {
    return ['sleep', 'Zzz… volto quando você voltar.', `<h2>Pausa. A questão espera por você.</h2><p>Beba água, alongue, olhe pela janela. Você volta exatamente de onde parou.</p>
<button class="go" data-do="voltar">Continuar de onde parei</button><button class="link" data-go="home">Encerrar por hoje</button>`];
  },

  fim() {
    const { c, n, a, e, s } = tela.fim, r = s && E.plano?.r[P.idDe(s)];
    return ['happy', 'Que passeio bom.', `<h1>Passeio completo</h1>
<p style="font-size:19px">Você ganhou <b>${plu(n, 'petisco', 'petiscos')}</b>, um por questão enfrentada, certa ou errada.</p>
<p>Acertos: <b>${a} de ${n}</b>${c === 'anpd' ? `. Saldo no estilo Cebraspe: <b>${a - e}</b>` : ''}</p>
${r?.pq ? `<section class="sessao" aria-label="Registro no plano"><p><b>Já anotei no plano</b></p><p>${ASSUNTO.get(s.u).d}, ${TP.praticado(s, r)}</p>
${r.st === 'c' ? `<p>${P.TIPOS[s.k]}: bloco concluído.</p>` : s.k === 't' ? `<p>Se você também estudou a teoria, feche o bloco.</p><button class="go" data-st="c" data-id="${P.idDe(s)}">Concluí a teoria</button>` : `<p>${P.faltamNaMeta(s, r) === 1 ? 'Falta 1' : `Faltam ${P.faltamNaMeta(s, r)}`} para a meta.</p>`}
<button data-go="plano">Voltar ao plano</button></section>` : ''}
<div class="row"><button data-go="home">Parar por hoje</button><button data-do="comecar">Mais uma volta</button></div>
<button class="link" data-go="caderno">Ver no caderno</button><button class="link" data-go="casa">Gastar petiscos na casinha</button>`];
  },

  caderno() {
    const D = N.porDisciplina(banco(), E.respostas), foco = D.find(d => d.s === 0);
    if (!D.length) return ['think', 'Está novinho. Vamos estrear?', `<h2>Caderno de respostas</h2>${concurso()}<p>Cada questão que você responder aparece aqui, com seus acertos e erros.</p><button class="go" data-go="home">Ir para o passeio</button>`];
    if (!D.some(d => d.nome === tela.disc)) tela.disc = '';
    const h = N.historico(E.respostas);
    const Q = banco().filter(q => h.has(q.id) && (!tela.disc || q.disciplina === tela.disc))
      .sort((x, y) => h.get(y.id).e - h.get(x.id).e || h.get(x.id).a - h.get(y.id).a);
    return ['think', foco ? `Farejei: ${foco.nome} pede mais treino.` : 'Anotei tudo aqui.', `<h2>Caderno de respostas</h2>${concurso()}
${meusErros()}
<h3>Por disciplina</h3>
${D.map(d => `<div class="bar ${d.s === 0 ? 'foco' : ''}"><b><span>${d.nome}</span><span class="st">${N.SITUACAO[d.s]}</span></b>${barra(d.p)}<small>${d.n ? `${d.p}% de acerto: ` : ''}${contagem(d)}</small></div>`).join('')}
<label style="font-weight:600">Questões respondidas<select id="disc" style="margin-top:8px"><option value="">Todas as disciplinas</option>${D.map(d => `<option ${d.nome === tela.disc ? 'selected' : ''}>${d.nome}</option>`).join('')}</select></label>
<div class="qs">${Q.map(q => paraLer(q, 'r-', contagem(h.get(q.id)), N.marcada(q, h.get(q.id)))).join('')}</div>
<small>A disciplina ganha avaliação a partir de 5 respostas: abaixo de 60% pede foco, de 60% a 79% está quase lá e de 80% em diante vai bem. Em branco não conta como erro.</small>`];
  },

  // ---------- tela de fora ----------
  foraInicio() {
    const p = E.curto;
    return ['idle', falaUrgente() || 'Só questões curtas aqui.', `<div class="miolo"><h1>Uma voltinha de 5?</h1>${concurso()}
${p ? `<button class="go" data-do="seguirCurto">Continuar: ${p.i + 1} de ${p.qs.length}</button><button data-do="curto">Começar outra</button>` : '<button class="go" data-do="curto">Começar</button>'}
<button class="link" data-do="inteiro">Abrir o app completo</button></div>`, 'f-lado'];
  },

  foraQuestao() {
    const p = E.curto, b = QUESTAO.get(p.qs[p.i]), ce = p.c === 'anpd', d = p.pick != null, r = d && N.resultado(b, p.pick);
    const pergunta = `${comando(b)}<div class="enunciado">${enunciado(b)}</div>`, onde = `${p.i + 1} de ${p.qs.length}`;
    if (!d) return ['think', `${onde} · ${b.disciplina}`, `<div class="miolo" tabindex="-1">${pergunta}${ce ? '' : `<div class="opt">${b.alternativas.map((x, i) => `<button data-pick="${i}"><b>${'ABCDE'[i]}</b><span>${x}</span></button>`).join('')}</div>`}</div>
${ce ? '<div class="pe ce"><button data-pick="0">Certo</button><button data-pick="1">Errado</button><button data-pick="-1" class="link">Deixar em branco</button></div>' : ''}`, ce ? 'f-pe' : 'f-opcoes'];
    const certa = ce ? `O item está ${['certo', 'errado'][b.gabarito]}.` : `Resposta: ${'ABCDE'[b.gabarito]}, ${b.alternativas[b.gabarito]}`;
    return [r === 'a' ? 'happy' : r === 'e' ? 'ops' : 'think', `${onde} · ${r === 'a' ? 'Boa! Mais um petisco.' : 'Petisco igual.'}`, `<div class="miolo" tabindex="-1"><div class="fb ${r === 'a' ? '' : 'n'}" role="status"><b>${r === 'a' ? 'Você acertou.' : r === 'b' ? 'Em branco, sem desconto.' : 'Ainda não.'} ${certa}</b><p>${b.explicacao}</p><small style="color:inherit">${b.fonte}</small></div><div class="soft">${pergunta}</div></div>
<div class="pe"><button class="link" data-do="pararCurto">Parar</button><button class="go" data-do="proximaCurto">${p.i + 1 < p.qs.length ? 'Próxima' : 'Terminar'}</button></div>`, 'f-pe f-res'];
  },

  foraFim() {
    const { n, a } = tela.fimCurto;
    return ['happy', 'Que voltinha boa.', `<div class="miolo"><h1>${plu(n, 'petisco', 'petiscos')} para nós</h1><p>${plu(a, 'acerto', 'acertos')} em ${n}. Já está tudo no caderno.</p><button class="go" data-do="curto">Mais 5</button></div>`, 'f-lado'];
  },

  mapa() {
    const en = aj().c === 'enap', lista = xs => xs.map(x => `<p class="item">${x}</p>`).join('');
    return ['idle', en ? 'Precisamos de 48 acertos em 80.' : 'Aqui o edital não conta quantos itens.', `<h2>O que cai na prova</h2>${concurso()}
<p>${en ? 'Exame Nacional da Advocacia Pública, banca Cebraspe.' : 'Especialista, Cargo 2 (Direito), banca Cebraspe.'}</p>
${en ? `${lista(['21/03/2027, à tarde, 4 horas.', '80 questões de cinco alternativas. Errar não desconta.', 'Habilita com 48 acertos. São 40 para quem se declara pessoa preta, parda, indígena, quilombola ou com deficiência.', 'Inscrição de 6 a 28/01. Pagamento de R$ 96 até 01/02.'])}<h3>Matérias</h3>${lista(EDITAL.enap.map(d => d.nome))}<small>O edital não diz quantas questões vêm de cada matéria. Confira datas e turno no site da banca.</small>`
      : `<h3>Parte específica, 70 itens</h3>${lista(['Direito Constitucional', 'Direito Administrativo', 'Proteção de Dados Pessoais', 'Crianças e Adolescentes no Ambiente Digital', 'Direito Digital'])}<h3>Parte básica, 50 itens</h3>${lista(['Proteção de Dados, Crianças no Ambiente Digital e Plataformas', 'Regulação e Agências Reguladoras', 'Direito Administrativo', 'Língua Portuguesa', 'Ética Pública'])}<small>Matérias do edital de 2026. Item errado desconta um ponto.</small>`}
<h3>${en ? 'Páginas oficiais' : 'Provas oficiais para treinar'}</h3>${PROVAS[aj().c].map(([n, u]) => `<p class="item"><a href="${u}" target="_blank" rel="noopener">${n}</a></p>`).join('')}<small>${en ? 'É a primeira edição do exame: ainda não há prova anterior.' : 'A ANPD ainda não tem prova anterior. Esta é a da Anatel de 2024, da mesma banca e com cargo de Direito.'}</small>`];
  },

  plano() {
    emDia();
    const f = { hoje: 'Um bloco de cada vez.', agenda: 'Olha o caminho até a prova.', painel: 'Farejei seus números.', matriz: 'O que serve para os dois eu marquei.' };
    return ['idle', f[tela.plano.aba], TP.tela(E.plano, ctxPlano())];
  },

  casa() {
    const tem = N.petiscos(E);
    return ['happy', FALA_MIMO[tela.mimo] ?? 'Fico bem de óculos?', `<h2>Casinha da Nocciola</h2><p>Troque petiscos por mimos. O que você ganha não se perde.</p>
<div class="shop">${N.LOJA.map(([k, n, p]) => { const meu = E.comprados.includes(k), usa = aj().on.includes(k); return `<button data-item="${k}" aria-pressed="${meu && usa}" ${!meu && tem < p ? 'disabled' : ''}>${n}<small style="color:inherit">${meu ? (usa ? 'Usando' : 'Guardado') : `${p} petiscos`}</small></button>`; }).join('')}</div>
<button data-do="calma" aria-pressed="${aj().calm}">Menos movimento na tela</button>
<h2>Conta</h2>${!nuvem.ligada ? '<p>O progresso fica salvo só neste navegador.</p>' : tela.conta ? `<p>${esc(tela.aviso || 'Conectando…')}</p><label class="arquivo">Carregar questões de um arquivo<input id="arquivo" type="file"></label>${tela.carga ? `<p role="status">${esc(tela.carga)}</p>` : ''}<button data-do="sair">Sair da conta</button>`
      : `<p>Entre para usar o mesmo progresso no celular e no computador.</p><form id="login"><label>E-mail<input name="email" type="email" autocomplete="username" required></label><label>Senha<input name="senha" type="password" autocomplete="current-password" required></label><button class="go">Entrar</button></form>${tela.aviso ? `<p role="alert">${esc(tela.aviso)}</p>` : ''}`}`];
  },
};

// Na tela de fora, a letra cresce até a questão ocupar o espaço. Só rola quando nem a menor cabe.
// No resultado, a explicação tem que caber; a questão repetida embaixo pode ficar para quem rolar.
function encaixar() {
  const m = fora() && !document.body.classList.contains('f-lado') && $('.miolo');
  if (!m) return;
  const fb = $('.fb', m), teto = fb ? 19 : 30;
  for (let px = teto; px >= 16; px--) {
    m.style.setProperty('--letra', `${px}px`);
    const alto = fb ? fb.offsetHeight + 20 : m.scrollHeight;
    if (alto <= m.clientHeight + 1 && m.scrollWidth <= m.clientWidth + 1) return;
  }
}

// A parte de cima da tela: a Nocciola, a fala e, raramente, a visita. Separada para não refazer o resto.
let cenario;
function pintar() {
  const { st, fala, on, classes } = cenario, duas = dupla && !dupla.saindo && X.CENAS[dupla.cena];
  document.body.className = `${classes}${dupla ? dupla.saindo ? ' despede' : ' dupla' : ''}`;
  $('#fala').textContent = duas ? duas.fala : fala;
  mostrar($('#nocciola'), duas ? duas.nocciola : st, on);
  const pis = $('#pistache');
  if (dupla) { pis.src = dupla.src; pis.alt = X.descricao(dupla.cena); } else { pis.removeAttribute('src'); pis.alt = ''; }
}

function desenhar(focar) {
  const [st, fala, html, arranjo = ''] = TELAS[vista()]();
  if (dupla && dupla.vista !== vista()) { clearTimeout(relogio); dupla = null; }
  document.documentElement.classList.toggle('fora', fora());
  const classes = `${aj().calm ? 'calm ' : ''}${fora() ? arranjo : tela.v === 'questao' ? 's' : tela.v === 'caderno' ? 'c' : tela.v === 'plano' ? 'pl' : ''}`;
  const n = N.petiscos(E), on = aj().on.filter(k => E.comprados.includes(k)), d = emCurso()?.pick != null;
  $('#treats').innerHTML = `${n}<em> ${n === 1 ? 'petisco' : 'petiscos'}</em>`;
  const dica = fala || (!d ? 'Uma de cada vez. Estou aqui.' : st === 'happy' ? 'Boa! Petisco para nós duas.' : st === 'ops' ? 'Opa! Agora a gente sabe. Petisco igual.' : 'Tudo bem pular. Petisco igual.');
  cenario = { st, fala: dica, on, classes };
  pintar();
  // Sincronizar redesenha a tela: a questão que ela está lendo continua aberta.
  const lendo = focar ? [] : [...document.querySelectorAll('details[data-q][open]')].map(x => x.dataset.q);
  $('#app').innerHTML = `${tela.erro ? `<p role="alert" class="fb n">${tela.erro}</p>` : ''}${html}`;
  document.querySelectorAll('nav [data-go]').forEach(b => b.setAttribute('aria-pressed', b.dataset.go === tela.v));
  for (const k of lendo) { const x = $(`[data-q="${CSS.escape(k)}"]`); if (x) x.open = true; }
  encaixar();
  if (!focar) return;
  if (fora()) return $('.miolo').focus({ preventScroll: true });
  const respondeu = tela.v === 'questao' && d;
  const alvo = tela.v === 'nota' ? $('#nota') : respondeu ? $('.panel > .go') : $('.panel h1,.panel h2');
  if (alvo) { if (/^H/.test(alvo.tagName)) alvo.tabIndex = -1; alvo.focus({ preventScroll: true }); }
  if (respondeu) $('.fb').scrollIntoView({ block: 'nearest' }); else scrollTo(0, 0);
}

// ---------- ações ----------
// s: sessão do plano que este passeio cumpre, se houver.
function abrir(qs, s) {
  E.passeio = { c: aj().c, qs, i: 0, pick: null, inicio: novoId(), ...s && { s: { d: s.d, u: s.u, k: s.k, h: s.h } } };
  tela.v = 'questao';
}
const ACOES = {
  comecar() { abrir(N.montarPasseio(bancoDoPasseio(), E.respostas, N.TAMANHOS[aj().en][1], Date.now())); },
  refazer() { const { lista } = errosAgora(); if (lista.length) abrir(lista.slice(0, REFAZ).map(x => x.q.id)); },
  maisErros() { tela.todosErros = true; },
  proxima() {
    const p = E.passeio;
    if (p.i + 1 >= total()) return ACOES.terminar();
    p.pick = null; p.i++;
    tela.v = p.i % BLOCO ? 'questao' : 'parada';
    if (tela.v === 'parada') sincronizar();
  },
  terminar() {
    const r = doPasseio(), n = k => r.filter(x => x.r === k).length;
    tela.fim = { c: E.passeio.c, n: r.length, a: n('a'), e: n('e'), s: E.passeio.s };
    if (r.length) { E.pistache = X.contarPasseio(E.pistache); tela.momento = { tipo: 'fim', tamanho: total(), ...tela.fim }; }
    E.passeio = null; tela.v = 'fim';
    sincronizar();
  },
  curto() {
    const n = b => b.filter(F.cabeNaTelaDeFora), estudo = n(bancoDoPasseio());
    E.curto = { c: aj().c, qs: N.montarPasseio(estudo.length ? estudo : n(banco()), E.respostas, BLOCO, Date.now()), i: 0, pick: null, inicio: novoId() };
    tela.fora = 'foraQuestao';
  },
  seguirCurto() { tela.fora = 'foraQuestao'; },
  proximaCurto() {
    const p = E.curto;
    if (p.i + 1 >= p.qs.length) return ACOES.pararCurto();
    p.pick = null; p.i++;
  },
  pararCurto() {
    const r = E.respostas.filter(x => x.p === E.curto.inicio);
    tela.fimCurto = { n: r.length, a: r.filter(x => x.r === 'a').length };
    if (r.length) { E.pistache = X.contarPasseio(E.pistache); tela.momento = { tipo: 'fim', tamanho: E.curto.qs.length, ...tela.fimCurto }; }
    E.curto = null; tela.fora = 'foraFim';
    sincronizar();
  },
  inteiro() { tela.inteiro = true; },
  voltar() { tela.v = 'questao'; },
  anotar() { tela.v = 'nota'; },
  pausar() { tela.v = 'pausa'; tela.momento = { tipo: 'pausa' }; sincronizar(); },
  guardarNota() {
    const texto = tela.rascunho.trim();
    if (texto) E.notas.push({ id: novoId(), texto, t: Date.now() });
    tela.rascunho = ''; tela.v = 'questao';
  },
  limpar() { E.notas = E.notas.map(n => ({ id: n.id, t: n.t, texto: '', fora: true })); sincronizar(); },
  agenda() {
    const a = document.createElement('a'), url = URL.createObjectURL(new Blob([D.arquivoDaAgenda(datas(), hoje(), E.avisos)], { type: 'text/calendar' }));
    a.href = url; a.download = 'datas-da-nocciola.ics'; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 60e3);
    tela.agenda = true;
  },
  calma() { ajustar({ calm: !aj().calm }); },
  async sair() {
    if (!await sincronizar()) { tela.aviso = 'Não deu para enviar tudo ainda. Tente sair quando a conexão voltar.'; return; }
    try { await nuvem.sair(); } catch { tela.aviso = 'Não deu para sair agora. Tente de novo.'; return; }
    E = N.estadoInicial(); tela.conta = null; tela.aviso = ''; tela.carga = '';
    localStorage.removeItem(PRIVADAS); usarPrivadas([]);
  },
};

document.addEventListener('click', async ev => {
  const b = ev.target.closest('button');
  if (!b || b.disabled) return;
  const d = b.dataset;
  if (b.type === 'submit' && b.form) return;
  cronometrar();
  if (d.go) { if (d.go === 'casa' && tela.v !== 'casa') tela.momento = { tipo: 'casa' }; tela.v = d.go; tela.mimo = ''; tela.todosErros = false; }
  else if (d.plano) { tela.plano = { ...tela.plano, [d.plano]: d.val, ...d.plano === 'mc' ? { classe: '', mat: '' } : {} }; }
  else if (d.periodo) { tela.periodo = +d.periodo; tela.todosErros = false; }
  else if (d.semana != null) tela.plano.sem = +d.semana && tela.plano.sem + +d.semana;
  else if (d.st) {
    const s = P.sessoes(E.plano).find(x => x.id === d.id) ?? tela.fim.s;
    E.plano = P.registrar(E.plano, s, { st: s.r?.st === d.st ? null : d.st }, Date.now());
    sincronizar();
  } else if (d.praticar) {
    const s = P.sessoes(E.plano).find(x => x.id === d.praticar), [c, qs] = doBanco(s);
    ajustar({ c });
    abrir(N.montarPasseio(qs, E.respostas, paraPraticar(s), Date.now()), s);
  }
  else if (d.feito) { E.avisos = { ...E.avisos, [d.feito]: { f: !E.avisos[d.feito]?.f, t: Date.now() } }; sincronizar(); }
  else if (d.set) ajustar({ [d.set]: d.set === 'en' ? +d.val : d.val });
  else if (d.do) await ACOES[d.do]();
  else if (d.pick != null) {
    const p = emCurso();
    if (p.pick != null) return;
    p.pick = +d.pick;
    const x = N.responder(QUESTAO.get(p.qs[p.i]), p.pick);
    E.respostas.push({ id: novoId(), q: p.qs[p.i], ...x, t: Date.now(), p: p.inicio });
    if (p.s) E.plano = P.praticar(E.plano, p.s, { r: x.r }, Date.now());
  } else if (d.item) {
    const k = d.item, on = aj().on;
    if (!E.comprados.includes(k)) { E.comprados.push(k); tela.momento = { tipo: 'mimo' }; ajustar({ on: [...on, k] }); }
    else ajustar({ on: on.includes(k) ? on.filter(x => x !== k) : [...on, k] });
    tela.mimo = aj().on.includes(k) ? k : '';
    // No celular ela fica no topo da tela: sobe para mostrar o mimo novo.
    if (tela.mimo) scrollTo({ top: 0, behavior: aj().calm || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    sincronizar();
  } else return;
  cronometrar();
  guardar();
  desenhar(!!(d.go || d.pick || d.praticar || d.plano === 'aba' || d.feito || (d.do && !['calma', 'agenda', 'maisErros'].includes(d.do))));
  const mesmo = d.periodo ? `[data-periodo="${d.periodo}"]` : d.do === 'maisErros' ? `.qs details:nth-child(${MOSTRA + 1}) > summary` : d.set ? `[data-set="${d.set}"][data-val="${d.val}"]` : d.item ? `[data-item="${d.item}"]` : ['calma', 'agenda'].includes(d.do) ? `[data-do=${d.do}]` : d.plano ? `[data-plano="${d.plano}"][data-val="${d.val}"]` : d.semana ? `[data-semana="${d.semana}"]` : d.st ? `[data-st="${d.st}"][data-id="${CSS.escape(d.id)}"]` : '';
  if (mesmo) $(mesmo)?.focus({ preventScroll: true });
  const { momento } = tela;
  tela.momento = null;
  if (momento) convidar(momento); else saudar();
});
document.addEventListener('input', ev => {
  const t = ev.target;
  if (t.id === 'nota') tela.rascunho = t.value;
  if (t.id === 'disc') { tela.disc = t.value; desenhar(); $('#disc').focus({ preventScroll: true }); }
});
document.addEventListener('change', async ev => {
  if (ev.target.id !== 'arquivo' || !ev.target.files[0]) return;
  ev.target.disabled = true;
  let linhas;
  try { linhas = N.lerArquivo(await ev.target.files[0].text()); }
  catch { tela.carga = 'Este arquivo não é uma lista de questões do app. Nada foi gravado.'; return desenhar(); }
  tela.carga = `Gravando ${linhas.length} questões…`; desenhar();
  try {
    await nuvem.gravarQuestoes(linhas);
    const qs = await nuvem.questoesPrivadas();
    if (!qs) throw new Error('leitura');
    tela.carga = `Pronto. A conta tem ${plu(qs.length, 'questão carregada', 'questões carregadas')}.`;
  } catch (e) {
    tela.carga = ['PGRST205', '42P01'].includes(e?.code) ? 'Falta criar a tabela no Supabase antes de carregar o arquivo.' : 'Não deu para gravar tudo. Confira a conexão e escolha o arquivo de novo.';
  }
  desenhar();
  await sincronizar();
});
document.addEventListener('submit', ev => {
  const f = ev.target, v = new FormData(f);
  if (f.className === 'registro') {
    const s = P.sessoes(E.plano).find(x => x.id === f.dataset.id);
    E.plano = P.registrar(E.plano, s, { min: +v.get('min'), q: +v.get('q'), a: +v.get('a'), obs: v.get('obs') }, Date.now());
  } else if (f.id === 'ajustes-plano') {
    E.plano = { ...E.plano, cfg: { folga: +v.get('folga'), divisao: v.get('divisao'), enap: v.get('enap'), anpd: v.get('anpd'), fora: v.has('fora'), sem: P.MATERIAS.filter(m => !v.getAll('materia').includes(m)), reforco: v.getAll('reforco') } };
    tela.plano.sem = 0;
  } else return;
  ev.preventDefault();
  guardar(); desenhar(true); sincronizar();
});
// As matérias da matriz são grandes: cada uma só é montada quando abre.
document.addEventListener('toggle', ev => {
  const m = ev.target.dataset?.mat;
  if (!m || !ev.target.open || tela.plano.mat === m) return;
  tela.plano.mat = m; desenhar();
  const aberta = $(`[data-mat="${m}"]`);
  aberta.querySelector('summary').focus({ preventScroll: true }); aberta.scrollIntoView({ block: 'nearest' });
}, true);
const dica = ev => { const g = ev.target.closest?.('[data-dica]'); if (g) $('.dica').textContent = g.dataset.dica; };
for (const e of ['pointerover', 'focusin', 'click']) document.addEventListener(e, dica);
document.addEventListener('submit', async ev => {
  if (ev.target.id !== 'login') return;
  ev.preventDefault();
  const f = new FormData(ev.target), b = $('button', ev.target);
  b.disabled = true;
  try {
    await nuvem.entrar(f.get('email'), f.get('senha'));
    tela.conta = await nuvem.usuario(); tela.aviso = '';
    desenhar(); await sincronizar();
  } catch (e) {
    tela.aviso = e?.code === 'invalid_credentials' ? 'E-mail ou senha não conferem.' : 'Não deu para entrar agora. Confira a conexão e tente de novo.';
    desenhar();
  }
});
addEventListener('online', sincronizar);
document.addEventListener('visibilitychange', () => { if (cronometrar()) guardar(); if (document.hidden) sincronizar(); else saudar(); });

// Abrir ou fechar o celular troca de modo na hora, sem perder o lugar em nenhum dos dois.
function medir() {
  const m = { largura: screen.width, altura: screen.height, densidade: devicePixelRatio, toque: navigator.maxTouchPoints > 0 };
  const antes = tela.pequena;
  tela.pequena = F.ehTelaDeFora(m);
  const raiz = document.documentElement, z = F.ampliacao(innerWidth), util = innerWidth / z;
  raiz.style.setProperty('--z', z);
  raiz.classList.toggle('estreita', util <= 340);
  if (tela.pequena === antes) return;
  tela.inteiro = false;
  cronometrar();
  return true;
}
addEventListener('resize', () => { if (medir()) { guardar(); desenhar(); saudar(); } else encaixar(); });
document.fonts?.addEventListener('loadingdone', encaixar);

carregar();
medir();
desenhar();
saudar();
if (nuvem.ligada) nuvem.usuario().then(u => { tela.conta = u; return sincronizar(); }).catch(() => {});
