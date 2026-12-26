/* All artwork: shared gradients, the room, the two chibis, the mascot and the stickers.
   Everything is original inline SVG. World size is 2800 x 1000, floor line at y=690. */
const INK = '#2d1d2a';
const SKIN = { her: '#e3b08c', him: '#dba681' };
const O = `stroke="${INK}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"`;
const O3 = `stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"`;
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const hot = (id, label, inner) => `<g class="hot" data-hot="${id}" role="button" tabindex="0" aria-label="${label}">${inner}</g>`;

const DEFS = `<defs>
<radialGradient id="gBeam"><stop offset="0" stop-color="#e4dcff" stop-opacity=".4"/><stop offset="1" stop-color="#e4dcff" stop-opacity="0"/></radialGradient>
<linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1c4d"/><stop offset="1" stop-color="#6a4a9c"/></linearGradient>
<linearGradient id="gWallA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#263f4a"/><stop offset="1" stop-color="#355a5f"/></linearGradient>
<linearGradient id="gWallB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3d68"/><stop offset="1" stop-color="#6b5788"/></linearGradient>
<linearGradient id="gFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d1a30"/><stop offset="1" stop-color="#5b2740"/></linearGradient>
<linearGradient id="gCurt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#262747"/><stop offset=".5" stop-color="#3a3b66"/><stop offset="1" stop-color="#262747"/></linearGradient>
<linearGradient id="gGalaxy" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a2a7c"/><stop offset=".5" stop-color="#6a35a5"/><stop offset="1" stop-color="#2b1f66"/></linearGradient>
<radialGradient id="gWarm"><stop offset="0" stop-color="#ffd98a" stop-opacity=".6"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
<radialGradient id="gPink"><stop offset="0" stop-color="#ff9fd0" stop-opacity=".5"/><stop offset="1" stop-color="#ff9fd0" stop-opacity="0"/></radialGradient>
<radialGradient id="gBlush"><stop offset="0" stop-color="#ef5f7c" stop-opacity=".85"/><stop offset="1" stop-color="#ef5f7c" stop-opacity="0"/></radialGradient>
<pattern id="pStripe" width="11" height="11" patternUnits="userSpaceOnUse"><rect width="11" height="11" fill="#e6dfe4"/><rect width="11" height="5.5" fill="#41353f"/></pattern>
<pattern id="pCord" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#4b5b92"/><rect width="2" height="6" fill="#3f4e82"/></pattern>
<pattern id="pMoonP" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="#9a7fc2"/><path d="M7 4a5.500 5.500 0 1 0 5 8a4.500 4.500 0 0 1-5-8z" fill="#f4cfe2"/><circle cx="17" cy="17" r="1.600" fill="#fff"/></pattern>
<pattern id="pStarP" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#45888a"/><circle cx="5" cy="5" r="2.200" fill="#d3f0e6"/><circle cx="15" cy="15" r="1.500" fill="#d3f0e6"/></pattern>
<pattern id="pPlaid" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#c2415a"/><path d="M0 4h16M4 0v16" stroke="#5e1f36" stroke-width="4.500" opacity=".75"/><path d="M0 11h16M11 0v16" stroke="#f6d3a8" stroke-width="1.300"/></pattern>
<pattern id="pPink" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#e889b2"/><path d="M0 4h16M4 0v16" stroke="#a8477a" stroke-width="4" opacity=".7"/><path d="M0 11h16M11 0v16" stroke="#fff" stroke-width="1.300"/></pattern>
<pattern id="pDaisy" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#e8b84a"/><g fill="#fffaf0"><circle cx="6" cy="3" r="2.200"/><circle cx="6" cy="9" r="2.200"/><circle cx="3" cy="6" r="2.200"/><circle cx="9" cy="6" r="2.200"/><circle cx="16" cy="15" r="1.600"/></g><circle cx="6" cy="6" r="1.800" fill="#c9762f"/></pattern>
<pattern id="pRune" x="-11" width="22" height="26" patternUnits="userSpaceOnUse"><rect width="22" height="26" fill="#221e26"/><path d="M11 2V11M7 5L11 8L15 5M8 11L11 15L14 11M11 17V24M8 19H14M9 23L11 20L13 23" fill="none" stroke="#efe9ee" stroke-width="1.700"/></pattern>
<pattern id="pMesh" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#9a7160"/><path d="M0 0L6 6M6 0L0 6" stroke="#231f27" stroke-width="1.500"/></pattern>
<pattern id="pLeo" width="18" height="18" patternUnits="userSpaceOnUse"><rect width="18" height="18" fill="#dcaa6c"/><path d="M3 5q2-4 5-2M9 6q0 3-3 3M12 13q1-4 4-2M16 14q-1 3-4 2" fill="none" stroke="#3a2420" stroke-width="2.200" stroke-linecap="round"/><circle cx="5.500" cy="6" r="1.500" fill="#a8683a"/><circle cx="14" cy="13.500" r="1.300" fill="#a8683a"/><circle cx="14" cy="3" r="1.200" fill="#3a2420"/></pattern>
<pattern id="pCamo" width="34" height="30" patternUnits="userSpaceOnUse"><rect width="34" height="30" fill="#4b4f4c"/><path d="M0 6Q8 0 14 6T24 10Q18 18 10 13T0 14ZM20 22Q28 16 34 22V30H22Z" fill="#26282a"/><path d="M16 0Q24 6 34 2V0ZM4 22Q12 18 16 25T6 30H2Z" fill="#757a72"/></pattern>
<linearGradient id="gWallH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fa39a"/><stop offset="1" stop-color="#b7c6bb"/></linearGradient>
<linearGradient id="gFloorH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b3a34"/><stop offset="1" stop-color="#6b5548"/></linearGradient>
<linearGradient id="gWallP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f1826"/><stop offset="1" stop-color="#3b2a40"/></linearGradient>
<linearGradient id="gWallC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfc6d8"/><stop offset="1" stop-color="#e9e2ea"/></linearGradient>
<linearGradient id="gWallS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b65a8c"/><stop offset="1" stop-color="#ea9cc0"/></linearGradient>
<linearGradient id="gWallL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2a4a"/><stop offset="1" stop-color="#744765"/></linearGradient>
<linearGradient id="gWallK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#28504f"/><stop offset="1" stop-color="#437a70"/></linearGradient>
<linearGradient id="gWallM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2658"/><stop offset="1" stop-color="#574a8c"/></linearGradient>
<linearGradient id="gWallD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a1c28"/><stop offset="1" stop-color="#8a3434"/></linearGradient>
<linearGradient id="gWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2a30"/><stop offset="1" stop-color="#6b3d3e"/></linearGradient>
<pattern id="pSwirl" width="70" height="70" patternUnits="userSpaceOnUse"><rect width="70" height="70" fill="#1a1322"/><path d="M-5 20Q15 0 35 20T75 20M-5 40Q15 20 35 40T75 40M-5 60Q15 40 35 60T75 60" fill="none" stroke="#e9def2" stroke-width="6"/></pattern>
<pattern id="pCloth" width="40" height="30" patternUnits="userSpaceOnUse"><rect width="40" height="30" fill="#8c8597"/><path d="M0 8h40M0 22h40" stroke="#2a2130" stroke-width="5"/><circle cx="10" cy="15" r="4" fill="#e678ad"/><circle cx="30" cy="15" r="4" fill="#2a2130"/></pattern>
</defs>`;

