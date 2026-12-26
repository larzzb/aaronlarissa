/* How the two of them move: strolling, little moments, fidgets, and the looping moves used for stickers.
   A pose is { x, y, rot, hy, hr, look, L, R, Ll, Lr, eyes, mouth, blush, raw }. L/R are [shoulder, elbow] in
   degrees, positive swings away from the body, and about [66, -205] brings a hand to the mouth.
   eyes: open happy shut wink love mad meh cry. mouth: smile open big kiss oh chew sad flat grr. */
const sn = Math.sin, TAU = Math.PI * 2;

/* ---- things that float about: used by the room and by stickers ---- */
const GLYPH = { A: 'M0 18L6 0L12 18M3 12H9', B: 'M0 0V18M0 0H6Q11 1 10 5Q9 9 0 9H5Q12 10 11 14Q10 18 0 18', H: 'M0 0V18M11 0V18M0 9H11', P: 'M0 18V0H6Q12 1 11 5Q10 10 0 10', R: 'M0 18V0H6Q12 1 11 5Q10 10 0 10M6 10L12 18', U: 'M0 0V12Q1 18 6 18Q11 18 11 12V0', '!': 'M4 0V11M4 17V18' };
const word = (s, c, k = 1) => { const p = w => [...s].map((l, i) => `<path transform="translate(${(i - s.length / 2) * 17 + 2} ${-9 + (i % 2) * 3})" d="${GLYPH[l]}" fill="none" stroke="${w ? '#fff' : c}" stroke-width="${w ? 11 : 5.5}" stroke-linecap="round" stroke-linejoin="round"/>`).join(''); return `<g transform="scale(${k})">${p(1)}${p(0)}</g>`; };
function bitArt(kind, o = {}) {
  switch (kind) {
    case 'heart': return `<path d="${heartPath}" fill="${o.c || pick(['#ef6da8', '#f9b1d3', '#d9508f'])}" ${O3}/>`;
    case 'note': return `<path d="M-6 20V-24L20-30V12" fill="none" stroke="${o.c || pick(['#5fd3c1', '#f59cc7', '#c9b0ec'])}" stroke-width="7"/><ellipse cx="-13" cy="20" rx="11" ry="8" fill="#f59cc7"/><ellipse cx="13" cy="13" rx="11" ry="8" fill="#f59cc7"/>`;
    case 'spark': return `<path d="M0-30L7-7L30 0L7 7L0 30L-7 7L-30 0L-7-7Z" fill="${o.c || pick(['#ffd98a', '#c9f2e9', '#f9b1d3', '#fff'])}"/>`;
    case 'leaf': return `<path d="M0-24C24-14 20 14 0 26C-20 14-24-14 0-24Z" fill="${o.c || pick(['#e8b04a', '#d9722f', '#c9622f', '#48b3a2'])}" ${O3}/><path d="M0-14V30" ${O3}/>`;
    case 'zzz': return `<path d="M-14-16H14L-14 16H14" fill="none" stroke="${o.c || '#e5d6f7'}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>`;
    case 'corn': return `<circle cx="-7" r="11" fill="#fff0c4" ${O3}/><circle cx="7" cy="-3" r="11" fill="#fff0c4" ${O3}/>`;
    case 'steam': return `<path d="M0 24Q-14 10 0 0T0-26" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".7"/>`;
    case 'snow': return `<path d="M0-22V22M-19-11L19 11M19-11L-19 11" stroke="#d8f4ff" stroke-width="6" stroke-linecap="round"/>`;
    case 'brr': return `<path d="M-6-26l12 10l-12 10l12 10l-12 10l12 10" fill="none" stroke="#d6f1fb" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
    case 'paper': return `<path d="M-14-6L-4-16L10-12L17 2L8 15L-9 14L-17 4Z" fill="#f7eef4" ${O3}/><path d="M-6-8l8 8l-6 8M4-6l6 8" fill="none" stroke="#b9a9bd" stroke-width="2.500"/>`;
    case 'bat': return figurine();
    case 'art': return o.art || '';
    case 'confetti': return `<rect x="-11" y="-7" width="22" height="14" rx="3" fill="${o.c || pick(['#ef6da8', '#5fd3c1', '#ffd36b', '#8c68cb', '#6f8fe0'])}"/>`;
    case 'burp': return `<path d="M-64 2C-70-34-38-46-22-36C-10-52 24-50 32-36C58-44 72-18 62 0C72 24 44 36 28 28C14 40-14 38-26 28C-44 36-64 24-64 2Z" fill="#d8efc0" ${O}/>${word('BURP!', '#5d8a3a', 1.05)}`;
    case 'ha': return word('HA', o.c || pick(['#d9508f', '#7d57b8', '#2c9c8c']), 1.2);
    case 'grr': return `<path d="M-20-7Q-7-7-7-20M7-20Q7-7 20-7M20 7Q7 7 7 20M-7 20Q-7 7-20 7" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"/><path d="M-20-7Q-7-7-7-20M7-20Q7-7 20-7M20 7Q7 7 7 20M-7 20Q-7 7-20 7" fill="none" stroke="#e0344f" stroke-width="7" stroke-linecap="round"/>`;
    case 'talk': return `<path d="M-50-30Q-50-42-36-42H36Q50-42 50-30V6Q50 18 36 18H-14L-32 36L-28 18H-36Q-50 18-50 6Z" fill="#fffaf4" ${O}/><path d="M-32-24q8-9 16 0t16 0t16 0t14 0M-32-4q8-9 16 0t16 0t10 0" fill="none" stroke="#7d57b8" stroke-width="5" stroke-linecap="round"/>`;
    case 'fizz': return `<circle r="11" fill="#fff" fill-opacity=".5" stroke="#fff" stroke-width="4"/>`;
    case 'dust': return `<path d="M-22 8C-30-6-14-16-6-10C0-20 18-16 16-4C28-2 24 12 12 10H-14Q-20 12-22 8Z" fill="#d9cbe0"/>`;
    case 'tear': return `<path d="M0-20Q18 6 0 16Q-18 6 0-20Z" fill="#8fd0ee" ${O3}/>`;
    case 'bang': return `<path d="M0-26V4M0 20V21" stroke="#fff" stroke-width="20" stroke-linecap="round"/><path d="M0-26V4M0 20V21" stroke="#e0344f" stroke-width="11" stroke-linecap="round"/>`;
    case 'zoom': return `<path d="M-40 0H40" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`;
  }
  return '';
}
/* a black zero-sugar soda can, no real brand; held at its middle */
const sodaCan = tilt => `<g transform="rotate(${tilt || 0})"><path d="M-12-22H12L14-17V17L11 22H-11L-14 17V-17Z" fill="#2b2730" ${O3}/><path d="M-14-6H14V9H-14Z" fill="#d9508f"/><ellipse cy="1.500" rx="5" ry="6" fill="none" stroke="#fff" stroke-width="3"/><path d="M-10-22H10M-9-13V-9" stroke="#d5d2dc" stroke-width="3" stroke-linecap="round"/></g>`;
const singMic = `<path d="M0 6V34" stroke="#2f2140" stroke-width="10" stroke-linecap="round"/><circle cy="-4" r="13" fill="#c9c2d6" ${O3}/><path d="M-9-8h18M-10-1h20" stroke="#6d6280" stroke-width="2"/>`;

