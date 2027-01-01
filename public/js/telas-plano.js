// Telas do cronograma, do painel e da matriz. Só montam HTML; as regras ficam em plano.js.
import * as P from './plano.js';
import { ASSUNTO, CLASSES, FORA, ITENS, NOMES, classeDoItem } from './matriz.js';
import { EDITAL } from './edital.js';

const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const plu = (n, a, b) => `${n} ${n === 1 ? a : b}`;
export const hora = h => { const m = Math.round(h * 60), r = m % 60; return r ? (m > 60 ? `${Math.floor(m / 60)}h${String(r).padStart(2, '0')}` : `${r} min`) : `${m / 60}h`; };
const data = d => `${d.slice(8)}/${d.slice(5, 7)}`;
const dia = d => `${DIAS[P.diaSemana(d)]}, ${data(d)}`;
const pc = x => `${Math.round(x)}%`;
const selo = k => `<span class="selo ${k}">${CLASSES[k]}</span>`;
const pilula = (k, v, atual, t) => `<button data-plano="${k}" data-val="${v}" aria-pressed="${v === atual}">${t}</button>`;
const filtro = (k, atual, xs, rotulo) => `<div class="row filtro" role="group" aria-label="${rotulo}">${xs.map(([v, t]) => pilula(k, v, atual, t)).join('')}</div>`;
const CONCURSOS = [['todos', 'Os dois'], ['enap', 'ENAP'], ['anpd', 'ANPD']];

const PARA = { enap: 'para o ENAP', anpd: 'para a ANPD' }, DE = { enap: 'do ENAP', anpd: 'da ANPD' };
const paraQual = a => a.classe === 'integral' ? 'ENAP e ANPD' : a.classe === 'parcial' ? `Vale inteiro ${PARA[a.resto]} e ${pc(a.junto * 100)} ${PARA[a.resto === 'anpd' ? 'enap' : 'anpd']}` : a.classe === 'fora' ? 'Fora dos dois editais' : NOMES[a.classe] ?? CLASSES[a.classe];

// O que o passeio registrou sozinho nesta sessão.
export function praticado(s, r) {
  const b = r.pq - r.pa - r.pe;
  return `${r.pq} de ${plu(P.meta(s), 'questão', 'questões')}: ${plu(r.pa, 'certa', 'certas')}, ${plu(r.pe, 'errada', 'erradas')}${b ? `, ${b} em branco` : ''}. Tempo: ${r.seg < 60 ? 'menos de 1 min' : hora(r.seg / 3600)}.`;
}
function praticar(s, x) {
  const n = x.questoes(s), falta = P.faltamNaMeta(s, s.pratica);
  if (!n) return '';
  if (x.emCurso === s.id) return '<button data-do="voltar">Continuar o passeio desta matéria</button>';
  return `<button data-praticar="${s.id}">Praticar ${falta ? '' : 'mais '}${plu(n, 'questão', 'questões')} no passeio</button>${n < falta ? `<small>Faltam ${falta} para a meta, e o banco tem ${n} desta matéria.</small>` : ''}`;
}

function sessao(s, x, principal) {
  const r = s.r, b = (st, t, c = '') => `<button class="${c}" data-st="${st}" data-id="${s.id}" aria-pressed="${r?.st === st}">${t}</button>`;
  return `<article class="sessao ${r ? 'feita' : ''}"><p class="soft">${s.a.d}</p><h3>${s.a.nome}</h3>
<p>${P.TIPOS[s.k]}, ${hora(s.h)}. Meta: ${P.meta(s)} questões.</p><small>${paraQual(s.a)}</small>
${s.pratica ? `<p class="feito">No passeio, ${praticado(s, s.pratica)}</p>` : ''}
${r ? `<p class="feito"><b>${P.STATUS[r.st]}</b>${r.min ? `, ${hora(r.min / 60)}` : ''}${r.q ? `. Fora do app: ${r.a} de ${r.q} certas` : ''}</p>` : `${b('c', 'Concluí', principal ? 'go' : '')}`}
<div class="row">${r ? b('c', 'Concluí') : ''}${b('p', 'Fiz uma parte')}${b('n', 'Não deu')}</div>
${praticar(s, x)}
${r ? `<details><summary>Anotar o que fiz fora do app</summary><form class="registro" data-id="${s.id}">
<div class="tres"><label>Minutos<input name="min" type="number" inputmode="numeric" min="0" max="600" value="${r.min}"></label><label>Questões<input name="q" type="number" inputmode="numeric" min="0" max="500" value="${r.q}"></label><label>Acertos<input name="a" type="number" inputmode="numeric" min="0" max="500" value="${r.a}"></label></div>
<small>As questões do passeio já entram sozinhas. Aqui vão só as de fora do app. Os minutos são o tempo total do bloco.</small>
<label>Observações<textarea name="obs" rows="2" maxlength="300">${x.esc(r.obs)}</textarea></label><button>Salvar anotação</button></form></details>` : ''}</article>`;
}

