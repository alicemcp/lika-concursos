// Tela de fora do celular que dobra: quando usar o modo curto e quais questões cabem nele.
// Medido nas capturas do Z Flip 8 da Alice: 948 x 1048 pixels, e o app usa 948 x 839, acima da faixa das câmeras.
// Aberto, o celular tem 1080 x 2520 pixels, uns 360 x 840 em CSS.
const MAIOR_LADO = 700, PROPORCAO = 1.6, LARGURA_FISICA = 1050, LARGURA_CERTA = 440;

// Usa a tela, não a janela: o teclado aberto e a letra maior encolhem a janela e não podem ligar este modo.
// A largura separa a tela de fora do celular aberto com dois apps dividindo a tela, que também fica quase quadrado.
export function ehTelaDeFora({ largura, altura, densidade, toque }) {
  const maior = Math.max(largura, altura), menor = Math.min(largura, altura);
  return !!toque && menor > 0 && maior <= MAIOR_LADO && maior / menor < PROPORCAO
    && (largura >= LARGURA_CERTA || largura * densidade <= LARGURA_FISICA);
}

// Na tela de fora do Z Flip 8 a janela não segue a tela: a página recebe 592 x 524 e a tela diz 396 x 437.
// Por isso, a ampliação e a faixa das câmeras saem só da janela. O layout é desenhado para uns 400 de largura.
export const ampliacao = largura => Math.min(2, Math.max(1, largura / 400));

// Em tela cheia, o app fica mais alto que largo e chega à faixa de baixo, onde estão as câmeras, à direita.
export function faixaDasCameras({ largura, altura }) {
  const p = altura / largura;
  return p > 1.02 && p < 1.3 ? Math.ceil(largura * .22) : 0;
}

export function cabeNaTelaDeFora(q) {
  if (q.texto || q.enunciado.includes('```')) return false;
  return q.alternativas ? q.enunciado.length <= 160 && q.alternativas.every(a => a.length <= 40) : q.enunciado.length <= 240;
}