const strut = (a, dir) => ({ look: dir * 1.5, rot: dir * 2.5, hr: sn(a) * 3, y: -Math.abs(sn(a)) * 9, Ll: sn(a) * 25, Lr: -sn(a) * 25, L: [16 + sn(a) * 24, -14], R: [16 + sn(a) * 24, -14], mouth: 'smile' });

/* ---- fidgets while pottering about: v is seconds since it began ---- */
const SOLO = [
  v => ({ look: sn(v * 1.8) * 1.5, hr: sn(v * 1.8) * 5 }),
  v => (v < 2.2 ? { L: [165, 12], R: [165, 12], eyes: 'shut', mouth: 'big', hy: -4, y: -4, hr: sn(v * 2) * 4 } : { eyes: 'happy', L: [14, -10], R: [14, -10] }),
  v => ({ R: [78, -196 + sn(v * 16) * 9], hr: -6, look: .6, mouth: 'chew' }),
  v => ({ y: -Math.abs(sn(v * 4)) * 10, hr: sn(v * 4) * 6, L: [30 + sn(v * 8) * 12, -20], R: [30 - sn(v * 8) * 12, -20], eyes: 'happy', mouth: 'oh' }),
  (v, who) => ({ look: who === 'him' ? 1.5 : -1.5, blush: .9, hr: who === 'him' ? 6 : -6, eyes: v > 1.4 ? 'happy' : 'open', L: [20, -120], R: [20, -120] }),
  v => ({ L: [22, -118], R: [22, -118], hr: 8, look: 0, eyes: v % 1.6 < .8 ? 'open' : 'shut', mouth: 'smile', hy: 3 }),
  v => ({ L: [58, -118], R: [58, -118], hr: sn(v * 3) * 3, Lr: Math.max(0, sn(v * 9)) * 9, mouth: 'chew', look: 1 }),
  (v, who) => ({ [who === 'him' ? 'R' : 'L']: [148 + sn(v * 10) * 16, 12], eyes: 'happy', mouth: 'open' }),
];

