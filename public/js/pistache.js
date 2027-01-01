// A outra cachorra: quando ela aparece ao lado da Nocciola. Sem tela e sem rede.
// É uma surpresa rara. Nunca entra na tela de questão, e o app não a anuncia.
import { entre } from './plano.js';

const INTERVALO = 7 * 864e5, PASSEIOS_ATE_A_ESTREIA = 10;

// pistache e nocciola: a expressão de cada uma.
export const CENAS = {
  estreia: { pistache: 'susto', nocciola: 'ops', fala: 'Ai! De onde você saiu?' },
  vinte: { pistache: 'feliz', nocciola: 'happy', fala: 'Vinte! Hoje a festa é em dupla.' },
  semErro: { pistache: 'pisca', nocciola: 'happy', fala: 'Nenhum erro. Ela viu tudo.' },
  pausa: { pistache: 'tedio', nocciola: 'sleep', fala: 'Ela sempre ronca assim.' },
  mimo: { pistache: 'lado', nocciola: 'happy', fala: 'E o meu, cadê?' },
  petisco: { pistache: 'triste', nocciola: 'idle', fala: 'Sobrou um petisco aí?' },
  brava: { pistache: 'brava', nocciola: 'birra', fala: 'Ela comeu o último petisco.' },
  segredo: { pistache: 'pisca', nocciola: 'idle', fala: 'Psiu. Ninguém viu nada.' },
  vespera: { pistache: 'feliz', nocciola: 'happy', fala: 'Amanhã é o dia. Vamos com você.' },
  prova: { pistache: 'feliz', nocciola: 'happy', fala: 'É hoje! Nós duas na torcida.' },
};
const SORTEADAS = ['vinte', 'semErro', 'pausa', 'mimo', 'petisco', 'brava'];
const EXPRESSAO = { feliz: 'eufórica', pisca: 'piscando um olho', susto: 'assustada', triste: 'de cara triste', brava: 'brava', lado: 'olhando de lado', tedio: 'entediada' };
export const descricao = cena => `Outra boston terrier, ${EXPRESSAO[CENAS[cena].pistache]}`;

// n: passeios terminados antes da estreia. estreia e ultima: quando ela apareceu, 0 se ainda não.
export const contador = () => ({ n: 0, estreia: 0, ultima: 0 });
export const contarPasseio = e => e.estreia ? e : { ...e, n: e.n + 1 };
export function registrar(e, cena, agora) {
  if (cena === 'estreia') return { ...e, estreia: agora, ultima: agora };
  return SORTEADAS.includes(cena) ? { ...e, ultima: agora } : e;
}
export const juntarPistache = (a, b) => Object.fromEntries(Object.entries(contador()).map(([k, zero]) => [k, Math.max(a?.[k] ?? zero, b?.[k] ?? zero)]));

export const podeAparecer = vista => !['questao', 'foraQuestao', 'nota'].includes(vista);

// momento: { tipo: 'inicio' | 'fim' | 'pausa' | 'mimo' | 'casa' | 'segredo' }. No fim, também tamanho, n, a e e.
export function escolher(momento, { estado, agora, hoje, provas, sorte = Math.random }) {
  const { tipo } = momento;
  if (tipo === 'segredo') return 'segredo';
  if (tipo === 'inicio') {
    const faltam = [provas.enap, provas.anpd].map(d => entre(hoje, d));
    return faltam.includes(0) ? 'prova' : faltam.includes(1) ? 'vespera' : null;
  }
  if (!estado.estreia) return tipo === 'fim' && estado.n >= PASSEIOS_ATE_A_ESTREIA ? 'estreia' : null;
  if (agora - estado.ultima < INTERVALO) return null;
  const um = x => sorte() < 1 / x;
  if (tipo === 'pausa') return um(15) ? 'pausa' : null;
  if (tipo === 'mimo') return um(6) ? 'mimo' : null;
  if (tipo === 'casa') return um(30) ? (sorte() < 0.5 ? 'petisco' : 'brava') : null;
  const { tamanho, n, a, e } = momento;
  if (n < tamanho || tamanho < 10) return null;
  if (!e && a) return um(4) ? 'semErro' : tamanho === 20 && um(12) ? 'vinte' : null;
  return tamanho === 20 && um(12) ? 'vinte' : null;
}