const faltam = (d, hoje) => { const n = P.entre(hoje, d); return n > 0 ? plu(n, 'dia', 'dias') : n === 0 ? 'é hoje' : 'já foi'; };
const contagem = (p, hoje) => `<div class="numeros dois">${['enap', 'anpd'].map(c => `<div><b>${faltam(p.cfg[c], hoje)}</b><small>${NOMES[c]}, prova em ${data(p.cfg[c])}</small></div>`).join('')}</div>`;

function hojeTela(p, x) {
  const ss = P.sessoes(p), H = ss.filter(s => s.d === x.hoje), i = H.findIndex(s => !s.r), prox = ss.find(s => s.d > x.hoje && !s.r);
  const f = P.FASES[P.fase(x.hoje, p.cfg)][0], feitas = H.filter(s => s.r).length;
  return `<h1>${dia(x.hoje)}</h1>${x.hoje < P.fim(p.cfg) ? `<p class="soft">Fase: ${f}.</p>` : ''}${contagem(p, x.hoje)}
<button class="link" data-go="datas">Ver prazos e datas importantes</button>
${H.length ? `<p>${feitas ? `${feitas} de ${plu(H.length, 'bloco registrado', 'blocos registrados')}.` : `${plu(H.length, 'bloco', 'blocos')}, ${hora(H.reduce((n, s) => n + s.h, 0))} no total. Comece por um.`}</p>${H.map((s, j) => sessao(s, x, j === i)).join('')}`
    : `<p>${x.hoje >= P.fim(p.cfg) ? 'As provas já passaram. O cronograma terminou.' : 'Hoje não tem bloco marcado. Descanso também faz parte.'}</p>`}
${prox ? `<p class="soft">Depois: ${dia(prox.d)}, ${prox.a.d}.</p>` : ''}`;
}

