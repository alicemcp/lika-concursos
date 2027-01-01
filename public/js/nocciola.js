// Nocciola: seis ilustrações no mesmo enquadramento. As pálpebras do cochilo servem para ela piscar.
const HUMOR = {
  idle: 'sorrindo',
  think: 'curiosa, de orelhas em pé',
  happy: 'eufórica, de boca aberta',
  ops: 'surpresa, de olhos arregalados',
  birra: 'desconfiada, olhando de lado',
  sleep: 'cochilando',
};
const AREA = 'x="400" y="150" width="1300" height="1750"';
const foto = (humor, extra = '') => `<image href="img/${humor}.webp" ${AREA} ${extra}/>`;

const MIMOS = {
  bandana: `<path d="M776 1462L842 1530 958 1558 1092 1538 1232 1470 1360 1352 1440 1158 1478 1262 1428 1398 1306 1522 1190 1586 1096 1772 1010 1846 886 1742 812 1600 768 1532Z" fill="#1f6f78"/>
<path d="M1096 1772L1190 1586 1306 1522 1428 1398 1478 1262 1440 1158 1360 1352 1232 1470 1150 1512 1122 1640Z" fill="#174f58"/>
<path d="M776 1462L842 1530 958 1558 1092 1538 1232 1470 1240 1494 1098 1566 956 1588 836 1560 772 1498Z" fill="#3b939b"/>
<g fill="#f0dfba"><circle cx="872" cy="1632" r="15"/><circle cx="968" cy="1656" r="15"/><circle cx="1066" cy="1634" r="15"/><circle cx="920" cy="1716" r="15"/><circle cx="1020" cy="1730" r="15"/><circle cx="1180" cy="1548" r="13"/><circle cx="1290" cy="1470" r="13"/><circle cx="1386" cy="1358" r="12"/></g>`,
  oculos: `<g fill="#fff" fill-opacity=".1" stroke="#a62a35" stroke-width="24" stroke-linejoin="round"><path d="M548 836L612 800 688 812 724 880 716 984 664 1044 586 1034 540 960Z"/><path d="M944 834L1030 794 1146 800 1222 858 1230 966 1170 1062 1056 1086 962 1034 926 940Z"/><path d="M724 890Q826 834 928 896M1226 890L1352 872" fill="none"/></g>
<path d="M560 842L616 812M958 842L1034 808" stroke="#e2676a" stroke-width="8" stroke-linecap="round"/>`,
  laco: `<g transform="translate(1176 636) rotate(16)"><path d="M0 0L-66 -84 -158 -78 -186 -6 -150 72 -62 66Z" fill="#c9353b"/><path d="M0 0L66 -84 158 -78 186 -6 150 72 62 66Z" fill="#b02a33"/><path d="M0 0L-150 72 -62 66ZM0 0L150 72 62 66Z" fill="#8a1d28"/><path d="M-34 -14L-128 -34M34 -14L128 -34" stroke="#e2676a" stroke-width="9" stroke-linecap="round"/><path d="M-34 -34L30 -38 40 26 -26 36Z" fill="#7a1722"/></g>`,
  bola: `<g class="bola"><circle cx="566" cy="1752" r="132" fill="#b9c93d"/><path d="M462 1670A132 132 0 0 1 690 1702Q640 1790 520 1784 456 1766 462 1670Z" fill="#d3df62"/><path d="M468 1664Q580 1722 546 1880M664 1664Q590 1730 640 1858" fill="none" stroke="#f6f4df" stroke-width="16" stroke-linecap="round"/></g>`,
};

function desenho(humor, on) {
  const mimo = k => on.includes(k) ? MIMOS[k] : '';
  const pisca = humor === 'sleep' || humor === 'birra' ? '' : `<g class="palpebra" mask="url(#olhos)">${foto('sleep')}</g>`;
  return `<svg viewBox="400 150 1300 1750" aria-hidden="true"><defs><filter id="macio"><feGaussianBlur stdDeviation="9"/></filter><mask id="olhos" maskUnits="userSpaceOnUse" ${AREA}><g fill="#fff" filter="url(#macio)"><ellipse cx="622" cy="918" rx="104" ry="112"/><ellipse cx="1072" cy="942" rx="142" ry="122"/></g></mask></defs>
${foto(humor)}${pisca}${mimo('bandana')}${mimo('oculos')}${mimo('laco')}${mimo('bola')}
<rect class="pingente" x="680" y="1320" width="520" height="580" fill="none"/>${humor === 'sleep' ? '<g class="zz" fill="currentColor" font-family="inherit" font-weight="700"><text x="1420" y="400" font-size="140">z</text><text x="1530" y="270" font-size="96">z</text></g>' : ''}</svg>`;
}

// Carrega todas de uma vez, para a troca de expressão não piscar em branco.
export const prontas = Object.keys(HUMOR).map(h => Object.assign(new Image(), { src: `img/${h}.webp` }));

// A outra só é baixada quando vai aparecer. Sem rede, a promessa falha e ela não vem.
export async function buscarPistache(expressao) {
  const img = Object.assign(new Image(), { src: `img/pistache/${expressao}.webp` });
  await img.decode();
  return img.src;
}

let atual = '';
export function mostrar(palco, humor, mimos) {
  const chave = `${humor}|${mimos}`;
  if (chave === atual) return;
  atual = chave;
  palco.className = `noc ${humor}`;
  palco.setAttribute('aria-label', `Nocciola, boston terrier preta e branca, ${HUMOR[humor]}`);
  palco.innerHTML = desenho(humor, mimos);
}