/* ---------- small reusable drawings (centred on 0,0; about 100 units wide) ---------- */
const heartPath = 'M0 30C-46 2-36-32-14-32C-4-32 0-24 0-19C0-24 4-32 14-32C36-32 46 2 0 30Z';
const starPath = 'M0-36L10-12L36-10L16 7L23 33L0 18L-23 33L-16 7L-36-10L-10-12Z';

const mascot = (o = '') => `<g ${o}>
 <g class="wingL"><path d="M-30 4C-62-34-92-22-98 6C-86-2-80 4-76 14C-68 4-58 8-54 20C-46 10-38 14-30 22Z" fill="#6d4bb0" ${O}/></g>
 <g class="wingR"><path d="M30 4C62-34 92-22 98 6C86-2 80 4 76 14C68 4 58 8 54 20C46 10 38 14 30 22Z" fill="#6d4bb0" ${O}/></g>
 <path d="M-14-34C-18-58-34-66-44-62M14-34C18-58 34-66 44-62" fill="none" ${O}/>
 ${[-1, 1].map(s => `<path d="M${s * 20}-50l${s * 2}-12M${s * 29}-59l${s * 1}-12M${s * 38}-63l${s * 5}-10" fill="none" stroke="#ef8fc0" stroke-width="4" stroke-linecap="round"/>`).join('')}
 <path d="M-40 2C-44-28-24-42 0-42C24-42 44-28 40 2C42 28 24 42 0 42C-24 42-42 28-40 2Z" fill="#2f2140" ${O}/>
 <path d="M-26 24L-18 16L-9 25L0 16L9 25L18 16L26 24C20 36 10 40 0 40C-10 40-20 36-26 24Z" fill="#e9b7dc"/>
 <path d="M-3-34a9 9 0 1 0 9 12a8 8 0 0 1-9-12z" fill="#5fd3c1"/>
 <ellipse cx="-16" cy="-5" rx="10.5" ry="10" fill="#fffaf4"/><ellipse cx="16" cy="-5" rx="10.5" ry="10" fill="#fffaf4"/>
 <circle cx="-13" cy="-5" r="6.8" fill="${INK}"/><circle cx="19" cy="-5" r="6.8" fill="${INK}"/><circle cx="-11" cy="-8" r="2.2" fill="#fff"/><circle cx="21" cy="-8" r="2.2" fill="#fff"/>
 <ellipse cx="-26" cy="7" rx="7" ry="4" fill="#ef7fb4"/><ellipse cx="26" cy="7" rx="7" ry="4" fill="#ef7fb4"/>
 <path d="M-7 8Q0 15 7 8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M3 11l3 7l3-9z" fill="#fff"/></g>`;

/* the mascot as a figurine: no moving wings */
const figurine = () => mascot().replace(/class="wing."/g, '');

