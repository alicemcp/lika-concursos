// Login e sincronização. O app continua funcionando sem rede.
import { SUPABASE_URL, SUPABASE_KEY } from './config.js';
import { juntar } from './nucleo.js';

export const ligada = !!(SUPABASE_URL && SUPABASE_KEY);
const LOTE = 500;
let cliente;

async function conectar() {
  if (cliente) return cliente;
  await new Promise((ok, falha) => {
    const s = document.createElement('script');
    s.src = 'vendor/supabase-2.121.0.js';
    s.onload = ok;
    s.onerror = () => { s.remove(); falha(new Error('biblioteca indisponível')); };
    document.head.append(s);
  });
  return cliente = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
}

export async function usuario() {
  const { data } = await (await conectar()).auth.getSession();
  return data.session?.user ?? null;
}

export async function entrar(email, password) {
  const { error } = await (await conectar()).auth.signInWithPassword({ email, password });
  if (error) throw error;
}

export async function sair() {
  const { error } = await (await conectar()).auth.signOut({ scope: 'local' });
  if (error) throw error;
}

const certo = ({ data, error }) => { if (error) throw error; return data; };

// Questões guardadas só na conta. null quando não deu para ler: quem chama mantém a cópia que já tem.
export async function questoesPrivadas(db) {
  db ??= await conectar();
  const lidas = [];
  for (let de = 0; ; de += LOTE) {
    const { data, error } = await db.from('questoes_privadas').select('id,concurso,dados')
      .order('ordem').order('id').range(de, de + LOTE - 1);
    if (error) return null;
    lidas.push(...data.map(x => ({ ...x.dados, id: x.id, c: x.concurso })));
    if (data.length < LOTE) return lidas;
  }
}

export async function gravarQuestoes(linhas, db) {
  db ??= await conectar();
  for (let de = 0; de < linhas.length; de += 50) {
    certo(await db.from('questoes_privadas').upsert(linhas.slice(de, de + 50), { onConflict: 'user_id,id' }));
  }
}

// db é o cliente Supabase; recebido por parâmetro para poder testar.
export async function sincronizar(ler, gravar, db) {
  db ??= await conectar();
  const respostas = [];
  for (let de = 0; ; de += LOTE) {
    const parte = certo(await db.from('respostas').select('id,questao_id,resultado,respondida_em,marcada')
      .order('respondida_em').order('id').range(de, de + LOTE - 1));
    respostas.push(...parte.map(x => ({ id: x.id, q: x.questao_id, r: x.resultado, t: Date.parse(x.respondida_em), ...x.marcada != null && { m: x.marcada } })));
    if (parte.length < LOTE) break;
  }
  const linha = certo(await db.from('progresso').select('dados').maybeSingle());
  gravar(juntar(ler(), { respostas, ...(linha?.dados ?? {}) }));

  const novas = ler().respostas.filter(x => !x.s);
  for (let de = 0; de < novas.length; de += LOTE) {
    const parte = novas.slice(de, de + LOTE);
    certo(await db.from('respostas').upsert(
      parte.map(x => ({ id: x.id, questao_id: x.q, resultado: x.r, respondida_em: new Date(x.t).toISOString(), marcada: x.m ?? null })),
      { onConflict: 'id', ignoreDuplicates: true }));
    const ids = new Set(parte.map(x => x.id)), e = ler();
    gravar({ ...e, respostas: e.respostas.map(x => ids.has(x.id) ? { ...x, s: true } : x) });
  }
  const { notas, comprados, ajustes, plano, avisos, pistache } = ler();
  const dados = { notas, comprados, ajustes, plano, avisos, pistache };
  if (JSON.stringify(dados) !== JSON.stringify(linha?.dados)) {
    certo(await db.from('progresso').upsert({ dados }, { onConflict: 'user_id' }));
  }
}