/* ---- moments: u is seconds since they got into place ---- */
let burper = 'him';
const tickle = u => {
  if (u < 1.1) return { him: { x: 34 * u, look: 1.6, eyes: 'wink', L: [40, -120], R: [60, -100], hr: 6 }, her: { look: 1.2, mouth: 'smile', hr: 4 } };
  if (u < 5) return { him: { x: 44, rot: 5, look: 1.5, hr: 8, R: [84 + sn(u * 23) * 9, -8 + sn(u * 19) * 16], L: [-46 + sn(u * 21) * 8, -14], eyes: 'happy', mouth: 'open', y: -Math.abs(sn(u * 6)) * 4 },
    her: { x: sn(u * 15) * 7, rot: sn(u * 13) * 5, hr: sn(u * 11) * 9, y: -Math.abs(sn(u * 9)) * 12, L: [58 + sn(u * 17) * 22, -96], R: [92 + sn(u * 14) * 26, -36], eyes: 'happy', mouth: 'big', blush: 1 } };
  const stomp = u < 7 ? Math.abs(sn(u * 8)) : 0;
  return { him: { x: 4, look: 1.3, hr: -5, L: [38, -152], R: [38, -152], eyes: u > 6.8 ? 'happy' : 'open', mouth: u > 6.8 ? 'smile' : 'oh', rot: -3 },
    her: { x: 6, look: -1.5, hr: sn(u * 4) * 2, y: -stomp * 7, Ll: stomp * 12, L: [56, -118], R: [56, -118], eyes: 'mad', mouth: u % 1.4 < .8 ? 'grr' : 'sad', blush: 1 } };
};
const sip = (v, far) => (v < .6 ? { R: [44, -90], look: 0 } : v < 3.4 ? { R: [66, -206], hr: -8, hy: sn(v * 11) * 1.6, eyes: 'shut', mouth: 'kiss' } : v < 5 ? { R: [62, -52], eyes: 'happy', mouth: 'open', hr: 4 }
  : v < 6 ? { R: [40, -70], mouth: 'chew', hy: sn(v * 26) * 2, eyes: 'open' } : v < 7 ? { R: [44, -70], mouth: 'big', eyes: 'shut', hr: -7, hy: -4, raw: [sn(v * 60) * 1.500, 0, 0] } : { R: [40, -70], mouth: 'smile', eyes: 'wink', blush: 1, look: far });
const giggling = (v, k = 9) => ({ y: -Math.abs(sn(v * k)) * 9, hr: sn(v * k) * 5, L: [28, -112], R: [28, -112], eyes: 'happy', mouth: 'big', blush: .9 });