const bowl = (c, c2) => `<path d="M-34 0H34C32 24 18 32 0 32C-18 32-32 24-34 0Z" fill="${c}" ${O3}/><path d="M-26 10C-10 16 10 16 26 10" stroke="${c2}" stroke-width="4" fill="none"/><ellipse cy="0" rx="34" ry="9" fill="#f4d79a" ${O3}/><path d="M-20 0q6-6 12 0t12 0t12 0" fill="none" stroke="#d29a4c" stroke-width="3"/><circle cx="12" cy="-3" r="6" fill="#fff" stroke="#e678ad" stroke-width="2"/>`;
const popcorn = `<path d="M-32-8L-24 38H24L32-8Z" fill="#f5eef8" ${O3}/><path d="M-19-8L-14 38H-4L-6-8ZM8-8L6 38H15L21-8Z" fill="#d9508f"/>${[[-24, -14], [-8, -20], [9, -20], [24, -13], [-16, -28], [2, -32], [17, -27]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="10" fill="#fff0c4" ${O3}/>`).join('')}`;
const pad = c => `<path d="M-30-10C-22-18 22-18 30-10C40 8 40 24 30 24C20 24 18 10 10 10H-10C-18 10-20 24-30 24C-40 24-40 8-30-10Z" fill="${c}" ${O3}/><path d="M-20-6v10M-25-1h10" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="17" cy="-5" r="3.5" fill="#ffd36b"/><circle cx="24" cy="2" r="3.5" fill="#5fd3c1"/>`;
const die = (c = '#fff') => `<rect x="-22" y="-22" width="44" height="44" rx="10" fill="${c}" ${O3}/><circle cx="-10" cy="-10" r="4.5"/><circle cx="10" cy="10" r="4.5"/><circle r="4.5"/>`;
const cake = `<rect x="-46" y="0" width="92" height="36" rx="8" fill="#51306b" ${O3}/><path d="M-46 8q11 16 23 0t23 0t23 0t23 0V4a6 6 0 0 0-6-6H-40a6 6 0 0 0-6 6z" fill="#f59cc7"/><rect x="-30" y="-28" width="60" height="28" rx="6" fill="#6d4bb0" ${O3}/><path d="M-30-20q10 12 20 0t20 0t20 0v-8H-30z" fill="#c9f2e9"/>${[-16, 0, 16].map(x => `<path d="M${x}-28v-16" stroke="#fff" stroke-width="5"/><path class="flick" d="M${x}-60q8 9 0 15q-8-6 0-15z" fill="#ffd36b"/>`).join('')}`;
const bookOpen = (c, d) => `<path d="M0-16C-14-26-36-24-42-20V16C-34 12-14 12 0 20C14 12 34 12 42 16V-20C36-24 14-26 0-16Z" fill="${c}" ${O3}/><path d="${d || 'M0-16V20'}" fill="none" stroke="${INK}" stroke-width="3"/>`;
const mug = c => `<path d="M-16-14H16V14Q16 20 8 20H-8Q-16 20-16 14Z" fill="${c}" ${O3}/><path d="M16-8q14 0 12 12q-2 8-12 6" fill="none" ${O3}/>`;

const eggPlush = `<path d="M-46 8C-52-22-24-44 0-42C30-42 52-18 46 10C40 38 18 40-4 40C-26 42-44 30-46 8Z" fill="#fbf4ee" ${O}/><circle cy="0" r="22" fill="#ffd05c" ${O3}/><circle cx="-7" cy="-3" r="2.6"/><circle cx="7" cy="-3" r="2.6"/><path d="M-5 5Q0 10 5 5" fill="none" ${O3}/>`;
const carrotPlush = `<path d="M44-10C60-30 70-20 62-8C76-10 74 4 56 6Z" fill="#55a85e" ${O3}/><path d="M-60 2C-60-26-20-32 20-28C46-26 56-14 54 2C52 20 40 28 14 28C-24 30-60 26-60 2Z" fill="#f48a3a" ${O}/><path d="M-30-14v12M-14-18v12" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="8" cy="-2" r="3.5"/><circle cx="26" cy="-2" r="3.5"/><path d="M13 6Q17 10 21 6" fill="none" ${O3}/>`;
const orangePlush = `<path d="M-4-34C-20-54-38-48-32-32Z" fill="#8fcf4d" ${O3}/><circle r="35" fill="#f9964a" ${O}/><circle cx="-10" cy="0" r="3.5"/><circle cx="12" cy="0" r="3.5"/><path d="M-4 8Q1 13 6 8" fill="none" ${O3}/><ellipse cx="-20" cy="9" rx="6" ry="4" fill="#ef5f7c"/><ellipse cx="22" cy="9" rx="6" ry="4" fill="#ef5f7c"/>`;

const STICKERS = {
  morsel: ['Morsel', mascot()],
  heart: ['Heart', `<path d="${heartPath}" fill="#ef6da8" ${O}/><path d="M-22-14q4-9 12-7" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`],
  batheart: ['Bat heart', `<path d="M-20-4C-50-40-80-26-86 0C-72-6-66 2-62 10C-52 2-44 6-38 18ZM20-4C50-40 80-26 86 0C72-6 66 2 62 10C52 2 44 6 38 18Z" fill="#6d4bb0" ${O}/><path d="${heartPath}" fill="#2f2140" ${O}/>`],
  moon: ['Moon', `<path d="M10-42A42 42 0 1 0 42 18A34 34 0 0 1 10-42Z" fill="#ffd98a" ${O}/><circle cx="-14" cy="6" r="3.5"/><path d="M-8 18q6 5 11 0" fill="none" ${O3}/><path d="M26-30l4 9l9 4l-9 4l-4 9l-4-9l-9-4l9-4z" fill="#c9f2e9"/>`],
  star: ['Star', `<path d="${starPath}" fill="#5fd3c1" ${O}/><circle cx="-8" cy="0" r="3"/><circle cx="8" cy="0" r="3"/><path d="M-4 7Q0 11 4 7" fill="none" ${O3}/>`],
  ghost: ['Ghost', `<path d="M-32 38V-6C-32-52 32-52 32-6V38L20 28L10 40L0 28L-10 40L-20 28Z" fill="#f3ecfa" ${O}/><ellipse cx="-11" cy="-8" rx="5" ry="7"/><ellipse cx="11" cy="-8" rx="5" ry="7"/><ellipse cy="6" rx="5" ry="6" fill="#d9508f"/><ellipse cx="-21" cy="3" rx="6" ry="4" fill="#f5a7ca"/><ellipse cx="21" cy="3" rx="6" ry="4" fill="#f5a7ca"/>`],
  coffin: ['Coffin', `<path d="M-18-48H18L34-16L20 46H-20L-34-16Z" fill="#51306b" ${O}/><path d="M-12-38H12L23-15L13 36H-13L-23-15Z" fill="#7d57b8" ${O3}/><g transform="translate(0 -4) scale(.45)"><path d="${heartPath}" fill="#f59cc7"/></g>`],
  potion: ['Love potion', `<path d="M-10-40H10V-16C34-6 38 14 32 28C28 40-28 40-32 28C-38 14-34-6-10-16Z" fill="#dff7f2" ${O}/><path d="M-31 12C-14 4 12 20 32 10C36 38 24 38 0 38C-24 38-36 36-31 12Z" fill="#ef6da8"/><rect x="-14" y="-50" width="28" height="14" rx="4" fill="#9a6a4b" ${O3}/><circle cx="-8" cy="22" r="4" fill="#fff"/><circle cx="8" cy="27" r="3" fill="#fff"/>`],
  mushroom: ['Mushroom', `<path d="M-14 0H14L18 36Q0 46-18 36Z" fill="#f7e8dc" ${O}/><path d="M-46 4C-46-54 46-54 46 4Q0 18-46 4Z" fill="#7d57b8" ${O}/><circle cx="-18" cy="-16" r="8" fill="#f9d3e6"/><circle cx="14" cy="-24" r="6" fill="#f9d3e6"/><circle cx="24" cy="-4" r="6" fill="#f9d3e6"/>`],
  web: ['Spider', `<path d="M0-50V-14" stroke="#fff" stroke-width="3"/><path d="M-16-2L-38-16M-18 6L-42 6M-16 14L-36 30M16-2L38-16M18 6L42 6M16 14L36 30" fill="none" ${O}/><circle cy="6" r="22" fill="#2f2140" ${O}/><circle cx="-7" cy="3" r="6" fill="#fff"/><circle cx="7" cy="3" r="6" fill="#fff"/><circle cx="-6" cy="4" r="3"/><circle cx="6" cy="4" r="3"/><path d="M-12-14L0-9L12-14V-26L0-19L-12-26Z" fill="#ef6da8" ${O3}/>`],
  bow: ['Bow', `<path d="M-6 0C-30-34-52-26-46 0C-52 26-30 34-6 0ZM6 0C30-34 52-26 46 0C52 26 30 34 6 0Z" fill="#ef6da8" ${O}/><path d="M-6 6L-22 42L-8 34L-2 8ZM6 6L22 42L8 34L2 8Z" fill="#d9508f" ${O3}/><circle r="11" fill="#f9b1d3" ${O}/>`],
  candle: ['Candle', `<path class="flick" d="M0-50Q16-28 0-16Q-16-28 0-50Z" fill="#ffd36b" ${O3}/><path d="M-16-12H16V36H-16Z" fill="#8c68cb" ${O}/><path d="M-16-12H16V2q-5 12-10 0q-5 18-10 2q-6 10-12-2z" fill="#c9b0ec"/><ellipse cy="38" rx="32" ry="8" fill="#2f2140" ${O3}/>`],
  popcorn: ['Popcorn', popcorn], pad: ['Controller', `<g transform="scale(1.15)">${pad('#7d57b8')}</g>`], die: ['Dice', `<g transform="rotate(-10) scale(1.4)">${die()}</g>`],
  ramen: ['Noodles', `<g transform="translate(0 -6) scale(1.2)">${bowl('#d9508f', '#fff')}</g>`], cake: ['Cake', `<g transform="translate(0 10) scale(.9)">${cake}</g>`],
  egg: ['Egg plush', eggPlush], carrot: ['Carrot plush', `<g transform="scale(.8)">${carrotPlush}</g>`], orange: ['Orange plush', orangePlush],
  her: ['Her chibi', `<g transform="translate(0 38) scale(.6)">${headArt('her')}</g>`], him: ['His chibi', `<g transform="translate(0 38) scale(.6)">${headArt('him')}</g>`],
};
const stickerSVG = k => `<svg viewBox="-100 -72 200 144" aria-hidden="true">${Ink.html((STICKERS[k] || STICKERS.heart)[1])}</svg>`;

/* ---------- the room ---------- */
/* side: -1 hangs from its left edge, 1 from its right; grow: how far it stretches when drawn */
function curtain(x, y, w, h, side, grow) {
  return `<g class="live curt" style="transform-origin:${side < 0 ? x : x + w}px ${y}px;--c:${grow}"><g class="live breeze" style="transform-origin:${x + w / 2}px ${y}px"><path d="M${x} ${y}H${x + w}Q${x + w - 8} ${y + h * .6} ${x + w + 4} ${y + h}q${-w / 8} 10 ${-w / 4} 0t${-w / 4} 0t${-w / 4} 0t${-w / 4 - 4} 0Q${x + 6} ${y + h * .5} ${x} ${y}Z" fill="url(#gCurt)" ${O}/>${range(3, i => `<path d="M${x + w * (i + 1) / 4} ${y + 8}Q${x + w * (i + 1) / 4 - 4} ${y + h / 2} ${x + w * (i + 1) / 4 + 2} ${y + h - 6}" fill="none" stroke="#1f1f3f" stroke-width="3.500" opacity=".7"/><path d="M${x + w * (i + .5) / 4} ${y + 14}V${y + h - 20}" stroke="#7577ad" stroke-width="3" opacity=".45"/>`)}</g></g>`;
}
const stars = (n, x, y, w, h, c = '#fff') => range(n, i => { const a = (i * 73 % 97) / 97, b = (i * 41 % 89) / 89; return `<circle cx="${x + a * w}" cy="${y + b * h}" r="${1.4 + i % 3 * .8}" fill="${c}"/>`; });

function roomArt() {
  const mandala = range(5, r => { const R = [138, 112, 86, 58, 30][r], n = [28, 22, 18, 12, 8][r], c = ['#f3b6cf', '#ef8a5c', '#9b7bd6', '#f3b6cf', '#5fd3c1'][r];
    return `<circle r="${R}" fill="${['#3c1a3f', '#5d2350', '#2d1638', '#6b2c5c', '#2d1638'][r]}" stroke="${c}" stroke-width="3"/>` + range(n, i => `<ellipse rx="${r > 2 ? 5 : 6}" ry="${r > 3 ? 9 : 11}" cy="${-R + 13}" transform="rotate(${360 / n * i})" fill="${c}"/>`); });
  const cubeStuff = ['#ef8fc0', '#5fd3c1', '#8c68cb', '#ffd98a', '#4a63c9'];
  const bottle = (x, y, h, c, w = 22) => `<path d="M${x} ${y}v${-h}q0-6 ${w / 4}-7v-9h${w / 2}v9q${w / 4} 1 ${w / 4} 7v${h}z" fill="${c}" ${O3}/><path d="M${x + 5} ${y - 6}v${-h + 12}" stroke="#fff" stroke-width="3" opacity=".5"/>`;
  return `
