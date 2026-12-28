// Correspondência entre os dois editais, feita pelo conteúdo cobrado e não pelo nome da matéria.
// Cada assunto aponta para itens dos editais: 'DA:8.3' cobre 8.3 e tudo abaixo dele, salvo o que outro assunto apontar com mais detalhe.
// peso: complexidade de 1 a 3, estimada. junto: parte do assunto que serve aos dois concursos, também estimada; o resto é de `resto`.
import { EDITAL } from './edital.js';

const A = (id, d, nome, peso, refs, extra) => ({ id, d, nome, peso, refs: refs.split(' ').filter(Boolean), ...extra });
const LP = 'Língua Portuguesa', DC = 'Direito Constitucional', DA = 'Direito Administrativo', DF = 'Direito Financeiro', DT = 'Direito Tributário', DP = 'Direito Previdenciário',
  LI = 'Língua Inglesa', RL = 'Raciocínio Lógico-Matemático e Estatística', CG = 'Contabilidade Geral', AG = 'Administração Geral e Pública', FD = 'Fluência em Dados',
  LT = 'Legislação Tributária', LA = 'Legislação Aduaneira', ET = 'Ética Pública', RG = 'Regulação e Agências Reguladoras', PD = 'Proteção de Dados Pessoais',
  EC = 'Crianças e Adolescentes no Ambiente Digital', DD = 'Direito Digital';

