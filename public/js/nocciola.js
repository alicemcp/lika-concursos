// Nocciola em 2D: formas chapadas e pincel seco. O desenho muda conforme o humor.
const PRETO = '#2c2728', PELO = '#54413a', BRANCO = '#f3eadf', SOMBRA = '#d8c9ba', GRIS = '#b5aaa1', CANELA = '#c69a76', FOCINHO = '#40373a', NARIZ = '#161213', LINGUA = '#e58a92', BOCA = '#6b2130';

const HUMOR = {
  idle:  { fala: 'com um sorriso maroto', giro: -2, dx: 0, dy: 0, olho: 'aberto', ir: 35, px: -9, py: 1, sob: [4, -16], lid: .24, boca: 'maroto', orelha: [0, 0] },
  think: { fala: 'curiosa, de cabeça inclinada', giro: 11, dx: 14, dy: 4, olho: 'aberto', ir: 34, px: 7, py: -10, sob: [-10, 6], boca: 'lado', orelha: [-6, 12] },
  happy: { fala: 'eufórica, de boca aberta', giro: -5, dx: 0, dy: -20, olho: 'aberto', ir: 37, px: -3, py: -5, sob: [-12, -12], boca: 'euforia', orelha: [-16, 16] },
  ops:   { fala: 'surpresa, de olhos arregalados', giro: -3, dx: 10, dy: -8, olho: 'susto', ir: 17, px: -4, py: 2, sob: [-18, -18], boca: 'susto', orelha: [10, -12] },
  birra: { fala: 'fazendo birra, de olhos fechados', giro: 6, dx: 8, dy: 14, olho: 'birra', ir: 0, px: 0, py: 0, sob: [16, 18], boca: 'birra', orelha: [-20, 24] },
  sleep: { fala: 'cochilando', giro: 7, dx: -4, dy: 44, olho: 'dorme', ir: 0, px: 0, py: 0, sob: [2, 2], boca: 'dorme', orelha: [-26, 30] },
};

// Fios de pincel com desenho sempre igual, para não tremer entre telas.
function fios(semente, n, x, y, larg, alt, ang, comp, cor, esp = 3) {
  let s = semente;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = (ang + (r() - .5) * 34) * Math.PI / 180, l = comp * (.55 + r() * .7), px = x + (r() - .5) * larg, py = y + (r() - .5) * alt;
    d += `M${px.toFixed(1)} ${py.toFixed(1)}q${(Math.cos(a) * l * .5 + 2).toFixed(1)} ${(Math.sin(a) * l * .5 - 2).toFixed(1)} ${(Math.cos(a) * l).toFixed(1)} ${(Math.sin(a) * l).toFixed(1)}`;
  }
  return `<path d="${d}" fill="none" stroke="${cor}" stroke-width="${esp}" stroke-linecap="round"/>`;
}

function olho(x, y, k, h, perto) {
  const lado = perto ? 1 : -1;
  if (h.olho === 'dorme') return `<path d="M${x - 40 * k} ${y + 4}q${40 * k} 30 ${80 * k} -2" fill="none" stroke="#d5cbc2" stroke-width="8" stroke-linecap="round"/><path d="M${x + lado * 40 * k} ${y + 4}l${lado * 12} -4M${x + lado * 30 * k} ${y + 14}l${lado * 11} 5" stroke="#d5cbc2" stroke-width="5" stroke-linecap="round"/>${fios(perto ? 7 : 5, 6, x, y - 14, 60 * k, 8, 0, 16, PELO)}`;
  if (h.olho === 'birra') return `<path d="M${x - 42 * k} ${y + (perto ? 8 : -12)}Q${x} ${y + 8} ${x + 42 * k} ${y + (perto ? -12 : 8)}" fill="none" stroke="#d5cbc2" stroke-width="8" stroke-linecap="round"/><path d="M${x - 30 * k} ${y + 24}q${30 * k} 10 ${58 * k} -4M${x - 26 * k} ${y - 20}q${26 * k} 12 ${54 * k} 0" fill="none" stroke="${GRIS}" stroke-width="4" stroke-linecap="round"/>`;
  const R = h.olho === 'susto' ? 52 : 45, ix = x + h.px * k, iy = y + h.py;
  const id = `olho-${perto ? 'p' : 'l'}`;
  return `<clipPath id="${id}"><ellipse cx="${x}" cy="${y}" rx="${R * k}" ry="${R}"/></clipPath>
<ellipse cx="${x}" cy="${y}" rx="${R * k + 6}" ry="${R + 6}" fill="${NARIZ}"/>
<g clip-path="url(#${id})"><ellipse cx="${x}" cy="${y}" rx="${R * k}" ry="${R}" fill="#fbf6ee"/><ellipse cx="${ix}" cy="${iy}" rx="${h.ir * k + 1}" ry="${h.ir + 1}" fill="#4a2a1c"/><ellipse cx="${ix}" cy="${iy}" rx="${h.ir * k * .74}" ry="${h.ir * .74}" fill="${NARIZ}"/><ellipse cx="${ix + 11 * k}" cy="${iy - h.ir * .38}" rx="${h.ir * .24}" ry="${h.ir * .27}" fill="#fff"/><circle cx="${ix - 11 * k}" cy="${iy + h.ir * .42}" r="${h.ir * .1}" fill="#fff" opacity=".8"/>
${h.lid ? `<path d="M${x - 64} ${y - 70}H${x + 64}V${y - R + R * 2 * h.lid - (perto ? -4 : 6)}Q${x} ${y - R + R * 2 * h.lid - 6} ${x - 64} ${y - R + R * 2 * h.lid + (perto ? -8 : 4)}Z" fill="${PRETO}" stroke="${NARIZ}" stroke-width="7"/>` : ''}<g class="palpebra"><rect x="${x - 60}" y="${y - 60}" width="120" height="120" fill="${PRETO}"/><path d="M${x - 40 * k} ${y + 26}q${40 * k} 18 ${80 * k} 0" fill="none" stroke="${NARIZ}" stroke-width="7"/></g></g>`;
}