<rect width="900" height="700" fill="url(#gWallA)"/><rect x="900" width="900" height="700" fill="url(#gWallB)"/><rect x="1800" width="1000" height="700" fill="url(#gWallA)"/>
<path d="M900 0V690M1800 0V690" stroke="#1d1430" stroke-width="5" opacity=".6"/><path d="M0 0H2800V26H0Z" fill="#8d7fa8"/><path d="M0 26H2800" stroke="#1d1430" stroke-width="4"/>
<rect y="672" width="2800" height="20" fill="#9a8cb2" stroke="#1d1430" stroke-width="4"/>
<rect y="692" width="2800" height="308" fill="url(#gFloor)"/>${range(4, i => `<path d="M0 ${740 + i * i * 18 + i * 34}H2800" stroke="#2a1020" stroke-width="3" opacity=".55"/>`)}${range(26, i => `<path d="M${i * 112 + (i % 2) * 40} ${740 + (i % 3) * 58}v${34 + i % 3 * 12}" stroke="#2a1020" stroke-width="3" opacity=".45"/>`)}

<!-- dress rack -->
<path d="M-20 130H92M70 130V860" stroke="#17101f" stroke-width="10"/>${hot('dress', 'Sparkly dress', `<g class="live twirl2" style="transform-origin:34px 150px"><path d="M-10 150C30 150 50 190 60 260C70 420 110 560 120 700C90 730 60 700 30 726C10 740-10 720-20 730Z" fill="#a9b4e0" ${O}/>${stars(26, 0, 220, 88, 460)}<path d="M30 180Q50 420 70 710" stroke="#7d86bd" stroke-width="4" fill="none"/></g>`)}