function agenda(p, x) {
  const ss = P.sessoes(p), ini = P.segunda(ss[0]?.d ?? P.INICIO), ult = P.segunda(P.fim(p.cfg));
  let seg = P.somar(P.segunda(x.hoje), 7 * x.estado.sem);
  seg = seg < ini ? ini : seg > ult ? ult : seg;
  const dias = Array.from({ length: 7 }, (_, i) => P.somar(seg, i)), S = ss.filter(s => s.d >= seg && s.d <= dias[6]);
  const c = p.cfg;
  return `<h2>Semana de ${data(seg)} a ${data(dias[6])}</h2><p class="soft">${P.FASES[P.fase(S[0]?.d ?? seg, c)][0]}. ${hora(S.reduce((n, s) => n + s.h, 0))} planejadas.</p>
<div class="row"><button data-semana="-1" ${seg <= ini ? 'disabled' : ''}>Anterior</button><button data-semana="0">Esta semana</button><button data-semana="1" ${seg >= ult ? 'disabled' : ''}>Próxima</button></div>
<div class="qs">${dias.map(d => { const D = S.filter(s => s.d === d), prova = ['enap', 'anpd'].filter(k => c[k] === d); return `<details ${d === x.hoje ? 'open' : ''}><summary><b>${dia(d)}</b><span class="soft">${prova.length ? `Prova ${prova.map(k => DE[k]).join(' e ')}` : D.length ? D.map(s => `${s.a.d}, ${P.TIPOS[s.k].toLowerCase()}, ${hora(s.h)}${s.r ? ` (${P.STATUS[s.r.st].toLowerCase()})` : ''}`).join('<br>') : 'Folga'}</span></summary>${D.map(s => sessao(s, x)).join('')}</details>`; }).join('')}</div>
<details class="ajustes"><summary>Ajustar o cronograma</summary><form id="ajustes-plano">
<label>Dia de folga<select name="folga">${DIAS.map((n, i) => `<option value="${i}" ${i === c.folga ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
<label>Divisão das horas até a primeira prova<select name="divisao">${Object.entries(P.DIVISOES).map(([k, v]) => `<option value="${k}" ${k === c.divisao ? 'selected' : ''}>${v.nome}</option>`).join('')}</select></label>
<div class="dois"><label>Prova do ENAP<input type="date" name="enap" required min="2027-01-04" max="2027-12-31" value="${c.enap}"></label><label>Prova da ANPD<input type="date" name="anpd" required min="2027-01-04" max="2027-12-31" value="${c.anpd}"></label></div>
<label class="caixa"><input type="checkbox" name="fora" ${c.fora ? 'checked' : ''}><span>Incluir Empresarial e Trabalho, que não têm programa próprio nos dois editais</span></label>
<fieldset><legend>Matérias para estudar</legend>${P.MATERIAS.map(m => `<label class="caixa"><input type="checkbox" name="materia" value="${m}" ${P.estuda(c, m) ? 'checked' : ''}><span>${m}</span></label>`).join('')}</fieldset>
<details><summary>Matérias com reforço</summary><fieldset><small>Dobra as horas da matéria e tira das que têm mais. Vale nas divisões por matéria.</small>${P.MATERIAS.map(m => `<label class="caixa"><input type="checkbox" name="reforco" value="${m}" ${c.reforco?.includes(m) ? 'checked' : ''}><span>${m}</span></label>`).join('')}</fieldset></details>
<button class="go">Refazer o cronograma</button><small>O que já foi registrado continua guardado.</small></form></details>`;
}

const meta = (nome, valor, max, texto, k = '') => `<div class="bar ${k}"><b><span>${nome}</span><span class="st">${texto}</span></b><div><i style="width:${Math.min(100, max ? valor / max * 100 : 0)}%"></i></div></div>`;

function semanas(D, hoje) {
  if (!D.length) return '';
  const L = 600, A = 190, base = A - 24, topo = Math.ceil(Math.max(...D.map(s => Math.max(s.prevista, s.real)), 4) / 8) * 8, passo = (L - 46) / D.length, w = Math.min(14, passo / 2 - 2), y = v => base - v / topo * (base - 10);
  const coluna = (px, v, k) => { if (!v) return ''; const t = y(v), r = Math.min(4, w / 2, base - t); return `<path class="${k}" d="M${px} ${base}V${t + r}q0 ${-r} ${r} ${-r}h${w - 2 * r}q${r} 0 ${r} ${r}V${base}z"/>`; };
  const uma = v => String(Math.round(v * 10) / 10).replace('.', ',');
  return `<h3>Horas por semana</h3><p class="legenda"><span><i class="prev"></i>Planejadas</span><span><i class="real"></i>Realizadas</span></p>
<div class="grafico"><svg viewBox="0 0 ${L} ${A}" role="img" aria-label="Horas planejadas e realizadas por semana. Os valores estão na tabela abaixo.">
${[0, topo / 2, topo].map(v => `<line x1="46" x2="${L}" y1="${y(v)}" y2="${y(v)}"/><text x="40" y="${y(v) + 4}" text-anchor="end">${v}h</text>`).join('')}
${D.map((s, i) => { const cx = 46 + passo * (i + .5); return `<g class="col" tabindex="0" role="img" data-dica="Semana de ${data(s.d)}: ${uma(s.prevista)}h planejadas, ${uma(s.real)}h realizadas" aria-label="Semana de ${data(s.d)}: ${uma(s.prevista)}h planejadas, ${uma(s.real)}h realizadas"><rect x="${cx - passo / 2}" y="0" width="${passo}" height="${A}" class="alvo"/>${coluna(cx - w - 1, s.prevista, 'prev')}${coluna(cx + 1, s.real, 'real')}${i % 3 === 0 ? `<text x="${i === D.length - 1 ? L : cx}" y="${A - 6}" text-anchor="${i === D.length - 1 ? 'end' : 'middle'}">${data(s.d)}</text>` : ''}</g>`; }).join('')}
</svg><p class="dica" role="status"></p></div>
<details><summary>Ver em tabela</summary><table><thead><tr><th>Semana</th><th>Planejadas</th><th>Realizadas</th></tr></thead><tbody>${D.map(s => `<tr><td>${data(s.d)}</td><td>${uma(s.prevista)}h</td><td>${uma(s.real)}h</td></tr>`).join('')}</tbody></table></details>`;
}

function painelTela(p, x) {
  const c = x.estado.c === 'todos' ? null : x.estado.c, d = P.painel(p, x.hoje, c, x.respostas), M = d.materias, n = v => hora(Math.round(v * 60) / 60);
  const naoFeitas = d.pendentes.slice().reverse();
  return `<h2>Painel</h2>${filtro('c', x.estado.c, CONCURSOS, 'Concurso')}
<div class="numeros"><div><b>${n(d.real)}</b><small>realizadas, de ${n(d.ate)} planejadas até hoje</small></div>
<div><b>${n(d.prevista)}</b><small>planejadas até ${c ? 'a prova' : 'a última prova'}</small></div>
<div><b>${d.questoes}</b><small>${d.questoes === 1 ? 'questão resolvida' : 'questões resolvidas'}</small></div><div><b>${d.acerto == null ? '–' : pc(d.acerto)}</b><small>de acertos</small></div></div>
${contagem(p, x.hoje)}
<h3>Quanto do edital já foi visto</h3>
${c !== 'anpd' ? meta('Edital ENAP', d.enap, 100, pc(d.enap)) : ''}${c !== 'enap' ? meta('Edital ANPD', d.anpd, 100, pc(d.anpd)) : ''}
${meta('Conteúdos comuns', d.comuns, 100, pc(d.comuns))}${meta('Conteúdos exclusivos', d.exclusivos, 100, pc(d.exclusivos))}
${p.cfg.sem.length ? `<small>Fora da conta, porque não precisam de estudo: ${p.cfg.sem.join(', ')}.</small>` : ''}<small>Conta os itens do edital cuja teoria foi estudada. ${c ? 'Comuns e exclusivos somam os dois editais.' : 'As horas comuns entram uma vez só. No filtro de cada concurso, aparece a parte que vale para ele.'}</small>
${semanas(d.semanas, x.hoje)}
<h3>Edital visto por matéria</h3>${[...M].filter(l => l.n).sort((a, b) => b.pct - a.pct || b.prevista - a.prevista).map(l => meta(l.nome, l.pct, 100, `${pc(l.pct)}, ${n(l.real)} de ${n(l.prevista)}`)).join('')}
<h3>Acertos por matéria</h3>${M.some(l => l.q) ? M.filter(l => l.q).sort((a, b) => a.acerto - b.acerto).map(l => meta(l.nome, l.acerto, 100, `${pc(l.acerto)} de ${plu(l.q, 'questão', 'questões')}`, l.q >= 5 && l.acerto < 60 ? 'foco' : '')).join('') : '<p class="soft">Aparece quando houver questões respondidas.</p>'}
<h3>Assuntos críticos</h3>${d.criticos.length ? d.criticos.map(l => `<p class="item"><b>${l.nome}</b>: ${pc(l.acerto)} de acerto. Ganha mais revisão quando o cronograma for refeito.</p>`).join('') : '<p class="soft">Nenhuma matéria abaixo de 60% de acerto, contando as que têm 5 respostas ou mais.</p>'}
${d.semEspaco.length ? `<p class="item"><b>Não couberam no prazo:</b> ${d.semEspaco.map(a => a.nome).join('; ')}.</p>` : ''}
<h3>Próximas revisões</h3>${d.revisoes.length ? d.revisoes.map(s => `<p class="item">${dia(s.d)}: ${s.a.nome}, ${P.TIPOS[s.k].toLowerCase()}, ${hora(s.h)}</p>`).join('') : '<p class="soft">Nenhuma marcada.</p>'}
<h3>Atividades pendentes</h3>${naoFeitas.length ? `<p class="soft">${plu(naoFeitas.length, 'atividade ficou', 'atividades ficaram')} para trás. O tempo já foi redistribuído até a prova.</p>${naoFeitas.slice(0, 10).map(s => `<p class="item">${data(s.d)}: ${s.a.nome}, ${P.TIPOS[s.k].toLowerCase()}, ${hora(s.h)}.${s.volta ? ` Volta em ${data(s.volta)}.` : ' Sem novo bloco marcado.'}</p>`).join('')}` : '<p class="soft">Nada ficou para trás.</p>'}`;
}

// Matriz: concurso, disciplina, tópico, subtópico e item, com a classe de cada um.
function matriz(p, x) {
  const c = x.estado.mc, k = x.estado.classe, porChave = new Map(ITENS.map(i => [i.chave, i]));
  const passa = i => !k || classeDoItem(i) === k;
  const outro = i => { const xs = i.assuntos.map(u => ASSUNTO.get(u)).filter(a => ['integral', 'parcial'].includes(a.classe)); if (!xs.length) return ''; const cc = c === 'enap' ? 'anpd' : 'enap'; const refs = ITENS.filter(j => j.c === cc && j.folha && xs.some(a => j.assuntos.includes(a.id))); return `<small>${cc === 'enap' ? 'No ENAP' : 'Na ANPD'}: ${refs.slice(0, 4).map(j => `${EDITAL[cc].find(d => d.id === j.d).nome} ${j.n}`).join('; ')}${refs.length > 4 ? ` e mais ${refs.length - 4}` : ''}.</small>`; };
  const ramo = (d, itens, nivel) => {
    const topo = itens.filter(i => i.n.split('.').length === nivel);
    return topo.map(i => {
      const filhos = itens.filter(j => j.n.startsWith(`${i.n}.`)), dentro = filhos.filter(j => j.folha && passa(j)).length;
      if (i.folha) return passa(i) ? `<div class="folha"><p>${i.n} ${i.texto}</p>${selo(classeDoItem(i))}${outro(i)}</div>` : '';
      return dentro ? `<details><summary>${i.n} ${i.texto} <span class="soft">(${dentro})</span></summary><div class="dentro">${ramo(d, filhos, nivel + 1)}</div></details>` : '';
    }).join('');
  };
  const folhas = ITENS.filter(i => i.c === c && i.folha), n = q => folhas.filter(i => classeDoItem(i) === q).length, usadas = ['integral', 'parcial', c];
  return `<h2>Matriz de conteúdos</h2>${filtro('mc', c, CONCURSOS.slice(1), 'Concurso')}
<div class="chips" role="group" aria-label="Classificação">${pilula('classe', '', k, `Todos (${folhas.length})`)}${usadas.map(q => pilula('classe', q, k, `${CLASSES[q]} (${n(q)})`)).join('')}</div>
<div class="arvore">${EDITAL[c].map(d => { const itens = d.itens.map(([m]) => porChave.get(`${d.id}:${m}`)), q = itens.filter(i => i.folha && passa(i)).length; return q ? `<details data-mat="${d.id}" ${x.estado.mat === d.id ? 'open' : ''}><summary><b>${d.nome}</b> <span class="soft">(${q})</span></summary><div class="dentro">${x.estado.mat === d.id ? ramo(d, itens, 1) : ''}</div></details>` : ''; }).join('')}</div>
<h3>Matérias sem programa próprio</h3>${FORA.map(f => `<p class="item"><b>${f.d}.</b> ${f.perto}</p>`).join('')}
<small>As correspondências foram feitas comparando o texto dos dois editais, sem revisão de professor.</small>`;
}

const ABAS = { hoje: ['Hoje', hojeTela], agenda: ['Agenda', agenda], painel: ['Painel', painelTela], matriz: ['Matriz', matriz] };
export const estadoTela = () => ({ aba: 'hoje', sem: 0, c: 'todos', mc: 'enap', classe: '', mat: '' });
export function tela(p, x) {
  const [, f] = ABAS[x.estado.aba];
  return `${filtro('aba', x.estado.aba, Object.entries(ABAS).map(([k, [n]]) => [k, n]), 'Partes do plano')}${f(p, x)}`;
}