const LABIO = `fill="none" stroke="${NARIZ}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"`;
const BOCAS = {
  maroto: `<path d="M226 402V432Q186 470 130 440M226 432Q272 476 338 446Q362 434 368 408" ${LABIO}/><path d="M360 402q14 0 20 10" ${LABIO}/><path d="M258 453l7 -15 9 17z" fill="#fff"/>`,
  lado: `<path d="M226 402V430Q196 462 152 444M226 430Q252 456 292 440Q312 430 322 442" ${LABIO}/>`,
  birra: `<path d="M226 402V424Q176 424 132 468M226 424Q290 420 344 462" ${LABIO}/><path d="M192 474q34 -12 72 0" fill="none" stroke="${GRIS}" stroke-width="5" stroke-linecap="round"/>`,
  dorme: `<path d="M226 402V432Q186 466 134 448M226 432Q274 470 336 450" ${LABIO}/><path d="M236 446q18 8 38 4q4 34 -16 36q-22 0 -22 -40z" fill="${LINGUA}"/>`,
  susto: `<path d="M182 462Q178 424 226 422Q276 424 276 466Q276 530 230 532Q184 530 182 462Z" fill="${BOCA}" stroke="${NARIZ}" stroke-width="8"/><path d="M194 500q34 -26 70 0q-8 26 -34 26q-28 0 -36 -26z" fill="${LINGUA}"/>`,
  euforia: `<path d="M116 414Q168 440 226 420Q290 442 362 408Q376 500 330 566Q290 616 236 612Q176 606 144 548Q112 486 116 414Z" fill="${BOCA}" stroke="${NARIZ}" stroke-width="9" stroke-linejoin="round"/><path d="M160 540Q186 480 238 500Q296 474 326 534Q304 590 240 594Q184 590 160 540Z" fill="${LINGUA}"/><path d="M240 506q-6 34 2 66" fill="none" stroke="#c76670" stroke-width="6" stroke-linecap="round"/><path d="M178 582l6 -24 16 32zM290 594l14 -34 10 18z" fill="#fff"/><path d="M134 424l10 26 14 -20zM330 424l-4 26 -14 -20z" fill="#fff"/>`,
};