<!-- skeleton -->
${hot('bones', 'Skeleton', `<g class="swing slow" id="bones" style="transform-origin:210px 196px"><path d="M210 190v14" ${O}/><g fill="#f0eaf4" ${O3}>
<path d="M176 236C172 192 248 192 244 236C244 254 234 256 232 272H188C186 256 176 254 176 236Z"/><path d="M196 272v12M210 272v14M224 272v12" fill="none"/>
<path d="M205 286h10v262h-10z"/><path d="M176 540q34 26 68 0l-8 28h-52z"/>
<path d="M154 330h10v100l-6 74h-10l2-74z"/><path d="M256 330h10l4 100l2 74h-10l-6-74z"/><path d="M186 566h12l-4 76l4 78h-14l-4-78z"/><path d="M222 566h12l6 76l-4 78h-14l2-78z"/></g>
<ellipse cx="196" cy="234" rx="9" ry="11" fill="${INK}"/><ellipse cx="224" cy="234" rx="9" ry="11" fill="${INK}"/><path d="M210 246l-5 9h10z" fill="${INK}"/>
<path d="M172 306L190 300Q210 316 230 300L248 306L274 350L252 362L246 350L250 460H170L174 350L168 362L146 350Z" fill="#33202f" ${O}/><path d="M184 350h52v50h-52z" fill="#e78bb8"/><path d="M190 392l12-22l10 14l8-10l10 18z" fill="#51306b"/><circle cx="222" cy="362" r="5" fill="#ffd98a"/></g>`)}
${hot('bin', 'Paper bin', `<g class="squish" style="transform-origin:220px 776px"><path d="M178 690H262L250 776H190Z" fill="#8fbf62" ${O}/><path d="M170 684Q220 706 270 684L262 730Q220 750 178 730Z" fill="#2c8571" ${O}/></g>`)}

<!-- door -->
${hot('door', 'Bedroom door: go somewhere', `<path d="M306 196H498V690H306Z" fill="#8d7fa8" ${O}/><clipPath id="dr"><path d="M324 216H480V690H324Z"/></clipPath><g clip-path="url(#dr)"><path d="M324 216H480V690H324Z" fill="#241a3d"/><path d="M324 620L480 590V690H324Z" fill="#4c2a48"/><path d="M324 262Q402 312 480 252" fill="none" stroke="#6d5c8a" stroke-width="3"/>${[[340, 274], [368, 285], [398, 289], [428, 284], [458, 270]].map((p, i) => `<circle cx="${p[0]}" cy="${p[1] + 6}" r="7" fill="${['#ffd98a', '#f59cc7', '#8fe0d2', '#ffd98a', '#c9b0ec'][i]}"/>`).join('')}<g class="live peek"><g transform="translate(392 560) scale(1.5)">${STICKERS.ghost[1]}</g></g></g>
<g class="live leaf" style="transform-origin:480px 450px"><path d="M324 216H480V690H324Z" fill="#b8abc9" ${O3}/><path d="M340 410H464M340 660H464" stroke="#9a8cb2" stroke-width="3"/><circle cx="342" cy="470" r="9" fill="#efe4d2" ${O3}/><rect x="366" y="280" width="76" height="106" fill="#2c1840" ${O3}/><circle cx="404" cy="318" r="22" fill="#ef8fc0"/><path d="M366 386V350Q386 334 404 352T442 346V386Z" fill="#5fd3c1"/><path d="M394 326q10 8 20 0l-4 22h-12z" fill="${INK}"/><path d="M388 326L404 296L420 326Z" fill="${INK}"/></g>`)}
<path d="M300 760L470 748L520 800L336 818Z" fill="#8d8397" ${O}/><path d="M300 760L400 806L470 748M388 754L336 818M470 748L440 808L520 800" fill="none" stroke="#3d3348" stroke-width="5"/>
${hot('ac', 'Air conditioner', `<path d="M420 72H606Q616 72 616 84V122Q612 146 590 146H436Q416 146 414 122V84Q414 72 420 72Z" fill="#d9d2e4" ${O}/><path d="M430 122H600" stroke="#6d6280" stroke-width="4"/><g class="live louver" style="transform-origin:515px 126px"><path d="M430 126H600L594 143H436Z" fill="#bfb4cf" ${O3}/></g><circle class="vec led" cx="590" cy="98" r="5" fill="#6d6280"/>`)}

<!-- desk corner -->
<path d="M560 270H742V690H560Z" fill="#17111f" ${O}/>${[330, 400, 470].map(y => `<path d="M560 ${y}H742" stroke="#3a2f49" stroke-width="7"/>`).join('')}
${hot('shelf', 'Shelf of treasures', `${range(7, i => `<rect x="${572 + i * 13}" y="${290 + i % 3 * 5}" width="11" height="${37 - i % 3 * 5}" fill="${cubeStuff[i % 5]}" ${O3}/>`)}
<g transform="translate(700 298) scale(.5)">${figurine()}</g><g transform="translate(604 372) scale(.5)">${STICKERS.mushroom[1]}</g><circle class="vec candleglow" cx="714" cy="356" r="80" fill="url(#gWarm)"/><g transform="translate(714 376) scale(.45)">${STICKERS.candle[1]}</g><g class="live boo"><g transform="translate(662 374) scale(.5)">${STICKERS.ghost[1]}</g></g><g transform="translate(600 444) scale(.45)">${STICKERS.potion[1]}</g>
<path d="M572 232L618 226V268H572Z" fill="#6d4bb0" ${O3}/><path d="M632 222L684 230L680 268H630Z" fill="#ef8fc0" ${O3}/><path d="M640 250l12-14l8 10l6-6l10 16z" fill="#2c1840"/>`)}
<path d="M540 566H852V586H540Z" fill="#c48a5d" ${O}/><path d="M556 586V758M836 586V758M556 640H700" stroke="#17111f" stroke-width="11"/>${hot('pc', 'Gaming computer', `<rect x="568" y="604" width="70" height="120" rx="6" fill="#241c30" ${O}/>${[[640, '#5fd3c1'], [690, '#ef8fc0']].map(f => `<g class="live fan" style="transform-origin:603px ${f[0]}px"><circle cx="603" cy="${f[0]}" r="18" fill="none" stroke="${f[1]}" stroke-width="5" stroke-dasharray="20 8"/><path d="M603 ${f[0] - 11}V${f[0] + 11}M592 ${f[0]}H614" stroke="${f[1]}" stroke-width="4" stroke-linecap="round"/></g>`).join('')}`)}
${hot('desk', 'Computer desk', `<path d="M720 566V500" stroke="#17111f" stroke-width="12"/><rect x="640" y="434" width="172" height="104" rx="7" fill="#120d19" ${O}/><rect x="650" y="444" width="152" height="84" fill="#33307c"/><path d="M650 528V500L690 474L720 502L752 466L802 512V528Z" fill="#6a4bb5"/><circle cx="772" cy="466" r="10" fill="#ffd98a"/>${stars(9, 656, 448, 100, 30)}<rect x="668" y="552" width="86" height="12" rx="4" fill="#ef8fc0" ${O3}/><path d="M780 552h18v13h-18z" fill="#5fd3c1" ${O3}/>`)}