const MOMENTS = {
  roam: { name: 'Hanging out', spot: 'any', roam: 1, pose: () => ({ him: {}, her: {} }) },
  tickle: { name: 'Tickle attack', spot: 'any', moment: 9, words: /\b(tickl\w*|poked?|poking|annoy(ed|ing)?|teas(ed|ing))\b/gi, pose: (t, u = 1) => tickle(u % 9),
    cue: [[1.5, 'her', 'ha', { dx: 70 }], [2.5, 'her', 'ha', { dx: 96, dy: -20 }], [3.5, 'her', 'ha', { dx: 60 }], [5.3, 'her', 'grr', { dx: 58, dy: -76, vy: -8 }], [6.8, 'her', 'grr', { dx: 62, dy: -70, vy: -8 }], [6.2, 'her', 'steam', { dx: 88, dy: -30 }], [7.6, 'him', 'heart', { dy: -90, s: .5 }]] },
  burp: { name: 'Burp!', spot: 'any', moment: 7, words: /\b(burp(ed|ing|s)?|belch\w*)\b/gi, who: () => burper, enter() { burper = Math.random() < .3 ? 'her' : 'him'; },
    pose: (t, u = 1) => { const v = u % 7, near = burper === 'him' ? 1 : -1;
      const a = v < 1.3 ? { L: [24, -100], mouth: 'chew', hy: sn(v * 26) * 2, look: 0 } : v < 2.5 ? { mouth: 'big', eyes: 'shut', hr: -7 * near, hy: -5, L: [24, -100], raw: [sn(v * 60) * 2, 0, 0] } : v < 4.2 ? { L: [64, -205], eyes: 'open', mouth: 'oh', blush: 1, look: near * 1.4 } : { ...giggling(v), L: [24, -100] };
      const b = v < 1.3 ? { look: -near } : v < 4.2 ? { look: -near * 1.5, eyes: 'meh', mouth: 'flat', hr: near * 6, x: near * (v > 1.6 ? 16 : 0), [near > 0 ? 'L' : 'R']: [70, -190] } : { ...giggling(v + .4), look: -near };
      return burper === 'him' ? { him: a, her: b } : { her: a, him: b }; },
    cue: [[1.35, 'x', 'burp', { dx: -64, dy: -84, life: 1.5, vy: -22, s: .95 }], [4.6, 'her', 'ha', { dx: 86 }], [5.3, 'him', 'ha', { dx: 80 }]] },
  soda: { name: 'Zero sugar soda', spot: 'any', moment: 9, words: /\b(sodas?|cokes?|cola|soft ?drinks?|fizzy|pepsi|sprite)\b/gi, hold: { him: ['', sodaCan(0)], her: ['', ''] },
    pose: (t, u = 1) => { const v = u % 9; return { him: sip(v, 1.4), her: v < 5 ? { look: -1.2, hr: -4, L: v > 3.4 ? [60, -30] : [20, -20] } : v < 6 ? { look: -1.4 } : v < 7.4 ? { look: -1.5, eyes: 'meh', mouth: 'flat', x: 14, hr: 6 } : giggling(v) }; },
    cue: [[1, 'him', 'fizz', { dx: -50, s: .5 }], [1.7, 'him', 'fizz', { dx: -66, s: .7 }], [2.4, 'him', 'fizz', { dx: -46, s: .6 }], [3.5, 'him', 'spark', { dx: 76, s: .5 }], [6, 'him', 'burp', { dx: 60, dy: -84, vy: -20, s: .8 }], [7.7, 'her', 'ha', { dx: 84 }]] },
  chat: { name: 'Telling jokes', spot: 'any', moment: 10, words: /\b(jok(e|es|ed|ing)|laugh\w*|giggl\w*|funny|gossip\w*|talked|chat(ted|ting)?|memes?)\b/gi,
    pose: (t, u = 1) => { const v = u % 10, up = v % 5; return { him: { look: 1.4, hr: 5 + sn(v * 5) * 3, mouth: up < 2.4 ? (sn(v * 13) > 0 ? 'open' : 'oh') : 'smile', eyes: up > 2.6 ? 'happy' : 'open', R: [54 + sn(v * 5) * 20, -60 + sn(v * 7) * 24], L: [26, -30 + sn(v * 4) * 16] },
      her: up < 2.2 ? { look: -1.4, hr: -5, mouth: 'smile', L: [20, -100], R: [20, -20] } : { ...giggling(v), look: -.8 } }; },
    cue: [[.3, 'him', 'talk', { dx: 14, dy: -100, life: 2, vy: -8 }], [2.4, 'her', 'ha', { dx: 80 }], [3.1, 'her', 'ha', { dx: 100, dy: -20 }], [3.8, 'her', 'ha', { dx: 70 }], [5.3, 'him', 'talk', { dx: 14, dy: -100, life: 2, vy: -8 }], [7.4, 'her', 'ha', { dx: 80 }], [8.1, 'her', 'ha', { dx: 100, dy: -20 }], [8.8, 'her', 'ha', { dx: 70 }]] },
  belt: { name: 'Bursting into song', spot: 'any', moment: 9, words: /\b(humm?(ed|ing)|belt(ed|ing) out|serenad\w*|showtunes?|musicals?)\b/gi, fx: ['note', .3], hold: { him: ['', ''], her: ['', singMic] },
    pose: (t, u = 1) => { const v = u % 9; return { her: { look: 0, R: [74, -204], L: [118 + sn(v * 3) * 28, 8], hr: sn(v * 3) * 9, rot: sn(v * 3) * 4, y: -Math.abs(sn(v * 3)) * 7, eyes: sn(v * 1.5) > .2 ? 'happy' : 'shut', mouth: sn(v * 7) > -.2 ? 'big' : 'oh', blush: .8 },
      him: v < 1.4 ? { look: 1.4, mouth: 'oh' } : v < 6.8 ? { look: v % 2.4 < 1.2 ? 1.5 : -.6, eyes: v % 2.4 < 1.2 ? 'meh' : 'shut', mouth: 'flat', L: [84, -188], R: [84, -188], hr: -5, x: -10 } : { look: 1.4, eyes: 'meh', mouth: 'smile', hr: sn(v * 3) * 5, blush: .8 } }; },
    cue: [[2.4, 'him', 'grr', { dx: -56, dy: -76, vy: -6, s: .8 }], [7.4, 'him', 'heart', { dy: -84, s: .45 }]] },
  smooch: { name: 'Hug and kiss', spot: 'any', moment: 9, words: /\b(kiss\w*|smooch\w*|cheek|romantic)\b/gi,
    pose: (t, u = 1) => { const v = u % 9, k = Math.min(1, v / .9);
      if (v < 4) return { him: { x: 22 * k, look: .9, hr: 13 * k, rot: 3 + sn(v * 2) * 2, L: [20, -70], R: [62, -70], eyes: 'shut', blush: 1 }, her: { x: -22 * k, look: -.9, hr: -15 * k, rot: -3 + sn(v * 2) * 2, L: [62, -70], R: [30, -110], eyes: 'happy', blush: 1 } };
      if (v < 6.6) return { him: { x: 10, look: 2.6, hr: 12, rot: 4, R: [66, -60], L: [18, -40], eyes: 'shut', mouth: 'kiss', blush: 1 }, her: { x: -8, look: -2.6, hr: -9, rot: -3, y: -5, Lr: 16, L: [66, -60], R: [18, -40], eyes: 'shut', mouth: 'kiss', blush: 1 } };
      return { him: { x: 12, look: 1.3, eyes: 'happy', mouth: 'open', blush: 1, L: [80, -196], hr: 5 }, her: { ...giggling(v, 7), x: -12, look: -1, mouth: 'smile', L: [62, -204], R: [62, -204], blush: 1 } }; },
    cue: [[1.5, 'him', 'heart', { dx: -60, s: .5 }], [2.6, 'her', 'heart', { dx: -40, s: .6 }], [4.4, 'him', 'heart', { dx: -84, dy: -84, s: 1.3, life: 2, vy: -26, c: '#ef4f8f' }], [5, 'him', 'heart', { dx: -40, dy: -76, s: .6 }], [5.5, 'him', 'heart', { dx: -130, dy: -76, s: .6 }]] },
};