export const ASSUNTOS = [
  A('p1', LP, 'Interpretação e tipos de texto', 2, 'LP:1 LP:2 lp:1 lp:2'),
  A('p2', LP, 'Coesão, coerência e conectores', 2, 'LP:3 lp:4'),
  A('p3', LP, 'Sentido das palavras', 1, 'LP:4 lp:6.1'),
  A('p4', LP, 'Classes de palavras e verbos', 2, 'LP:5 lp:4.2 lp:5.1', { junto: 0.8, resto: 'receita' }),
  A('p5', LP, 'Oração, período, coordenação e subordinação', 2, 'LP:6 lp:5'),
  A('p6', LP, 'Concordância, regência e pronomes', 3, 'LP:6.4 LP:6.5 LP:6.6 lp:5.5 lp:5.6 lp:5.8'),
  A('p7', LP, 'Crase e pontuação', 2, 'LP:8 LP:9 lp:5.4 lp:5.7'),
  A('p8', LP, 'Ortografia e acentuação', 1, 'LP:7 lp:3'),
  A('p9', LP, 'Reescrita, paralelismo e formalidade', 3, 'LP:10 LP:11 lp:6'),
  A('p10', LP, 'Correspondência oficial', 1, 'lp:7'),

  A('c1', DC, 'Teoria, classificação e interpretação da Constituição', 2, 'DC:3 dc:1 dc:2 dc:5'),
  A('c2', DC, 'Eficácia das normas, hierarquia e princípios fundamentais', 2, 'DC:1 DC:2 DC:4 DC:5 DC:7 DC:10 DC:11'),
  A('c3', DC, 'Poder constituinte, emendas e revisão', 2, 'DC:6 DC:9 dc:3 dc:4.5', { junto: 0.8, resto: 'anpd' }),
  A('c4', DC, 'Controle de constitucionalidade', 3, 'DC:8 dc:4'),
  A('c5', DC, 'Direitos e garantias fundamentais', 3, 'DC:12 dc:6', { junto: 0.7, resto: 'receita' }),
  A('c6', DC, 'Administração Pública e servidores na Constituição', 2, 'DC:13.2 DC:13.3 dc:7 da:3.2'),
  A('c7', DC, 'Organização do Estado e competências', 2, 'DC:13'),
  A('c8', DC, 'Poderes, funções essenciais e defesa do Estado', 3, 'DC:14 DC:15 DC:16 DC:19 DC:20'),
  A('c9', DC, 'Ordem econômica', 2, 'DC:18 dc:8.2 dc:8.3'),
  A('f1', DF, 'Finanças públicas e orçamento na Constituição', 2, 'DC:17.2 dc:8'),
  A('f2', DF, 'Funções econômicas do Estado e receitas públicas', 2, 'AF:3'),

  A('a1', DA, 'Regime jurídico e princípios', 2, 'DA:1 da:1 da:5 de:4'),
  A('a2', DA, 'Poderes e deveres da Administração', 2, 'DA:2 da:4 de:7'),
  A('a3', DA, 'Atos administrativos', 3, 'DA:3 da:2 de:1', { junto: 0.7, resto: 'anpd' }),
  A('a4', DA, 'Organização administrativa e competência', 2, 'DA:4 DA:6 da:6 da:9', { junto: 0.9, resto: 'anpd' }),
  A('a5', DA, 'Agentes públicos e Lei 8.112', 3, 'DA:7 DA:8 da:3 de:3 et:2'),
  A('a6', DA, 'Processo administrativo (Lei 9.784)', 3, 'DA:9 da:8 de:1.7 de:6 et:3.2'),
  A('a7', DA, 'Controle da Administração e improbidade', 3, 'DA:10 DA:12 da:7 de:2'),
  A('a8', DA, 'Lei de Acesso à Informação', 2, 'DA:19 da:10', { junto: 0.6, resto: 'anpd' }),
  A('a9', DA, 'Responsabilidade civil do Estado', 2, 'DA:11'),
  A('a10', DA, 'Serviços públicos, bens, intervenção, consórcios e terceiro setor', 2, 'DA:5 DA:14 DA:15 DA:16 DA:17'),
  A('a11', DA, 'Licitações e contratos (Lei 14.133)', 3, 'DA:13'),

  A('d1', PD, 'LGPD: âmbito, conceitos e princípios', 2, 'DA:18 FD:16.3 pd:1 pd:2 lg:1', { junto: 0.8, resto: 'anpd' }),
  A('d2', PD, 'LGPD: hipóteses legais e direitos dos titulares', 3, 'DA:18 pd:2.4 pd:2.5 lg:2 lg:3', { junto: 0.7, resto: 'anpd' }),
  A('d3', PD, 'LGPD: agentes, poder público e sanções na lei', 3, 'DA:18 pd:2.6 pd:2.7 pd:2.11 pd:2.12 lg:4 lg:7 lg:8.3', { junto: 0.6, resto: 'anpd' }),
  A('d4', PD, 'Governança, segurança e incidentes (Resolução 15)', 3, 'pd:2.9 lg:5 lg:9'),
  A('d5', PD, 'Encarregado, pequeno porte e transferência internacional', 3, 'pd:2.8 pd:2.10 lg:4.3 lg:4.5 lg:4.6 lg:6'),
  A('d6', PD, 'Fiscalização, processo sancionador e dosimetria', 3, 'de:8 de:9 lg:8'),
  A('d7', PD, 'ANPD: competências, regimento e dados de crianças', 2, 'pd:5 lg:10 lg:11'),
  A('i1', DD, 'Inteligência artificial: transparência, vieses e dados pessoais', 2, 'FD:14 rg:12 dd:6', { junto: 0.5, resto: 'anpd' }),

  A('n1', LI, 'Leitura e interpretação de textos em inglês', 2, 'LI:1'),
  A('r1', RL, 'Lógica e raciocínio', 2, 'RL:1'),
  A('r2', RL, 'Aritmética, geometria e contagem', 2, 'RL:1.3 RL:1.4 RL:1.5 RL:1.8 RL:1.9 RL:1.10 RL:1.11 RL:1.12'),
  A('r3', RL, 'Estatística descritiva e probabilidade', 2, 'RL:2 RL:2.1 RL:2.2'),
  A('r4', RL, 'Inferência, correlação e regressão', 3, 'RL:2.3 RL:2.4'),
  A('g1', AG, 'Teorias, funções e planejamento', 1, 'AF:1'),
  A('g2', AG, 'Comportamento organizacional e pessoas', 1, 'AF:1.4'),
  A('g3', AG, 'Resultados, processos, projetos e riscos', 2, 'AF:1.5'),
  A('g4', AG, 'Governança, governo digital e políticas públicas', 2, 'AF:2'),
  A('b1', FD, 'Análise, visualização, governança e qualidade de dados', 2, 'FD:1 FD:2 FD:3 FD:4 FD:5'),
  A('b2', FD, 'Versionamento, SQL, Python, R e bancos de dados', 3, 'FD:6 FD:7 FD:8'),
  A('b3', FD, 'Big Data, nuvem e ciência de dados', 2, 'FD:9 FD:10 FD:11'),
  A('b4', FD, 'Aprendizado de máquina, IA generativa e política de IA da Receita', 2, 'FD:12 FD:13 FD:14.5 FD:15'),
  A('b5', FD, 'Segurança da informação', 2, 'FD:16 FD:17 FD:18 FD:19'),
  A('k1', CG, 'Estrutura conceitual e patrimônio', 3, 'CG:1'),
  A('k2', CG, 'Contas, escrituração e balancete', 3, 'CG:2 CG:3 CG:4 CG:5'),
  A('k3', CG, 'Provisões, depreciação e intangíveis', 3, 'CG:6 CG:7 CG:12'),
  A('k4', CG, 'Operações financeiras, folha e mercadorias', 3, 'CG:8 CG:9 CG:10 CG:11'),
  A('k5', CG, 'Resultado e demonstrações contábeis', 3, 'CG:13 CG:14'),
  A('t1', DT, 'Sistema Tributário, competência e limitações', 3, 'TP:1 TP:1.1 TP:1.2 DC:17'),
  A('t2', DT, 'Tributos e legislação tributária', 2, 'TP:1.3 TP:1.4 TP:1.5 TP:1.6 TP:1.7'),
  A('t3', DT, 'Obrigação, sujeição e responsabilidade', 3, 'TP:1.8 TP:1.9 TP:1.10 TP:1.11 TP:1.12'),
  A('t4', DT, 'Crédito tributário', 3, 'TP:1.13 TP:1.14 TP:1.15'),
  A('t5', DT, 'Administração tributária, Código do Contribuinte e processo fiscal', 2, 'TP:1.16 TP:1.17 TP:1.18 TP:1.19'),
  A('v1', DP, 'Seguridade social e legislação previdenciária', 2, 'TP:2'),
  A('v2', DP, 'Regime Geral, segurados e dependentes', 2, 'TP:2.5 TP:2.6 TP:2.7'),
  A('v3', DP, 'Custeio, salário de contribuição e ilícitos', 3, 'TP:2.8 TP:2.9 TP:2.10 TP:2.11'),
  A('l1', LT, 'Imposto de Renda da pessoa física', 3, 'LT:1'),
  A('l2', LT, 'Imposto de Renda da pessoa jurídica e CSLL', 3, 'LT:1.4 LT:2'),
  A('l3', LT, 'PIS/Pasep e Cofins', 3, 'LT:3'),
  A('l4', LT, 'IPI, IOF, ITR e Cide-Combustíveis', 2, 'LT:4 LT:5 LT:6 LT:7'),
  A('l5', LT, 'CBS e Imposto Seletivo', 3, 'LT:8 LT:9'),
  A('l6', LT, 'Simples Nacional', 2, 'LT:10'),
  A('x1', LA, 'Jurisdição, controle e despacho aduaneiro', 2, 'LA:1 LA:2 LA:3'),
  A('x2', LA, 'Regimes aduaneiros especiais', 3, 'LA:4'),
  A('x3', LA, 'Impostos de Importação e de Exportação', 3, 'LA:5'),
  A('x4', LA, 'Demais tributos e tributação diferenciada', 3, 'LA:5.3 LA:5.4 LA:5.5 LA:5.6'),
  A('x5', LA, 'Infrações, processos, facilitação e conformidade', 2, 'LA:6 LA:7 LA:8 LA:9 LA:10'),

  A('e0', ET, 'Ética pública e conflito de interesses', 2, 'et:1 et:3'),
  A('q1', RG, 'Papel regulador e falhas de mercado', 2, 'rg:1'),
  A('q2', RG, 'Lei das Agências e entidades reguladoras', 2, 'rg:2 rg:10 rg:11 da:11 de:5'),
  A('q3', RG, 'Governança, agenda e avaliação regulatória', 2, 'rg:3 rg:4 rg:5 rg:6 rg:7 rg:8 rg:9'),
  A('q4', RG, 'LINDB e Liberdade Econômica', 2, 'rg:13 rg:14'),
  A('e1', EC, 'ECA Digital: direitos e proteção integral', 2, 'pd:3 ec:1 ec:2 ec:3'),
  A('e2', EC, 'ECA Digital: riscos e aferição de idade', 3, 'pd:3.6 pd:3.7 ec:4 ec:5'),
  A('e3', EC, 'Supervisão parental, publicidade e design manipulativo', 2, 'pd:3.8 pd:3.9 ec:6 ec:7 ec:8'),
  A('e4', EC, 'Violências, remoção de conteúdo, governança e IA', 2, 'pd:3.10 pd:3.11 pd:3.12 ec:9 ec:10 dd:6.2'),
  A('m1', DD, 'Marco Civil: direitos e responsabilidade', 3, 'pd:4 dd:2'),
  A('m2', DD, 'Decretos de 2026 e regulação de plataformas', 3, 'pd:4.1 pd:4.3 dd:2.7 dd:2.8 dd:3'),
  A('m3', DD, 'Direito digital cível, do consumidor e processual', 2, 'dd:1 dd:4 dd:5'),
];