<!-- window, globe lamp -->
${hot('window', 'Window', `<rect x="944" y="196" width="150" height="330" fill="url(#gSky)" ${O}/>${stars(18, 950, 204, 138, 200)}<circle cx="1046" cy="256" r="26" fill="#fff0c4"/><circle cx="1036" cy="250" r="22" fill="#4a3d8c"/><path class="shoot" d="M960 220l46 20" stroke="#fff" stroke-width="4" stroke-linecap="round"/>${range(8, i => `<path d="M944 ${234 + i * 38}H1094" stroke="#a99cc2" stroke-width="6" opacity=".75"/>`)}<path d="M1019 196V526" stroke="#8d7fa8" stroke-width="7"/>`)}
${hot('curtains', 'Curtains: open or close', `${curtain(908, 184, 66, 380, -1, 1.76)}${curtain(1062, 184, 66, 380, 1, 1.76)}<path d="M906 178H1132" stroke="#2a2030" stroke-width="9" stroke-linecap="round"/><circle cx="902" cy="178" r="8" fill="#efe4d2" ${O3}/><circle cx="1136" cy="178" r="8" fill="#efe4d2" ${O3}/>`)}
${hot('globe', 'Globe lamp and dreamcatcher', `<g class="swing" style="transform-origin:868px 0px"><path d="M868 26V160" stroke="#d9d2e4" stroke-width="4"/><circle class="lampglow" cx="868" cy="214" r="180" fill="url(#gPink)"/><circle cx="868" cy="214" r="55" fill="#ded3a4" ${O}/><path d="M826 180h24v18h30v-22h22M816 214h28v20h24v-16h30v14h24M830 252h26v-10h30v16h16M868 160v22M868 246v22" fill="none" stroke="#8a7a4c" stroke-width="5"/><path d="M868 268v26" ${O3}/><circle cx="868" cy="314" r="20" fill="#51306b" stroke="#ef8fc0" stroke-width="5"/><path d="M868 296v36M850 314h36M855 301l26 26M881 301l-26 26" stroke="#c9f2e9" stroke-width="2"/>${[852, 868, 884].map((x, i) => `<path d="M${x} 332v${16 + i % 2 * 12}q-9 14 0 26q9-12 0-26" fill="#f3ecfa" ${O3}/>`).join('')}</g>`)}
<!-- armchair -->
${hot('chair', 'Purple armchair', `<g class="squish" style="transform-origin:1003px 760px"><path d="M930 540C936 486 1062 486 1070 540L1078 640C1110 640 1112 690 1098 760H908C892 690 896 640 924 640Z" fill="#7a3f86" ${O}/><path d="M930 650Q1000 676 1072 650V704Q1000 726 930 704Z" fill="#9a56a4" ${O3}/><path d="M960 530Q950 590 964 640M1040 530Q1050 590 1036 640M924 716Q940 740 930 758M1080 716Q1066 736 1074 758M1000 712V758" fill="none" stroke="#5a2b68" stroke-width="5" stroke-linecap="round"/></g>`)}

<!-- calendar + tapestry -->
${hot('calendar', 'Calendar: anniversary and dates', `<path d="M1190 262L1230 226L1270 262" fill="none" ${O3}/><rect x="1172" y="260" width="116" height="138" rx="6" fill="#f7eef9" ${O}/><path d="M1172 266q0-6 6-6h104q6 0 6 6v28H1172z" fill="#d9508f" ${O3}/><text x="1230" y="288" text-anchor="middle" class="calM" id="calM">DEC</text><text x="1230" y="370" text-anchor="middle" class="calD" id="calD">1</text><path d="M1196 254v14M1264 254v14" stroke="#e8e2f0" stroke-width="7" stroke-linecap="round"/><g transform="translate(1286 398) scale(.5)"><path class="beat" d="${heartPath}" fill="#ef6da8" ${O}/></g>`)}
${hot('tapestry', 'Mandala tapestry', `<path d="M1332 84Q1490 104 1648 84L1652 408Q1490 424 1328 408Z" fill="#4a1c40" ${O}/>${range(60, i => `<path d="M${1346 + i % 12 * 27} ${108 + Math.floor(i / 12) * 72}q7-9 12 0q-5 8-12 0" fill="#a35a83"/>`)}<g transform="translate(1490 250)"><g class="mandala">${mandala}<circle r="13" fill="#ffd98a"/></g></g>`)}

<!-- cube shelf -->
<path d="M1130 498H1356V776H1130Z" fill="#cfc4dc" ${O}/>${range(6, i => { const x = 1142 + i % 3 * 70, y = 512 + Math.floor(i / 3) * 130; return `<rect x="${x}" y="${y}" width="62" height="120" fill="#5b4a75" ${O3}/>`; })}
<path d="M1150 632v-46h16v46M1168 632v-60h14v60" fill="#4a63c9" ${O3}/>${hot('cubby', 'Little orange plush', `<g class="squish" style="transform-origin:1243px 618px"><g transform="translate(1243 600) scale(.5)">${orangePlush}</g></g>`)}<path d="M1290 632v-34h44v34z" fill="#8c68cb" ${O3}/>${hot('coffin', 'Tiny coffin box', `<g transform="translate(1173 726) scale(.62)"><path d="M-18-48H18L34-16L20 46H-20L-34-16Z" fill="#1e1430" ${O}/><circle cx="-7" cy="-8" r="4" fill="#ffd98a"/><circle cx="8" cy="-8" r="4" fill="#ffd98a"/></g><g class="live lid" style="transform-origin:1152px 726px"><g transform="translate(1173 726) scale(.62)">${STICKERS.coffin[1]}</g></g>`)}${hot('handbag', 'Pink handbag: go out for a walk', `<g class="squish" style="transform-origin:1243px 762px"><path d="M1218 762v-50h50v50z" fill="#d9508f" ${O3}/><path d="M1230 712q13-18 26 0" fill="none" ${O3}/></g>`)}<path d="M1292 762v-26h42v26M1296 736v-20h34v20" fill="#5fd3c1" ${O3}/>
${bottle(1286, 498, 26, '#ef8fc0', 20)}${bottle(1312, 498, 36, '#b79ae8', 18)}<path d="M1262 498v-24h18v24z" fill="#2f2140" ${O3}/><path d="M1334 498v-50h16v50" fill="#5fd3c1" ${O3}/>
${hot('notebook', 'Open the notebook', `<circle class="lampglow" cx="1198" cy="470" r="86" fill="url(#gPink)"/><g class="bob"><path d="M1156 496L1168 446H1238L1246 496Z" fill="#2f2140" ${O}/><path d="M1164 490L1174 440H1240L1246 490Z" fill="#6d4bb0" ${O}/><g transform="translate(1206 466) scale(.42)"><path d="${heartPath}" fill="#f59cc7" ${O}/></g><path d="M1174 440L1164 490" stroke="#ffd98a" stroke-width="6"/></g>`)}