function cabeca(h, on) {
  const aberta = h.boca === 'euforia', oval = h.boca === 'susto';
  const [oe, od] = h.orelha, [se, sd] = h.sob;
  const queixo = aberta ? 'Q362 640 236 646Q120 636 102 470' : oval ? 'Q330 560 232 562Q134 556 104 470' : 'Q350 512 232 514Q124 510 102 468';
  return `<g class="cabeca" style="transform:translate(${h.dx}px,${h.dy}px) rotate(${h.giro}deg)">
<g class="orelha" style="--a:${oe}deg;transform-origin:172px 210px"><path d="M138 226Q112 132 138 78Q150 50 170 74Q206 118 224 188Z" fill="${PRETO}"/><path d="M154 194Q138 130 152 96Q180 132 192 176Z" fill="#6b5052"/></g>
<g class="orelha dir" style="--a:${od}deg;transform-origin:412px 220px"><path d="M362 196Q374 84 432 46Q470 26 484 68Q500 138 470 196Q492 214 474 240Q452 262 424 262Z" fill="${PRETO}"/><path d="M394 192Q404 108 442 78Q464 76 462 118Q460 176 432 214Z" fill="#6b5052"/>${fios(31, 9, 420, 214, 44, 26, -74, 30, GRIS)}</g>
<path d="M112 306Q104 196 208 166Q300 140 398 176Q484 214 488 326Q490 432 424 488Q380 522 330 512L120 470Q104 390 112 306Z" fill="${PRETO}"/>
${fios(11, 16, 440, 330, 60, 150, 100, 30, PELO, 4)}${fios(13, 7, 440, 270, 40, 40, 80, 26, PELO, 4)}
<path d="M198 170Q246 148 322 158Q300 216 294 262Q288 300 306 318L196 322Q206 296 200 262Q194 214 198 170Z" fill="${BRANCO}"/>
<path d="M208 318Q214 288 246 284Q282 286 298 318Q252 300 208 318Z" fill="${CANELA}" opacity=".55"/>
<path d="M102 468Q92 392 146 330Q188 294 240 296Q316 298 352 344Q400 402 384 458${queixo}Z" fill="${BRANCO}"/>
<path d="M352 344Q400 402 384 458Q380 470 372 474Q378 420 334 370Z" fill="${CANELA}" opacity=".5"/>
<path d="M122 456Q112 396 158 346Q194 314 236 314Q300 316 332 358Q372 408 362 452${aberta ? 'Q346 616 236 624Q140 616 122 456' : oval ? 'Q320 540 232 544Q146 538 122 456' : 'Q336 494 232 498Q138 494 122 456'}Z" fill="${FOCINHO}"/>
${fios(17, 14, 330, 428, 50, 80, 70, 20, GRIS)}${fios(19, 9, 146, 432, 30, 70, 110, 18, GRIS)}
${BOCAS[h.boca]}
<path d="M160 350Q164 322 226 320Q290 322 294 352Q292 384 254 396Q226 406 198 396Q162 384 160 350Z" fill="${NARIZ}"/><path d="M182 340Q200 328 236 330" fill="none" stroke="#6d6467" stroke-width="7" stroke-linecap="round"/><path d="M178 364q10 -12 24 -2q-4 14 -16 12zM276 364q-10 -12 -24 -2q4 14 16 12z" fill="#000"/>
<g fill="${GRIS}"><circle cx="150" cy="412" r="3.5"/><circle cx="166" cy="424" r="3.5"/><circle cx="318" cy="412" r="3.5"/><circle cx="302" cy="424" r="3.5"/><circle cx="332" cy="398" r="3.5"/></g>
${olho(158, 284, .8, h, false)}${olho(368, 280, 1, h, true)}
<g transform="translate(0 ${se})">${fios(23, 11, 150, 222, 44, 12, 165, 22, GRIS, 4)}</g><g transform="translate(0 ${sd})">${fios(29, 15, 350, 220, 62, 14, 10, 26, GRIS, 4)}</g>
${fios(37, 12, 430, 400, 50, 70, 105, 26, GRIS)}
${on.includes('oculos') ? `<g fill="none" stroke="#a8642a" stroke-width="11"><ellipse cx="156" cy="284" rx="56" ry="64"/><ellipse cx="368" cy="280" rx="70" ry="68"/><path d="M211 272Q254 246 299 268M437 270L484 258" stroke-linecap="round"/></g>` : ''}
${on.includes('laco') ? '<g transform="translate(392 176) rotate(20)"><path d="M0 0Q-30 -44 -62 -30Q-70 6 -54 30Q-26 30 0 0ZM0 0Q30 -44 62 -30Q70 6 54 30Q26 30 0 0Z" fill="#c23a56"/><path d="M-16 -6L-46 -10M16 -6L46 -10" stroke="#8d1f39" stroke-width="5" stroke-linecap="round"/><ellipse rx="15" ry="18" fill="#8d1f39"/></g>' : ''}
</g>`;
}