// Pedidas para o ciclo, mas sem programa próprio em nenhum dos dois editais. Só entram no cronograma se a pessoa ligar.
export const FORA = [
  { id: 'z1', d: 'Direito Civil', nome: 'Direito Civil: visão geral', peso: 1, refs: [], perto: 'A ANPD cobra responsabilidade civil no meio digital, em Direito Digital, e a LINDB, em Regulação.' },
  { id: 'z2', d: 'Direito Empresarial', nome: 'Direito Empresarial: visão geral', peso: 1, refs: [], perto: 'A Receita cobra partes da Lei 6.404 em Contabilidade e reorganizações societárias em Legislação Tributária.' },
  { id: 'z3', d: 'Direito Processual Civil', nome: 'Direito Processual Civil: visão geral', peso: 1, refs: [], perto: 'A ANPD cobra só processo eletrônico, em Direito Digital.' },
  { id: 'z4', d: 'Direito do Trabalho', nome: 'Direito do Trabalho: visão geral', peso: 1, refs: [], perto: 'A Receita cobra folha de pagamentos em Contabilidade e tipos de segurado em Previdenciário.' },
];

export const CLASSES = { integral: 'Integralmente comum', parcial: 'Parcialmente comum', receita: 'Exclusivo ATRFB', anpd: 'Exclusivo ANPD', fora: 'Fora dos dois editais' };
export const NOMES = { receita: 'ATRFB', anpd: 'ANPD' };