<!-- window 2 + yellow lamp -->
${hot('window', 'Second window', `<rect x="1694" y="180" width="84" height="360" fill="url(#gSky)" ${O}/>${stars(12, 1700, 190, 70, 300)}<path class="shoot" d="M1706 230l28 14" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M1700 180Q1712 380 1700 540H1734Q1742 360 1730 180Z" fill="#efe2ef" opacity=".4"/>`)}
${hot('curtains', 'Second curtains: open or close', `${curtain(1662, 176, 44, 390, -1, 1.82)}${curtain(1766, 176, 40, 390, 1, 1.9)}<path d="M1664 170H1812" stroke="#2a2030" stroke-width="9" stroke-linecap="round"/>`)}

<!-- bed -->
<path d="M1372 508C1372 482 1424 482 1426 508V800H1372Z" fill="#403a52" ${O}/><path d="M1420 684H1846Q1862 684 1862 704V800H1420Z" fill="#2c2839" ${O}/><path d="M1424 656H1826Q1856 656 1856 690V734H1424Z" fill="url(#gGalaxy)" ${O}/>${stars(36, 1440, 666, 400, 58)}
<path d="M1428 668C1420 610 1446 584 1482 594C1510 600 1512 640 1500 668Z" fill="#4c78a8" ${O}/><g id="bedplush">${hot('plush', 'Bed plushies', `<g class="squish" style="transform-origin:1458px 640px"><g transform="translate(1458 604) scale(.8)">${orangePlush}</g></g><g class="squish" style="transform-origin:1786px 660px"><g transform="translate(1786 634) scale(.85)">${carrotPlush}</g></g>`)}</g>

<!-- posters and plates -->
${hot('poster', 'Morsel poster', `<g class="live wig" style="transform-origin:1959px 150px"><rect x="1896" y="150" width="126" height="176" fill="#241536" ${O}/><circle cx="1959" cy="226" r="52" fill="#ef8fc0"/><circle cx="1959" cy="226" r="40" fill="#f9c9e0"/><g transform="translate(1959 234) scale(.56)">${figurine()}</g><path d="M1896 326V300q16-16 32 0t32 0t32 0t30-4V326Z" fill="#5fd3c1" ${O3}/>${stars(12, 1904, 160, 110, 130, '#ffd98a')}</g>`)}
${hot('plates', 'Wall plates', [[1930, '#17111f', '#ffd05c'], [2060, '#2f7f83', '#ef8fc0'], [2420, '#f3ecfa', '#17111f'], [2540, '#17111f', '#b79ae8']].map(([x, a, b], j) => `<g class="spin" style="transform-origin:${x}px 88px"><circle cx="${x}" cy="88" r="31" fill="${a}" ${O}/>${range(6, i => `<circle cx="${x + Math.cos(i * 1.05 + j) * 17}" cy="${88 + Math.sin(i * 1.05 + j) * 17}" r="${j === 2 ? 4 + i % 3 * 2.5 : 5}" fill="${b}"/>`)}<circle cx="${x}" cy="88" r="5" fill="${b}"/></g>`).join(''))}
${hot('lamp', 'Yellow lamp: lights on or off', `<g class="swing" style="transform-origin:1850px 0px"><circle class="lampglow" cx="1850" cy="230" r="240" fill="url(#gWarm)"/><path d="M1850 26V150" stroke="#d9d2e4" stroke-width="4"/><path d="M1822 150H1878L1896 216Q1850 230 1804 216Z" fill="#ffd36b" class="shade" ${O}/></g>`)}

<!-- side table, tv -->
<path d="M1886 584V712M1948 584V700" stroke="#17111f" stroke-width="9"/><path d="M1874 566H1960L1954 584H1874Z" fill="#7b4a3a" ${O}/>${hot('shroom', 'Mushroom lamp', `<circle class="vec shroomglow" cx="1912" cy="534" r="90" fill="url(#gPink)"/><g class="squish" style="transform-origin:1912px 566px"><g transform="translate(1912 542) scale(.6)">${STICKERS.mushroom[1]}</g></g>`)}${hot('tote', 'Blue tote: go shopping', `<g class="squish" style="transform-origin:1914px 706px"><path d="M1890 628Q1914 590 1938 628" fill="none" ${O}/><path d="M1876 626H1950L1944 706H1884Z" fill="#3f86ae" ${O}/><g transform="translate(1914 664) scale(.42)"><path d="${heartPath}" fill="#fff"/></g></g>`)}
${hot('cabinet', 'Red snack cabinet', `<rect x="1964" y="560" width="236" height="140" fill="#b23c5e" ${O}/><path d="M1974 606H2190V692H1974Z" fill="#3a1028" ${O3}/><g transform="translate(2014 668) scale(.62)">${popcorn}</g><g transform="translate(2066 676) scale(.8)">${mug('#8c68cb')}</g><g transform="translate(2108 668) scale(.8)">${bowl('#4a63c9', '#5fd3c1')}</g><path d="M2140 692v-46q14-12 28 0v46z" fill="#5fd3c1" ${O3}/><g class="live cabL" style="transform-origin:1974px 650px"><path d="M1974 606H2081V692H1974Z" fill="#b23c5e" ${O3}/><circle cx="2068" cy="650" r="5" fill="#efe4d2"/></g><g class="live cabR" style="transform-origin:2190px 650px"><path d="M2083 606H2190V692H2083Z" fill="#b23c5e" ${O3}/><circle cx="2096" cy="650" r="5" fill="#efe4d2"/></g>`)}<path d="M1956 548H2208V600q-12 12-22 0t-22 0t-22 0t-22 0t-22 0t-22 0t-22 0t-22 0t-22 0t-22 0t-22 0t-10 0z" fill="url(#pCloth)" ${O}/>
${hot('tv', 'Television', `<path d="M2050 548l10-14h44l10 14z" fill="#17111f"/><rect x="1960" y="392" width="244" height="146" rx="6" fill="#0e0a14" ${O}/><g id="tv" class="live tvset" data-mode="off"><rect x="1968" y="400" width="228" height="130" fill="#191424"/><path d="M1980 410L2040 410L1990 500Z" fill="#fff" opacity=".05"/>
<g class="t movie"><rect x="1968" y="400" width="228" height="130" fill="#3a2a78"/><circle cx="2130" cy="440" r="22" fill="#ffd98a"/><path d="M1968 530V490L2000 480V452L2010 440L2020 452V470L2040 462V436L2052 420L2064 436V476L2110 496L2196 478V530Z" fill="#150c1c"/><path d="M2048 444h8v10h-8zM2006 460h6v8h-6z" fill="#ffd98a"/><g class="tvfly"><g transform="translate(1990 432) scale(.26)">${mascot()}</g></g><rect class="flicker" x="1968" y="400" width="228" height="130" fill="#ef8fc0"/></g>
<g class="t game"><rect x="1968" y="400" width="228" height="130" fill="#1f5f78"/><path d="M1968 512H2020V496H2070V512H2130V484H2196V530H1968Z" fill="#6d4bb0"/><path d="M1968 512H2020M2020 496H2070M2070 512H2130M2130 484H2196" stroke="#5fd3c1" stroke-width="6"/><g class="tvhop"><g transform="translate(2044 474) scale(.28)">${mascot()}</g></g>${[2100, 2152].map(x => `<g transform="translate(${x} 448) scale(.3)"><path class="beat" d="${starPath}" fill="#ffd36b"/></g>`).join('')}<path d="M1978 412h40" stroke="#ef6da8" stroke-width="7"/><path d="M2018 412h12" stroke="#51306b" stroke-width="7"/></g></g>`)}


