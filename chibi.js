/* The two chibis, in a soft crayon style. Only functions here: art.js supplies the colours and line styles.
   Hip is 0,0. The neck joint is at y=-60, shoulders at y=-50, soles near y=112.
   .o0/.o1/.o2 are the three outfits, .e eyes, .m mouths, .gz the pupils that glance around. */
const thin = (d, c, w = 2, o = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
const fits = f => [0, 1, 2].map(o => `<g class="o${o}">${f(o)}</g>`).join('');
function faceArt(who, look) {
  const her = who === 'her', lip = her ? '#b8475f' : '#a35a55';
  const lash = (x, s) => her
    ? thin(`M${x - 14}-46Q${x}-57 ${x + 14}-46`, INK, 4) + thin(`M${x + s * 14}-46l${s * 6}-3M${x + s * 11}-50l${s * 5}-5M${x + s * 6}-52l${s * 3}-6M${x + s * 12}-32l${s * 4} 3M${x + s * 7}-29l${s * 2} 4`, INK, 2.4)
    : thin(`M${x - 14}-46Q${x}-56 ${x + 14}-46`, INK, 4) + thin(`M${x + s * 14}-46l${s * 4}-2`, INK, 2.4);
  const eye = (x, s) => `<ellipse cx="${x}" cy="-40" rx="14" ry="12.5" fill="#fffaf4" stroke="${INK}" stroke-width="2"/><g class="gz"><circle cx="${x}" cy="-40" r="9.6" fill="#33232f"/><circle cx="${x}" cy="-40" r="6" fill="#1d121b"/><circle cx="${x + 3.5}" cy="-44" r="2.8" fill="#fff"/></g>${lash(x, s)}`;
  const arc = (x, up, s) => thin(`M${x - 13}-39Q${x} ${up ? -53 : -28} ${x + 13}-39`, INK, 4) + (up ? '' : thin(`M${x - 7}-34l-2 5M${x}-32v5M${x + 7}-34l2 5`, INK, 2.2));
  const lid = (x, s, mad) => mad ? `<path d="M${x - s * 17}-59H${x + s * 18}V-52L${x - s * 16}-40Z" fill="${SKIN[who]}"/>${thin(`M${x + s * 17}-52L${x - s * 15}-41`, INK, 5)}` : `<path d="M${x - 17}-58H${x + 17}V-42H${x - 17}Z" fill="${SKIN[who]}"/>${thin(`M${x - 15}-42H${x + 15}`, INK, 4.4)}`;
  const tear = s => `<path d="M${s * 33}-29q7 11 0 14q-7-3 0-14z" fill="#8fd0ee" stroke="#4f8fb8" stroke-width="1.600"/>`;
  return `<g data-p="face" class="face" data-eyes="open" data-mouth="smile">
  <g data-p="blush"><ellipse cx="-37" cy="-20" rx="20" ry="12" fill="url(#gBlush)"/><ellipse cx="37" cy="-20" rx="20" ry="12" fill="url(#gBlush)"/>${thin('M-43-18l3-5M-36-17l3-5M-29-18l3-5M31-18l3-5M38-17l3-5M45-18l3-5', '#cf5872', 2, .7)}</g>
  <g class="e open">${eye(-28, -1)}${eye(28, 1)}</g><g class="e happy">${arc(-28, 1, -1)}${arc(28, 1, 1)}</g><g class="e shut">${arc(-28, 0, -1)}${arc(28, 0, 1)}</g>
  <g class="e mad">${eye(-28, -1) + lid(-28, -1, 1)}${eye(28, 1) + lid(28, 1, 1)}</g><g class="e meh">${eye(-28, -1) + lid(-28, -1)}${eye(28, 1) + lid(28, 1)}</g><g class="e cry">${arc(-28, 0, -1)}${arc(28, 0, 1)}${tear(-1)}${tear(1)}</g>
  <g class="e wink">${eye(-28, -1)}${arc(28, 1, 1)}</g><g class="e love">${[-28, 28].map(x => `<g transform="translate(${x} -40) scale(.4)"><path d="${heartPath}" fill="#e2578c" stroke="${INK}" stroke-width="5"/></g>`).join('')}</g>
  ${her ? thin('M-40-64Q-28-69-18-65M18-65Q28-69 40-64', '#4a3a40', 2.6, .8) : thin('M-42-61Q-28-68-16-61M16-61Q28-68 42-61', '#2a1d25', 5.5)}
  ${thin('M-3-26Q0-23 3-26', '#9b5a48', 2.4)}
  ${her ? thin('M-3.5-24.5a3.6 3.6 0 0 0 7 0', '#f4f1f6', 2.2) + `<circle cx="7" cy="-28" r="1.6" fill="#fff"/>`
      : `<g data-p="nosestar" style="display:none"><g transform="translate(2 -27) scale(.22)"><path d="${starPath}" fill="#d3ea8c" ${O}/></g></g>`}${look.specs ? SPECS[look.specs].d() : ''}
  <g class="m smile">${thin('M-6-13Q0-8 6-13', lip, her ? 4.4 : 3.4)}</g>
  <g class="m open"><path d="M-8-15H8Q7-3 0-3Q-7-3-8-15Z" fill="#7a2f40" stroke="${lip}" stroke-width="3" stroke-linejoin="round"/><ellipse cy="-6" rx="4" ry="2.4" fill="#eb95a4"/></g>
  <g class="m big"><ellipse cy="-9" rx="10" ry="8.5" fill="#7a2f40" stroke="${lip}" stroke-width="3"/><ellipse cy="-4.500" rx="6" ry="3" fill="#eb95a4"/></g>
  <g class="m sad">${thin('M-6-7Q0-14 6-7', lip, 3.8)}</g><g class="m flat">${thin('M-6-10H6', lip, 3.6)}</g><g class="m grr"><path d="M-9-13Q0-17 9-13V-6Q0-3-9-6Z" fill="#fff" stroke="${lip}" stroke-width="2.800" stroke-linejoin="round"/>${thin('M-9-9.5H9M-3-15v11M3-15v11', lip, 1.6)}</g>
  <g class="m kiss">${thin('M-2-16Q5-14-1-11Q5-9-2-6', lip, 4)}</g>
  <g class="m oh"><ellipse cy="-11" rx="3.8" ry="4.6" fill="#7a2f40" stroke="${lip}" stroke-width="2.6"/></g>
  <g class="m chew">${thin('M-6-11q3 4 6 0t6 0', lip, 3.4)}</g></g>`;
}

function hairBack(who, h) {
  if (who === 'him') return `<path d="M-66-34C-78-116-34-116 0-116C38-116 78-114 66-34L58-16H-58Z" fill="${h.fill}" ${O}/>`;
  return `<path d="M0-114C-60-118-82-82-80-36C-78 6-88 44-92 90L-80 82L-75 99L-63 86L-56 103L-45 88L-37 100L-28 56H28L37 100L45 88L56 103L63 86L75 99L80 82L92 90C88 44 78 6 80-36C82-82 60-118 0-114Z" fill="${h.fill}" ${O}/>`
    + [-1, 1].map(s => thin(`M${s * 70}-10Q${s * 74} 34 ${s * 80} 78M${s * 62} 6Q${s * 66} 48 ${s * 64} 82M${s * 50} 14Q${s * 54} 50 ${s * 50} 86M${s * 40} 22Q${s * 42} 56 ${s * 38} 90`, h.dark, 2, .75) + thin(`M${s * 74} 10Q${s * 78} 40 ${s * 83} 66M${s * 57} 20Q${s * 60} 46 ${s * 58} 66`, h.light, 2.4, .6)).join('');
}
function hairFront(who, h) {
  if (who === 'him') return `<path d="M-67-32C-84-118-34-124 0-122C42-124 82-116 67-32L60-52L52-38L45-62L34-48L25-70L12-52L2-72L-10-52L-22-70L-32-48L-43-62L-52-38L-60-52Z" fill="${h.fill}" ${O}/><path d="M-22-119L-28-132L-6-122L4-136L16-121L32-130L34-116" fill="${h.fill}" ${O}/>`
    + thin('M-52-84Q-40-106-14-112M-58-68Q-54-82-46-92M-8-108Q-20-92-22-78M10-110Q6-92 4-80M26-110Q30-92 26-78M42-102Q50-84 46-70', h.fine, 2.4, .9) + thin('M-36-98q8-7 18-9M18-108q14 2 22 10', h.light, 3.4, .65);
  return `<path d="M12-110C-42-122-76-94-72-44C-71-20-72 8-80 40C-64 26-55 0-56-30C-54-64-28-78 6-94Z" fill="${h.fill}" ${O}/><path d="M8-110C48-120 76-92 70-48C62-68 36-78 6-95Z" fill="${h.fill}" ${O}/>`
    + `<path d="M-46-108C-20-124 30-124 52-104C36-102 20-100 9-93C-6-101-26-106-46-108Z" fill="${h.root}"/>` + thin('M4-92Q-14-80-20-66M8-92Q24-82 30-70', h.dark, 3.4)
    + thin('M-58-78Q-66-56-64-24M-50-84Q-60-64-59-38M-68-30Q-68-4-72 18M-36-94Q-46-88-52-80M34-94Q52-86 60-70M22-96Q42-90 52-78', h.dark, 2, .8) + thin('M-62-66Q-66-44-66-22M44-94Q58-86 64-72', h.light, 3, .7);
}
/* split: true when the hair behind is drawn separately, as it is on the full figure */
function headArt(who, split, look = Looks.base[who]) {
  const skin = SKIN[who], h = Looks.hair(who, look);
  const ear = s => `<ellipse cx="${s * 60}" cy="-32" rx="10" ry="11.5" fill="${skin}" ${O3}/>${thin(`M${s * 62}-37q${s * -5} 4 ${s * -1} 9`, '#b27457', 2)}`;
  const top = look.hat ? HATS[look.hat].d() : '';
  const face = `${ear(-1)}${ear(1)}${look.ears ? EARS[look.ears].d(-1) + EARS[look.ears].d(1) : ''}<path d="M-60-46C-62-12-34 3 0 3C34 3 62-12 60-46C58-94-58-94-60-46Z" fill="${skin}" ${O}/>${faceArt(who, look)}${hairFront(who, h)}${top && `<g class="o0 ownhat">${top}</g>`}<g data-p="hat"></g>`;
  return split ? face : h.defs + hairBack(who, h) + face.replace('data-eyes="open"', 'data-eyes="happy"').replace(/class="o0 ownhat"/, '');
}

/* An arm is one smooth shape. The dark edge of each half goes down first, then the shoulder and the elbow are
   filled over with the same cloth or skin, so no line ever cuts across a joint, whichever way it bends.
   L1o/L2o are the edges and always turn together with L1/L2. */
const ARM = {
  upper: 'M-8 0A8 8 0 0 1 8 0L7.600 31A7.600 7.600 0 0 1-7.600 31Z', elbow: 'M-7.900 18.500H7.900L7.600 31A7.600 7.600 0 0 1-7.600 31Z',
  bare: 'M-7.600 0A7.600 7.600 0 0 1 7.600 0C7.600 11 6.700 19 6.500 27C9.600 31 10 45 0 45.500C-10 45-9.600 31-6.500 27C-6.700 19-7.600 11-7.600 0Z',
  sleeve: 'M-7.600 0A7.600 7.600 0 0 1 7.600 0C7.800 10 9 18 9 27Q0 31-9 27C-9 18-7.800 10-7.600 0Z', hand: 'M-6.800 24H6.800C9.400 31 9.600 45 0 45.500C-9.600 45-9.400 31-6.800 24Z',
  cap: 'M-9.500 0A9.500 9.500 0 0 1 9.500 0C11 6 12 10 12 15Q0 18-12 15C-12 10-11 6-9.500 0Z',
};
const edge = d => `<path d="${d}" fill="${INK}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`, flat = (d, c) => `<path d="${d}" fill="${c}"/>`;
function armArt(who, side, look, chest) {
  const s = side === 'L' ? -1 : 1, her = who === 'her', skin = SKIN[who], top = o => TOPS[Looks.fit(look, who, o).top], arm = o => top(o).arm || top(o).c, long = o => top(o).s === 'long', cloth = o => long(o) ? arm(o) : skin;
  const nails = her ? thin('M-4.500 41v5M0 42v5.500M4.500 41v5', '#4bb3a5', 3.4) : thin('M-3 40v4M2 41v4', '#a8684e', 1.8);
  return `<g transform="translate(${s * 23} -50)"><g data-p="${side}1o">${fits(o => edge(ARM.upper) + (top(o).s === 'short' ? edge(ARM.cap) : ''))}</g>
   <clipPath id="sh${side}"><circle cx="${s * 23}" cy="-50" r="12.300"/></clipPath><g transform="translate(${s * -23} 50)">${fits(o => `<g clip-path="url(#sh${side})">${chest(o)}</g>`)}</g>
   <g data-p="${side}1">${fits(o => flat(ARM.upper, cloth(o)) + (top(o).s === 'short' ? thin('M-12 15Q0 18 12 15', INK, 5) + flat(ARM.cap, arm(o)) : ''))}
    <g transform="translate(0 31)"><g data-p="${side}2o">${fits(o => long(o) ? edge(ARM.hand) + edge(ARM.sleeve) : edge(ARM.bare))}</g><g transform="translate(0 -31)">${fits(o => flat(ARM.elbow, cloth(o)))}</g>
     <g data-p="${side}2">${fits(o => long(o) ? flat(ARM.hand, skin) + nails + thin('M-9 27Q0 31 9 27', INK, 5) + flat(ARM.sleeve, arm(o)) + (top(o).cuff ? `<path d="M-8.600 20Q0 24 8.600 20L9 27Q0 31-9 27Z" fill="${top(o).cuff}"/>` : '') + (top(o).fluff ? [-8, -3, 3, 8].map(x => `<circle cx="${x}" cy="${26 - Math.abs(x) * .2}" r="5" fill="${top(o).fluff}" stroke="${INK}" stroke-width="1.500"/>`).join('') : '') : flat(ARM.bare, skin) + nails)}
      <g data-p="${side}h" transform="translate(0 40)"></g></g></g></g></g>`;
}

function charArt(who, look = Looks.now[who]) {
  const her = who === 'her', h = Looks.hair(who, look), W = [0, 1, 2].map(o => Looks.fit(look, who, o)), T = o => TOPS[W[o].top], B = o => BOTTOMS[W[o].bottom], S = o => SHOES[W[o].shoes], bareLeg = o => T(o).dress === 'short' || (!T(o).dress && (B(o).skirt || B(o).shorts));
  const shoe = (k, x) => k.plain ? `<path d="M${x - 21} 106C${x - 23} 91 ${x - 9} 86 ${x} 86C${x + 9} 86 ${x + 23} 91 ${x + 21} 106Q${x + 19} 113 ${x} 113Q${x - 19} 113 ${x - 21} 106Z" fill="${k.c}" ${O3}/>${thin(`M${x - 12} 104Q${x} 96 ${x + 12} 104M${x - 7} 92h9`, '#6b6175', 2.2)}`
    : k.boot ? `<path d="M${x - 17} 72H${x + 17}V94Q${x + 27} 97 ${x + 26} 106V114H${x - 26}V106Q${x - 27} 97 ${x - 17} 94Z" fill="${k.c}" ${O3}/><path d="M${x - 26} ${k.plat ? 98 : 106}H${x + 26}V115H${x - 26}Z" fill="${k.plat || '#4b4456'}" ${O3}/>${thin(`M${x - 9} 80h18M${x - 9} 88h18M${x - 9} 96h18`, '#8d8398', 2.4)}`
    : k.bunny ? `<path d="M${x - 8} 90Q${x - 20} 64 ${x - 12} 66Q${x - 4} 70 ${x - 2} 90ZM${x + 8} 90Q${x + 20} 64 ${x + 12} 66Q${x + 4} 70 ${x + 2} 90Z" fill="${k.c}" ${O3}/><path d="M${x - 24} 104C${x - 26} 86 ${x - 10} 84 ${x} 84C${x + 10} 84 ${x + 26} 86 ${x + 24} 104Q${x + 20} 114 ${x} 114Q${x - 20} 114 ${x - 24} 104Z" fill="${k.c}" ${O3}/><circle cx="${x - 8}" cy="98" r="2.400" fill="${INK}"/><circle cx="${x + 8}" cy="98" r="2.400" fill="${INK}"/>${thin(`M${x - 3} 104q3 3 6 0`, '#d9508f', 2.6)}`
    : `<path d="M${x - 24} 104C${x - 26} 88 ${x - 10} 84 ${x} 84C${x + 10} 84 ${x + 26} 88 ${x + 24} 104Q${x + 22} 113 ${x} 113Q${x - 22} 113 ${x - 24} 104Z" fill="${k.c}" ${O3}/><path d="M${x - 16} 104Q${x} 92 ${x + 16} 104Q${x + 14} 110 ${x} 110Q${x - 14} 110 ${x - 16} 104Z" fill="${k.t}" ${O3}/>${k.plat ? `<path d="M${x - 26} 101H${x + 26}V110Q${x + 26} 115 ${x + 20} 115H${x - 20}Q${x - 26} 115 ${x - 26} 110Z" fill="${k.plat}" ${O3}/>` : ''}`;
  const sitShoe = k => k.plain ? `<ellipse rx="21" ry="16" fill="${k.c}" ${O3}/>${thin('M-11 3Q0-6 11 3', '#6b6175', 2.6)}` : k.boot ? `<ellipse rx="25" ry="20" fill="${k.c}" ${O3}/><ellipse cy="3" rx="19" ry="13" fill="#4b4456" ${O3}/>${thin('M-10 0h20M-11 7h22', '#8d8398', 2.4)}`
    : k.bunny ? `<path d="M-8-12Q-20-38-12-36Q-4-32-2-12ZM8-12Q20-38 12-36Q4-32 2-12Z" fill="${k.c}" ${O3}/><ellipse rx="23" ry="17" fill="${k.c}" ${O3}/><circle cx="-8" cy="-2" r="2.400" fill="${INK}"/><circle cx="8" cy="-2" r="2.400" fill="${INK}"/>${thin('M-3 4q3 3 6 0', '#d9508f', 2.6)}`
    : `<ellipse rx="23" ry="17" fill="${k.c}" ${O3}/><ellipse cy="2" rx="16" ry="11" fill="${k.t}" ${O3}/>${thin('M-9-1h18M-10 5h20', '#8d7d8b', 2)}`;
  const flare = (s, b) => `<path d="M0-4H${s * 27}C${s * 37} 26 ${s * 52} 56 ${s * 55} 88Q${s * 52} 103 ${s * 30} 99Q${s * 12} 103 ${s * 6} 92C${s * 8} 60 ${s * 3} 24 0-4Z" fill="${b.c}" ${O}/>${thin(`M${s * 27} 12Q${s * 38} 44 ${s * 45} 76M${s * 12} 88q${s * 10}-7 ${s * 18} 0M${s * 34} 92q${s * 6}-7 ${s * 14}-5M${s * 16} 66q${s * 8} 5 ${s * 16}-2`, INK, 2, .55)}${thin(`M${s * 18} 20Q${s * 24} 44 ${s * 28} 62`, b.f, 4, .8)}${b.x ? b.x(s) : ''}`;
  const slim = (s, c) => `<path d="M0-4H${s * 27}C${s * 34} 24 ${s * 41} 58 ${s * 42} 90Q${s * 30} 98 ${s * 16} 92C${s * 14} 60 ${s * 6} 26 0-4Z" fill="${c}" ${O}/>`;
  const legs = (s, o) => bareLeg(o) ? slim(s, SKIN[who]) + (T(o).dress || !B(o).shorts ? '' : `<path d="M0-6H${s * 27}C${s * 35} 12 ${s * 41} 28 ${s * 44} 44Q${s * 27} 52 ${s * 9} 47C${s * 8} 30 ${s * 4} 12 0-6Z" fill="${B(o).c}" ${O}/>${thin(`M${s * 12} 42Q${s * 26} 47 ${s * 41} 39`, B(o).f, 2.6)}`)
    : B(o).slim && !T(o).dress ? slim(s, B(o).c) + thin(`M${s * 20} 18Q${s * 27} 46 ${s * 30} 70`, B(o).f, 4, .8) + thin(`M${s * 18} 86Q${s * 30} 91 ${s * 40} 84`, B(o).f, 3) + (B(o).x ? B(o).x(s) : '') : flare(s, B(o));
  const leg = s => `<g data-p="${s < 0 ? 'Ll' : 'Lr'}">${fits(o => (S(o).boot && (bareLeg(o) || (B(o).slim && !T(o).dress)) ? legs(s, o) + shoe(S(o), s * 29) : shoe(S(o), s * 29) + legs(s, o)))}</g>`;
  const sitLeg = s => `${fits(o => { const c = bareLeg(o) ? SKIN[who] : B(o).c; return `<path d="M${s * 1}-6H${s * 27}C${s * 66}-6 ${s * 78} 24 ${s * 66} 42Q${s * 42} 54 ${s * 16} 43C${s * 4} 30 ${s * 1} 12 ${s * 1}-6Z" fill="${c}" ${O}/>${thin(`M${s * 34} 4Q${s * 56} 8 ${s * 60} 26M${s * 12} 14q${s * 8} 8 ${s * 8} 18`, INK, 2, bareLeg(o) ? .25 : .5)}${bareLeg(o) ? (B(o).shorts && !T(o).dress ? `<path d="M${s}-6H${s * 27}C${s * 50}-6 ${s * 62} 4 ${s * 66} 18Q${s * 40} 30 ${s * 8} 24Q${s * 2} 10 ${s}-6Z" fill="${B(o).c}" ${O}/>` : '') : thin(`M${s * 28} 12Q${s * 44} 14 ${s * 48} 28`, B(o).f, 4, .8)}`; })}<g transform="translate(${s * 42} 47)">${fits(o => sitShoe(S(o)))}</g>`;
  /* skirts and dresses hang over the legs, standing or sitting */
  const over = (o, sit) => {
    const long = T(o).dress === 'long', c = T(o).dress ? T(o).c : B(o).skirt ? B(o).c : ''; if (!c) return ''; const deco = !T(o).dress && B(o).deco ? B(o).deco(sit) : T(o).dress && T(o).deco ? T(o).deco(sit) : '';
    if (long) return sit ? `<path d="M-29-5C-62 0-80 20-73 43Q-38 54 0 47Q38 54 73 43C80 20 62 0 29-5Z" fill="${c}" ${O}/>${thin('M-20 6Q-50 14-58 36M-6 10Q-18 26-18 44M20 6Q50 14 58 36M8 10Q20 26 20 44', '#5b5266', 2.6)}`
      : `<path d="M-28 0H28C35 32 44 70 60 105Q41 114 20 108Q0 114-20 108Q-38 113-50 105C-43 70-35 32-28 0Z" fill="${c}" ${O}/><path d="M-14 42Q-20 78-24 107L-6 110Q-6 74-14 42Z" fill="#423a4b" ${O3}/>${thin('M-24 10Q4 26 30 14M-20 22Q8 44 36 34M-14 34Q12 62 44 62M10 60Q22 84 26 106M34 72Q44 92 48 106', '#5b5266', 2.6)}`;
    return sit ? `<path d="M-29-5C-56 0-72 14-68 32Q-34 44 0 37Q34 44 68 32C72 14 56 0 29-5Z" fill="${c}" ${O}/>${thin('M-18 4Q-40 10-46 28M-5 6Q-12 18-12 32M18 4Q40 10 46 28M5 6Q12 18 12 32', INK, 2, .35)}${deco}`
      : `<path d="M-28-2H28C36 18 48 38 58 56Q42 66 21 60Q0 68-21 60Q-42 66-58 56C-48 38-36 18-28-2Z" fill="${c}" ${O}/>${thin('M-20 8Q-30 34-38 54M-7 8Q-10 34-12 56M20 8Q30 34 38 54M7 8Q10 34 12 56', INK, 2, .35)}${deco}`;
  };
  const body = (o, line = O) => { const k = T(o), skin = SKIN[who], cut = k.crop ? 'C27-34 27-24 27-15Q0-9-27-15C-27-24' : 'C28-20 27-8 28 4H-28C-27-8'; if (!k.bare && !k.crop) return `<path d="${TORSO}" fill="${k.c}" ${line}/>`;
    return `<path d="${TORSO}" fill="${skin}" ${line}/><path d="M-8-72H8V-60L13-56H-13L-8-60Z" fill="${skin}"/>${k.crop ? thin('M0-6v4', '#a8684e', 2.4) : ''}<path d="${k.bare ? `M-27-41Q-13-48 0-43Q13-48 27-41${cut}${k.crop ? '-27-34' : '-28-20'}-27-41Z` : 'M-24-57C-27-44-27-28-27-15Q0-9 27-15C27-28 27-44 24-57C12-64-12-64-24-57Z'}" fill="${k.c}" ${line ? O3 : k.bare ? O3 : ''}/>`; };
  const straps = look.back === 'backpack' ? thin('M-19-58Q-24-30-22-4M19-58Q24-30 22-4', INK, 10) + thin('M-19-58Q-24-30-22-4M19-58Q24-30 22-4', '#e8a23c', 6) : look.back === 'cape' ? thin('M-20-58Q0-48 20-58', '#ffd05c', 4) : look.back === 'guitar' ? thin('M22-58Q0-30-27 0', INK, 9) + thin('M22-58Q0-30-27 0', '#8e2f3c', 5) : look.back === 'minibag' ? thin('M20-60Q-4-34-28-6', INK, 6) + thin('M20-60Q-4-34-28-6', '#d9d2e4', 2.6) : '';
  const chest = (o, line) => body(o, line) + T(o).d(who) + (o === 0 ? straps : '') + (W[o].neck && o !== 1 ? NECKS[W[o].neck].d() : '');
  return `<g class="chibi ${who}" id="${who}" data-o="0" role="button" tabindex="0" aria-label="${her ? 'You' : 'Boyfriend'}">${h.defs}<ellipse data-p="shadow" rx="66" ry="11" fill="#140a18" opacity=".35"/>
  <g data-p="root">${look.back ? `<g class="o0">${BACKS[look.back].d()}</g>` : ''}<g data-p="headB">${hairBack(who, h)}</g>
   <g data-p="stand">${leg(-1)}${leg(1)}${fits(o => (T(o).dress || B(o).skirt ? '' : `<path d="M-22-4H22L21 8Q7 9 0 17Q-7 9-21 8Z" fill="${B(o).c}"/>`) + over(o, 0))}</g><g data-p="sit" style="display:none">${sitLeg(-1)}${sitLeg(1)}${fits(o => over(o, 1))}</g>
   <rect x="-8" y="-70" width="16" height="18" fill="${SKIN[who]}"/>
   ${fits(o => chest(o, O))}
   <g data-p="head">${headArt(who, true, look)}</g>
   <g data-p="lap"></g>${armArt(who, 'L', look, o => chest(o, ''))}${armArt(who, 'R', look, o => chest(o, ''))}</g></g>`;
}