const concursoDe = ref => /^[A-Z]/.test(ref) ? 'receita' : 'anpd';
const cobre = (ref, chave) => chave === ref || chave.startsWith(`${ref}.`);

// Lista plana dos itens, cada um com os assuntos que o cobrem.
export const ITENS = Object.entries(EDITAL).flatMap(([c, ds]) => ds.flatMap(d => d.itens.map(([n, texto], i) => {
  const chave = `${d.id}:${n}`;
  const achados = ASSUNTOS.flatMap(a => a.refs.filter(r => cobre(r, chave)).map(r => [r.length, a.id]));
  const maior = Math.max(...achados.map(x => x[0]));
  // Só o último nível conta nas porcentagens; os títulos acima dele repetiriam o mesmo conteúdo.
  const folha = !d.itens[i + 1]?.[0].startsWith(`${n}.`);
  return { c, d: d.id, n, texto, chave, folha, assuntos: achados.filter(x => x[0] === maior).map(x => x[1]) };
})));

for (const a of [...ASSUNTOS, ...FORA]) {
  const cs = new Set(a.refs.map(concursoDe));
  a.classe = !cs.size ? 'fora' : cs.size === 1 ? [...cs][0] : a.junto ? 'parcial' : 'integral';
  a.itens = ITENS.filter(i => i.folha && i.assuntos.includes(a.id)).length;
}
export const ASSUNTO = new Map([...ASSUNTOS, ...FORA].map(a => [a.id, a]));

// Um item coberto por vários assuntos só é integralmente comum se todos forem.
export function classeDoItem(item) {
  const cs = item.assuntos.map(id => ASSUNTO.get(id).classe);
  return cs.every(c => c === cs[0]) ? cs[0] : 'parcial';
}

// Parte do tempo de um assunto que vale para cada concurso. A soma passa de 1 só na parte coincidente.
export function valeu(a, c) {
  if (a.classe === 'integral') return 1;
  if (a.classe === 'parcial') return a.resto === c ? 1 : a.junto;
  return a.classe === c ? 1 : 0;
}

// Nome da matéria no banco de questões -> matéria do cronograma.
const DO_BANCO = { 'Administração': AG, 'Contabilidade': CG, 'ECA Digital': EC, 'LGPD': PD, 'Normas da ANPD': PD, 'Raciocínio Lógico': RL, 'Regulação': RG, 'Ética': ET };
export const materia = d => DO_BANCO[d] ?? d;
