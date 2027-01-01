// Correspondência entre os dois editais, feita pelo conteúdo cobrado e não pelo nome da matéria.
// Cada assunto aponta para itens dos editais: 'DA:8.3' cobre 8.3 e tudo abaixo dele, salvo o que outro assunto apontar com mais detalhe.
// peso: complexidade de 1 a 3, estimada. junto: parte do assunto que serve aos dois concursos, também estimada; o resto é de `resto`.
import { EDITAL } from './edital.js';

const A = (id, d, nome, peso, refs, extra) => ({ id, d, nome, peso, refs: refs.split(' ').filter(Boolean), ...extra });
const LP = 'Língua Portuguesa', DC = 'Direito Constitucional', DA = 'Direito Administrativo', DF = 'Direito Financeiro', DH = 'Direitos Humanos',
  PC = 'Direito Processual Civil', CI = 'Direito Civil', PP = 'Políticas Públicas', TG = 'Teoria Geral do Direito e Formação Humanística',
  ET = 'Ética Pública', RG = 'Regulação e Agências Reguladoras', PD = 'Proteção de Dados Pessoais', EC = 'Crianças e Adolescentes no Ambiente Digital', DD = 'Direito Digital';

export const ASSUNTOS = [
  A('p1', LP, 'Interpretação e tipos de texto', 2, 'lp:1 lp:2'),
  A('p2', LP, 'Coesão, coerência e conectores', 2, 'lp:4'),
  A('p3', LP, 'Sentido das palavras', 1, 'lp:6.1'),
  A('p4', LP, 'Classes de palavras e verbos', 2, 'lp:4.2 lp:5.1'),
  A('p5', LP, 'Oração, período, coordenação e subordinação', 2, 'lp:5'),
  A('p6', LP, 'Concordância, regência e pronomes', 3, 'lp:5.5 lp:5.6 lp:5.8'),
  A('p7', LP, 'Crase e pontuação', 2, 'lp:5.4 lp:5.7'),
  A('p8', LP, 'Ortografia e acentuação', 1, 'lp:3'),
  A('p9', LP, 'Reescrita, paralelismo e formalidade', 3, 'lp:6'),
  A('p10', LP, 'Correspondência oficial', 1, 'lp:7'),

  A('c1', DC, 'Teoria, história e interpretação da Constituição', 2, 'DC:1.1 DC:2.1 DC:3.2 dc:1 dc:2 dc:5'),
  A('c2', DC, 'Eficácia das normas e princípios fundamentais', 2, 'DC:3.1 DC:5.1'),
  A('c3', DC, 'Poder constituinte, recepção, emendas e revisão', 2, 'DC:1.2 DC:2.2 dc:3 dc:4.5'),
  A('c4', DC, 'Controle de constitucionalidade', 3, 'DC:7 dc:4'),
  A('c5', DC, 'Direitos e garantias fundamentais', 3, 'DC:5.2 dc:6', { junto: 0.7, resto: 'enap' }),
  A('c6', DC, 'Administração Pública e servidores na Constituição', 2, 'DC:8.2 dc:7 da:3.2'),
  A('c7', DC, 'Organização do Estado, federalismo e competências', 2, 'DC:4 DC:6.1'),
  A('c8', DC, 'Organização dos Poderes', 3, 'DC:6.2'),
  A('c9', DC, 'Ordem econômica', 2, 'DC:9.3 dc:8.2 dc:8.3'),
  A('c10', DC, 'Advocacia pública', 2, 'DC:8.1'),
  A('c11', DC, 'Ordem social e ADCT', 2, 'DC:10'),
  A('t1', DC, 'Tributação na Constituição', 3, 'DC:9.1'),
  A('f1', DF, 'Finanças públicas e orçamento na Constituição', 2, 'DC:9.2 dc:8'),

  A('a1', DA, 'Regime jurídico e princípios', 2, 'DA:1.1 da:1 da:5 de:4'),
  A('a2', DA, 'Poderes da Administração: regulamentar e de polícia', 2, 'DA:2 DA:6 DA:10 da:4 de:7'),
  A('a3', DA, 'Atos administrativos', 3, 'DA:5 da:2 de:1', { junto: 0.7, resto: 'anpd' }),
  A('a4', DA, 'Organização administrativa e competência', 2, 'DA:3 DA:4.1 da:6 da:9', { junto: 0.9, resto: 'anpd' }),
  A('a5', DA, 'Agentes públicos e Lei 8.112', 3, 'DA:16 da:3 de:3 et:2'),
  A('a6', DA, 'Processo administrativo, prescrição e decadência', 3, 'DA:7 DA:20 da:8 de:1.7 de:6 et:3.2'),
  A('a7', DA, 'Controle da Administração e improbidade', 3, 'DA:18.1 da:7 de:2'),
  A('a8', DA, 'Lei de Acesso à Informação', 2, 'DA:18.2 da:10', { junto: 0.6, resto: 'anpd' }),
  A('a9', DA, 'Responsabilidade civil do Estado', 2, 'DA:19'),
  A('a10', DA, 'Serviços públicos, bens, estatais e terceiro setor', 2, 'DA:4.2 DA:12 DA:14 DA:17'),
  A('a11', DA, 'Licitações e contratos (Lei 14.133)', 3, 'DA:8 DA:9'),
  A('a12', DA, 'Concessões, permissões e PPPs', 2, 'DA:13'),
  A('a13', DA, 'Intervenção do Estado na propriedade', 2, 'DA:11'),

  A('s1', PC, 'Normas fundamentais, competência e cooperação', 2, 'PC:1'),
  A('s2', PC, 'Fazenda Pública em juízo', 3, 'PC:2'),
  A('s3', PC, 'Procedimento, defesa e provas', 3, 'PC:3'),
  A('s4', PC, 'Tutelas provisórias, decisões e coisa julgada', 3, 'PC:4'),
  A('s5', PC, 'Precedentes e demandas repetitivas', 3, 'PC:5'),
  A('s6', PC, 'Ação rescisória, reclamação e recursos', 3, 'PC:6'),
  A('s7', PC, 'Recursos aos tribunais superiores', 2, 'PC:7'),
  A('s8', PC, 'Execução, precatórios e execução fiscal', 3, 'PC:8'),
  A('s9', PC, 'Processo coletivo', 2, 'PC:9'),
  A('s10', PC, 'Processos estruturais', 1, 'PC:10'),
  A('s11', PC, 'Juizados especiais federais', 2, 'PC:11'),
  A('s12', PC, 'Conciliação, mediação e arbitragem', 2, 'PC:12'),

  A('o1', CI, 'Pessoas e bens', 2, 'CI:1 CI:2'),
  A('o2', CI, 'Negócios jurídicos, prescrição e decadência', 3, 'CI:3'),
  A('o3', CI, 'Obrigações', 2, 'CI:4'),
  A('o4', CI, 'Contratos em geral', 2, 'CI:5'),
  A('o5', CI, 'Responsabilidade civil', 2, 'CI:6'),
  A('o6', CI, 'Posse, propriedade e direitos reais', 3, 'CI:7 CI:8 CI:9'),
  A('o7', CI, 'Sucessões', 2, 'CI:10'),
  A('o8', CI, 'Direito do consumidor', 2, 'CI:11'),

  A('h1', DH, 'Teoria geral e hierarquia dos tratados', 2, 'DH:1'),
  A('h2', DH, 'Sistema global de proteção', 2, 'DH:2'),
  A('h3', DH, 'Sistema Interamericano e controle de convencionalidade', 3, 'DH:3'),
  A('h4', DH, 'Proteção de grupos vulnerabilizados', 3, 'DH:4'),
  A('h5', DH, 'Empresas, tecnologia, clima e justiça de transição', 2, 'DH:5'),

  A('u1', PP, 'Fundamentos e ciclo das políticas públicas', 2, 'PP:1 PP:2'),
  A('u2', PP, 'Governança e participação social', 1, 'PP:3'),
  A('u3', PP, 'Políticas públicas, direitos fundamentais e controle judicial', 2, 'PP:4 PP:6'),
  A('u4', PP, 'Advocacia Pública nas políticas públicas', 1, 'PP:5'),

  A('j1', TG, 'Ética, justiça e conceito de direito', 2, 'TG:1 TG:2 TG:3'),
  A('j2', TG, 'Norma, fontes e ordenamento jurídico', 2, 'TG:4 TG:5 TG:6 TG:7'),
  A('j3', TG, 'Interpretação e decisão', 2, 'TG:9 TG:10'),
  A('j4', TG, 'Direito interno e ordem internacional', 1, 'TG:11'),
  A('j5', TG, 'Teoria política e sociologia do direito', 2, 'TG:12 TG:13'),

  A('d1', PD, 'LGPD: âmbito, conceitos e princípios', 2, 'DD:1.2 pd:1 pd:2 lg:1', { junto: 0.8, resto: 'anpd' }),
  A('d2', PD, 'LGPD: hipóteses legais e direitos dos titulares', 3, 'DD:1.2 pd:2.4 pd:2.5 lg:2 lg:3', { junto: 0.7, resto: 'anpd' }),
  A('d3', PD, 'LGPD: agentes, poder público e sanções na lei', 3, 'DD:1.2 pd:2.6 pd:2.7 pd:2.11 pd:2.12 lg:4 lg:7 lg:8.3', { junto: 0.6, resto: 'anpd' }),
  A('d4', PD, 'Governança, segurança e incidentes (Resolução 15)', 3, 'pd:2.9 lg:5 lg:9'),
  A('d5', PD, 'Encarregado, pequeno porte e transferência internacional', 3, 'pd:2.8 pd:2.10 lg:4.3 lg:4.5 lg:4.6 lg:6'),
  A('d6', PD, 'Fiscalização, processo sancionador e dosimetria', 3, 'de:8 de:9 lg:8'),
  A('d7', PD, 'ANPD: competências, regimento e dados de crianças', 2, 'pd:5 lg:10 lg:11'),
  A('i1', DD, 'Inteligência artificial: transparência, vieses e dados pessoais', 2, 'DD:2.1 rg:12 dd:6', { junto: 0.5, resto: 'anpd' }),
  A('m1', DD, 'Marco Civil: direitos e responsabilidade', 3, 'DD:1.1 pd:4 dd:2'),
  A('m2', DD, 'Decretos de 2026 e regulação de plataformas', 3, 'pd:4.1 pd:4.3 dd:2.7 dd:2.8 dd:3'),
  A('m3', DD, 'Direito digital cível, do consumidor e processual', 2, 'DD:1.3 DD:2.2 dd:1 dd:4 dd:5'),
  A('m4', DD, 'Contratos eletrônicos e ativos digitais', 2, 'DD:3'),
  A('m5', DD, 'Prova digital', 2, 'DD:4'),

  A('e0', ET, 'Ética pública e conflito de interesses', 2, 'TG:14 et:1 et:3', { junto: 0.6, resto: 'anpd' }),
  A('q1', RG, 'Papel regulador e falhas de mercado', 2, 'rg:1'),
  A('q2', RG, 'Lei das Agências e entidades reguladoras', 2, 'DA:15.1 rg:2 rg:10 rg:11 da:11 de:5'),
  A('q3', RG, 'Governança, agenda e avaliação regulatória', 2, 'DA:15.2 rg:3 rg:4 rg:5 rg:6 rg:7 rg:8 rg:9', { junto: 0.4, resto: 'anpd' }),
  A('q4', RG, 'LINDB e Liberdade Econômica', 2, 'DA:1.2 DA:15.3 TG:8 rg:13 rg:14'),
  A('e1', EC, 'ECA Digital: direitos e proteção integral', 2, 'pd:3 ec:1 ec:2 ec:3'),
  A('e2', EC, 'ECA Digital: riscos e aferição de idade', 3, 'pd:3.6 pd:3.7 ec:4 ec:5'),
  A('e3', EC, 'Supervisão parental, publicidade e design manipulativo', 2, 'pd:3.8 pd:3.9 ec:6 ec:7 ec:8'),
  A('e4', EC, 'Violências, remoção de conteúdo, governança e IA', 2, 'pd:3.10 pd:3.11 pd:3.12 ec:9 ec:10 dd:6.2'),
];

