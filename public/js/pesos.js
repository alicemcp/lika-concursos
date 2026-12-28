// Quanto cada assunto vale em cada prova: pontos da matéria no edital, repartidos pelo que mais caiu na banca.
// Só contagens. Nenhum texto de questão entra aqui.
import { ASSUNTOS, FORA, ITENS } from './matriz.js';

// Receita: pontos do edital (9.6 e 9.7), medidos (questões vezes peso).
// ANPD: o edital só dá 50 básicos e 70 específicos. A repartição dentro de cada bloco é estimada;
// os 15 de Português vêm da prova da Anatel de 2024, da mesma banca.
export const PONTOS = {
  LP: 10, LI: 8, RL: 8, DC: 8, DA: 8, AF: 8, FD: 10, CG: 32, TP: 40, LT: 44, LA: 44,
  lp: 15, et: 5, rg: 10, da: 10, pd: 10, dc: 10, de: 15, lg: 20, ec: 13, dd: 12,
};
// Questões reais por assunto. Classificação feita por IA, sem revisão de professor.
export const CAIU = {
  // FGV, Analista-Tributário 2023, sem anuladas, superadas e fora do edital atual.
  receita: {
    t1: 5, f1: 2, c8: 4, c5: 2, c6: 1, c3: 1, c4: 2, c1: 1,
    a5: 3, a7: 2, a11: 3, a4: 1, a10: 1, a6: 1, d2: 1,
    t2: 1, t3: 1, t4: 2, t5: 1, v1: 1, v2: 1, v3: 4,
    l1: 2, l2: 3, l3: 1, l4: 5, x1: 1, x2: 3, x3: 5, x4: 2, x5: 1,
    k1: 4, k3: 3, k4: 2, k5: 2, g1: 1, g3: 4, g4: 2,
    b1: 2, b2: 7, b3: 1, b4: 4, r2: 3, r3: 5, r4: 2,
  },
  // Cebraspe 2024 a 2026: ANM, Anatel, ANTT, TRF6, Telebras e SEPLAG-CE.
  anpd: {
    a1: 2, a2: 2, a3: 5, a4: 2, a5: 3, a6: 7, a7: 24, a8: 6,
    c1: 1, c3: 1, c4: 4, c5: 4, c6: 2, c9: 8, d1: 9, d2: 8, d3: 8,
    m1: 10, m3: 16, q1: 12, q2: 7, q3: 9, q4: 1, e0: 7,
  },
};
// Conteúdo novo ou sem questão da banca: zero questão não quer dizer que não cai. Vale o tamanho no edital.
export const SEM_AMOSTRA = { receita: ['l5', 'i1'], anpd: ['d4', 'd5', 'd6', 'd7', 'i1', 'm2', 'e1', 'e2', 'e3', 'e4'] };
// Bloco com amostra própria: as questões de Administrativo não dizem o que cai na matéria de Ética.
const SO_DO_BLOCO = { et: { e0: 7 } };
// Quantas questões vale o tamanho do assunto no edital. A amostra da ANPD vem de outros órgãos, então pesa menos.
const FREIO = { receita: 8, anpd: 30 };

const porId = new Map(ASSUNTOS.map(a => [a.id, a]));
for (const a of [...ASSUNTOS, ...FORA]) a.pontos = { receita: 0, anpd: 0 };
for (const a of FORA) a.pontos.anpd = 1; // sem programa no edital: um ponto simbólico quando a pessoa liga
for (const [bloco, pontos] of Object.entries(PONTOS)) {
  const c = bloco < 'a' ? 'receita' : 'anpd', folhas = new Map();
  for (const i of ITENS) if (i.d === bloco && i.folha) for (const u of i.assuntos) folhas.set(u, (folhas.get(u) ?? 0) + 1 / i.assuntos.length);
  const xs = [...folhas].map(([u, n]) => ({ u, t: porId.get(u).peso * Math.sqrt(n), n: (SO_DO_BLOCO[bloco] ?? CAIU[c])[u] ?? 0, novo: SEM_AMOSTRA[c].includes(u) }));
  const soma = (l, f) => l.reduce((s, x) => s + f(x), 0), tudo = soma(xs, x => x.t);
  const velhos = xs.filter(x => !x.novo), tv = soma(velhos, x => x.t), nv = soma(velhos, x => x.n);
  for (const x of xs) {
    const parte = x.novo ? x.t / tudo : tv / tudo * (x.n + FREIO[c] * x.t / tv) / (nv + FREIO[c]);
    porId.get(x.u).pontos[c] += pontos * parte;
  }
}
// Pontos que ainda dá para ganhar com o assunto no dia d.
export const valor = (a, d, cfg) => (d < cfg.receita ? a.pontos.receita : 0) + (d < cfg.anpd ? a.pontos.anpd : 0);