<!-- mirror -->
${hot('mirror', 'Mirror: dress up', `<path d="M2246 240H2380V704H2246Z" fill="#1a1321" ${O}/><path d="M2262 258H2364V690H2262Z" fill="#6f8fb0" ${O3}/><path d="M2262 258H2364V690H2262Z" fill="url(#gSky)" opacity=".45"/><path d="M2276 420L2340 270M2284 470L2352 316" stroke="#fff" stroke-width="7" opacity=".3" stroke-linecap="round"/>${[[2246, 240], [2290, 234], [2336, 238], [2380, 240], [2382, 300], [2244, 310], [2382, 370], [2244, 384], [2244, 456]].map((p, i) => `<circle class="bulb" style="animation-delay:${i * .25}s" cx="${p[0]}" cy="${p[1]}" r="9" fill="#fff4d6" ${O3}/>`).join('')}`)}

<!-- day bed -->
<path d="M2404 636H2800V812H2404Z" fill="#cbbdb8" ${O}/><path d="M2404 716H2800M2404 812H2800" stroke="#8c7d80" stroke-width="5"/><path d="M2398 612Q2398 600 2412 600H2800V660H2398Z" fill="#ece0ea" ${O}/>${range(8, i => `<circle cx="${2430 + i * 48}" cy="${626 + i % 2 * 16}" r="6" fill="#ef9fc4"/>`)}
${hot('case', 'Red suitcase: go on a trip', `<g class="squish" style="transform-origin:2658px 532px"><rect x="2626" y="452" width="64" height="80" rx="8" fill="#b23c5e" ${O}/><path d="M2640 452v-16h34v16" fill="none" ${O}/><path d="M2640 456v72M2676 456v72" stroke="#7c1337" stroke-width="4"/></g>`)}<path d="M2694 486h80v116h-80z" fill="#2b2436" ${O}/>
${hot('pile', 'Plushie pile', `<g class="squish" style="transform-origin:2650px 600px"><g transform="translate(2650 560) scale(1.05)">${eggPlush}</g></g><g class="squish" style="transform-origin:2730px 600px"><g transform="translate(2730 554) scale(1.3)">${STICKERS.star[1]}</g></g><g class="squish" style="transform-origin:2768px 600px"><g transform="translate(2776 580) scale(.7)">${STICKERS.ghost[1]}</g></g>`)}

<!-- rug -->
<ellipse cx="2090" cy="886" rx="330" ry="82" fill="#35205a" ${O}/><ellipse cx="2090" cy="886" rx="296" ry="68" fill="none" stroke="#ef8fc0" stroke-width="5" stroke-dasharray="3 16" stroke-linecap="round"/><path d="M2120 838C2010 826 1950 866 1968 898C1988 936 2090 948 2150 930C2070 928 2030 906 2034 882C2038 860 2070 844 2120 838Z" fill="#8c68cb"/>
<ellipse cx="1000" cy="900" rx="300" ry="66" fill="#1f4a57" ${O}/><ellipse cx="1000" cy="900" rx="268" ry="54" fill="none" stroke="#5fd3c1" stroke-width="4" stroke-dasharray="14 14"/><ellipse class="vec beam" id="beam" cx="1040" cy="850" rx="290" ry="110" fill="url(#gBeam)"/>
<g class="vec gusts" id="gusts">${range(6, i => `<path d="M${432 + i * 30} 156q${-16 + i * 7} 46 ${8 + i * 6} 92t${4 + i * 10} 104t${10 + i * 14} 96" fill="none" stroke="#d6f1fb" stroke-width="5" stroke-linecap="round" stroke-dasharray="46 60" style="animation-delay:${-i * .21}s"/>`)}</g>`;
}

function foregroundArt() {
  const b = (x, y, h, c, w = 24) => `<path d="M${x} ${y}v${-h}q0-6 ${w / 4}-7v-9h${w / 2}v9q${w / 4} 1 ${w / 4} 7v${h}z" fill="${c}" ${O3}/><path d="M${x + 6} ${y - 6}v${-h + 12}" stroke="#fff" stroke-width="3" opacity=".5"/>`;
  return `<rect x="2660" y="800" width="160" height="220" fill="#17111f" ${O}/>${hot('perfume', 'Dresser with perfume bottles', `<path d="M2644 800H2810V900q-16 18-30 2t-30 4t-30-6t-40 2q-20 6-36-6z" fill="url(#pSwirl)" ${O}/>${b(2660, 804, 48, '#ef8fc0', 28)}${b(2694, 806, 62, '#4a63c9', 26)}${b(2726, 808, 40, '#5fd3c1', 26)}${b(2758, 808, 72, '#d9508f', 26)}`)}
  <g id="cart">${hot('cart', 'Make-up cart: get ready', `<path d="M1262 560V842M1340 560V842" stroke="#e8e2f0" stroke-width="8"/>${[600, 684, 768, 834].map((y, i) => `<path d="M1252 ${y - 18}H1350V${y + 10}H1252Z" fill="#e6dcef" ${O3}/>${i < 3 ? range(4, j => `<path d="M${1262 + j * 21} ${y - 18}v${-18 - (i + j) % 3 * 8}h13v${18 + (i + j) % 3 * 8}" fill="${['#ef8fc0', '#5fd3c1', '#8c68cb', '#2f2140'][(i + j) % 4]}" ${O3}/>`) : ''}`).join('')}`)}</g>`;
}
