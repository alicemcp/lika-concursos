import { BANK, PESOS, PROVAS } from './questoes.js';
import { mostrar } from './nocciola.js';
import * as N from './nucleo.js';
import * as nuvem from './nuvem.js';
import * as P from './plano.js';
import * as TP from './telas-plano.js';
import { materia, valeu } from './matriz.js';
import * as F from './tela-de-fora.js';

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
  TODAS = Object.fromEntries(Object.entries(BANK).map(([c, b]) => [c, [...limpas.filter(q => q.c === c), ...b]]));
  QUESTAO = new Map(Object.values(TODAS).flat().map(q => [q.id, q]));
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
const respondidas = () => E.respostas.flatMap(x => { const q = QUESTAO.get(x.q); return q ? [{ c: CONCURSO.get(x.q), d: q.disciplina, r: x.r }] : []; });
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
const doBanco = s => ['receita', 'anpd'].filter(c => valeu(s.a, c)).sort((a, b) => valeu(s.a, b) - valeu(s.a, a))
  .map(c => [c, TODAS[c].filter(q => materia(q.disciplina) === s.a.d)]).find(x => x[1].length);
const ctxPlano = () => ({ hoje: hoje(), estado: tela.plano, esc, respostas: respondidas(), temQuestoes: s => !!doBanco(s) });
function ajustar(o) { E.ajustes = { ...E.ajustes, ...o, t: Date.now() }; }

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
  if (['home', 'caderno', 'casa', 'plano', 'foraInicio'].includes(vista()) && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) desenhar();
  if (denovo) { denovo = false; return sincronizar(); }
  return ok;
}

// ---------- telas ----------
const aj = () => E.ajustes, banco = () => TODAS[aj().c];
const total = () => E.passeio.qs.length;
const botao = (k, v, t, n) => `<button data-set="${k}" data-val="${v}" aria-pressed="${aj()[k] == v}">${t}${n ? `<br><small style="color:inherit">${n}</small>` : ''}</button>`;
const concurso = () => `<div class="row" role="group" aria-label="Concurso">${botao('c', 'receita', 'Receita')}${botao('c', 'anpd', 'ANPD')}</div>`;
const contagem = x => `${plu(x.a, 'acerto', 'acertos')}, ${plu(x.e, 'erro', 'erros')}${x.b ? `, ${x.b} em branco` : ''}`;
const doPasseio = () => E.respostas.filter(x => x.p === E.passeio?.inicio);
const barra = (p, max = 100) => `<div><i style="width:${p / max * 100}%"></i></div>`;

