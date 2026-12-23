/* The two chibis, in a soft crayon style. Only functions here: art.js supplies the colours and line styles.
   Hip is 0,0. The neck joint is at y=-60, shoulders at y=-50, soles near y=112.
   .o0/.o1/.o2 are the three outfits, .e eyes, .m mouths, .gz the pupils that glance around. */
const thin = (d, c, w = 2, o = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
const fits = f => [0, 1, 2].map(o => `<g class="o${o}">${f(o)}</g>`).join('');
const wear = who => who === 'her'
  ? { top: ['url(#pStripe)', 'url(#pMoonP)', '#2b2530'], leg: ['#4d4556', '#9a7fc2', '#2b2530'], fold: ['#6d6378', '#c0a9de', '#4b4252'], sleeve: ['long', 'long', 'none'] }
  : { top: ['#2b2730', 'url(#pStarP)', '#2a262f'], leg: ['#4b4751', '#45888a', '#2d2932'], fold: ['#6f6a77', '#7bb8b5', '#4e4857'], sleeve: ['short', 'long', 'long'] };
function faceArt(who) {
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
  ${her ? thin('M-3.5-24.5a3.6 3.6 0 0 0 7 0', '#f4f1f6', 2.2) + `<circle cx="7" cy="-28" r="1.6" fill="#fff"/><g fill="none" stroke="#2a1d25" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"><path d="M-50-55Q-47-60-28-60Q-9-60-8-52Q-7-23-28-22Q-47-22-50-55Z"/><path d="M50-55Q47-60 28-60Q9-60 8-52Q7-23 28-22Q47-22 50-55Z"/><path d="M-8-48Q0-53 8-48M-50-54l-8-2M50-54l8-2"/></g>${thin('M-42-52l-3 8M18-54l-3 6', '#fff', 2.4, .7)}`
      : `<g data-p="nosestar" style="display:none"><g transform="translate(2 -27) scale(.22)"><path d="${starPath}" fill="#d3ea8c" ${O}/></g></g>`}
  <g class="m smile">${thin('M-6-13Q0-8 6-13', lip, her ? 4.4 : 3.4)}</g>
  <g class="m open"><path d="M-8-15H8Q7-3 0-3Q-7-3-8-15Z" fill="#7a2f40" stroke="${lip}" stroke-width="3" stroke-linejoin="round"/><ellipse cy="-6" rx="4" ry="2.4" fill="#eb95a4"/></g>
  <g class="m big"><ellipse cy="-9" rx="10" ry="8.5" fill="#7a2f40" stroke="${lip}" stroke-width="3"/><ellipse cy="-4.500" rx="6" ry="3" fill="#eb95a4"/></g>
  <g class="m sad">${thin('M-6-7Q0-14 6-7', lip, 3.8)}</g><g class="m flat">${thin('M-6-10H6', lip, 3.6)}</g><g class="m grr"><path d="M-9-13Q0-17 9-13V-6Q0-3-9-6Z" fill="#fff" stroke="${lip}" stroke-width="2.800" stroke-linejoin="round"/>${thin('M-9-9.5H9M-3-15v11M3-15v11', lip, 1.6)}</g>
  <g class="m kiss">${thin('M-2-16Q5-14-1-11Q5-9-2-6', lip, 4)}</g>
  <g class="m oh"><ellipse cy="-11" rx="3.8" ry="4.6" fill="#7a2f40" stroke="${lip}" stroke-width="2.6"/></g>
  <g class="m chew">${thin('M-6-11q3 4 6 0t6 0', lip, 3.4)}</g></g>`;
}

function hairBack(who) {
  if (who === 'him') return `<path d="M-66-34C-78-116-34-116 0-116C38-116 78-114 66-34L58-16H-58Z" fill="#2b2230" ${O}/>`;
  return `<path d="M0-114C-60-118-82-82-80-36C-78 6-88 44-92 90L-80 82L-75 99L-63 86L-56 103L-45 88L-37 100L-28 56H28L37 100L45 88L56 103L63 86L75 99L80 82L92 90C88 44 78 6 80-36C82-82 60-118 0-114Z" fill="url(#gHair)" ${O}/>`
    + [-1, 1].map(s => thin(`M${s * 70}-10Q${s * 74} 34 ${s * 80} 78M${s * 62} 6Q${s * 66} 48 ${s * 64} 82M${s * 50} 14Q${s * 54} 50 ${s * 50} 86M${s * 40} 22Q${s * 42} 56 ${s * 38} 90`, '#235f5e', 2, .75) + thin(`M${s * 74} 10Q${s * 78} 40 ${s * 83} 66M${s * 57} 20Q${s * 60} 46 ${s * 58} 66`, '#9ad6c8', 2.4, .6)).join('');
}
function hairFront(who) {
  if (who === 'him') return `<path d="M-67-32C-84-118-34-124 0-122C42-124 82-116 67-32L60-52L52-38L45-62L34-48L25-70L12-52L2-72L-10-52L-22-70L-32-48L-43-62L-52-38L-60-52Z" fill="#2b2230" ${O}/><path d="M-22-119L-28-132L-6-122L4-136L16-121L32-130L34-116" fill="#2b2230" ${O}/>`
    + thin('M-52-84Q-40-106-14-112M-58-68Q-54-82-46-92M-8-108Q-20-92-22-78M10-110Q6-92 4-80M26-110Q30-92 26-78M42-102Q50-84 46-70', '#5d5169', 2.4, .9) + thin('M-36-98q8-7 18-9M18-108q14 2 22 10', '#8d86ad', 3.4, .65);
  return `<path d="M12-110C-42-122-76-94-72-44C-71-20-72 8-80 40C-64 26-55 0-56-30C-54-64-28-78 6-94Z" fill="url(#gHair)" ${O}/><path d="M8-110C48-120 76-92 70-48C62-68 36-78 6-95Z" fill="url(#gHair)" ${O}/>`
    + `<path d="M-46-108C-20-124 30-124 52-104C36-102 20-100 9-93C-6-101-26-106-46-108Z" fill="#2a2029"/>` + thin('M4-92Q-14-80-20-66M8-92Q24-82 30-70', '#2b7772', 3.4)
    + thin('M-58-78Q-66-56-64-24M-50-84Q-60-64-59-38M-68-30Q-68-4-72 18M-36-94Q-46-88-52-80M34-94Q52-86 60-70M22-96Q42-90 52-78', '#235f5e', 2, .8) + thin('M-62-66Q-66-44-66-22M44-94Q58-86 64-72', '#a6decf', 3, .7);
}
function headArt(who, split) {
  const skin = SKIN[who], her = who === 'her';
  const ear = s => `<ellipse cx="${s * 60}" cy="-32" rx="10" ry="11.5" fill="${skin}" ${O3}/>${thin(`M${s * 62}-37q${s * -5} 4 ${s * -1} 9`, '#b27457', 2)}`;
  const hoop = s => thin(`M${s * 61}-22a8.5 8.5 0 1 0 ${s * .4} 0`, '#efe4d2', 2.8);
  const face = `${ear(-1)}${ear(1)}${her ? hoop(1) : thin('M-61-22a5 5 0 1 0 .4 0', '#efe4d2', 2.8)}<path d="M-60-46C-62-12-34 3 0 3C34 3 62-12 60-46C58-94-58-94-60-46Z" fill="${skin}" ${O}/>${faceArt(who)}${hairFront(who)}<g data-p="hat"></g>`;
  return split ? face : hairBack(who) + face.replace('data-eyes="open"', 'data-eyes="happy"');
}

function armArt(who, side) {
  const s = side === 'L' ? -1 : 1, her = who === 'her', w = wear(who);
  return `<g transform="translate(${s * 23} -50)"><g data-p="${side}1">
   <g transform="translate(0 31)"><g data-p="${side}2">
    <ellipse cy="37" rx="7.4" ry="8.4" fill="${SKIN[who]}" ${O3}/>${her ? thin('M-4.5 42v5M0 43v6M4.5 42v5', '#4bb3a5', 3.4) : thin('M-3 40v4M2 41v4', '#a8684e', 1.8)}
    ${fits(o => w.sleeve[o] !== 'long' ? `<path d="M-6-2C-7 8-7.500 18-6.500 29Q0 32 6.500 29C7.500 18 7 8 6-2Z" fill="${SKIN[who]}" ${O3}/>` : (her ? `<path d="M-7 20H7L6.500 34Q0 37-6.500 34Z" fill="#2f2531" ${O3}/>` : '') + `<path d="M-7.500-2C-9 8-10 18-9 26Q0 31 9 26C10 18 9 8 7.500-2Z" fill="${w.top[o]}" ${O3}/>`)}
    <g data-p="${side}h" transform="translate(0 40)"></g></g></g>
   ${fits(o => w.sleeve[o] === 'long' ? `<path d="M-8-3C-10 11-10 24-8.500 32Q0 37 8.500 32C10 24 10 11 8-3Q0-9-8-3Z" fill="${w.top[o]}" ${O3}/>`
    : `<path d="M-7-3C-8 11-8 24-7 32Q0 36 7 32C8 24 8 11 7-3Q0-9-7-3Z" fill="${SKIN[who]}" ${O3}/>` + (w.sleeve[o] === 'short' ? `<path d="M-9-4C-12 6-13 13-12 20Q0 25 12 20C13 13 12 6 9-4Q0-10-9-4Z" fill="${w.top[o]}" ${O3}/>${thin('M-10 16Q0 20 10 16', '#5a5361', 1.8)}` : ''))}</g></g>`;
}

function charArt(who) {
  const her = who === 'her', w = wear(who), toe = her ? '#f3dfe8' : '#dfeeea';
  const smart = x => `<path d="M${x - 21} 106C${x - 23} 91 ${x - 9} 86 ${x} 86C${x + 9} 86 ${x + 23} 91 ${x + 21} 106Q${x + 19} 113 ${x} 113Q${x - 19} 113 ${x - 21} 106Z" fill="#221d26" ${O3}/>${her ? thin(`M${x - 13} 94Q${x} 102 ${x + 13} 94`, '#6b6175', 2.6) : thin(`M${x - 12} 104Q${x} 96 ${x + 12} 104M${x - 7} 92h9`, '#6b6175', 2.2)}`;
  const shoe = x => fits(o => o === 2 ? smart(x) : sneaker(x));
  const sneaker = x => `<path d="M${x - 24} 104C${x - 26} 88 ${x - 10} 84 ${x} 84C${x + 10} 84 ${x + 26} 88 ${x + 24} 104Q${x + 22} 113 ${x} 113Q${x - 22} 113 ${x - 24} 104Z" fill="#33272f" ${O3}/><path d="M${x - 16} 104Q${x} 92 ${x + 16} 104Q${x + 14} 110 ${x} 110Q${x - 14} 110 ${x - 16} 104Z" fill="${toe}" ${O3}/>`;
  const leg = s => `<g data-p="${s < 0 ? 'Ll' : 'Lr'}">${shoe(s * 29, s)}${fits(o => `<path d="M0-4H${s * 27}C${s * 37} 26 ${s * 52} 56 ${s * 55} 88Q${s * 52} 103 ${s * 30} 99Q${s * 12} 103 ${s * 6} 92C${s * 8} 60 ${s * 3} 24 0-4Z" fill="${w.leg[o]}" ${O}/>${thin(`M${s * 27} 12Q${s * 38} 44 ${s * 45} 76M${s * 12} 88q${s * 10}-7 ${s * 18} 0M${s * 34} 92q${s * 6}-7 ${s * 14}-5M${s * 16} 66q${s * 8} 5 ${s * 16}-2`, INK, 2, .55)}${thin(`M${s * 18} 20Q${s * 24} 44 ${s * 28} 62`, w.fold[o], 4, .8)}`)}</g>`;
  const sitLeg = s => `${fits(o => `<path d="M${s * 1}-6H${s * 27}C${s * 66}-6 ${s * 78} 24 ${s * 66} 42Q${s * 42} 54 ${s * 16} 43C${s * 4} 30 ${s * 1} 12 ${s * 1}-6Z" fill="${w.leg[o]}" ${O}/>${thin(`M${s * 34} 4Q${s * 56} 8 ${s * 60} 26M${s * 12} 14q${s * 8} 8 ${s * 8} 18`, INK, 2, .5)}${thin(`M${s * 28} 12Q${s * 44} 14 ${s * 48} 28`, w.fold[o], 4, .8)}`)}<g transform="translate(${s * 42} 47)">${fits(o => o === 2 ? `<ellipse rx="21" ry="16" fill="#221d26" ${O3}/>${thin('M-11 3Q0-6 11 3', '#6b6175', 2.600)}` : `<ellipse rx="23" ry="17" fill="#33272f" ${O3}/><ellipse cy="2" rx="16" ry="11" fill="${toe}" ${O3}/>${thin('M-9-1h18M-10 5h20', '#8d7d8b', 2)}`)}</g>`;
  /* the long gown hangs over the legs, standing or sitting */
  const gown = her ? { stand: `<g class="o2"><path d="M-28 0H28C35 32 44 70 60 105Q41 114 20 108Q0 114-20 108Q-38 113-50 105C-43 70-35 32-28 0Z" fill="${w.top[2]}" ${O}/><path d="M-14 42Q-20 78-24 107L-6 110Q-6 74-14 42Z" fill="#423a4b" ${O3}/>${thin('M-24 10Q4 26 30 14M-20 22Q8 44 36 34M-14 34Q12 62 44 62M10 60Q22 84 26 106M34 72Q44 92 48 106', '#5b5266', 2.600)}</g>`,
    sit: `<g class="o2"><path d="M-29-5C-62 0-80 20-73 43Q-38 54 0 47Q38 54 73 43C80 20 62 0 29-5Z" fill="${w.top[2]}" ${O}/>${thin('M-20 6Q-50 14-58 36M-6 10Q-18 26-18 44M20 6Q50 14 58 36M8 10Q20 26 20 44', '#5b5266', 2.600)}</g>` } : { stand: '', sit: '' };
  const torso = 'M-24-57C-28-40-27-14-28 4H28C27-14 28-40 24-57C12-64-12-64-24-57Z';
  const detail = her
    ? ['<path d="M-15-62Q0-38 15-62Z" fill="' + SKIN.her + '" ' + O3 + '/>' + thin('M-9-60Q0-55 9-60', '#2f2531', 3), thin('M-12-62L0-46L12-62M0-46V2', '#f7eef9', 3) + '<circle cx="5" cy="-30" r="2.500" fill="#fff"/><circle cx="5" cy="-12" r="2.500" fill="#fff"/>',
      `<path d="${torso}" fill="${SKIN.her}" ${O}/><path d="M-27-41Q-13-48 0-43Q13-48 27-41C28-20 27-8 28 4H-28C-27-8-28-20-27-41Z" fill="${w.top[2]}" ${O3}/>${thin('M-22-34Q0-24 24-30M-20-24Q2-12 26-20M-18-12Q4 0 26-8', '#5b5266', 2.400)}${thin('M-13-60Q0-46 13-60', '#241d29', 2)}<g transform="translate(0 -50) scale(.12)"><path d="${heartPath}" fill="#241d29" stroke="#8d8398" stroke-width="9"/></g>${thin('M20-59Q33-40 35-16', '#1f1a24', 4.500)}<path d="M22-14q2-8 8-5q6-6 11 0q8-1 7 7q6 6 0 11q0 9-8 8q-6 6-11 0q-9 1-8-7q-6-7 1-14z" fill="#1f1a24" ${O3}/>${thin('M29-9l3 5M38-10l2 5M31 4l3 5M41 2l2 4', '#6b6175', 2)}`]
    : [`<path d="M-13-62Q0-48 13-62Z" fill="${SKIN.him}" ${O3}/>${thin('M-11-60Q0-41 11-60', '#e2b85c', 2.200)}${thin('M-3-41L0-49L3-41M-2-43.500H2', '#f0cd78', 1.900)}${thin('M-20-52Q-18-38-12-27', '#d5d2dc', 3.600)}${thin('M-20-52Q-18-38-12-27', '#77717f', 1.200)}<circle cx="-11.500" cy="-24.500" r="2.400" fill="#d5d2dc"/>
      ${thin('M-14-19H-5M12-31H24M15-23H25M14-7H25M-16-3H-6M20-31V-23M18-15H25M21-15V-7M-11-19V-11H-17M-10-11V-3', '#efe9ee', 1.900)}<path d="M-4-1V-21C-4-34 13-34 13-21V-1L8-5L4.500 0L1-5Z" fill="#f4eef2"/>${thin('M0-23l4 4M4-23l-4 4M7-23l4 4M11-23l-4 4M2-13q3-3 6 0', '#2b2730', 1.700)}${thin('M-16-28q4-4 6 1t6-1M17-20q4 0 3 4t-4 1M-17-7q5-5 5 1', '#d8344c', 2.200)}`, thin('M-12-62L0-46L12-62M0-46V2', '#eafaf4', 3) + '<circle cx="5" cy="-30" r="2.500" fill="#fff"/><circle cx="5" cy="-12" r="2.500" fill="#fff"/>',
      `<path d="M-13-63L0-14L13-63Z" fill="#1c1920" ${O3}/>${thin('M-9-62L0-53L9-62', '#5b5266', 2.200)}<path d="M-4-54H4L3-47L6-25L0-18L-6-25L-3-47Z" fill="#453d4e" ${O3}/><path d="M-24-58L-13-64L0-14L-13-31L-21-35L-17-41L-26-46Z" fill="#393440" ${O3}/><path d="M24-58L13-64L0-14L13-31L21-35L17-41L26-46Z" fill="#393440" ${O3}/>${thin('M0-13V4M14-18H23', '#5b5266', 2.200)}<circle cx="4.500" cy="-8" r="2.300" fill="#8d8398"/><circle cx="4.500" cy="0" r="2.300" fill="#8d8398"/>`];
  return `<g class="chibi ${who}" id="${who}" data-o="0" role="button" tabindex="0" aria-label="${her ? 'You' : 'Boyfriend'}"><ellipse data-p="shadow" rx="66" ry="11" fill="#140a18" opacity=".35"/>
  <g data-p="root"><g data-p="headB">${hairBack(who)}</g>
   <g data-p="stand">${leg(-1)}${leg(1)}${gown.stand}</g><g data-p="sit" style="display:none">${sitLeg(-1)}${sitLeg(1)}${gown.sit}</g>
   <rect x="-8" y="-70" width="16" height="18" fill="${SKIN[who]}"/>
   ${fits(o => `<path d="${torso}" fill="${w.top[o]}" ${O}/>${detail[o]}`)}
   <g data-p="head">${headArt(who, true)}</g>
   <g data-p="lap"></g>${armArt(who, 'L')}${armArt(who, 'R')}</g></g>`;
}
