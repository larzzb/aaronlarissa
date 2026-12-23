/* What the chibis do. Each scene gives a place, props, and a pose for each of them over time.
   L/R = [shoulder, elbow] angles in degrees, positive swings away from the body. */
const wave = (t, speed, phase = 0) => Math.sin(t * speed + phase);
const SPOT = {
  bed: { him: [1532, 690], her: [1702, 690], cam: 1690, sit: 1 },
  couch: { him: [2450, 630], her: [2606, 630], cam: 2300, sit: 1 },
  rug: { him: [1990, 838], her: [2190, 838], cam: 2090, sit: 1 },
  rugStand: { him: [2002, 772], her: [2178, 772], cam: 2090 },
  floor: { him: [914, 770], her: [1086, 770], cam: 1000 },
  floorSit: { him: [900, 826], her: [1100, 826], cam: 1000, sit: 1 },
  mirror: { him: [2150, 772], her: [2322, 772], cam: 2230 },
  desk: { him: [650, 800], her: [800, 800], cam: 720, sit: 1 },
};
const at = (x, y, inner, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${inner}</g>`;
/* a scalloped memory cloud, for days spent outside the room */
const cloud = (x, y, inner) => `<g transform="translate(${x} ${y})"><clipPath id="cl"><path d="M-300 110C-370 60-350-50-270-60C-290-160-150-210-90-150C-40-230 90-220 120-150C190-210 310-140 270-50C350-30 360 70 300 110C290 170-290 170-300 110Z"/></clipPath><g clip-path="url(#cl)">${inner}</g><path d="M-300 110C-370 60-350-50-270-60C-290-160-150-210-90-150C-40-230 90-220 120-150C190-210 310-140 270-50C350-30 360 70 300 110C290 170-290 170-300 110Z" fill="none" stroke="#f3dff0" stroke-width="9"/></g>`;
const blanket = (x, y, w) => `<path d="M${x - w} ${y + 20}Q${x - w / 2} ${y - 26} ${x} ${y - 4}Q${x + w / 2} ${y - 26} ${x + w} ${y + 20}L${x + w + 14} ${y + 76}Q${x} ${y + 98} ${x - w - 14} ${y + 76}Z" fill="#7b4cc0" ${O}/>${stars(16, x - w + 14, y + 12, w * 2 - 28, 56, '#f9d3e6')}<path d="M${x - w / 2} ${y + 10}q16 26 4 60M${x + w / 2} ${y + 8}q-12 30 2 64" fill="none" stroke="#5a3199" stroke-width="5" stroke-linecap="round"/>`;
const table = (x, y, w) => `<path d="M${x - w + 24} ${y + 14}v52M${x + w - 24} ${y + 14}v52" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><path d="M${x - w} ${y}Q${x} ${y - 16} ${x + w} ${y}L${x + w + 8} ${y + 18}Q${x} ${y + 34} ${x - w - 8} ${y + 18}Z" fill="#7b4a5e" ${O}/>`;
const tree = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 0L-5-90H7L11 0Z" fill="#3a2230"/><path d="M-60-70C-80-120-40-150-20-146C0-180 50-160 48-136C80-128 74-80 50-70C20-54-30-54-60-70Z" fill="${c}"/></g>`;
const hat = c => `<path d="M-26-104L4-166L32-102Q2-90-26-104Z" fill="${c}" ${O}/><circle cx="4" cy="-168" r="9" fill="#ffd36b" ${O3}/><path d="M-14-120l32 6M-4-140l18 4" stroke="#fff" stroke-width="4"/>`;
const chopsticks = `<path d="M-3-8L10 34M5-8L2 36" stroke="#e8c39a" stroke-width="4" stroke-linecap="round" transform="rotate(20)"/>`;
const mic = `<path d="M0 6V34" stroke="#2f2140" stroke-width="10" stroke-linecap="round"/><circle cy="-4" r="13" fill="#c9c2d6" ${O3}/><path d="M-9-8h18M-10-1h20" stroke="#6d6280" stroke-width="2"/>`;

const SCENES = {
  ...MOMENTS,
  movie: { name: 'Movie night', spot: 'bed', tv: 'movie', dim: 1, words: /\b(movies?|films?|cinema|netflix|watch(ed|ing)?|tv|series|anime|episodes?|k-?dramas?|binged?)\b/gi,
    front: () => blanket(1617, 714, 172) + at(1617, 694, popcorn, .9), fx: ['corn', .7],
    pose: t => { const eat = Math.sin(t * .9) > .55, eat2 = Math.sin(t * .9 + 2.6) > .6; return {
      him: { look: 1, hr: 5 + wave(t, .7) * 2, L: [20, -50], R: eat2 ? [70, -205] : [26, -20], mouth: eat2 ? 'chew' : 'smile' },
      her: { look: .8, hr: -9 + wave(t, .7) * 2, L: eat ? [64, -200] : [28, -14], R: [18, -60], mouth: eat ? 'chew' : Math.sin(t * .5) > .8 ? 'oh' : 'smile' } }; } },
  board: { name: 'Board games', spot: 'rug', words: /\b(board ?games?|card ?games?|cards|uno|monopoly|catan|chess|scrabble|jenga|jigsaws?|puzzles?|tabletop)\b/gi,
    front: () => `<path d="M1990 886L2090 862L2190 886L2090 914Z" fill="#f3dff0" ${O}/><path d="M2015 886L2090 868L2165 886L2090 906Z" fill="#5fd3c1" ${O3}/><path d="M2040 880l75 18M2065 874l75 18M2140 880l-75 18M2115 874l-75 18" stroke="${INK}" stroke-width="2.5"/>${[[2030, 880, '#d9508f'], [2146, 878, '#6d4bb0'], [2092, 896, '#ffd36b']].map(p => `<path d="M${p[0] - 9} ${p[1] + 4}L${p[0] - 4} ${p[1] - 12}H${p[0] + 4}L${p[0] + 9} ${p[1] + 4}Z" fill="${p[2]}" ${O3}/><circle cx="${p[0]}" cy="${p[1] - 17}" r="7" fill="${p[2]}" ${O3}/>`).join('')}<g class="dieroll">${at(2090, 866, die('#fff'), .62)}</g>`,
    pose: t => { const p = Math.sin(t * .8); return {
      him: { look: 1, hr: 6, L: [18, -70], R: p > .2 ? [48, 10 + wave(t, 7) * 8] : [22, -80], mouth: p < -.7 ? 'oh' : 'smile' },
      her: { look: -1, hr: -6, R: [18, -70], L: p < -.2 ? [48, 10 + wave(t, 7) * 8] : [22, -80], mouth: p > .7 ? 'open' : 'smile', eyes: p > .7 ? 'happy' : 'open', hy: p > .7 ? wave(t, 12) * 3 : 0 } }; } },
  gaming: { name: 'Gaming night', spot: 'couch', tv: 'game', dim: 1, words: /\b(gaming|video ?games?|games?|gamed|co-?op|minecraft|stardew|valorant|overcooked|roblox|genshin|switch|ps5|playstation|xbox|steam|controllers?|twitch|boss fight)\b/gi,
    hold: { him: ['', ''], her: ['', ''] },
    pose: t => { const win = Math.sin(t * .55) > .8; const m = wave(t, 14) * 5; return {
      him: { look: -1, hr: -4 + wave(t, 1.6) * 5, rot: wave(t, 1.6) * 3, L: [22, -98 + m], R: [22, -98 - m], mouth: win ? 'oh' : 'smile', lap: at(0, -8, pad('#4a63c9'), .85) },
      her: { look: -1, hr: -4 + wave(t, 1.6, 1) * 5, rot: wave(t, 1.6, 1) * 3, y: win ? -Math.abs(wave(t, 9)) * 14 : 0, L: win ? [160, 10] : [22, -98 - m], R: win ? [160, 10] : [22, -98 + m], eyes: win ? 'happy' : 'open', mouth: win ? 'open' : 'smile', lap: at(0, -8, pad('#d9508f'), .85) } }; } },
  eat: { name: 'Dinner together', spot: 'floorSit', words: /\b(eat(ing)?|ate|dinner|lunch|breakfast|brunch|supper|food|ramen|noodles?|sushi|pizza|hot ?pot|mcd'?s?|kfc|mamak|restaurant|takeout|takeaway|snacks?|dessert|ice ?cream|boba|bubble tea|coffee|cafe|café|bbq)\b/gi,
    hold: { him: ['', chopsticks], her: [chopsticks, ''] }, fx: ['steam', .35],
    front: () => table(1000, 862, 190) + at(912, 846, bowl('#4a63c9', '#5fd3c1'), .95) + at(1088, 846, bowl('#d9508f', '#fff'), .95) + at(1000, 838, mug('#8c68cb'), .8),
    pose: t => { const a = (Math.sin(t * 1.5) + 1) / 2, b = (Math.sin(t * 1.5 + 2.4) + 1) / 2; return {
      him: { look: .5, L: [18, -40], R: [40 + a * 32, -60 - a * 148], mouth: a > .75 ? 'open' : 'chew', eyes: a > .6 ? 'happy' : 'open', hr: 4 },
      her: { look: -.5, R: [18, -40], L: [40 + b * 32, -60 - b * 148], mouth: b > .75 ? 'open' : 'chew', eyes: b > .6 ? 'happy' : 'open', hr: -4 } }; } },
  snooze: { name: 'Cosy nap', spot: 'bed', dim: 2, outfit: 1, words: /\b(sle(ep|pt|eping|epover)|naps?|napped|cuddl\w*|snuggl\w*|cosy|cozy|lazy day|bed|pyjamas?|pajamas?|tired)\b/gi, fx: ['zzz', .8],
    front: () => blanket(1617, 700, 178),
    pose: t => ({ him: { x: 18, look: .3, hr: 14 + wave(t, 1.1) * 1.5, hy: wave(t, 1.1) * 2, L: [14, -20], R: [30, -40], eyes: 'shut', mouth: 'smile', blush: .6 },
      her: { x: -18, look: -.3, hr: -19 + wave(t, 1.1) * 1.5, hy: wave(t, 1.1, .6) * 2, L: [14, -30], R: [14, -20], eyes: 'shut', mouth: Math.sin(t * 1.1) > .3 ? 'oh' : 'smile', blush: .6 } }) },
  dance: { name: 'Dancing around', spot: 'rugStand', words: /\b(danc(e|ed|ing)|part(y|ied)|music|songs?|playlist|vinyl|club(bing)?|disco|rave)\b/gi, fx: ['note', .35],
    pose: t => { const b = Math.abs(wave(t, 5)); return {
      him: { y: -b * 16, rot: wave(t, 2.5) * 6, hr: wave(t, 2.5, .6) * 9, L: [90 + wave(t, 5) * 45, -60], R: [90 - wave(t, 5) * 45, -60], Ll: wave(t, 2.5) * 12, Lr: wave(t, 2.5) * 12, eyes: 'happy', mouth: 'open', look: wave(t, 1.2) },
      her: { y: -b * 16, rot: -wave(t, 2.5) * 6, hr: -wave(t, 2.5, .6) * 9, L: [120 - wave(t, 5) * 30, -30], R: [120 + wave(t, 5) * 30, -30], Ll: -wave(t, 2.5) * 12, Lr: -wave(t, 2.5) * 12, eyes: 'happy', mouth: 'open', look: -wave(t, 1.2) } }; } },
  sing: { name: 'Karaoke', spot: 'rugStand', dim: 1, words: /\b(karaoke|sing(ing)?|sang|concerts?|gigs?|live show)\b/gi, fx: ['note', .3], hold: { him: ['', mic], her: [mic, ''] },
    pose: t => ({ him: { look: .5, hr: wave(t, 3) * 8, rot: wave(t, 3) * 3, R: [78, -206], L: [60 + wave(t, 3) * 25, 20], mouth: Math.sin(t * 4) > 0 ? 'open' : 'oh', eyes: 'shut' },
      her: { look: -.5, hr: wave(t, 3) * 8, rot: wave(t, 3) * 3, L: [78, -206], R: [130 + wave(t, 3) * 25, 10], mouth: Math.sin(t * 4 + 1) > 0 ? 'open' : 'oh', eyes: 'happy' } }) },
  date: { name: 'Out for a walk', spot: 'floor', words: /\b(dates?|walk(s|ed|ing)?|park|picnic|hik(e|ed|ing)|stroll|garden|autumn|leaves|nature|zoo|aquarium|museum|outside|sunset)\b/gi, fx: ['leaf', .3],
    back: () => cloud(1000, 560, `<rect x="-380" y="-240" width="760" height="420" fill="#4a5aa8"/><rect x="-380" y="-40" width="760" height="220" fill="#8f6bb8"/><circle cx="150" cy="-110" r="44" fill="#ffd98a"/>${tree(-250, 110, 1.5, '#d98a3d')}${tree(-120, 100, 1, '#e8b04a')}${tree(110, 100, 1.05, '#2f8f83')}${tree(240, 116, 1.6, '#c9622f')}<path d="M-380 90Q0 60 380 90V200H-380Z" fill="#3e6b55"/>`),
    pose: t => ({ him: { x: 16, y: -Math.abs(wave(t, 3)) * 7, look: .7, hr: 5, L: [14 + wave(t, 3) * 12, -12], R: [36, -14], Ll: wave(t, 3) * 16, Lr: -wave(t, 3) * 16, eyes: Math.sin(t * .6) > .5 ? 'happy' : 'open', blush: .5 },
      her: { x: -16, y: -Math.abs(wave(t, 3, 1)) * 7, look: -.6, hr: -6, R: [14 + wave(t, 3) * 12, -12], L: [36, -14], Ll: -wave(t, 3) * 16, Lr: wave(t, 3) * 16, blush: .5 } }) },
  travel: { name: 'On a trip', spot: 'floor', words: /\b(travel(l?ed|l?ing)?|trips?|flights?|flew|airport|holiday|vacation|hotel|road ?trip|beach|passport|train|staycation)\b/gi,
    back: () => cloud(1000, 560, `<rect x="-380" y="-240" width="760" height="420" fill="#3c59b5"/><path d="M-380 180V60L-240-40L-130 60L-20-70L120 70L220-10L380 90V180Z" fill="#6a4bb5"/><path d="M-20-70L-52-32L-22-42L4-26L22-32ZM-240-40L-262-20L-240-24L-220-20Z" fill="#f3ecfa"/><g class="plane"><path d="M-60 0L40-8Q66-6 66 2Q64 10 40 10H-46L-66-18H-52L-36-2Z" fill="#f3ecfa" ${O3}/><path d="M-6 4L-34 40H-18L22 6Z" fill="#ef8fc0" ${O3}/></g>`),
    front: () => at(1000, 850, `<path d="M-14-62V-92H14V-62" fill="none" ${O}/><rect x="-40" y="-62" width="80" height="104" rx="12" fill="#2f8f83" ${O}/><path d="M-20-56V36M20-56V36" stroke="#1d5f60" stroke-width="5"/><g transform="translate(0 -14) scale(.4)">${STICKERS.batheart[1]}</g><circle cx="-26" cy="46" r="8"/><circle cx="26" cy="46" r="8"/>`),
    pose: t => ({ him: { x: -14, look: .5, L: [20, -20], R: [30, -20], hr: wave(t, 1.4) * 4, mouth: 'smile' }, her: { x: 14, look: -.2, L: [30, -20], R: [148 + wave(t, 7) * 16, 14], eyes: 'happy', mouth: 'open', hr: wave(t, 1.4) * 5, y: -Math.abs(wave(t, 3.5)) * 9 } }) },
  shop: { name: 'Shopping spree', spot: 'floor', words: /\b(shop(ped|ping|s)?|malls?|bought|haul|thrift(ed|ing)?|store|market|ikea|sale)\b/gi,
    back: () => cloud(1000, 560, `<rect x="-380" y="-240" width="760" height="420" fill="#2b2558"/>${[[-300, '#ef8fc0'], [-90, '#5fd3c1'], [120, '#8c68cb']].map(([x, c]) => `<rect x="${x}" y="-90" width="180" height="270" fill="#51306b" ${O}/><path d="M${x - 8}-90h196v34q-14 18-28 0t-28 0t-28 0t-28 0t-28 0t-28 0t-28 0z" fill="${c}" ${O3}/><rect x="${x + 20}" y="-20" width="84" height="80" fill="#ffd98a" ${O3}/>`).join('')}`),
    hold: { him: [at(0, 26, bag('#6d4bb0')), at(0, 26, bag('#d9508f'))], her: ['', at(0, 26, bag('#2f8f83'))] },
    pose: t => ({ him: { look: .5, L: [26 + wave(t, 3) * 5, -10], R: [26 - wave(t, 3) * 5, -10], hr: 4, y: -Math.abs(wave(t, 3)) * 5, mouth: 'chew' }, her: { look: -.4, L: [140 + wave(t, 5) * 18, 0], R: [30 + wave(t, 3) * 8, -10], eyes: 'happy', mouth: 'open', y: -Math.abs(wave(t, 3, 1)) * 10, hr: wave(t, 3) * 4 } }) },
  cook: { name: 'Cooking together', spot: 'floor', words: /\b(cook(ed|ing)?|bak(e|ed|ing)|kitchen|recipe|cookies|brownies|homemade|fried|pasta)\b/gi, fx: ['steam', .25],
    front: () => table(1000, 812, 200) + at(1000, 782, `<path d="M-52-20H52V20Q52 32 38 32H-38Q-52 32-52 20Z" fill="#6d4bb0" ${O}/><path d="M-52-12h-16M52-12h16" ${O}/><ellipse cy="-20" rx="52" ry="12" fill="#ef9fc4" ${O3}/><circle cx="-16" cy="-21" r="4" fill="#fff"/><circle cx="14" cy="-18" r="5" fill="#fff"/>`),
    hold: { him: ['', `<path d="M0-10V52" stroke="#c48a5d" stroke-width="7" stroke-linecap="round"/>`], her: [`<path d="M-9-24h18l-3 28h-12z" fill="#f3ecfa" ${O3}/>`, ''] },
    pose: t => ({ him: { look: .6, L: [18, -60], R: [50 + wave(t, 4) * 10, -40 + wave(t, 4, 1.5) * 18], hr: wave(t, 2) * 4, mouth: 'smile' }, her: { look: -.6, L: [76, -40 + wave(t, 9) * 12], R: [20, -70], hr: wave(t, 2, 1) * 4, mouth: Math.sin(t) > .5 ? 'open' : 'smile', eyes: Math.sin(t) > .5 ? 'happy' : 'open' } }) },
  party: { name: 'Celebrating', spot: 'floor', words: /\b(birthdays?|bday|anniversar(y|ies)|celebrat\w*|cake|graduat\w*|congrat\w*|promotion|valentine'?s?|christmas|new year'?s?|proposal|engaged)\b/gi, fx: ['confetti', .12], hats: ['#5fd3c1', '#ef6da8'],
    front: () => table(1000, 846, 110) + at(1000, 806, cake, 1.05),
    pose: t => ({ him: { x: -26, look: .4, y: -Math.abs(wave(t, 4)) * 12, L: [140 + wave(t, 8) * 14, 0], R: [40, -60], eyes: 'happy', mouth: 'open', hr: wave(t, 2) * 6 }, her: { x: 26, look: -.4, y: -Math.abs(wave(t, 4, 1.2)) * 14, L: [60, -125], R: [60, -125], eyes: Math.sin(t) > 0 ? 'love' : 'happy', mouth: 'open', hr: wave(t, 2, 1) * 6 } }) },
  draw: { name: 'Making art', spot: 'floorSit', words: /\b(draw(ing|n)?|drew|paint(ed|ing)?|art|craft(s|ed|ing)?|sketch\w*|crochet\w*|knit\w*|pottery|scrapbook\w*|lego|diy)\b/gi,
    hold: { him: ['', pencil('#5fd3c1')], her: [pencil('#ef6da8'), ''] },
    front: () => table(1000, 862, 190) + `<path d="M860 858l86-8l10 18l-100 6z" fill="#fff" ${O3}/><path d="M1044 850l92 8l6 16l-104-6z" fill="#fff" ${O3}/><path d="M890 864q10-10 20 0t20-2" fill="none" stroke="#2f8f83" stroke-width="4"/>${at(1092, 862, `<path d="${heartPath}" fill="#ef6da8"/>`, .26)}` + [['#ef6da8', 976], ['#ffd36b', 1000], ['#5fd3c1', 1024]].map(([c, x]) => `<path d="M${x - 9} 852v-20h18v20z" fill="${c}" ${O3}/>`).join(''),
    pose: t => ({ him: { look: .4, hr: 8, L: [20, -50], R: [32 + wave(t, 5) * 6, -34 + wave(t, 7) * 10], mouth: 'chew' }, her: { look: Math.sin(t * .5) > .6 ? -1 : -.3, hr: -8, R: [20, -50], L: [32 + wave(t, 6) * 6, -34 + wave(t, 8) * 10], mouth: Math.sin(t * .5) > .6 ? 'open' : 'smile', eyes: Math.sin(t * .5) > .6 ? 'happy' : 'open' } }) },
  read: { name: 'Reading & studying', spot: 'bed', words: /\b(read(ing)?|books?|manga|comics?|stud(y|ied|ying)|library|homework|exams?|assignments?|work(ed|ing)? from home)\b/gi,
    pose: t => ({ him: { look: .2, hr: 9, L: [26, -96], R: [26, -96], lap: at(0, -14, bookOpen('#5fd3c1'), .95), mouth: 'smile', eyes: Math.sin(t * .4) > .9 ? 'shut' : 'open' }, her: { look: -.6, hr: -12 + wave(t, .8) * 2, L: [26, -96], R: [26, -96 + (Math.sin(t * .7) > .85 ? 40 : 0)], lap: at(0, -14, bookOpen('#ef8fc0'), .95), mouth: Math.sin(t * .6) > .7 ? 'oh' : 'smile' } }) },
  ready: { name: 'Getting ready', spot: 'mirror', words: /\b(make-?up|(painted |painting |paint )?(my |our |his |her )?nails?|dy(e|ed|eing) (my|his|our)? ?hair|hair ?dye|dress(ed)? up|getting ready|outfits?|skincare|face ?masks?|spa|cosplay|costumes?)\b/gi, fx: ['spark', .4],
    hold: { him: ['', `<rect x="-10" y="-22" width="20" height="40" rx="5" fill="#d9d2e4" ${O3}/><path d="M-5 18v6M0 18v6M5 18v6" ${O3}/>`], her: [`<path d="M0 0V26" stroke="#2f2140" stroke-width="7" stroke-linecap="round"/><path d="M-9 0Q0-28 9 0Z" fill="#ef8fc0" ${O3}/>`, ''] },
    pose: t => ({ him: { look: .4, hr: wave(t, 2.5) * 6, L: [22, -80], R: [120, -120 + wave(t, 5) * 14], mouth: 'smile' }, her: { look: -.2, hr: 5, L: [74, -198 + wave(t, 9) * 7], R: [30, -110], eyes: Math.sin(t * .8) > 0 ? 'shut' : 'open', mouth: 'kiss' } }) },
  hug: { name: 'Big hug', spot: 'any', words: /\b(hug(s|ged|ging)?|miss(ed)? (you|him|her)|love (you|him|her|u)|sad|cried|crying|rough day|bad day|stress\w*|comfort\w*|made up)\b/gi, fx: ['heart', .28],
    pose: t => ({ him: { x: 18, look: .7, hr: 13, rot: 3 + wave(t, 1.5) * 2, L: [20, -70], R: [62, -70], eyes: 'shut', blush: 1 }, her: { x: -18, look: -.7, hr: -15, rot: -3 + wave(t, 1.5) * 2, L: [62, -70], R: [30, -110], eyes: 'happy', blush: 1 } }) },
};
function bag(c) { return `<path d="M-10-14Q0-34 10-14" fill="none" ${O3}/><path d="M-20-14H20L24 28H-24Z" fill="${c}" ${O3}/><g transform="translate(0 8) scale(.26)"><path d="${heartPath}" fill="#fff"/></g>`; }
function pencil(c) { return `<path d="M-4-26H4V18L0 28L-4 18Z" fill="${c}" ${O3} transform="rotate(-18)"/>`; }

/* reads what was written and returns the matching activities, strongest first */
function detectScenes(text) {
  let rest = ' ' + String(text || '').toLowerCase() + ' ';
  const hits = [];
  for (const [id, s] of [['ready', SCENES.ready], ...Object.entries(SCENES).filter(x => x[0] !== 'ready')]) {
    let n = 0, first = Infinity; if (!s.words) continue;
    rest = rest.replace(s.words, (m, ...a) => { const pos = a.find(v => typeof v === 'number'); n++; first = Math.min(first, pos); return ' '.repeat(m.length); });
    if (n) hits.push({ id, n, first });
  }
  return hits.sort((a, b) => b.n - a.n || a.first - b.first).map(h => h.id);
}