const FALA_MIMO = { bandana: 'Olha a minha bandana!', oculos: 'Agora leio até a letra miúda.', laco: 'Fiquei chique de laço?', bola: 'Minha bolinha! Joga para mim?' };
const TELAS = {
  home() {
    const p = E.passeio, dias = N.semana(E.respostas, Date.now()), k = dias.filter(Boolean).length;
    const rev = N.vencidas(banco(), E.respostas, Date.now()), notas = E.notas.filter(n => !n.fora);
    return ['idle', 'Oi. Uma volta curta já conta.', `<h1>Vamos dar uma volta?</h1>
${p ? `<button class="go" data-do="voltar">Continuar: ${p.i + 1} de ${total()}</button><p class="soft">Ou comece outro. Os petiscos já ganhos ficam com você.</p>` : ''}
${concurso()}
<div><p style="font-weight:600;margin-bottom:8px">Quanta energia você tem agora?</p><div class="row en">${N.TAMANHOS.map((e, i) => botao('en', i, e[0], `${e[1]} questões`)).join('')}</div></div>
<button ${p ? '' : 'class="go"'} data-do="comecar">${p ? 'Começar outro' : 'Começar'}</button>
${rev ? `<p class="soft">${plu(rev, 'questão pronta', 'questões prontas')} para rever. A Nocciola mistura algumas no passeio.</p>` : ''}
<div class="week" role="img" aria-label="Dias com passeio nesta semana: ${k}">${['S', 'T', 'Q', 'Q', 'S', 'S', 'D'].map((d, i) => `<div class="${dias[i] ? 'on' : ''}">${d}</div>`).join('')}</div>
<p class="soft">${k ? `${plu(k, 'dia', 'dias')} com passeio nesta semana. ` : ''}Dia sem passeio não tira nada.</p>
${notas.length ? `<details><summary>Coisas que guardei para você (${notas.length})</summary><ul>${notas.map(n => `<li>${esc(n.texto)}</li>`).join('')}</ul><button data-do="limpar">Limpar lista</button></details>` : ''}`];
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
    const { c, n, a, e } = tela.fim;
    return ['happy', 'Que passeio bom.', `<h1>Passeio completo</h1>
<p style="font-size:19px">Você ganhou <b>${plu(n, 'petisco', 'petiscos')}</b>, um por questão enfrentada, certa ou errada.</p>
<p>Acertos: <b>${a} de ${n}</b>${c === 'anpd' ? `. Saldo no estilo Cebraspe: <b>${a - e}</b>` : ''}</p>
<div class="row"><button data-go="home">Parar por hoje</button><button data-do="comecar">Mais uma volta</button></div>
<button class="link" data-go="caderno">Ver no caderno</button><button class="link" data-go="casa">Gastar petiscos na casinha</button>`];
  },

  caderno() {
    const D = N.porDisciplina(banco(), E.respostas), foco = D.find(d => d.s === 0), er = N.erradas(banco(), E.respostas).length;
    if (!D.length) return ['think', 'Está novinho. Vamos estrear?', `<h2>Caderno de respostas</h2>${concurso()}<p>Cada questão que você responder aparece aqui, com seus acertos e erros.</p><button class="go" data-go="home">Ir para o passeio</button>`];
    if (!D.some(d => d.nome === tela.disc)) tela.disc = '';
    const h = N.historico(E.respostas), ce = aj().c === 'anpd';
    const Q = banco().filter(q => h.has(q.id) && (!tela.disc || q.disciplina === tela.disc))
      .sort((x, y) => h.get(y.id).e - h.get(x.id).e || h.get(x.id).a - h.get(y.id).a);
    return ['think', foco ? `Farejei: ${foco.nome} pede mais treino.` : 'Anotei tudo aqui.', `<h2>Caderno de respostas</h2>${concurso()}
${D.map(d => `<div class="bar ${d.s === 0 ? 'foco' : ''}"><b><span>${d.nome}</span><span class="st">${N.SITUACAO[d.s]}</span></b>${barra(d.p)}<small>${d.n ? `${d.p}% de acerto: ` : ''}${contagem(d)}</small></div>`).join('')}
${er ? `<button class="go" data-do="refazer">${er === 1 ? 'Refazer a que errei' : er <= BLOCO ? `Refazer as ${er} que errei` : `Refazer ${BLOCO} que errei`}</button>` : ''}
<label style="font-weight:600">Questões respondidas<select id="disc" style="margin-top:8px"><option value="">Todas as disciplinas</option>${D.map(d => `<option ${d.nome === tela.disc ? 'selected' : ''}>${d.nome}</option>`).join('')}</select></label>
<div class="qs">${Q.map(q => `<details><summary><span class="soft">${q.disciplina}</span><span class="resumo">${enunciado(q).replace(/<pre[\s\S]*?<\/pre>/g, ' […] ')}</span><span class="cnt">${contagem(h.get(q.id))}</span></summary>${q.texto || q.enunciado.length > 260 ? `${apoio(q)}${comando(q)}<div class="inteiro">${enunciado(q)}</div>` : ''}<div class="fb"><b>Resposta: ${ce ? ['Certo', 'Errado'][q.gabarito] : `${'ABCDE'[q.gabarito]}, ${q.alternativas[q.gabarito]}`}</b><p>${q.explicacao}</p><small style="color:inherit">${q.fonte}</small></div></details>`).join('')}</div>
<small>A disciplina ganha avaliação a partir de 5 respostas: abaixo de 60% pede foco, de 60% a 79% está quase lá e de 80% em diante vai bem. Em branco não conta como erro.</small>`];
  },

  // ---------- tela de fora ----------
  foraInicio() {
    const p = E.curto;
    return ['idle', 'Só questões curtas aqui.', `<div class="miolo"><h1>Uma voltinha de 5?</h1>${concurso()}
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
    const rf = aj().c === 'receita';
    return ['idle', rf ? 'Farejei onde estão os pontos.' : 'Aqui o edital não conta quantos itens.', `<h2>O que vale mais pontos</h2>${concurso()}
<p>${rf ? 'Analista-Tributário, banca FGV.' : 'Especialista, Cargo 2 (Direito), banca Cebraspe.'}</p>
${rf ? `${PESOS.Analista.map(([n, p]) => `<div class="bar"><b><span>${n}</span><span>${String(p).replace('.', ',')}%</span></b>${barra(p, 28)}</div>`).join('')}<small>Parte dos 220 pontos da prova objetiva, pelo edital de 2026.</small>`
      : `<h3>Parte específica, 70 itens</h3>${['Direito Constitucional', 'Direito Administrativo', 'Proteção de Dados Pessoais', 'Crianças e Adolescentes no Ambiente Digital', 'Direito Digital'].map(x => `<p class="item">${x}</p>`).join('')}<h3>Parte básica, 50 itens</h3>${['Proteção de Dados, Crianças no Ambiente Digital e Plataformas', 'Regulação e Agências Reguladoras', 'Direito Administrativo', 'Língua Portuguesa', 'Ética Pública'].map(x => `<p class="item">${x}</p>`).join('')}<small>Matérias do edital de 2026. Item errado desconta um ponto.</small>`}
<h3>Provas oficiais para treinar</h3>${PROVAS[aj().c].map(([n, u]) => `<p class="item"><a href="${u}" target="_blank" rel="noopener">${n}</a></p>`).join('')}<small>${rf ? 'A prova é de 2023. Leis tributárias mudaram desde então: confira o texto atual ao corrigir.' : 'A ANPD ainda não tem prova anterior. Esta é a da Anatel de 2024, da mesma banca e com cargo de Direito.'}</small>`];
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

function desenhar(focar) {
  const [st, fala, html, arranjo = ''] = TELAS[vista()]();
  document.documentElement.classList.toggle('fora', fora());
  document.body.className = `${aj().calm ? 'calm ' : ''}${fora() ? arranjo : tela.v === 'questao' ? 's' : tela.v === 'caderno' ? 'c' : tela.v === 'plano' ? 'pl' : ''}`;
  const n = N.petiscos(E), on = aj().on.filter(k => E.comprados.includes(k)), d = emCurso()?.pick != null;
  $('#treats').innerHTML = `${n}<em> ${n === 1 ? 'petisco' : 'petiscos'}</em>`;
  const dica = fala || (!d ? 'Uma de cada vez. Estou aqui.' : st === 'happy' ? 'Boa! Petisco para nós duas.' : st === 'ops' ? 'Opa! Agora a gente sabe. Petisco igual.' : 'Tudo bem pular. Petisco igual.');
  $('#fala').textContent = dica;
  mostrar($('#nocciola'), st, on);
  $('#app').innerHTML = `${tela.erro ? `<p role="alert" class="fb n">${tela.erro}</p>` : ''}${html}`;
  document.querySelectorAll('nav [data-go]').forEach(b => b.setAttribute('aria-pressed', b.dataset.go === tela.v));
  encaixar();
  if (!focar) return;
  if (fora()) return $('.miolo').focus({ preventScroll: true });
  const respondeu = tela.v === 'questao' && d;
  const alvo = tela.v === 'nota' ? $('#nota') : respondeu ? $('.panel > .go') : $('.panel h1,.panel h2');
  if (alvo) { if (/^H/.test(alvo.tagName)) alvo.tabIndex = -1; alvo.focus({ preventScroll: true }); }
  if (respondeu) $('.fb').scrollIntoView({ block: 'nearest' }); else scrollTo(0, 0);
}

// ---------- ações ----------
function abrir(qs) {
  E.passeio = { c: aj().c, qs, i: 0, pick: null, inicio: novoId() };
  tela.v = 'questao';
}
// Só em tela cheia o Android deixa a página ocupar a faixa ao lado das câmeras. Se ele negar, o modo segue no espaço de antes.
function telaCheia() {
  if (fora() && !document.fullscreenElement) document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }).catch(() => {});
}
function sairDaTelaCheia() { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); }
const ACOES = {
  comecar() { abrir(N.montarPasseio(bancoDoPasseio(), E.respostas, N.TAMANHOS[aj().en][1], Date.now())); },
  refazer() { abrir(N.erradas(banco(), E.respostas).slice(0, BLOCO)); },
  proxima() {
    const p = E.passeio;
    if (p.i + 1 >= total()) return ACOES.terminar();
    p.pick = null; p.i++;
    tela.v = p.i % BLOCO ? 'questao' : 'parada';
    if (tela.v === 'parada') sincronizar();
  },
  terminar() {
    const r = doPasseio(), n = k => r.filter(x => x.r === k).length;
    tela.fim = { c: E.passeio.c, n: r.length, a: n('a'), e: n('e') };
    E.passeio = null; tela.v = 'fim';
    sincronizar();
  },
  curto() {
    telaCheia();
    const n = b => b.filter(F.cabeNaTelaDeFora), estudo = n(bancoDoPasseio());
    E.curto = { c: aj().c, qs: N.montarPasseio(estudo.length ? estudo : n(banco()), E.respostas, BLOCO, Date.now()), i: 0, pick: null, inicio: novoId() };
    tela.fora = 'foraQuestao';
  },
  seguirCurto() { telaCheia(); tela.fora = 'foraQuestao'; },
  proximaCurto() {
    const p = E.curto;
    if (p.i + 1 >= p.qs.length) return ACOES.pararCurto();
    p.pick = null; p.i++;
  },
  pararCurto() {
    const r = E.respostas.filter(x => x.p === E.curto.inicio);
    tela.fimCurto = { n: r.length, a: r.filter(x => x.r === 'a').length };
    E.curto = null; tela.fora = 'foraFim';
    sincronizar();
  },
  inteiro() { tela.inteiro = true; sairDaTelaCheia(); },
  voltar() { tela.v = 'questao'; },
  anotar() { tela.v = 'nota'; },
  pausar() { tela.v = 'pausa'; sincronizar(); },
  guardarNota() {
    const texto = tela.rascunho.trim();
    if (texto) E.notas.push({ id: novoId(), texto, t: Date.now() });
    tela.rascunho = ''; tela.v = 'questao';
  },
  limpar() { E.notas = E.notas.map(n => ({ id: n.id, t: n.t, texto: '', fora: true })); sincronizar(); },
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
  if (d.go) { tela.v = d.go; tela.mimo = ''; }
  else if (d.plano) { tela.plano = { ...tela.plano, [d.plano]: d.val, ...d.plano === 'mc' ? { classe: '', mat: '' } : {} }; }
  else if (d.semana != null) tela.plano.sem = +d.semana && tela.plano.sem + +d.semana;
  else if (d.st) {
    const s = P.sessoes(E.plano).find(x => x.id === d.id);
    E.plano = P.registrar(E.plano, s, { st: s.r?.st === d.st ? null : d.st }, Date.now());
    sincronizar();
  } else if (d.praticar) {
    const [c, qs] = doBanco(P.sessoes(E.plano).find(x => x.id === d.praticar));
    ajustar({ c });
    abrir(N.montarPasseio(qs, E.respostas, N.TAMANHOS[aj().en][1], Date.now()));
  }
  else if (d.set) ajustar({ [d.set]: d.set === 'en' ? +d.val : d.val });
  else if (d.do) await ACOES[d.do]();
  else if (d.pick != null) {
    const p = emCurso();
    if (p.pick != null) return;
    p.pick = +d.pick;
    E.respostas.push({ id: novoId(), q: p.qs[p.i], r: N.resultado(QUESTAO.get(p.qs[p.i]), p.pick), t: Date.now(), p: p.inicio });
  } else if (d.item) {
    const k = d.item, on = aj().on;
    if (!E.comprados.includes(k)) { E.comprados.push(k); ajustar({ on: [...on, k] }); }
    else ajustar({ on: on.includes(k) ? on.filter(x => x !== k) : [...on, k] });
    tela.mimo = aj().on.includes(k) ? k : '';
    // No celular ela fica no topo da tela: sobe para mostrar o mimo novo.
    if (tela.mimo) scrollTo({ top: 0, behavior: aj().calm || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    sincronizar();
  } else return;
  guardar();
  desenhar(!!(d.go || d.pick || d.praticar || d.plano === 'aba' || (d.do && d.do !== 'calma')));
  const mesmo = d.set ? `[data-set="${d.set}"][data-val="${d.val}"]` : d.item ? `[data-item="${d.item}"]` : d.do === 'calma' ? '[data-do=calma]' : d.plano ? `[data-plano="${d.plano}"][data-val="${d.val}"]` : d.semana ? `[data-semana="${d.semana}"]` : d.st ? `[data-st="${d.st}"][data-id="${CSS.escape(d.id)}"]` : '';
  if (mesmo) $(mesmo)?.focus({ preventScroll: true });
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
    E.plano = { ...E.plano, cfg: { folga: +v.get('folga'), divisao: v.get('divisao'), receita: v.get('receita'), anpd: v.get('anpd'), fora: v.has('fora'), sem: P.MATERIAS.filter(m => !v.getAll('materia').includes(m)), reforco: v.getAll('reforco') } };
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
document.addEventListener('visibilitychange', () => { if (document.hidden) sincronizar(); });

// Abrir ou fechar o celular troca de modo na hora, sem perder o lugar em nenhum dos dois.
function medir() {
  const m = { largura: screen.width, altura: screen.height, densidade: devicePixelRatio, toque: navigator.maxTouchPoints > 0 };
  const antes = tela.pequena;
  tela.pequena = F.ehTelaDeFora(m);
  const raiz = document.documentElement, z = F.ampliacao(innerWidth), util = innerWidth / z, faixa = F.faixaDasCameras({ largura: innerWidth, altura: innerHeight });
  raiz.style.setProperty('--cameras', `${faixa}px`);
  raiz.style.setProperty('--z', z);
  raiz.classList.toggle('estreita', util <= 340);
  raiz.classList.toggle('cameras', faixa > 0);
  $('meta[name=viewport]').content = `width=device-width,initial-scale=1${tela.pequena ? ',viewport-fit=cover' : ''}`;
  if (tela.pequena === antes) return;
  tela.inteiro = false;
  if (!tela.pequena) sairDaTelaCheia();
  return true;
}
addEventListener('resize', () => { if (medir()) { guardar(); desenhar(); } else encaixar(); });
document.fonts?.addEventListener('loadingdone', encaixar);

carregar();
medir();
desenhar();
if (nuvem.ligada) nuvem.usuario().then(u => { tela.conta = u; return sincronizar(); }).catch(() => {});
