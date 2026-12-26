// Ilustrações: ramos, bússola, mala de viagem e um medalhão por aula.
var folha = (x, y, a, k, c) => `<path transform="translate(${x} ${y}) rotate(${a}) scale(${k})" d="M0 0C-11-9-11-25 0-38C11-25 11-9 0 0Z" fill="${c}"/><path transform="translate(${x} ${y}) rotate(${a}) scale(${k})" d="M0 0V-30" stroke="#3f4f31" stroke-width="1" opacity=".55"/>`;
var ramo = (x, y, a, k, c) => { let s = `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><path d="M0 0Q8-60 0-128" stroke="#5a6b45" stroke-width="2.5" fill="none"/>`; for (let i = 0; i < 6; i++) { const Y = -14 - i * 19; s += folha(4, Y, 52, .72 - i * .05, c[i % 2]) + folha(3, Y - 8, -52, .72 - i * .05, c[(i + 1) % 2]); } return s + folha(0, -124, 0, .55, c[0]) + '</g>'; };
var flor = (x, y, k, c, c2) => `<g transform="translate(${x} ${y}) scale(${k})">${[0, 72, 144, 216, 288].map(a => `<path transform="rotate(${a})" d="M0 0C-16-8-14-28 0-27C14-28 16-8 0 0Z" fill="${c}"/><path transform="rotate(${a})" d="M0 0C4-8 10-14 9-22C14-14 10-4 0 0Z" fill="${c2}"/>`).join('')}<circle r="6" fill="#c3a05a"/><circle cx="-1.5" cy="-1.5" r="2.5" fill="#e9d29c"/></g>`;
var estrela = (x, y, k) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0-10Q1.3-1.3 10 0 1.3 1.3 0 10-1.3 1.3-10 0-1.3-1.3 0-10Z" fill="#b3914f"/>`;
var CAPA = `<svg class="art" viewBox="0 0 300 290" role="img" aria-label="Mala de viagem antiga com ramos e uma bússola">
${ramo(88, 120, -24, .92, ['#7c9065', '#92a57a'])}${ramo(212, 122, 26, .95, ['#66794f', '#849a6b'])}${ramo(150, 118, 2, .82, ['#a9b98f', '#8ea075'])}
<ellipse cx="152" cy="272" rx="134" ry="11" fill="#0d1f29" opacity=".6"/>
<path d="M118 126V108Q118 98 128 98H174Q184 98 184 108V126" fill="none" stroke="#4a2c1a" stroke-width="9"/><path d="M118 122V108Q118 98 128 98H174" fill="none" stroke="#84583a" stroke-width="3"/>
<rect x="34" y="122" width="234" height="148" rx="17" fill="#96613a"/><path d="M34 226H268V253Q268 270 251 270H51Q34 270 34 253Z" fill="#7b4c2b"/><path d="M36 138Q37 124 52 124H250Q264 124 266 136" fill="none" stroke="#c08d5f" stroke-width="3"/>
<rect x="72" y="122" width="19" height="148" fill="#55331f"/><rect x="211" y="122" width="19" height="148" fill="#55331f"/><path d="M75 122V270M214 122V270" stroke="#7d5233" stroke-width="2"/>
<rect x="68" y="176" width="27" height="19" rx="4" fill="#c3a05a"/><rect x="74" y="181" width="15" height="9" rx="2" fill="#55331f"/><rect x="207" y="176" width="27" height="19" rx="4" fill="#c3a05a"/><rect x="213" y="181" width="15" height="9" rx="2" fill="#55331f"/>
<g transform="rotate(-5 151 194)"><rect x="106" y="159" width="90" height="70" rx="6" fill="#5e3222" opacity=".35" transform="translate(3 4)"/><rect x="106" y="159" width="90" height="70" rx="6" fill="#fbf1df"/><rect x="111" y="164" width="80" height="60" rx="3" fill="none" stroke="#b3914f" stroke-width="1.5"/><text x="151" y="203" text-anchor="middle" font-family="Playfair Display,Georgia,serif" font-style="italic" font-weight="600" font-size="26" fill="#1f4a5c">Hello!</text></g>
<path d="M34 138V139Q34 122 51 122H62L34 150ZM268 242V253Q268 270 251 270H240Z" fill="#55331f"/>
<g transform="translate(246 236)"><circle r="33" fill="#8a6a33"/><circle r="33" cx="-1.5" cy="-1.5" fill="#c3a05a"/><circle r="26" fill="#f3ecdc"/><path d="M0-22V-17M22 0H17M0 22V17M-22 0H-17" stroke="#22303a" stroke-width="2"/><g transform="rotate(35)"><path d="M0-19L6 0H-6Z" fill="#a8502f"/><path d="M0 19L6 0H-6Z" fill="#1f4a5c"/></g><circle r="3" fill="#8a6a33"/></g>
${estrela(38, 62, 1)}${estrela(268, 74, .8)}${estrela(150, 12, .7)}${estrela(20, 104, .5)}</svg>`;
var RAMINHO = `<svg viewBox="0 0 170 34" aria-hidden="true"><path d="M8 19Q42 11 70 19M162 19Q128 11 100 19" stroke="#7c9065" stroke-width="1.6" fill="none"/>${[22, 38, 54].map(x => folha(x, 16, 62, .42, '#8ea075') + folha(x, 16, 118, .42, '#7c9065')).join('')}${[148, 132, 116].map(x => folha(x, 16, -62, .42, '#8ea075') + folha(x, 16, -118, .42, '#7c9065')).join('')}${estrela(85, 18, 1)}</svg>`;
{
  // desenhos em 48x48: a = blush, b = sálvia, c = terracota
  const a = 'fill="#a9c0c9"', b = 'fill="#a3ae86"', c = 'fill="#a8653f"', n = 'fill="none"';
  const D = [
    `<path ${a} d="M8 12H34Q38 12 38 16V26Q38 30 34 30H20L12 37V30H8Q5 30 5 26V16Q5 12 8 12Z"/><path ${n} d="M13 19H30M13 24H24"/>`,
    `<circle ${a} cx="24" cy="16" r="8"/><path ${b} d="M9 41Q10 27 24 27T39 41Z"/>`,
    `<rect ${a} x="7" y="9" width="17" height="17" rx="3"/><rect ${b} x="24" y="22" width="17" height="17" rx="3"/><path ${n} d="M12 22L15.500 13 19 22M13 19H18M30 28L33 26V35"/>`,
    `<circle ${a} cx="16" cy="16" r="6"/><circle ${b} cx="33" cy="18" r="5"/><path ${c} d="M5 39Q6 25 16 25T27 39Z"/><path ${b} d="M27 39Q27 27 34 27T43 39Z"/>`,
    `<circle ${a} cx="24" cy="24" r="17"/><path ${n} d="M18 19Q18 13 24 13T30 19Q30 23 24 25V29"/><circle cx="24" cy="34.500" r="1.500" fill="#5a4a34"/>`,
    `<path ${a} d="M24 13Q15 7 6 10V37Q15 34 24 40Z"/><path ${b} d="M24 13Q33 7 42 10V37Q33 34 24 40Z"/>`,
    `<path ${b} d="M43 9Q38 4 32 11L26 17 9 12 6 15 19 24 13 31 8 30 6 33 12 36 15 42 18 40 17 35 24 29 33 42 36 39 31 22 37 16Q43 12 43 9Z"/>`,
    `<circle ${a} cx="24" cy="25" r="16"/><path ${n} d="M24 15V25L31 29M20 5H28M24 5V9"/>`,
    `<path ${c} d="M9 17H39L36 41H12Z"/><path ${n} d="M17 21V14Q17 7 24 7T31 14V21"/>`,
    `<circle ${b} cx="16" cy="17" r="9"/><path ${c} d="M21 24L25 20 41 36V41H35V37H31V33H28Z"/><circle fill="#fbf1df" cx="14" cy="15" r="2.500"/>`,
    `<circle ${a} cx="24" cy="24" r="17"/><path ${c} d="M31 15L27 27 17 33 21 21Z"/>`,
    `<path ${b} d="M6 12L18 8 30 12 42 8V36L30 40 18 36 6 40Z"/><path ${n} d="M18 8V36M30 12V40"/>`,
    `<circle ${c} cx="24" cy="24" r="8"/><path ${n} d="M24 6V11M24 37V42M6 24H11M37 24H42M11 11L15 15M33 33L37 37M37 11L33 15M15 33L11 37"/>`,
    `<path ${a} d="M8 20H34V28Q34 38 24 38H18Q8 38 8 28Z"/><path ${n} d="M34 23H38Q42 23 42 27T34 32M15 14Q13 11 15 7M22 14Q20 11 22 7M29 14Q27 11 29 7"/>`,
    `<path ${b} d="M17 33V11L38 7V29"/><ellipse ${c} cx="12.500" cy="34" rx="5.500" ry="4.500"/><ellipse ${c} cx="33.500" cy="30" rx="5.500" ry="4.500"/>`,
    `<path ${a} d="M10 22V41H38V22Z"/><path ${c} d="M5 24L24 7 43 24Z"/><path ${b} d="M20 41V29H28V41Z"/>`,
    `<path ${c} d="M5 25Q7 8 24 8T43 25Q38 20 33 25 29 20 24 25 19 20 15 25 10 20 5 25Z"/><path ${n} d="M24 25V37Q24 42 29 41T32 37"/>`,
    `<path ${c} d="M12 6H36V42L24 33 12 42Z"/><path ${n} d="M18 14H30M18 20H30"/>`,
    `<path ${a} d="M24 41Q5 28 6 17T17 8Q22 8 24 14 26 8 31 8T42 17Q43 28 24 41Z"/>`,
    `<rect ${b} x="6" y="15" width="36" height="25" rx="4"/><path ${n} d="M18 15V9H30V15"/><path ${c} d="M21 20H27V25H32V31H27V36H21V31H16V25H21Z"/>`,
    `<path ${a} d="M13 7H35Q35 19 26 24 35 29 35 41H13Q13 29 22 24 13 19 13 7Z"/><path ${n} d="M10 7H38M10 41H38"/>`,
    `<path ${b} d="M5 15H15L18 10H30L33 15H43V38H5Z"/><circle ${a} cx="24" cy="26" r="8"/><circle ${c} cx="24" cy="26" r="3.500"/>`,
    `<rect ${a} x="7" y="11" width="34" height="30" rx="3"/><path ${c} d="M7 19V14Q7 11 10 11H38Q41 11 41 14V19Z"/><path ${n} d="M15 6V14M33 6V14M17 30L22 35 32 25"/>`,
    `<path ${b} d="M17 28L11 43 19 40 24 44 27 30ZM31 28L37 43 29 40 24 44 21 30Z"/><circle ${c} cx="24" cy="19" r="14"/><path ${a} d="M24 10L27 16 33 17 28.500 21 30 28 24 24.500 18 28 19.500 21 15 17 21 16Z"/>`
  ];
  window.medalha = i => `<svg class="med" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="#fbf1df" stroke="#b3914f" stroke-width="1.500"/><circle cx="32" cy="32" r="28" fill="none" stroke="#b3914f" stroke-width=".7"/><g transform="translate(12 12) scale(.833)" stroke="#5a4a34" stroke-width="1.800" stroke-linejoin="round" stroke-linecap="round">${D[i - 1]}</g></svg>`;
}
var SOM = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9H8L13 5V19L8 15H4Z" fill="currentColor"/><path d="M16 9Q18 12 16 15M18.500 6.500Q22.500 12 18.500 17.500" stroke="currentColor" stroke-width="1.800" fill="none" stroke-linecap="round"/></svg>';
var LENTO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 16Q3 7 10.500 7T18 16Z" fill="currentColor"/><path d="M18 14Q18 10 20.500 10T22.500 13 20 15.500M6 16V19M15 16V19" stroke="currentColor" stroke-width="2.200" fill="none" stroke-linecap="round"/></svg>';