/* ---- sticker moves: a runs 0 to TAU and must end where it began, so only whole multiples of it are used.
   secs is the loop length. drift: [kind, count, x0, y0, x1, y1, size, spin]; pop: [kind, from, to, x, y, size]. ---- */
const MOVES = {
  hi: { name: 'Waving hi', cap: 'Hello!', secs: 1.6, pose: a => ({ R: [148 + sn(a * 3) * 18, 12], L: [20, -16], eyes: 'happy', mouth: 'open', hr: sn(a) * 6, y: -Math.abs(sn(a)) * 5 }), drift: [['spark', 3, 240, 120, 262, 60, .34, 60]] },
  love: { name: 'Heart eyes', cap: 'Love you', secs: 1.6, pose: a => ({ L: [40, -132], R: [40, -132], eyes: 'love', mouth: 'open', blush: 1, y: -Math.abs(sn(a)) * 11, hr: sn(a) * 5 }), drift: [['heart', 4, 58, 210, 40, 50, .42, 0], ['heart', 4, 262, 220, 282, 60, .42, 0]] },
  blow: { name: 'Blowing a kiss', cap: 'Mwah', secs: 2.2, pose: a => (a < 2.6 ? { R: [66, -206], look: .6, eyes: 'shut', mouth: 'kiss', blush: 1 } : { R: [98, -16], look: .8, eyes: 'wink', mouth: a < 3.6 ? 'kiss' : 'smile', blush: 1, hr: 5 }), drift: [], pop: [['heart', .42, .66, 232, 150, .5], ['heart', .52, .8, 262, 116, .75], ['heart', .64, .95, 282, 74, 1]] },
  lol: { name: 'Laughing', cap: 'So funny', secs: 1.6, pose: a => giggling(a, 2), pop: [['ha', .02, .4, 262, 110, .9], ['ha', .34, .72, 52, 90, .8], ['ha', .6, .98, 268, 60, 1]] },
  cry: { name: 'Crying', cap: 'Miss you', secs: 1.8, pose: a => ({ eyes: 'cry', mouth: 'sad', hr: sn(a) * 4, hy: Math.abs(sn(a * 3)) * 2.500, L: [30, -120], R: [30, -120] }), drift: [['tear', 3, 110, 150, 88, 262, .4, 0], ['tear', 3, 210, 150, 232, 262, .4, 0]] },
  mad: { name: 'Angry', cap: 'Hmph!', secs: 1.6, pose: a => ({ eyes: 'mad', mouth: 'grr', L: [56, -118], R: [56, -118], y: -Math.abs(sn(a * 2)) * 6, Ll: Math.max(0, sn(a * 2)) * 12, raw: [sn(a * 8) * 1.500, 0, 0], blush: 1 }), pop: [['grr', .05, .5, 236, 54, 1], ['grr', .5, .95, 240, 58, 1]], drift: [['steam', 2, 64, 90, 50, 40, .6, 0]] },
  sleepy: { name: 'Sleepy', cap: 'Good night', secs: 3, fit: 1, pose: a => ({ eyes: 'shut', mouth: sn(a) > 0 ? 'oh' : 'smile', hr: 9 + sn(a) * 6, hy: sn(a) * 3, L: [16, -8], R: [16, -8], blush: .7 }), drift: [['zzz', 3, 220, 100, 286, 34, .6, 0]] },
  dance: { name: 'Dancing', cap: 'Let’s go!', secs: 2, pose: a => ({ y: -Math.abs(sn(a * 2)) * 14, rot: sn(a) * 7, hr: sn(a + .6) * 9, L: [100 + sn(a * 2) * 42, -50], R: [100 - sn(a * 2) * 42, -50], Ll: sn(a) * 13, Lr: sn(a) * 13, eyes: 'happy', mouth: 'open' }), drift: [['note', 3, 50, 190, 36, 60, .5, 0], ['note', 3, 268, 200, 284, 70, .5, 0]] },
  sing: { name: 'Singing', cap: 'La la la', secs: 2, hold: ['', singMic], pose: a => ({ R: [74, -204], L: [118 + sn(a) * 28, 8], hr: sn(a) * 9, rot: sn(a) * 4, eyes: a < 3.14 ? 'happy' : 'shut', mouth: sn(a * 3) > -.2 ? 'big' : 'oh', blush: .8 }), drift: [['note', 4, 60, 170, 34, 40, .5, 0], ['note', 4, 258, 170, 288, 50, .5, 0]] },
  shock: { name: 'Shocked', cap: 'What?!', secs: 1.4, pose: a => ({ eyes: 'open', mouth: 'big', L: [66, -198], R: [66, -198], hy: -4, y: -Math.max(0, sn(a)) * 14, look: 0, raw: [sn(a * 6) * 1.500, 0, 0] }), pop: [['bang', .05, .92, 262, 74, .9], ['bang', .15, .92, 58, 74, .9]] },
  run: { name: 'Running over', cap: 'On my way!', secs: .9, pose: a => ({ ...strut(a * 2, 1), rot: 9, y: -Math.abs(sn(a * 2)) * 15, Ll: sn(a * 2) * 34, Lr: -sn(a * 2) * 34, L: [30 + sn(a * 2) * 40, -70], R: [30 + sn(a * 2) * 40, -70], mouth: 'open' }), drift: [['zoom', 3, 110, 150, 10, 150, .5, 0], ['zoom', 2, 100, 210, 0, 210, .4, 0], ['dust', 3, 120, 276, 30, 262, .7, 0]] },
  soda: { name: 'Soda break', cap: 'Ahhh', secs: 3, hold: ['', sodaCan(0)], pose: a => (a < 3.4 ? { R: [66, -206], hr: -8, hy: sn(a * 8) * 1.6, eyes: 'shut', mouth: 'kiss' } : { R: [62, -52], eyes: 'happy', mouth: 'open', hr: 4, blush: .8 }), drift: [['fizz', 4, 210, 130, 240, 36, .42, 0]], pop: [['spark', .56, .96, 262, 150, .7]] },
  burp: { name: 'Burping', cap: 'Oops', secs: 2.4, pose: a => (a < 1.8 ? { L: [24, -100], mouth: 'chew', hy: sn(a * 12) * 2 } : a < 4.2 ? { L: [24, -100], mouth: 'big', eyes: 'shut', hr: -6, hy: -4, raw: [sn(a * 20) * 1.500, 0, 0] } : { L: [64, -205], mouth: 'smile', eyes: 'happy', blush: 1 }), pop: [['burp', .3, .74, 236, 62, 1]] },
  cold: { name: 'Freezing', cap: 'Brrr', secs: 1.6, pose: a => ({ L: [30, -128], R: [30, -128], eyes: a < 3.14 ? 'shut' : 'open', mouth: 'chew', blush: 1, raw: [sn(a * 7) * 3.500, sn(a * 7) * 1, sn(a * 7) * 2] }), drift: [['snow', 4, 60, 30, 30, 270, .4, 60], ['snow', 4, 274, 20, 250, 270, .4, 60]] },
  yay: { name: 'Cheering', cap: 'Yay!', secs: 1.4, pose: a => ({ y: -Math.abs(sn(a)) * 22, L: [160 + sn(a * 2) * 10, 6], R: [160 - sn(a * 2) * 10, 6], eyes: 'happy', mouth: 'big', blush: .8 }), drift: [['confetti', 6, 50, 20, 40, 290, .6, 300], ['confetti', 6, 270, 10, 282, 290, .6, 300]] },
  tickle: { name: 'Tickle attack', cap: 'Stop it!!', secs: 3.4, both: 1, pose: a => { const q = a / TAU; return tickle(q < .58 ? 1.2 + q * 5.4 : 5.2 + (q - .58) * 4); }, pop: [['ha', .05, .3, 286, 70, .8], ['ha', .28, .55, 290, 40, .8], ['grr', .62, .96, 268, 44, .9]] },
  hug: { name: 'Big hug', cap: 'Come here', secs: 2.4, both: 1, pose: a => ({ him: { x: 24, look: .9, hr: 13, rot: 3 + sn(a) * 3, L: [20, -70], R: [62, -70], eyes: 'shut', blush: 1 }, her: { x: -24, look: -.9, hr: -15, rot: -3 + sn(a) * 3, L: [62, -70], R: [30, -110], eyes: 'happy', blush: 1 } }), drift: [['heart', 3, 40, 180, 26, 40, .45, 0], ['heart', 3, 282, 180, 296, 40, .45, 0]] },
  smooch: { name: 'Kissing', cap: 'Love us', secs: 2.6, both: 1, pose: a => (a < 4 ? { him: { x: 14, look: 2.6, hr: 12 + sn(a * 2) * 1.500, rot: 4, R: [66, -60], eyes: 'shut', mouth: 'kiss', blush: 1 }, her: { x: -10, look: -2.6, hr: -9, rot: -3, y: -4, Lr: 14, L: [66, -60], eyes: 'shut', mouth: 'kiss', blush: 1 } } : { him: { x: 18, look: 1.3, eyes: 'happy', blush: 1, hr: 5 }, her: { x: -18, look: -1.3, eyes: 'happy', L: [62, -204], R: [62, -204], blush: 1 } }), pop: [['heart', .12, .62, 160, 52, 1.1], ['heart', .3, .7, 118, 66, .5], ['heart', .36, .74, 204, 66, .5]] },
  chat: { name: 'Telling jokes', cap: 'Hahaha', secs: 3, both: 1, pose: a => { const v = a / TAU * 5; return MOMENTS.chat.pose(0, v % 5); }, pop: [['talk', .04, .44, 130, 48, .85], ['ha', .46, .68, 286, 76, .8], ['ha', .6, .84, 292, 44, .9], ['ha', .74, .97, 280, 96, .7]] },
  duet: { name: 'Her singing, him annoyed', cap: 'La la LAAA', secs: 2.4, both: 1, hold2: { him: ['', ''], her: ['', singMic] }, pose: a => ({ her: MOVES.sing.pose(a), him: { look: 1.5, eyes: a < 3.8 ? 'meh' : 'shut', mouth: 'flat', L: [84, -188], R: [84, -188], hr: -5 + sn(a) * 2 } }), drift: [['note', 4, 270, 150, 296, 34, .5, 0]], pop: [['grr', .1, .9, 52, 52, .7]] },
};