function desenho(humor, on) {
  const h = HUMOR[humor];
  return `<svg viewBox="0 0 640 900" aria-hidden="true"><defs><filter id="pincel" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="7" xChannelSelector="R" yChannelSelector="G"/></filter></defs>
<ellipse cx="350" cy="868" rx="240" ry="22" fill="#000" opacity=".16"/>
<g filter="url(#pincel)"><g class="corpo">
<path d="M560 800Q606 792 606 750Q604 722 590 728Q584 762 548 762Z" fill="${PRETO}"/>
<path d="M404 440Q520 500 552 640Q592 740 570 826Q560 866 520 868H330L250 700Z" fill="${PRETO}"/>
${fios(41, 26, 500, 690, 90, 210, 96, 40, PELO, 5)}
<path d="M446 404Q520 436 536 500Q540 532 500 528L440 500Z" fill="${BRANCO}"/>
<path d="M450 836Q500 818 552 838Q572 868 548 872H446Q430 856 450 836Z" fill="${BRANCO}"/>
<path d="M148 480Q112 560 128 640Q140 700 168 720L260 730Z" fill="${PRETO}"/>
<path d="M152 640Q138 740 150 842Q150 862 172 864H226Q246 862 240 836Q232 740 262 660Z" fill="${PRETO}"/>
<path d="M148 838Q190 818 240 836Q254 868 228 872H160Q134 868 148 838Z" fill="${SOMBRA}"/>
<path d="M176 440Q136 540 170 640Q196 716 262 742Q330 760 388 716Q460 650 466 540L470 430Z" fill="${BRANCO}"/>
<path d="M308 700Q302 790 314 842Q318 868 344 870H410Q434 866 430 838Q424 760 452 640Z" fill="${BRANCO}"/>
<path d="M398 700Q372 716 378 748Q392 774 412 754Q420 724 398 700Z" fill="${PRETO}"/>
<path d="M334 868v-20M362 870v-22M390 868v-20M176 870v-18M202 870v-18M478 870v-16M508 870v-16" stroke="${GRIS}" stroke-width="5" stroke-linecap="round"/>
<path d="M170 500Q240 580 340 566Q430 548 466 470L470 430L176 440Z" fill="${SOMBRA}"/>
${fios(43, 22, 300, 640, 170, 90, 80, 34, SOMBRA, 5)}
${on.includes('bandana') ? `<path d="M156 516Q290 606 472 500L478 536Q430 580 392 596Q330 690 276 712Q222 660 196 584Q166 566 152 548Z" fill="#1f6f78"/><path d="M196 584Q290 622 392 596" fill="none" stroke="#154f57" stroke-width="6" stroke-linecap="round"/><g fill="#f0dfba"><circle cx="246" cy="622" r="7"/><circle cx="290" cy="634" r="7"/><circle cx="334" cy="622" r="7"/><circle cx="268" cy="660" r="7"/><circle cx="312" cy="656" r="7"/><circle cx="220" cy="566" r="6"/><circle cx="280" cy="580" r="6"/><circle cx="340" cy="574" r="6"/><circle cx="400" cy="556" r="6"/></g>`
    : `<path d="M160 516Q290 598 472 500" fill="none" stroke="#c9353b" stroke-width="26" stroke-linecap="round"/><path d="M176 512Q292 584 456 500" fill="none" stroke="#e2676a" stroke-width="4" stroke-linecap="round"/><circle cx="288" cy="582" r="11" fill="none" stroke="#b98427" stroke-width="6"/><path d="M288 658Q246 646 246 616Q250 592 288 592Q326 592 330 616Q330 646 288 658Z" fill="#a9652f"/><path d="M248 610Q256 590 288 590Q320 590 328 610Q288 624 248 610Z" fill="#e0bd8b"/><path d="M270 624q2 14 12 22M300 626q0 10 -4 18" fill="none" stroke="#7d4620" stroke-width="4" stroke-linecap="round"/>`}
</g>${cabeca(h, on)}
${on.includes('bola') ? '<circle cx="82" cy="816" r="52" fill="#c9d64a"/><path d="M44 782Q84 806 72 866M122 784Q88 794 96 858" fill="none" stroke="#f6f4df" stroke-width="7" stroke-linecap="round"/>' : ''}
</g>
${humor === 'sleep' ? '<g class="zz" fill="currentColor" font-family="inherit" font-weight="700"><text x="540" y="140" font-size="58">z</text><text x="586" y="86" font-size="40">z</text></g>' : ''}</svg>`;
}

let atual = '';
export function mostrar(palco, humor, mimos) {
  const chave = `${humor}|${mimos}`;
  if (chave === atual) return;
  atual = chave;
  palco.className = `noc ${humor}`;
  palco.setAttribute('aria-label', `Nocciola, boston terrier preta e branca, ${HUMOR[humor].fala}`);
  palco.innerHTML = desenho(humor, mimos);
}
export { desenho };
