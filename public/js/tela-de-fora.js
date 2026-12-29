// Tela de fora do celular que dobra: quando usar o modo curto e quais questões cabem nele.
// Medido na captura do Z Flip 8 da Alice: a tela de fora tem 948 x 1048 pixels, que viram uns 599 x 662 em CSS.
// O app ocupa 599 x 530, acima da faixa das câmeras. Aberto, o celular tem 1080 x 2520 pixels, uns 360 x 840 em CSS.
const MAIOR_LADO = 700, PROPORCAO = 1.6, LARGURA_FISICA = 1050, LARGURA_CERTA = 440;

// Usa a tela, não a janela: o teclado aberto e a letra maior encolhem a janela e não podem ligar este modo.
// A largura separa a tela de fora do celular aberto com dois apps dividindo a tela, que também fica quase quadrado.
export function ehTelaDeFora({ largura, altura, densidade, toque }) {
  const maior = Math.max(largura, altura), menor = Math.min(largura, altura);
  return !!toque && menor > 0 && maior <= MAIOR_LADO && maior / menor < PROPORCAO
    && (largura >= LARGURA_CERTA || largura * densidade <= LARGURA_FISICA);
}

// Lá fora o Android encolhe tudo: a letra sai com pouco mais da metade do tamanho que tem no celular aberto. Isto devolve o tamanho.
export function ampliacao({ largura, densidade }) {
  return Math.min(1.6, Math.max(1, largura / 400, 2.4 / densidade));
}

// Com a proporção "cheia", o app passa por trás das câmeras, na faixa de baixo. Nada importante pode ficar ali.
export function faixaDasCameras({ largura, altura, janela }) {
  const p = altura / largura;
  return p > 1.05 && p < 1.3 && janela > altura * .85 ? Math.ceil(altura * .2) : 0;
}

export function cabeNaTelaDeFora(q) {
  if (q.texto || q.enunciado.includes('```')) return false;
  return q.alternativas ? q.enunciado.length <= 160 && q.alternativas.every(a => a.length <= 40) : q.enunciado.length <= 240;
}