// Pedidas para o ciclo, mas sem programa próprio em nenhum dos dois editais. Só entram no cronograma se a pessoa ligar.
export const FORA = [
  { id: 'z2', d: 'Direito Empresarial', nome: 'Direito Empresarial: visão geral', peso: 1, refs: [], perto: 'O ENAP cobra pessoas jurídicas em Direito Civil e empresas estatais em Administrativo.' },
  { id: 'z4', d: 'Direito do Trabalho', nome: 'Direito do Trabalho: visão geral', peso: 1, refs: [], perto: 'O ENAP cobra só empregados públicos, em Agentes públicos.' },
];

// A Receita saiu do plano em 01/01/2027. O que já tinha sido estudado para ela continua no histórico.
const ANTIGOS = [
  ['f2', 'Direito Financeiro', 'Funções econômicas do Estado e receitas públicas'],
  ['n1', 'Língua Inglesa', 'Leitura e interpretação de textos em inglês'],
  ['r1', 'Raciocínio Lógico-Matemático e Estatística', 'Lógica e raciocínio'],
  ['r2', 'Raciocínio Lógico-Matemático e Estatística', 'Aritmética, geometria e contagem'],
  ['r3', 'Raciocínio Lógico-Matemático e Estatística', 'Estatística descritiva e probabilidade'],
  ['r4', 'Raciocínio Lógico-Matemático e Estatística', 'Inferência, correlação e regressão'],
  ['g1', 'Administração Geral e Pública', 'Teorias, funções e planejamento'],
  ['g2', 'Administração Geral e Pública', 'Comportamento organizacional e pessoas'],
  ['g3', 'Administração Geral e Pública', 'Resultados, processos, projetos e riscos'],
  ['g4', 'Administração Geral e Pública', 'Governança, governo digital e políticas públicas'],
  ['b1', 'Fluência em Dados', 'Análise, visualização, governança e qualidade de dados'],
  ['b2', 'Fluência em Dados', 'Versionamento, SQL, Python, R e bancos de dados'],
  ['b3', 'Fluência em Dados', 'Big Data, nuvem e ciência de dados'],
  ['b4', 'Fluência em Dados', 'Aprendizado de máquina, IA generativa e política de IA da Receita'],
  ['b5', 'Fluência em Dados', 'Segurança da informação'],
  ['k1', 'Contabilidade Geral', 'Estrutura conceitual e patrimônio'],
  ['k2', 'Contabilidade Geral', 'Contas, escrituração e balancete'],
  ['k3', 'Contabilidade Geral', 'Provisões, depreciação e intangíveis'],
  ['k4', 'Contabilidade Geral', 'Operações financeiras, folha e mercadorias'],
  ['k5', 'Contabilidade Geral', 'Resultado e demonstrações contábeis'],
  ['t2', 'Direito Tributário', 'Tributos e legislação tributária'],
  ['t3', 'Direito Tributário', 'Obrigação, sujeição e responsabilidade'],
  ['t4', 'Direito Tributário', 'Crédito tributário'],
  ['t5', 'Direito Tributário', 'Administração tributária, Código do Contribuinte e processo fiscal'],
  ['v1', 'Direito Previdenciário', 'Seguridade social e legislação previdenciária'],
  ['v2', 'Direito Previdenciário', 'Regime Geral, segurados e dependentes'],
  ['v3', 'Direito Previdenciário', 'Custeio, salário de contribuição e ilícitos'],
  ['l1', 'Legislação Tributária', 'Imposto de Renda da pessoa física'],
  ['l2', 'Legislação Tributária', 'Imposto de Renda da pessoa jurídica e CSLL'],
  ['l3', 'Legislação Tributária', 'PIS/Pasep e Cofins'],
  ['l4', 'Legislação Tributária', 'IPI, IOF, ITR e Cide-Combustíveis'],
  ['l5', 'Legislação Tributária', 'CBS e Imposto Seletivo'],
  ['l6', 'Legislação Tributária', 'Simples Nacional'],
  ['x1', 'Legislação Aduaneira', 'Jurisdição, controle e despacho aduaneiro'],
  ['x2', 'Legislação Aduaneira', 'Regimes aduaneiros especiais'],
  ['x3', 'Legislação Aduaneira', 'Impostos de Importação e de Exportação'],
  ['x4', 'Legislação Aduaneira', 'Demais tributos e tributação diferenciada'],
  ['x5', 'Legislação Aduaneira', 'Infrações, processos, facilitação e conformidade'],
].map(([id, d, nome]) => ({ id, d, nome, peso: 1, itens: 0, classe: 'receita', pontos: { enap: 0, anpd: 0 } }));

export const CLASSES = { integral: 'Integralmente comum', parcial: 'Parcialmente comum', enap: 'Exclusivo ENAP', anpd: 'Exclusivo ANPD', fora: 'Fora dos dois editais', receita: 'Receita, fora do plano' };
export const NOMES = { enap: 'ENAP', anpd: 'ANPD' };

const concursoDe = ref => /^[A-Z]/.test(ref) ? 'enap' : 'anpd';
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
export const ASSUNTO = new Map([...ASSUNTOS, ...FORA, ...ANTIGOS].map(a => [a.id, a]));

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
const DO_BANCO = { 'ECA Digital': EC, 'LGPD': PD, 'Normas da ANPD': PD, 'Regulação': RG, 'Ética': ET, 'Teoria Geral do Direito': TG };
export const materia = d => DO_BANCO[d] ?? d;
