/* The shared wardrobe: every piece fits both of them. Drawn on the same body as chibi.js:
   hip is 0,0, shoulders y=-50, soles y=112. Head pieces use the head's own space, where the chin is y=3.
   Drawings are functions because the line styles they use are set up later, in art.js. */
const hexOf = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const x = hexOf(a), y = hexOf(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const TORSO = 'M-24-57C-28-40-27-14-28 4H28C27-14 28-40 24-57C12-64-12-64-24-57Z';
const tiny = (x, y, s, d, c, line = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="${d}" fill="${c}" ${line ? `stroke="${INK}" stroke-width="${line}" stroke-linejoin="round"` : ''}/></g>`;
const buttons = c => thin('M-12-62L0-46L12-62M0-46V2', c, 3) + '<circle cx="5" cy="-30" r="2.500" fill="#fff"/><circle cx="5" cy="-12" r="2.500" fill="#fff"/>';
const vneck = who => `<path d="M-13-62Q0-48 13-62Z" fill="${SKIN[who]}" ${O3}/>`;

/* made-up bands, drawn the way black metal logos are: thorny, the same on both sides, and impossible to read */
const twice = (d, c, w) => thin(d, c, w) + `<g transform="scale(-1 1)">${thin(d, c, w)}</g>`;
const thorns = (y, c, k = 1) => `<g transform="translate(0 ${y}) scale(${k})">${twice('M0-11V9M0-3L3-8L4 5L7-6L8 4L11-7L12 3L17-9M4 5L6 9M8 4L11 8M12 3L19 6M3-1H13M15-4L20-3', c, 1.8)}</g>`;
const skull = (x, y, s, c = '#f1ebee', hole = '#1d181f') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12-1C-14-18 14-18 12-1Q12 5 7 6V12H-7V6Q-12 5-12-1Z" fill="${c}"/><ellipse cx="-5" cy="-1" rx="3.600" ry="4.200" fill="${hole}"/><ellipse cx="5" cy="-1" rx="3.600" ry="4.200" fill="${hole}"/><path d="M0 3L-1.500 6H1.500Z" fill="${hole}"/>${thin('M-3 8V12M0 8V12M3 8V12', hole, 1.300)}</g>`;
const flutter = (x, y, s, c, c2) => `<g transform="translate(${x} ${y}) scale(${s})">${[-1, 1].map(k => `<path transform="scale(${k} 1)" d="M1-1C5-14 19-15 18-5C18 1 11 3 8 2C14 5 12 14 6 12C2 10 1 5 1 1Z" fill="${c}" stroke="${INK}" stroke-width="1.800" stroke-linejoin="round"/><circle cx="${k * 11}" cy="-6" r="2.600" fill="${c2}"/>`).join('')}${thin('M0-5V8M0-5L-4-11M0-5L4-11', INK, 2)}</g>`;
const tee = who => vneck(who).replace('Q0-48', 'Q0-52'), zip = c => thin('M0-46V3', c, 2.4), studs = (y, x0, x1, c = '#d9d5e0') => { let r = ''; for (let x = x0; x <= x1; x += 6) r += `<circle cx="${x}" cy="${y}" r="1.900" fill="${c}"/>`; return r; };

/* s: sleeve. c: cloth. cuff: a second colour at the wrist. bare: strapless. dress: covers the legs as well */
const TOPS = {
  stripes: { n: 'Stripy jumper', c: 'url(#pStripe)', s: 'long', cuff: '#2f2531', d: w => `<path d="M-15-62Q0-38 15-62Z" fill="${SKIN[w]}" ${O3}/>${thin('M-9-60Q0-55 9-60', '#2f2531', 3)}` },
  ghosttee: { n: 'Ghost tee', c: '#2b2730', s: 'short', d: w => vneck(w) + thin('M-20-52Q-18-38-12-27', '#d5d2dc', 3.6) + thin('M-20-52Q-18-38-12-27', '#77717f', 1.2) + `<circle cx="-11.500" cy="-24.500" r="2.400" fill="#d5d2dc"/>
      ${thin('M-14-19H-5M12-31H24M15-23H25M14-7H25M-16-3H-6M20-31V-23M18-15H25M21-15V-7M-11-19V-11H-17M-10-11V-3', '#efe9ee', 1.9)}<path d="M-4-1V-21C-4-34 13-34 13-21V-1L8-5L4.500 0L1-5Z" fill="#f4eef2"/>${thin('M0-23l4 4M4-23l-4 4M7-23l4 4M11-23l-4 4M2-13q3-3 6 0', '#2b2730', 1.7)}${thin('M-16-28q4-4 6 1t6-1M17-20q4 0 3 4t-4 1M-17-7q5-5 5 1', '#d8344c', 2.2)}` },
  /* band shirts and black metal */
  metaltee: { n: 'Black metal tee', c: '#221e26', s: 'short', d: w => tee(w) + thorns(-33, '#f1ebee', .92) + `<circle cy="-13" r="9.500" fill="#cfc9d6"/><circle cx="4" cy="-15" r="8" fill="#221e26"/>${thin('M-15-1L-11-12L-8-1M-5-1L-2-8L1-1M7-1L11-14L15-1', '#8d8698', 2)}` },
  skulltee: { n: 'Skull band tee', c: '#221e26', s: 'short', d: w => tee(w) + thorns(-36, '#d8344c', .8) + skull(0, -15, 1.05) + thin('M-19-8L19-22M-19-22L19-8', '#cfc9d6', 0.01) },
  scrawltee: { n: 'Red scrawl tee', c: '#2b2730', s: 'short', d: w => tee(w) + thin('M-19-33L-14-39L-15-29L-9-37L-10-28L-4-38L-5-27L1-37L1-28L7-38L6-28L12-37L11-29L19-35M-21-26L-8-28L8-27L21-29', '#d8344c', 2.400) + `<circle cy="-13" r="8.500" fill="none" stroke="#d8344c" stroke-width="2"/>${thin('M0-21L5-6L-8-16H8L-5-6Z', '#d8344c', 1.700)}` },
  flametee: { n: 'Flame band tee', c: '#221e26', s: 'short', d: w => tee(w) + thorns(-34, '#ffd05c', .85) + `<path d="M-27 2C-27-10-22-9-21-18C-15-13-17-8-14-6C-14-15-8-15-6-24C0-17-2-10 1-7C3-13 8-13 9-22C15-15 12-9 16-6C17-11 20-11 22-17C26-10 27-6 27 2Q0 7-27 2Z" fill="#e8562f"/><path d="M-20 2C-19-5-14-3-12-9C-8-5-8-3-5-1C-3-7 1-6 3-12C8-6 6-3 10-1C12-5 15-4 16-8C20-3 20 0 20 2Q0 5-20 2Z" fill="#ffc24a"/>` },
  battlevest: { n: 'Patch vest', c: '#5a709c', s: 'short', arm: '#221e26', d: w => `<path d="M-12-62L-8 5H8L12-62Z" fill="#221e26" ${O3}/><path d="M-10-62Q0-52 10-62Z" fill="${SKIN[w]}" ${O3}/>${thorns(-32, '#f1ebee', .42)}${thin('M-24-10H-10M10-10H24', '#3b4b70', 2)}<rect x="-24" y="-38" width="13" height="10" fill="#1d181f" ${O3}/>${skull(-17.500, -33, .33)}<rect x="12" y="-39" width="12" height="12" fill="#d8344c" ${O3}/>${thin('M14-33L22-33M18-37V-29', '#fff', 2)}<rect x="12" y="-23" width="12" height="9" fill="#1d181f" ${O3}/>${thin('M14-18L17-21L18-17L21-21L22-18', '#ffd05c', 1.500)}<rect x="-24" y="-24" width="12" height="10" fill="#6d4bb0" ${O3}/>${tiny(-18, -19, .1, starPath, '#fff')}${studs(-4, -23, -11)}${studs(-4, 11, 23)}` },
  metallong: { n: 'Black metal long sleeve', c: '#221e26', s: 'long', arm: 'url(#pRune)', cuff: '#221e26', d: w => tee(w) + thorns(-34, '#f1ebee', .85) + `<path d="M-7-22Q-20-24-19-34M7-22Q20-24 19-34" fill="none" stroke="#cfc9d6" stroke-width="0"/><path d="M-6-20C-14-21-19-15-16-8C-13-13-10-14-6-13L-4-5L0 1L4-5L6-13C10-14 13-13 16-8C19-15 14-21 6-20Q0-23-6-20Z" fill="#cfc9d6"/><circle cx="-2.800" cy="-13" r="1.500" fill="#d8344c"/><circle cx="2.800" cy="-13" r="1.500" fill="#d8344c"/>` },
  skullhoodie: { n: 'Skull zip hoodie', c: '#2a252f', s: 'long', cuff: '#1a161e', d: () => `<path d="M-23-58Q0-34 23-58Q18-67 0-66Q-18-67-23-58Z" fill="#1d1922" ${O3}/>${skull(-13, -24, .62)}${skull(13, -24, .62)}${zip('#cfc9d6')}${thin('M-7-48V-32M7-48V-32', '#d8344c', 2.6)}${thin('M-23-6L-10-12M23-6L10-12', '#4b4456', 2.200)}` },
  leather: { n: 'Leather jacket', c: '#26222a', s: 'long', d: w => `<path d="M-11-62L-6 5H9L11-62Z" fill="#efe9ee" ${O3}/><path d="M-9-62Q0-52 9-62Z" fill="${SKIN[w]}" ${O3}/><path d="M-23-58L-10-64L-3-32L-14-38L-20-33Z" fill="#37313d" ${O3}/><path d="M23-58L10-64L5-32L15-38L20-33Z" fill="#37313d" ${O3}/>${thin('M-5-30L-7 3M8-30L10 3', '#cfc9d6', 2)}${thin('M14-20L23-24M-23-18L-14-14', '#cfc9d6', 2)}${studs(-54, -20, -14)}${studs(-54, 14, 20)}<path d="M-28-2H28" stroke="#5b5266" stroke-width="3"/>` },
  /* black and Y2K */
  startee: { n: 'Star baby tee', c: '#231f27', s: 'short', crop: 1, d: w => tee(w) + tiny(0, -30, .34, starPath, '#f27fb8', 5) + studs(-16, -15, 15, '#f9c6de') },
  flycrop: { n: 'Butterfly crop top', c: '#231f27', s: 'none', bare: 1, crop: 1, d: () => thin('M-17-42L-13-60M17-42L13-60', INK, 3.4) + flutter(0, -27, .8, '#f59cc7', '#fff') + thin('M-26-13Q0-7 26-13', '#5b5266', 2) },
  corset: { n: 'Black corset top', c: '#231f27', s: 'none', bare: 1, d: () => thin('M-18-41L-17-60M18-41L17-60', INK, 3) + thin('M-26-41Q-13-49 0-43Q13-49 26-41', '#8d8698', 2.6) + thin('M-17-38Q-13-18-17 2M17-38Q13-18 17 2', '#5b5266', 2.2) + thin('M-4-36L4-29L-4-22L4-15L-4-8L4-1M4-36L-4-29L4-22L-4-15L4-8L-4-1', '#f59cc7', 1.700) },
  velour: { n: 'Pink velour zip-up', c: '#ee8fbd', s: 'long', crop: 1, cuff: '#d9689f', d: () => `<path d="M-23-58Q0-36 23-58Q18-67 0-66Q-18-67-23-58Z" fill="#d9689f" ${O3}/>${thin('M0-47V-14', '#fff', 2.4)}<circle cy="-45" r="2.600" fill="#fff"/>${tiny(-14, -28, .13, heartPath, '#fff')}${thin('M-26-15Q0-9 26-15', '#d9689f', 4)}` },
  mesh: { n: 'Mesh star top', c: '#231f27', s: 'long', arm: 'url(#pMesh)', d: w => `<path d="M-23-57L-14-61Q0-40 14-61L23-57Q0-34-23-57Z" fill="url(#pMesh)" ${O3}/>${tiny(-10, -22, .2, starPath, '#cfc9d6')}${tiny(10, -14, .15, starPath, '#f59cc7')}${tiny(4, -30, .11, starPath, '#fff')}` },
  fluffy: { n: 'Fluffy black cardigan', c: '#2a252f', s: 'long', crop: 1, fluff: '#f4e6ee', d: w => `<path d="M-13-62L0-28L13-62Z" fill="${SKIN[w]}" ${O3}/><path d="M-9-48Q0-40 9-48L0-28Z" fill="#f27fb8" ${O3}/>${[[-15, -59], [-12, -52], [-9, -45], [-5, -38], [0, -32], [5, -38], [9, -45], [12, -52], [15, -59]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4.600" fill="#f4e6ee" stroke="${INK}" stroke-width="1.400"/>`).join('')}${thin('M0-26V-13', INK, 2)}` },
  leocami: { n: 'Leopard cami', c: 'url(#pLeo)', s: 'none', bare: 1, crop: 1, d: () => thin('M-17-42L-13-60M17-42L13-60', INK, 3.4) + thin('M-26-41Q-13-49 0-43Q13-49 26-41', '#231f27', 4) + `<path d="M-6-42Q-12-48-10-40ZM6-42Q12-48 10-40Z" fill="#231f27"/>` },
  slip: { n: 'Black slip dress', c: '#231f27', s: 'none', bare: 1, dress: 'short', d: () => thin('M-17-42L-13-60M17-42L13-60', INK, 3) + thin('M-26-40Q-20-47-14-42T0-41T14-42T26-40', '#8d8698', 2.6) + tiny(0, -36, .1, heartPath, '#f59cc7'), deco: sit => thin(sit ? 'M-66 34Q-34 44 0 37Q34 44 66 34' : 'M-54 54Q-42 62-21 56Q0 64 21 56Q42 62 54 54', '#8d8698', 3) },
  hearttee: { n: 'Heart tee', c: '#f3e6ee', s: 'short', d: w => vneck(w) + tiny(0, -22, .42, heartPath, '#e2578c', 6) },
  squaretee: { n: 'Square tee', c: '#5fb8ab', s: 'short', d: w => vneck(w) + `<rect x="-13" y="-34" width="26" height="26" rx="3" fill="#ffd36b" ${O3}/><circle cx="-5" cy="-23" r="2.200" fill="${INK}"/><circle cx="5" cy="-23" r="2.200" fill="${INK}"/>${thin('M-5-14H5', INK, 2.2)}` },
  hoodie: { n: 'Lilac hoodie', c: '#a98bd6', s: 'long', cuff: '#7d5fb0', d: () => `<path d="M-23-58Q0-34 23-58Q18-67 0-66Q-18-67-23-58Z" fill="#8466b8" ${O3}/><path d="M-17-20H17L21 0H-21Z" fill="#9477c6" ${O3}/>${thin('M-7-48V-30M7-48V-30', '#f6ecfa', 2.6)}${tiny(0, -9, .16, heartPath, '#f9b1d3')}` },
  blackhoodie: { n: 'Black hoodie', c: '#322c3b', s: 'long', cuff: '#1f1a26', d: () => `<path d="M-23-58Q0-34 23-58Q18-67 0-66Q-18-67-23-58Z" fill="#241f2c" ${O3}/><path d="M-17-20H17L21 0H-21Z" fill="#3e3749" ${O3}/>${thin('M-7-48V-30M7-48V-30', '#5fd3c1', 2.6)}${tiny(0, -9, .2, starPath, '#5fd3c1')}` },
  flannel: { n: 'Red flannel', c: 'url(#pPlaid)', s: 'long', d: () => `<path d="M-12-63L0-42L12-63Z" fill="#f3ecf0" ${O3}/><path d="M-22-58L-11-64L0-42L-10-38Z" fill="#a8324c" ${O3}/><path d="M22-58L11-64L0-42L10-38Z" fill="#a8324c" ${O3}/>${thin('M0-42V3', INK, 2.2)}<circle cx="5" cy="-26" r="2.200" fill="#fff"/><circle cx="5" cy="-10" r="2.200" fill="#fff"/>` },
  varsity: { n: 'Varsity jacket', c: '#2f7f83', s: 'long', arm: '#f0e8ee', cuff: '#2f7f83', d: () => `<path d="M-13-62L-7 4H7L13-62Z" fill="#f3ecf0" ${O3}/>${thin('M-26-2H-9M9-2H26', '#ffd98a', 4)}${tiny(-17, -34, .2, starPath, '#ffd98a')}${thin('M13-34h8M13-28h8', '#ffd98a', 2.4)}` },
  cardigan: { n: 'Pink cardigan', c: '#ef9fc4', s: 'long', cuff: '#d97fa9', d: w => `<path d="M-14-63L0-18L14-63Z" fill="#fff6fa" ${O3}/><path d="M-8-63Q0-52 8-63Z" fill="${SKIN[w]}" ${O3}/>${thin('M0-18V3', '#c9648f', 2.4)}${[-10, 0].map(y => `<circle cx="5" cy="${y}" r="2.500" fill="#fff"/>`).join('')}${tiny(-15, -10, .15, heartPath, '#fff')}${tiny(17, -10, .15, heartPath, '#fff')}` },
  moonpj: { n: 'Moon pyjamas', c: 'url(#pMoonP)', s: 'long', d: () => buttons('#f7eef9') },
  starpj: { n: 'Star pyjamas', c: 'url(#pStarP)', s: 'long', d: () => buttons('#eafaf4') },
  suit: { n: 'Smart suit', c: '#2a262f', s: 'long', d: () => `<path d="M-13-63L0-14L13-63Z" fill="#f3ecf0" ${O3}/><path d="M-4-54H4L3-47L6-25L0-18L-6-25L-3-47Z" fill="#8e2f56" ${O3}/><path d="M-24-58L-13-64L0-14L-13-31L-21-35L-17-41L-26-46Z" fill="#393440" ${O3}/><path d="M24-58L13-64L0-14L13-31L21-35L17-41L26-46Z" fill="#393440" ${O3}/>${thin('M0-13V4M14-18H23', '#5b5266', 2.2)}<circle cx="4.500" cy="-8" r="2.300" fill="#8d8398"/><circle cx="4.500" cy="0" r="2.300" fill="#8d8398"/>` },
  gown: { n: 'Evening gown', c: '#2b2530', s: 'none', bare: 1, dress: 'long', d: () => thin('M-22-34Q0-24 24-30M-20-24Q2-12 26-20M-18-12Q4 0 26-8', '#5b5266', 2.4) + thin('M20-59Q33-40 35-16', '#1f1a24', 4.5) + `<path d="M22-14q2-8 8-5q6-6 11 0q8-1 7 7q6 6 0 11q0 9-8 8q-6 6-11 0q-9 1-8-7q-6-7 1-14z" fill="#1f1a24" ${O3}/>${thin('M29-9l3 5M38-10l2 5M31 4l3 5M41 2l2 4', '#6b6175', 2)}` },
  daisy: { n: 'Daisy dress', c: 'url(#pDaisy)', s: 'none', bare: 1, dress: 'short', d: () => thin('M-17-42L-14-60M17-42L14-60', '#fff6e2', 4) + thin('M-28-2Q0 5 28-2', '#fff6e2', 4) },
  starry: { n: 'Starry dress', c: '#3d3478', s: 'short', dress: 'short', d: w => `<path d="M-15-62Q0-42 15-62Z" fill="${SKIN[w]}" ${O3}/>${tiny(-13, -26, .16, starPath, '#ffd98a')}${tiny(12, -14, .12, starPath, '#c9f2e9')}${tiny(6, -36, .1, starPath, '#fff')}${thin('M-28-1Q0 6 28-1', '#ffd98a', 3)}` },
};
const BOTTOMS = {
  flares: { n: 'Grey flares', c: '#4d4a55', f: '#6e6877' },
  blackflares: { n: 'Black flares', c: '#2b2731', f: '#4c4755' },
  jeans: { n: 'Blue jeans', c: '#4a6ba3', f: '#7d9bcb', slim: 1 },
  cargos: { n: 'Green cargos', c: '#6b7350', f: '#929b72', x: s => `<path d="M${s * 27} 36L${s * 42} 34L${s * 45} 58L${s * 30} 60Z" fill="#5a6143" ${O3}/>` },
  baggy: { n: 'Baggy black jeans + chain', c: '#27232c', f: '#4c4755', x: s => s > 0 ? thin('M10 9Q22 42 33 18', INK, 5) + thin('M10 9Q22 42 33 18', '#d9d5e0', 2.600) : '' },
  ripped: { n: 'Ripped black jeans', c: '#27232c', f: '#4c4755', slim: 1, x: s => thin(`M${s * 17} 42L${s * 33} 38M${s * 18} 48L${s * 35} 45M${s * 20} 66L${s * 36} 64M${s * 21} 71L${s * 34} 69`, '#d9a983', 3) },
  leathers: { n: 'Leather trousers', c: '#1f1b22', f: '#8d8698', slim: 1, x: s => thin(`M${s * 14} 16Q${s * 20} 44 ${s * 21} 74`, '#57505f', 3) },
  camo: { n: 'Dark camo cargos', c: 'url(#pCamo)', f: '#7b7f78', x: s => `<path d="M${s * 27} 36L${s * 42} 34L${s * 45} 58L${s * 30} 60Z" fill="#2b2d2f" ${O3}/>` },
  velourpants: { n: 'Pink velour flares', c: '#ee8fbd', f: '#f9c6de', x: s => thin(`M${s * 30} 10Q${s * 42} 46 ${s * 50} 84`, '#fff', 2.600) },
  flyjeans: { n: 'Butterfly jeans', c: '#7fa3d1', f: '#b5cdea', x: s => flutter(s * 33, 74, .72, '#f59cc7', '#fff') },
  parachute: { n: 'Silver parachute pants', c: '#b6b8c8', f: '#e4e5ee', x: s => thin(`M${s * 24} 44Q${s * 34} 50 ${s * 44} 42M${s * 38} 88l${s * 3} 12`, '#6d6f82', 2.600) },
  moonpants: { n: 'Lilac pyjama bottoms', c: '#9a7fc2', f: '#c0a9de' },
  starpants: { n: 'Teal pyjama bottoms', c: '#45888a', f: '#7bb8b5' },
  shorts: { n: 'Denim shorts', c: '#5c86b8', f: '#8fb2d8', shorts: 1 },
  plaidskirt: { n: 'Plaid skirt', c: 'url(#pPink)', f: '#f7c4da', skirt: 1 },
  blackskirt: { n: 'Black skirt', c: '#2f2937', f: '#5b5266', skirt: 1 },
  studskirt: { n: 'Studded belt mini', c: '#27232c', f: '#5b5266', skirt: 1, deco: () => thin('M-29 9Q0 13 29 9', '#57505f', 8) + studs(9.500, -24, 24) + thin('M8 14Q18 34 32 14', '#d9d5e0', 2.400) },
  denimskirt: { n: 'Denim mini', c: '#6f95c8', f: '#b5cdea', skirt: 1, deco: () => thin('M0 6V26M-28 8Q0 12 28 8', '#4a6ba3', 2.400) + `<circle cy="8" r="2.600" fill="#ffd98a"/>` },
  tartanskirt: { n: 'Red tartan mini', c: 'url(#pPlaid)', f: '#f6d3a8', skirt: 1, deco: () => thin('M20 14L32 34M23 12L35 32', '#d9d5e0', 2) },
  leoskirt: { n: 'Leopard mini', c: 'url(#pLeo)', f: '#e8c08a', skirt: 1 },
};
const SHOES = {
  sneakers: { n: 'White-toe sneakers', c: '#33272f', t: '#f1ecef' }, reds: { n: 'Red high-tops', c: '#b23c5e', t: '#fff2f4' }, teals: { n: 'Teal trainers', c: '#2c8f86', t: '#d9f3ec' },
  smart: { n: 'Smart shoes', c: '#221d26', plain: 1 }, boots: { n: 'Chunky boots', c: '#2a2530', boot: 1 }, skaters: { n: 'Black skate shoes', c: '#1f1b22', t: '#4b4456' }, plats: { n: 'Black platform boots', c: '#231f27', boot: 1, plat: '#5b5266' }, pinkplats: { n: 'Pink platform trainers', c: '#f59cc7', t: '#fff', plat: '#fff' }, whiteplats: { n: 'White platform boots', c: '#f1ebee', boot: 1, plat: '#cfc9d6' },
  bunny: { n: 'Bunny slippers', c: '#f6dfe9', bunny: 1 },
};
const petal = (x, y, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 72, 144, 216, 288].map(r => `<ellipse cy="-8" rx="6" ry="8" fill="${c}" ${O3} transform="rotate(${r})"/>`).join('')}<circle r="5" fill="#ffd36b" ${O3}/></g>`;
const HATS = {
  bow: { n: 'Pink bow', d: () => `<g transform="translate(36 -108) rotate(16) scale(.62)">${STICKERS.bow[1]}</g>` },
  beanie: { n: 'Beanie', d: () => `<path d="M-68-84C-72-140-38-150 0-150C38-150 72-140 68-84Q0-104-68-84Z" fill="#d9508f" ${O}/><path d="M-73-82Q0-108 73-82L71-100Q0-126-71-100Z" fill="#f59cc7" ${O}/>${thin('M-40-96v-16M-20-101v-16M0-103v-16M20-101v-16M40-96v-16', '#d9508f', 3)}<circle cy="-154" r="13" fill="#fbe3ee" ${O}/>` },
  blackbeanie: { n: 'Black beanie', d: () => `<path d="M-68-84C-72-140-38-150 0-150C38-150 72-140 68-84Q0-104-68-84Z" fill="#2a252f" ${O}/><path d="M-73-82Q0-108 73-82L71-102Q0-128-71-102Z" fill="#37313d" ${O}/>${thin('M-40-98v-14M-20-103v-14M0-105v-14M20-103v-14M40-98v-14', '#1d1922', 3)}<rect x="22" y="-117" width="22" height="14" rx="2" fill="#f1ebee" ${O3} transform="rotate(8 33 -110)"/>` },
  bandana: { n: 'Red bandana', d: () => `<path d="M-66-82C-66-134-36-144 0-144C36-144 66-134 66-82Q0-112-66-82Z" fill="#c2304a" ${O}/>${[[-38, -108], [-14, -122], [14, -122], [38, -108], [0, -138]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4.500" fill="none" stroke="#fff" stroke-width="2.400"/><circle cx="${p[0]}" cy="${p[1]}" r="1.200" fill="#fff"/>`).join('')}${thin('M-60-90Q0-118 60-90', '#fff', 2)}<path d="M60-90L88-100L80-84L92-72L66-78Z" fill="#a02840" ${O3}/>` },
  bucket: { n: 'Black bucket hat', d: () => `<path d="M-52-104L-44-146Q0-158 44-146L52-104Z" fill="#2a252f" ${O}/><path d="M-52-106Q0-124 52-106L82-74Q0-104-82-74Z" fill="#37313d" ${O}/>${flutter(0, -128, .8, '#f59cc7', '#fff')}` },
  clips: { n: 'Star hair clips', d: () => tiny(-40, -88, .3, starPath, '#f27fb8', 8) + tiny(-24, -102, .22, starPath, '#fff', 10) + tiny(40, -90, .3, starPath, '#8fe0d2', 8) + tiny(26, -104, .22, starPath, '#ffd98a', 10) },
  cap: { n: 'Red cap', d: () => `<path d="M-66-88C-68-138-36-146 0-146C36-146 68-138 66-88Q0-108-66-88Z" fill="#c43546" ${O}/><path d="M-30-98Q26-116 82-92Q92-82 76-80Q28-92-30-98Z" fill="#a02838" ${O}/><circle cy="-146" r="5" fill="#ffc83d" ${O3}/>${tiny(-20, -120, .34, starPath, '#ffc83d', 5)}` },
  catears: { n: 'Cat ears', d: () => [-1, 1].map(s => `<path d="M${s * 60}-88L${s * 54}-146L${s * 20}-112Z" fill="#2f2636" ${O}/><path d="M${s * 53}-100L${s * 50}-130L${s * 32}-111Z" fill="#f59cc7"/>`).join('') },
  flowers: { n: 'Flower crown', d: () => thin('M-62-86Q0-128 62-86', '#4f8f5c', 6) + petal(-52, -94, '#f9b1d3', 1.1) + petal(-28, -108, '#c9b0ec', 1.2) + petal(0, -113, '#fff', 1.35) + petal(28, -108, '#f9b1d3', 1.2) + petal(52, -94, '#8fe0d2', 1.1) },
  headphones: { n: 'Headphones', d: () => thin('M-66-46C-74-150 74-150 66-46', INK, 15) + thin('M-66-46C-74-150 74-150 66-46', '#5fd3c1', 9) + [-1, 1].map(s => `<ellipse cx="${s * 67}" cy="-34" rx="13" ry="21" fill="#2f2636" ${O}/><ellipse cx="${s * 70}" cy="-34" rx="7" ry="14" fill="#5fd3c1"/>`).join('') },
  beret: { n: 'Beret', d: () => `<path d="M-62-90C-92-120-44-152 10-146C68-142 88-112 58-88Q0-110-62-90Z" fill="#7d3b52" ${O}/><path d="M6-146l4-14" ${O}/>${thin('M-44-122Q-20-138 10-136', '#a85a74', 4)}` },
  crown: { n: 'Little crown', d: () => `<path d="M-36-104L-44-150L-20-128L0-160L20-128L44-150L36-104Q0-116-36-104Z" fill="#ffd05c" ${O}/><circle cx="-44" cy="-151" r="5" fill="#ef6da8" ${O3}/><circle cy="-161" r="5" fill="#5fd3c1" ${O3}/><circle cx="44" cy="-151" r="5" fill="#ef6da8" ${O3}/>${tiny(0, -124, .24, heartPath, '#e2578c', 8)}` },
};
const frame = (d, c = '#2a1d25', w = 3.4) => `<g fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"><path d="${d}"/></g>`;
const SPECS = {
  cateye: { n: 'Cat-eye glasses', d: () => frame('M-50-55Q-47-60-28-60Q-9-60-8-52Q-7-23-28-22Q-47-22-50-55ZM50-55Q47-60 28-60Q9-60 8-52Q7-23 28-22Q47-22 50-55ZM-8-48Q0-53 8-48M-50-54l-8-2M50-54l8-2') + thin('M-42-52l-3 8M18-54l-3 6', '#fff', 2.4, .7) },
  round: { n: 'Round gold glasses', d: () => frame('M-8-41a20 20 0 1 0-40 0a20 20 0 1 0 40 0ZM48-41a20 20 0 1 0-40 0a20 20 0 1 0 40 0ZM-8-44Q0-49 8-44M-48-44l-9-3M48-44l9-3', '#c79a3f', 3) + thin('M-41-52l-3 6M15-52l-3 6', '#fff', 2.4, .7) },
  shades: { n: 'Sunglasses', d: () => `<path d="M-51-56H-7Q-6-24-27-24Q-48-24-51-56ZM51-56H7Q6-24 27-24Q48-24 51-56Z" fill="#1d1622" ${O3}/>${thin('M-9-54H9M-51-54l-7-2M51-54l7-2', INK, 5)}${thin('M-43-49l-3 12M15-49l-3 12', '#fff', 3, .5)}` },
  tinted: { n: 'Pink tinted shades', d: () => `<path d="M-50-52H-8L-13-30Q-28-22-44-30ZM50-52H8L13-30Q28-22 44-30Z" fill="#f27fb8" fill-opacity=".55" stroke="#c9c5d4" stroke-width="2.400" stroke-linejoin="round"/>${thin('M-8-50Q0-54 8-50M-50-51l-8-2M50-51l8-2', '#c9c5d4', 2.600)}${thin('M-42-47l-2 9M16-47l-2 9', '#fff', 2.400, .8)}` },
  slim: { n: 'Tiny black shades', d: () => `<ellipse cx="-28" cy="-40" rx="21" ry="9.500" fill="#1d1622" ${O3}/><ellipse cx="28" cy="-40" rx="21" ry="9.500" fill="#1d1622" ${O3}/>${thin('M-7-41H7M-49-42l-8-3M49-42l8-3', INK, 4)}${thin('M-38-44h10M18-44h10', '#fff', 2.400, .5)}` },
  hearts: { n: 'Heart glasses', d: () => [-28, 28].map(x => `<g transform="translate(${x} -40) scale(.66)"><path d="${heartPath}" fill="#ef6da8" fill-opacity=".45" stroke="#d2306f" stroke-width="6" stroke-linejoin="round"/></g>`).join('') + thin('M-8-48Q0-53 8-48', '#d2306f', 4) },
};
const EARS = {
  hoops: { n: 'Hoops', d: s => thin(`M${s * 61}-22a8.5 8.5 0 1 0 ${s * .4} 0`, '#efe4d2', 2.8) }, studs: { n: 'Little rings', d: s => thin(`M${s * 61}-22a5 5 0 1 0 ${s * .4} 0`, '#efe4d2', 2.8) },
  stars: { n: 'Star drops', d: s => thin(`M${s * 61}-22v8`, '#ffd98a', 2.4) + tiny(s * 61, -7, .24, starPath, '#ffd98a', 7) }, heartdrops: { n: 'Heart drops', d: s => thin(`M${s * 61}-22v8`, '#efe4d2', 2.4) + tiny(s * 61, -8, .24, heartPath, '#e2578c', 7) },
};
const NECKS = {
  chain: { n: 'Gold chain', d: () => thin('M-11-60Q0-41 11-60', '#e2b85c', 2.2) + thin('M-3-41L0-49L3-41M-2-43.500H2', '#f0cd78', 1.9) }, choker: { n: 'Heart choker', d: () => thin('M-12-61Q0-53 12-61', '#241d29', 4.5) + tiny(0, -53, .14, heartPath, '#e2578c', 10) },
  spikes: { n: 'Spiked choker', d: () => thin('M-13-61Q0-52 13-61', '#1f1b22', 6) + [[-9, -57, -14], [-3, -55, -4], [3, -55, 4], [9, -57, 14]].map(p => `<path d="M${p[0] - 2.200} ${p[1]}h4.400L${p[0] + p[2] * .1} ${p[1] + 7.500}Z" fill="#e4e1ea" stroke="${INK}" stroke-width="1"/>`).join('') },
  layers: { n: 'Layered silver chains', d: () => thin('M-11-60Q0-46 11-60M-15-58Q0-28 15-58', '#cfc9d6', 2.200) + `<path d="M3-39a5.500 5.500 0 1 0 1 8a4.600 4.600 0 0 1-1-8z" fill="#e4e1ea" stroke="${INK}" stroke-width="1"/>` },
  beads: { n: 'Beaded star necklace', d: () => [[-13, -60, '#f27fb8'], [-10, -54, '#fff'], [-6, -50, '#8fe0d2'], [6, -50, '#ffd98a'], [10, -54, '#fff'], [13, -60, '#c9b0ec']].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="${p[2]}" stroke="${INK}" stroke-width="1.200"/>`).join('') + tiny(0, -46, .16, starPath, '#f27fb8', 9) },
  pearls: { n: 'Pearls', d: () => [[-13, -60], [-10, -54], [-5, -50], [0, -48], [5, -50], [10, -54], [13, -60]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.200" fill="#fbf6f0" stroke="${INK}" stroke-width="1.300"/>`).join('') },
  scarf: { n: 'Cosy scarf', d: () => `<path d="M7-52L22-50L25-6L11-5Z" fill="#5fd3c1" ${O3}/>${thin('M12-14H24M12-24H23', '#fff', 3)}<path d="M-25-62Q0-46 25-62Q29-50 20-46Q0-37-20-46Q-29-50-25-62Z" fill="#5fd3c1" ${O3}/>${thin('M-14-52l-3 7M0-49v8M14-52l3 7', '#fff', 3)}` },
  locket: { n: 'Heart locket', d: () => thin('M-13-61Q0-30 13-61', '#d5d2dc', 2.2) + tiny(0, -36, .2, heartPath, '#ffd05c', 8) },
};
/* an electric guitar, neck up, body around 0,40 */
const guitarArt = c => `<path d="M-5-84H5L4 24H-4Z" fill="#5b3324" ${O3}/><path d="M-7-106L8-110L7-84H-7Z" fill="#231f27" ${O3}/>${thin('M-10-102h-4M-10-94h-4M11-104h4M11-96h4', '#cfc9d6', 3)}<path d="M-8 14C-20 4-32 14-28 28C-26 36-32 42-34 52C-37 74-14 82 0 76C16 82 38 74 34 52C32 42 24 38 26 28C30 12 18 6 8 16Q0 22-8 14Z" fill="${c}" ${O}/><path d="M-14 34C-4 26 8 26 14 36C22 44 20 58 10 60C-4 62-22 52-14 34Z" fill="#231f27"/><rect x="-9" y="36" width="18" height="6" rx="2" fill="#cfc9d6"/><rect x="-9" y="47" width="18" height="6" rx="2" fill="#cfc9d6"/><rect x="-10" y="60" width="20" height="5" rx="2" fill="#8d8698"/>${thin('M-2-84V62M2-84V62', '#e4e1ea', 1.100)}<circle cx="22" cy="58" r="3" fill="#ffd05c"/>`;
const BACKS = {
  batwings: { n: 'Bat wings', d: () => [-1, 1].map(s => `<g transform="scale(${s} 1)"><path d="M14-40C40-86 88-92 122-66C108-64 104-52 110-38C96-40 88-32 90-18C76-24 66-18 62-4C48-14 30-14 14-10Z" fill="#6d4bb0" ${O}/>${thin('M16-34Q60-62 118-66M18-26Q60-36 106-38M18-18Q50-22 88-18', '#4c318a', 3)}</g>`).join('') },
  angelwings: { n: 'Angel wings', d: () => [-1, 1].map(s => `<g transform="scale(${s} 1)"><path d="M14-44C44-92 92-90 116-72C116-58 108-52 98-50C102-40 94-32 84-32C84-22 74-16 64-18C54-6 30-8 14-14Z" fill="#fbf4fb" ${O}/>${thin('M98-50Q76-46 60-50M84-32Q66-30 52-34M64-18Q50-18 40-22', '#c9b8d6', 3)}</g>`).join('') },
  guitar: { n: 'Guitar on his back', d: () => `<g transform="translate(-6 6) rotate(38)">${guitarArt('#f1ebee')}</g>` },
  minibag: { n: 'Black shoulder bag', d: () => `<path d="M-66-14Q-48-26-26-16L-24 14Q-46 24-66 12Z" fill="#231f27" ${O}/>${tiny(-46, 0, .2, starPath, '#d9d5e0')}${studs(-13, -58, -32)}` },
  backpack: { n: 'Backpack', d: () => `<path d="M-42-54Q-42-68-26-68H26Q42-68 42-54V-4Q42 6 30 6H-30Q-42 6-42-4Z" fill="#e8a23c" ${O}/><path d="M-26-28H26V-6Q26 0 20 0H-20Q-26 0-26-6Z" fill="#f3bd62" ${O3}/><path d="M0-10C-9-17-6-23-2.500-23C-1-23 0-21.500 0-20.500C0-21.500 1-23 2.500-23C6-23 9-17 0-10Z" fill="#ef6da8"/><path d="M-12-68Q-12-82 0-82Q12-82 12-68" fill="none" ${O3}/>${thin('M-34-46H34', '#a86f1f', 3)}` },
  cape: { n: 'Hero cape', d: () => `<path d="M-24-60H24C44-20 62 40 70 88Q46 78 32 92Q14 80 0 94Q-14 80-32 92Q-46 78-70 88C-62 40-44-20-24-60Z" fill="#a8324c" ${O}/>${thin('M-20-30Q-34 20-42 74M20-30Q34 20 42 74M0-20V80', '#7c2038', 4)}` },
};
const HAIRS = [['#5fae9f', 'Teal'], ['#2b2230', 'Black'], ['#5b3a2a', 'Brown'], ['#a8632f', 'Ginger'], ['#e2bd74', 'Blonde'], ['#f0e8ee', 'Silver'], ['#ee86b4', 'Pink'], ['#d63a52', 'Red'], ['#9a72d0', 'Purple'], ['#c9b0ec', 'Lilac'], ['#4f78d6', 'Blue'], ['#7cc46a', 'Green'], ['#f08a4a', 'Orange']];

const Looks = {
  base: {
    her: { hair: '#5fae9f', roots: true, top: 'stripes', bottom: 'flares', shoes: 'sneakers', hat: '', specs: 'cateye', ears: 'hoops', neck: '', back: '' },
    him: { hair: '#2b2230', roots: false, top: 'ghosttee', bottom: 'flares', shoes: 'sneakers', hat: '', specs: '', ears: 'studs', neck: 'chain', back: '' },
  },
  sleep: { her: { top: 'moonpj', bottom: 'moonpants', shoes: 'bunny' }, him: { top: 'starpj', bottom: 'starpants', shoes: 'bunny' } },
  smart: { her: { top: 'gown', bottom: 'blackflares', shoes: 'smart', neck: 'choker' }, him: { top: 'suit', bottom: 'blackflares', shoes: 'smart', neck: '' } },
  /* two ready-made styles, a few to go through each */
  style: {
    metal: [{ top: 'metaltee', bottom: 'baggy', shoes: 'boots', neck: 'layers', hat: '', back: '' }, { top: 'battlevest', bottom: 'ripped', shoes: 'boots', neck: 'spikes', hat: '', back: 'guitar' }, { top: 'metallong', bottom: 'camo', shoes: 'skaters', neck: '', hat: 'blackbeanie', back: '' }, { top: 'scrawltee', bottom: 'baggy', shoes: 'skaters', neck: 'chain', hat: '', back: '' }, { top: 'leather', bottom: 'leathers', shoes: 'boots', neck: '', hat: 'bandana', back: '' }],
    y2k: [{ top: 'startee', bottom: 'baggy', shoes: 'plats', neck: 'spikes', hat: 'clips', back: 'minibag' }, { top: 'velour', bottom: 'velourpants', shoes: 'pinkplats', neck: 'beads', hat: '', back: '' }, { top: 'corset', bottom: 'studskirt', shoes: 'plats', neck: 'choker', hat: '', back: '' }, { top: 'flycrop', bottom: 'flyjeans', shoes: 'pinkplats', neck: 'layers', hat: 'bucket', back: 'minibag' }, { top: 'mesh', bottom: 'tartanskirt', shoes: 'plats', neck: 'layers', hat: '', back: '' }, { top: 'fluffy', bottom: 'parachute', shoes: 'whiteplats', neck: '', hat: 'clips', back: 'minibag' }],
  },
  sets: { top: TOPS, bottom: BOTTOMS, shoes: SHOES, hat: HATS, specs: SPECS, ears: EARS, neck: NECKS, back: BACKS },
  now: {},
  /* anything unknown, say from an older or newer version, falls back to what they normally wear */
  clean(who, l) {
    const b = this.base[who], o = { ...b, ...(l && typeof l === 'object' ? l : {}) }, r = { hair: /^#[0-9a-f]{6}$/i.test(o.hair) ? o.hair.toLowerCase() : b.hair, roots: !!o.roots };
    for (const k in this.sets) r[k] = Object.hasOwn(this.sets[k], o[k]) ? o[k] : ['top', 'bottom', 'shoes'].includes(k) ? b[k] : o[k] === '' ? '' : b[k];
    return r;
  },
  same: (a, b) => JSON.stringify(a) === JSON.stringify(b),
  /* the clothes for outfit o: 0 is whatever they picked, 1 is bedtime, 2 is dressed up */
  fit: (l, who, o) => o === 1 ? { ...l, ...Looks.sleep[who] } : o === 2 ? { ...l, ...Looks.smart[who] } : l,
  hair(who, l) {
    const id = `gH${who === 'her' ? 'l' : 's'}${l.roots ? 'r' : ''}${l.hair.slice(1)}`, c = l.hair, root = l.roots ? '#2a2029' : c, y = who === 'her' ? [-114, 96] : [-136, 0];
    return { fill: `url(#${id})`, dark: mix(c, '#1d1420', .5), light: mix(c, '#ffffff', .42), root, fine: mix(c, '#ffffff', .3),
      defs: `<defs><linearGradient class="inkdef" id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${y[0]}" x2="0" y2="${y[1]}"><stop offset="0" stop-color="${root}"/><stop offset=".12" stop-color="${l.roots ? mix(root, c, .08) : c}"/><stop offset=".3" stop-color="${l.roots ? mix(c, '#1d1420', .36) : c}"/><stop offset=".7" stop-color="${c}"/><stop offset="1" stop-color="${mix(c, '#1d1420', .16)}"/></linearGradient></defs>` };
  },
  recall() { let s = {}; try { s = JSON.parse(localStorage.getItem('room-looks')) || {}; } catch (e) {} for (const w of ['her', 'him']) this.now[w] = this.clean(w, s[w]); },
  keep() { try { localStorage.setItem('room-looks', JSON.stringify(this.now)); } catch (e) {} },
};
Looks.recall();
