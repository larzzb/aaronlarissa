/* The things you do together: cooking, ordering, feeding each other, dressing up, and getting about.
   The first three swap the bottom bar for a panel, so nothing in the room gets covered. */
const Panel = {
  on: null,
  open(owner, html) { this.on = owner; $('panel').innerHTML = html; $('panel').hidden = false; $('dock').hidden = true; $('placeBar').hidden = true; },
  close(quiet) { const o = this.on; if (!o) return; this.on = null; $('panel').hidden = true; $('panel').innerHTML = ''; $('dock').hidden = false; $('placeBar').hidden = false; Room.put($('top'), ''); if (o.end) o.end(); if (!quiet) Room.play('talk', null, 20, true); },
  head: (t, sub = '') => `<div class="phead"><div><h2>${t}</h2>${sub ? `<p>${sub}</p>` : ''}</div><button type="button" class="round" data-p-do="close" aria-label="Finish">×</button></div>`,
  build() { $('panel').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.pDo === 'close') return this.close(); if (this.on) this.on.click(b); }; },
};
const thumb = (art, box = '-52 -52 104 104') => `<svg viewBox="${box}" aria-hidden="true">${art}</svg>`;
const callHer = () => (Store.settings.names || {}).her || 'her', callHim = () => (Store.settings.names || {}).him || 'him';

/* ---------- cooking ---------- */
const Cook = {
  r: null, step: 0, hits: 0, picks: [], at: 0,
  open() { Room.go('kitchen', () => { this.r = null; Room.play('cooking', null, 60); this.menu(); }); },
  menu() { this.r = null; Panel.open(this, Panel.head('What shall we cook?') + `<div class="strip">${Object.entries(RECIPES).map(([k, r]) => `<button type="button" class="foodcard" data-recipe="${k}">${thumb(r.dish())}<span>${r.n}</span></button>`).join('')}</div>`); Room.put($('top'), ''); },
  click(b) {
    if (b.dataset.recipe) { this.id = b.dataset.recipe; this.r = RECIPES[this.id]; this.step = -1; this.picks = []; return this.go(); }
    if (b.dataset.pick) return this.pick(b.dataset.pick); if (b.dataset.pDo === 'hit') return this.hit(); if (b.dataset.pDo === 'again') return this.menu();
    if (b.dataset.pDo === 'feed') { const id = this.id, art = RECIPES[id].dish(this.picks); this.r = null; Feed.open([{ id, art, left: 6 }, ...(id === 'maggi' ? [{ id: 'tehtarik', left: 3 }] : []), { id: 'soda', left: 3 }]); }
  },
  s() { return this.r && this.r.steps[this.step]; },
  go() {
    this.step++; this.hits = 0; this.busy = false; const s = this.s(), n = this.r.steps.length; if (!s) return this.done();
    const named = (Store.settings.names || {})[s.who], turn = s.who === 'both' ? 'together' : named ? named + '’s turn' : s.who === 'her' ? 'her turn' : 'his turn';
    Panel.open(this, Panel.head(this.r.n, `Step ${this.step + 1} of ${n}, ${turn}`) + `<p class="ptask">${s.t}</p>` + (s.pick
      ? `<div class="strip picks">${s.pick.map(k => `<button type="button" class="foodcard small" data-pick="${k}">${thumb(TOPPING[k][1], '-26 -26 52 52')}<span>${TOPPING[k][0]}</span></button>`).join('')}</div>`
      : `<div class="tapline"><span class="meter"><b id="cookBar"></b></span><button type="button" class="go bigtap" data-p-do="hit">${s.b}</button></div>`));
    const c = Room.c; for (const w of ['him', 'her']) for (const h of ['Lh', 'Rh']) Room.put(c[w].p[h], ''); if (s.tool) { if (s.who !== 'her') Room.put(c.him.p.Rh, s.tool); if (s.who !== 'him') Room.put(c.her.p.Lh, s.tool); }
    this.show(); if (s.say) setTimeout(() => { if (Panel.on === this && this.s() === s) Talk.start({ lines: s.say }); }, 900);
  },
  /* the worktop itself can be tapped too */
  show() { const s = this.s(); if (!s) return; Room.put($('top'), `<g transform="translate(900 800)" class="hot" data-hot="cooktop" role="button" tabindex="0" aria-label="${s.b || 'Dish'}">${s.art(this.hits, s.n, this.picks)}</g>`); const b = $('cookBar'); if (b) b.style.width = this.hits / s.n * 100 + '%'; },
  hit() {
    const s = this.s(); if (!s || s.pick || this.busy) return; this.hits++; this.at = performance.now(); this.show();
    const up = s.act === 'flip'; if (s.bit === 'heart') Room.hearts(900, 560, 5); else if (s.bit === 'steam') for (let i = 0; i < 3; i++) Room.spawn('steam', 860 + i * 40, 740, { vy: -90, life: 1.3, s: .9 });
    else for (let i = 0; i < (up ? 1 : 4); i++) Room.spawn('art', 900 + (up ? 0 : (Math.random() - .5) * 80), 780, { art: COOKBIT[s.bit], vx: (Math.random() - .5) * (up ? 20 : 260), vy: up ? -520 : -160 - Math.random() * 130, g: up ? 1050 : 560, spin: up ? 380 : 160, s: up ? 1 : .55, life: up ? .98 : .8 });
    if (this.hits >= s.n) { this.busy = true; Room.puff(900, 760, 8); setTimeout(() => { if (Panel.on === this && this.s() === s) this.go(); }, 750); }
  },
  pick(k) {
    const s = this.s(); if (!s || !s.pick || this.busy || this.picks.length >= s.n) return; this.picks.push(k); this.hits++; this.at = performance.now();
    Room.spawn('art', 900, 590, { art: TOPPING[k][1], vy: 90, g: 420, s: 1.4, life: .62, done: () => { if (this.s() === s) { this.show(); Room.puff(900, 760, 5); } } });
    const left = s.n - this.picks.length; $('panel').querySelector('.ptask').textContent = left ? `Pick ${left} more` : 'Looks amazing!'; if (!left) { this.busy = true; setTimeout(() => { if (Panel.on === this && this.s() === s) this.go(); }, 1500); }
  },
  done() {
    for (const w of ['him', 'her']) for (const h of ['Lh', 'Rh']) Room.put(Room.c[w].p[h], ''); Room.put($('top'), `<g transform="translate(900 790) scale(1.6)">${this.r.dish(this.picks)}</g>`); this.won = performance.now();
    for (let i = 0; i < 22; i++) Room.spawn('confetti', 900 + (Math.random() - .5) * 500, 420 - Math.random() * 120, { vy: 150, life: 3, s: .9, spin: 190, sway: 22 });
    Talk.start({ lines: pick([[['her', 'We made that!', 'laugh', 'happy'], ['him', 'Best chef in the world. And gorgeous', 'love', 'shy']], [['him', 'Look at that! We’re so good', 'laugh', 'happy'], ['her', 'Only squares order in', 'tease', 'laugh']], [['her', 'It looks so yummy!', 'love', 'happy'], ['him', 'Not as good as you, pretty girl', 'tease', 'shy']]]) });
    $('live').textContent = `You made ${this.r.n.toLowerCase()}`;
    Panel.open(this, Panel.head('You made ' + this.r.n.toLowerCase() + '!') + `<div class="row prow"><button type="button" class="go" data-p-do="feed">Feed each other</button><button type="button" class="quiet" data-p-do="again">Cook something else</button></div>`);
  },
  end() { this.r = null; },
  pose(t) {
    const s = this.s(), v = (performance.now() - this.at) / 1000, j = Math.max(0, 1 - v / .28), going = v < .7 ? 1 : 0, both = { him: { look: 1, L: [18, -60], R: [22, -70], hr: 4 }, her: { look: -1, L: [22, -70], R: [18, -60], hr: -4 } };
    if (!this.r) return { him: { ...both.him, L: [34, -150], mouth: 'chew', hr: 7 }, her: { ...both.her, eyes: 'happy' } };
    if (!s) { const h = Math.abs(sn(t * 5)); return { him: { L: [150, 8], R: [150, 8], y: -h * 14, eyes: 'happy', mouth: 'big' }, her: { L: [150, 8], R: [150, 8], y: -Math.abs(sn(t * 5 + 1)) * 16, eyes: 'happy', mouth: 'big', blush: .9 } }; }
    if (s.act === 'kiss') return v < 1.3 ? { him: { x: 30, look: 2.6, hr: 12, rot: 4, R: [66, -60], eyes: 'shut', mouth: 'kiss', blush: 1 }, her: { x: -30, look: -2.6, hr: -9, rot: -3, L: [66, -60], eyes: 'shut', mouth: 'kiss', blush: 1 } } : { him: { ...both.him, eyes: 'happy', blush: 1 }, her: { ...both.her, L: [56, -198], R: [56, -198], eyes: 'happy', blush: 1 } };
    const arm = { chop: [44 - j * 14, -8 + j * 4 - (1 - j) * 34], stir: [40 + sn(t * 11) * 13 * going, 4 + Math.cos(t * 11) * 15 * going], crack: [66 - j * 26, -34 + j * 24], flip: [46 + j * 34, -20 - j * 36], roll: [34 + sn(t * 8) * 16 * going, 2], season: [86, -30 + sn(t * 30) * 18 * going], drop: [74 - j * 20, -20] }[s.act];
    for (const w of ['him', 'her']) if (s.who === w || s.who === 'both') { both[w][w === 'him' ? 'R' : 'L'] = arm; both[w].hy = j * 3; both[w].mouth = going ? 'chew' : 'smile'; } else if (going) { both[w].eyes = 'happy'; both[w].mouth = 'open'; }
    return both;
  },
};
TOUCH.cooktop = () => Cook.hit();

/* ---------- ordering ---------- */
const Order = {
  tray: [], at: 'mcd',
  open(at = 'mcd') { Room.go(at, () => { this.at = at; this.tray = [at === 'mcd' ? 'mcdeluxe' : 'bingsu']; Room.play('order', null, 60); this.menu(); }); },
  menu() { const keep = $('panel').querySelector('.strip'), x = keep ? keep.scrollLeft : 0; Panel.open(this, Panel.head(this.at === 'mcd' ? 'What are we having?' : 'Which desserts?', `${this.tray.length} of 6 on the tray`) + `<div class="strip">${Object.entries(FOOD).filter(f => f[1].at && f[1].at.includes(this.at)).sort((a, b) => this.at === 'dessert' ? !!a[1].drink - !!b[1].drink : 0).map(([k, f]) => { const n = this.tray.filter(t => t === k).length; return `<button type="button" class="foodcard${n ? ' got' : ''}" data-add="${k}">${thumb(f.art)}<span>${f.n}</span>${f.fav ? '<em>His favourite</em>' : ''}${n ? `<i>${n}</i>` : ''}</button>`; }).join('')}</div><div class="row prow"><button type="button" class="go" data-p-do="sit"${this.tray.length ? '' : ' disabled'}>Take it to our table</button><button type="button" class="quiet" data-p-do="empty">Empty the tray</button></div>`); $('panel').querySelector('.strip').scrollLeft = x; },
  click(b) {
    if (b.dataset.add) { const k = b.dataset.add, f = FOOD[k]; if (this.tray.length >= 6) return toast('The tray’s full! Let’s eat'); this.tray.push(k); this.menu();
      Talk.say(f.zero ? pick([['him', 'And one for you, gorgeous?', 'tease'], ['her', 'That one’s for you, not me!', 'meh', 'laugh']]) : f.fav ? pick([['him', 'Spicy Chicken McDeluxe. Obviously', 'love'], ['her', 'Shocking. Nobody saw that coming', 'tease', 'laugh']]) : pick([['her', `Ooh, ${f.n.toLowerCase()}!`, 'happy'], ['him', 'Good choice, pretty girl', 'happy'], ['him', 'Anything you want, gorgeous', 'love', 'shy'], ['her', 'We’re sharing that', 'tease', 'happy']])); return; }
    if (b.dataset.pDo === 'empty') { this.tray = []; return this.menu(); }
    if (b.dataset.pDo === 'sit') Feed.open(this.tray.map(id => ({ id, left: 3 })));
  },
  pose: t => ({ him: { look: .2, hy: -3, R: [40, -172], L: [40, -95], mouth: Math.sin(t * .7) > .5 ? 'oh' : 'smile', hr: 5 + wave(t, .9) * 3 }, her: { look: -.3, hy: -3, L: Math.sin(t * .6) > 0 ? [120, -20] : [22, -100], R: [22, -100], hr: -5 + wave(t, .8) * 3, eyes: Math.sin(t * .6) > .4 ? 'happy' : 'open' } }),
};

/* ---------- feeding each other ---------- */
const EAT = {
  feeder: { him: ['Say ahh, gorgeous', 'Open up, pretty girl', 'Here comes the aeroplane!', 'For my pretty girl', 'First bite’s yours, gorgeous'], her: ['Say ahh!', 'Open wide, silly', 'Here, babe', 'Big bite!', 'Your turn, square'] },
  eater: { her: ['Mmm! So yummy', 'Hehe, thank you, babe', 'You’re so silly, that was huge!', 'One more, please!', 'Okay, now your turn', 'Did I get it on my nose?'], him: ['Mmm! Thank you, gorgeous', 'Another one, pretty girl?', 'You’re so silly, that’s my nose', 'It tastes better when you feed me', 'So good. What a woman', 'Best date ever'] },
  offer: ['Just one sip? It’s zero sugar!', 'Try it, gorgeous. Zero sugar!', 'You’ll love it this time, pretty girl', 'New can. Fresh start. Zero sugar'], no: ['No thank you! I hate it', 'Nope! It tastes like a battery', 'Babe. We’ve talked about this', 'Ew, no! Nice try, silly', 'I’d rather drink the ketchup'], after: ['More for me then', 'One day, pretty girl. One day', 'Your loss, gorgeous'],
};
const Feed = {
  tray: [], to: 'him', now: null, idle: 0,
  /* with nothing given, there is a selection of whatever this place has */
  stock: () => Object.entries(FOOD).filter(f => f[1].at && f[1].at.includes(Room.place)).slice(0, 6).map(([id]) => ({ id, left: 3 })),
  open(tray) { if (!PLACES[Room.place].spots.table) return; this.first = tray || this.stock(); this.tray = this.first.map(x => ({ ...x })); this.now = null; Panel.on = this; Room.play('feed', null, 60); this.menu(); },
  menu() {
    const keep = $('panel').querySelector('.strip'), x = keep ? keep.scrollLeft : 0, mcd = Room.place === 'mcd' || Room.place === 'dessert', all = this.tray.every(f => !f.left);
    Panel.open(this, Panel.head('Feed each other') + (all ? `<p class="ptask">All eaten! Full and happy.</p><div class="row prow"><button type="button" class="go" data-p-do="${mcd ? 'order' : 'refill'}">${mcd ? 'Order more' : 'Same again'}</button>${Room.place === 'kitchen' ? '<button type="button" class="quiet" data-p-do="cook">Cook something</button>' : ''}</div>`
      : `<div class="chips"><button type="button" data-to="him" aria-pressed="${this.to === 'him'}">Feed ${esc(callHim())}</button><button type="button" data-to="her" aria-pressed="${this.to === 'her'}">Feed ${esc(callHer())}</button></div><div class="strip">${this.tray.map((f, i) => `<button type="button" class="foodcard" data-food="${i}"${f.left ? '' : ' disabled'}>${thumb(f.art || FOOD[f.id].art)}<span>${FOOD[f.id].n}</span><u aria-label="${f.left} bites left">${'●'.repeat(f.left)}</u></button>`).join('')}</div>`));
    const st = $('panel').querySelector('.strip'); if (st) st.scrollLeft = x; if (!Room.going) this.lay();
  },
  click(b) {
    if (b.dataset.to) { this.to = b.dataset.to; return this.menu(); }
    if (b.dataset.food) return this.give(+b.dataset.food); const d = b.dataset.pDo; if (d === 'refill') { this.tray = this.first.map(x => ({ ...x })); this.menu(); } if (d === 'order') Order.open(Room.place); if (d === 'cook') Cook.open();
  },
  /* sets the table: each thing is its own drawing, so eating one never makes the others flicker */
  lay() {
    const sp = Room.sp; if (!sp || !sp.ty) return; const top = $('top'), live = this.tray.filter(f => f.left), gap = Math.min(74, 350 / Math.max(1, live.length)); top._s = null; top.replaceChildren();
    live.forEach((f, i) => { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'), full = f.id in DISH ? 6 : 3; g.setAttribute('transform', `translate(${sp.cam0 + (i - (live.length - 1) / 2) * gap} ${sp.ty - 16}) scale(${(.72 + .28 * f.left / full) * (live.length > 4 ? .85 : 1) * (f.id in DISH ? 1.15 : 1)})`); top.append(g); Room.put(g, f.art || FOOD[f.id].art); });
  },
  give(i, to = this.to) {
    const f = this.tray[i]; if (!f || !f.left || this.now || Room.going) return; const from = to === 'him' ? 'her' : 'him', food = FOOD[f.id], no = food.zero && to === 'her', c = Room.c;
    this.now = { f, to, from, no, t0: performance.now(), did: {} }; Talk.stop();
    /* whoever is reaching over goes in front, so the food is never hidden behind a head */
    if (from === 'him') c.her.el.after(c.him.el); else c.him.el.after(c.her.el);
    Room.put(c[from].p[from === 'him' ? 'Rh' : 'Lh'], foodInHand(f.id)); Talk.say([from, no ? pick(EAT.offer) : food.zero ? 'Your favourite. Zero sugar' : pick(EAT.feeder[from]), 'happy']);
  },
  /* moments along the way: bite, thoughts about it, finished */
  run() {
    const n = this.now; if (!n) return; const v = (performance.now() - n.t0) / 1000, c = Room.c, hand = c[n.from].p[n.from === 'him' ? 'Rh' : 'Lh'], once = (k, at, f) => { if (v > at && !n.did[k]) { n.did[k] = 1; f(); } }, food = FOOD[n.f.id], [x, y] = Room.headOf(n.to);
    if (n.no) { once('no', 1.7, () => Talk.say(['her', pick(EAT.no), 'no', 'laugh'])); once('sip', 4.1, () => { n.f.left--; Talk.say(['him', pick(EAT.after), 'happy', 'laugh']); }); once('burp', 6.2, () => Room.spawn('burp', Room.headOf('him')[0] - 70, Room.headOf('him')[1] - 50, { vy: -20, s: .8, life: 1.5 })); }
    else {
      once('bite', 1.75, () => { n.f.left--; Room.put(hand, `<g transform="scale(.7)">${foodInHand(n.f.id)}</g>`); for (let i = 0; i < 5; i++) Room.spawn('art', x + (n.to === 'him' ? 30 : -30), y + 50, { art: '<circle r="7" fill="#f0c67c"/>', vx: (Math.random() - .5) * 200, vy: -60 - Math.random() * 90, g: 500, s: .6, life: .7 }); });
      once('yum', 3.5, () => { const fav = food.fav === n.to; if (fav || food.zero) Room.hearts(x, y - 30, 7); else Room.hearts(x, y - 30, 3); Room.put(hand, ''); Talk.say([n.to, food.zero ? 'Ahhh. Zero sugar. Perfection' : fav ? pick(['Spicy Chicken McDeluxe! I love you', 'My favourite, from my favourite girl', 'So crispy. So spicy. Like you, gorgeous']) : pick(EAT.eater[n.to]), fav || Math.random() < .3 ? 'love' : 'happy', 'happy']); $('live').textContent = `${nameOf(n.to)} loved the ${food.n.toLowerCase()}`; });
    }
    if (v > (n.no ? 7 : 5.6)) { Room.put(hand, ''); this.now = null; this.idle = performance.now(); this.order(); if (Panel.on === this) this.menu(); else this.lay(); }
  },
  order() { const c = Room.c; if (c.him.el.nextElementSibling !== c.her.el) c.him.el.after(c.her.el); },
  enter() { this.idle = performance.now(); this.lay(); },
  /* left to themselves they carry on taking turns */
  tick(ts) { this.run(); if (this.now || document.querySelector('dialog[open]')) return; const wait = Panel.on === this ? 11000 : 3200; if (ts - this.idle > wait) { const ok = this.tray.map((f, i) => [f, i]).filter(x => x[0].left); this.idle = ts; if (!ok.length) { if (Panel.on !== this) Room.until = 0; return; } this.turn = this.turn === 'him' ? 'her' : 'him'; this.give(pick(ok)[1], this.turn); } },
  end() { this.now = null; this.order(); for (const w of ['him', 'her']) for (const h of ['Lh', 'Rh']) Room.put(Room.c[w].p[h], ''); },
  pose(t) {
    const base = { him: { look: .9, L: [16, -40], R: [18, -46], hr: 3 + wave(t, 1) * 2 }, her: { look: -.9, L: [18, -46], R: [16, -40], hr: -3 + wave(t, 1, 1) * 2, eyes: Math.sin(t * .5) > .6 ? 'happy' : 'open' } }, n = this.now; if (!n) return base;
    const v = (performance.now() - n.t0) / 1000, d = n.from === 'him' ? 1 : -1, A = n.from === 'him' ? 'R' : 'L', B = n.from === 'him' ? 'L' : 'R', reach = v < 1 ? [84, -40] : [105, -5];
    if (n.no) return { him: v < 3.9 ? { look: 1.4, x: 17, hr: 5, R: v < 2.2 ? reach : [96, -20], eyes: v > 2.3 ? 'cry' : 'happy', mouth: v > 2.3 ? 'sad' : 'smile' } : v < 5.6 ? { R: [66, -206], hr: -8, hy: sn(v * 11) * 1.6, eyes: 'shut', mouth: 'kiss' } : { R: [40, -70], eyes: 'happy', mouth: v < 6.6 ? 'big' : 'smile', look: 1 }, her: v < 1.5 ? { ...base.her, eyes: 'meh', mouth: 'flat' } : v < 4.2 ? { look: 1.7, x: 16, hr: 9 + sn(v * 9) * 5, L: [74, -178], R: [16, -40], eyes: 'shut', mouth: 'flat' } : giggling(v, 7) };
    const feeder = { look: 1.5 * d, x: (v < 3.3 ? 17 : 0) * d, hr: 5 * d, [A]: v < 3.3 ? reach : [22, -60], [B]: [16, -40], eyes: v > 1.7 ? 'happy' : 'open', mouth: v < 1.8 ? 'open' : 'smile', blush: .8 };
    const eater = v < 1 ? { ...base[n.to], look: -1.5 * d, mouth: 'smile' } : v < 1.8 ? { look: -1.8 * d, x: -11 * d, hr: -5 * d, eyes: 'shut', mouth: 'big' } : v < 3.5 ? { look: -.8 * d, hy: Math.abs(sn(v * 9)) * 3, hr: sn(v * 4) * 4, eyes: 'happy', mouth: 'chew', blush: .9, L: [20, -60], R: [20, -60] } : { look: -1.2 * d, eyes: FOOD[n.f.id].fav === n.to ? 'love' : 'happy', mouth: 'open', blush: 1, L: [38, -132], R: [38, -132] };
    return n.from === 'him' ? { him: feeder, her: eater } : { her: feeder, him: eater };
  },
};

/* ---------- dressing up ---------- */
const Wear = {
  who: 'her', tab: 'hair', TABS: [['hair', 'Hair'], ['top', 'Tops'], ['bottom', 'Bottoms'], ['shoes', 'Shoes'], ['hat', 'Hats'], ['specs', 'Glasses'], ['ears', 'Earrings'], ['neck', 'Necklaces'], ['back', 'Wings & bags']],
  /* which bit of them to show on the little pictures */
  BOX: { hair: '-100 -170 200 200', top: '-62 -78 124 100', bottom: '-70 -16 140 134', shoes: '-56 58 112 66', hat: '-100 -250 200 190', specs: '-72 -152 144 104', ears: '-6 -128 108 90', neck: '-40 -66 80 60', back: '-128 -112 256 220' },
  build() {
    $('wearTabs').innerHTML = this.TABS.map(([k, n]) => `<button type="button" data-tab="${k}">${n}</button>`).join(''); $('wearTabs').onclick = e => { const b = e.target.closest('[data-tab]'); if (b) { this.tab = b.dataset.tab; this.draw(); $('wearGrid').scrollTop = 0; } };
    $('wearWho').onclick = e => { const b = e.target.closest('[data-v]'); if (b) { this.who = b.dataset.v; this.draw(); } };
    $('wearGrid').onclick = e => { const b = e.target.closest('[data-item],[data-hair]'); if (b) this.set(b.dataset.hair ? { hair: b.dataset.hair } : { [this.tab]: b.dataset.item }); };
    $('wearGrid').oninput = e => { if (e.target.id === 'hairPick') this.set({ hair: e.target.value }, true); if (e.target.id === 'hairRoots') this.set({ roots: e.target.checked }, true); };
    $('wearSets').onclick = e => { const b = e.target.closest('[data-set]'); if (!b) return; const s = b.dataset.set, w = this.who, o = w === 'her' ? 'him' : 'her', any = (k, none) => pick([...Object.keys(Looks.sets[k]), ...(none ? Array(none).fill('') : [])]), blank = { hat: '', neck: '', back: '' };
      this.set(s === 'usual' ? { ...Looks.base[w], hair: Looks.now[w].hair, roots: Looks.now[w].roots } : s === 'bed' ? { ...blank, ...Looks.sleep[w] } : s === 'smart' ? { ...blank, ...Looks.smart[w] } : Looks.style[s] ? this.styled(s) : s === 'match' ? (({ hair, roots, specs, ears, ...x }) => x)(Looks.now[o]) : { top: any('top'), bottom: any('bottom'), shoes: any('shoes'), hat: any('hat', 5), specs: any('specs', 5), ears: any('ears', 2), neck: any('neck', 3), back: any('back', 6), hair: pick(HAIRS)[0] }); };
    $('wear').addEventListener('close', () => { cancelAnimationFrame(this.raf); $('wearShow').innerHTML = ''; this.save(); });
  },
  open(tab) { if (Panel.on) Panel.close(true); if (tab) this.tab = tab; this.was = JSON.parse(JSON.stringify(Looks.now)); $('wearWho').innerHTML = [['her', nameOf('her')], ['him', nameOf('him')]].map(x => `<button type="button" data-v="${x[0]}">${esc(x[1])}</button>`).join(''); $('wear').showModal(); this.draw(); },
  set(p, live) { const w = this.who; Looks.now[w] = Looks.clean(w, { ...Looks.now[w], ...p }); this.spin = performance.now(); if (live) { this.stage(); $('wearGrid').querySelectorAll('[data-hair]').forEach(b => b.setAttribute('aria-pressed', b.dataset.hair === Looks.now[w].hair)); } else { const g = $('wearGrid'), y = g.scrollTop; this.draw(); g.scrollTop = y; } },
  mini(look, box) { if (this.tab === 'back' && look.back) return `<svg viewBox="${box}" aria-hidden="true">${BACKS[look.back].d()}</svg>`; return `<svg viewBox="${box}" aria-hidden="true">${charArt(this.who, look).replace(/ id="h(er|im)"/, '').replace(/role="button" tabindex="0" aria-label="[^"]*"/, '')}</svg>`; },
  draw() {
    const w = this.who, l = Looks.now[w], press = (el, on) => el.setAttribute('aria-pressed', on), g = $('wearGrid'); $('wearWho').querySelectorAll('button').forEach(b => press(b, b.dataset.v === w)); $('wearTabs').querySelectorAll('button').forEach(b => press(b, b.dataset.tab === this.tab));
    if (this.tab === 'hair') g.innerHTML = HAIRS.map(([c, n]) => `<button type="button" class="swatch" data-hair="${c}" aria-pressed="${c === l.hair}" style="--c:${c}"><b></b><span>${n}</span></button>`).join('') + `<div class="hairmore"><label for="hairPick">Any colour you like<input type="color" id="hairPick" value="${l.hair}"></label><label class="check" for="hairRoots"><input type="checkbox" id="hairRoots"${l.roots ? ' checked' : ''}>Dark roots</label></div>`;
    else { const set = Looks.sets[this.tab], must = ['top', 'bottom', 'shoes'].includes(this.tab), items = [...(must ? [] : [['', { n: 'Nothing' }]]), ...Object.entries(set)], plain = { ...l, ...(this.tab === 'neck' || this.tab === 'bottom' || this.tab === 'shoes' ? { top: TOPS[l.top].dress ? 'hearttee' : l.top } : {}), ...(this.tab === 'shoes' ? { bottom: 'shorts' } : {}), ...(this.tab === 'neck' ? { top: 'gown' } : {}), ...(this.tab === 'specs' || this.tab === 'ears' ? { hat: '' } : {}) };
      g.innerHTML = items.map(([k, i]) => `<button type="button" class="item3" data-item="${k}" aria-pressed="${k === l[this.tab]}">${this.mini({ ...plain, [this.tab]: k }, this.BOX[this.tab])}<span>${i.n}</span></button>`).join(''); }
    g.querySelectorAll('svg .chibi').forEach(el => { const c = this.rig(el); Room.draw(c, { ...REST, L1: 14, L2: -8, R1: 14, R2: -8 }, {}, 1, w); c.p.root.setAttribute('transform', ''); });
    this.stage();
  },
  /* each tap on a style moves on to the next outfit */
  styled(s) { const all = Looks.style[s], k = s + this.who; this.nth = this.nth || {}; this.nth[k] = (this.nth[k] ?? -1) + 1; return { hat: '', neck: '', back: '', ...all[this.nth[k] % all.length] }; },
  rig(el) { const p = {}; el.querySelectorAll('[data-p]').forEach(n => { p[n.dataset.p] = n; }); p.gz = [...el.querySelectorAll('.gz')]; return { el, p, cur: { ...REST }, base: [0, 24], sq: 1, lap: '', plain: 1 }; },
  stage() {
    cancelAnimationFrame(this.raf); const w = this.who, svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('viewBox', '-160 -225 320 400'); svg.innerHTML = charArt(w).replace(/ id="h(er|im)"/, '').replace(/role="button" tabindex="0" aria-label="[^"]*"/, ''); $('wearShow').replaceChildren(svg);
    const c = this.rig(svg.querySelector('.chibi'));
    const go = ts => { this.raf = requestAnimationFrame(go); const v = (performance.now() - (this.spin || 0)) / 1000, t = ts / 1000, new1 = v < 1.5 && !calm.matches, pose = new1 ? { eyes: 'happy', mouth: 'open', blush: .8, L: [62 + sn(v * 8) * 16, -110], R: [62 - sn(v * 8) * 16, -110], y: -Math.abs(sn(v * 6)) * 14, rot: sn(v * 6) * 4 } : calm.matches ? {} : { hr: sn(t * 1.3) * 3, L: [14 + sn(t) * 3, -10], R: [14 - sn(t) * 3, -10] }, goal = { ...REST, ...pose, L1: pose.L ? pose.L[0] : 12, L2: pose.L ? pose.L[1] : -10, R1: pose.R ? pose.R[0] : 12, R2: pose.R ? pose.R[1] : -10 }; for (const k in REST) c.cur[k] += (goal[k] - c.cur[k]) * .25; Room.draw(c, c.cur, pose, t, w); };
    go(performance.now());
  },
  save() { const ch = ['her', 'him'].filter(w => !Looks.same(this.was[w], Looks.now[w])); if (!ch.length) return; Looks.keep(); ch.forEach(w => Room.redress(w)); saveSet({ looks: JSON.parse(JSON.stringify(Looks.now)) }); const o = ch.length === 2 || ch[0] === 'her'; setTimeout(() => { if (!Panel.on) Room.say2(o ? ['him', pick(['You look gorgeous', 'Wow. Hi, pretty girl', 'That’s my girl. Look at her!']), 'love', 'shy'] : ['her', pick(['Look at you!', 'Ooh, handsome', 'You’re so silly. I love it']), 'love', 'shy']); }, 900); },
};

/* ---------- getting about ---------- */
const PLACEICON = {
  bedroom: '<path d="M-44 28V-24M-44 12H44V28M44 12V0Q44-8 36-8H-20V12" fill="none" stroke="#150c1c" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-20-8H36Q44-8 44 0V12H-20Z" fill="#8c68cb"/><rect x="-40" y="-8" width="20" height="16" rx="6" fill="#f59cc7"/>',
  living: '<path d="M-34-22H34Q40-22 40-14V10H-40V-14Q-40-22-34-22Z" fill="#37a294" stroke="#150c1c" stroke-width="5"/><path d="M-50-4Q-50-12-42-12Q-34-12-34-4V10H34V-4Q34-12 42-12Q50-12 50-4V26H-50Z" fill="#5fd3c1" stroke="#150c1c" stroke-width="5"/>',
  kitchen: '<path d="M-36-8H36V18Q36 30 24 30H-24Q-36 30-36 18Z" fill="#8c68cb" stroke="#150c1c" stroke-width="5"/><path d="M-36 2h-12M36 2h12" stroke="#150c1c" stroke-width="6" stroke-linecap="round"/><path d="M-32-8Q0-34 32-8Z" fill="#c9b0ec" stroke="#150c1c" stroke-width="5"/><circle cy="-26" r="6" fill="#ffd98a" stroke="#150c1c" stroke-width="4"/>',
  mall: '<path d="M-34-8H34L40 34H-40Z" fill="#ef6da8" stroke="#150c1c" stroke-width="5" stroke-linejoin="round"/><path d="M-16 2V-14Q-16-34 0-34Q16-34 16-14V2" fill="none" stroke="#150c1c" stroke-width="6" stroke-linecap="round"/><path d="M0 26C-18 12-12 2-5 2C-2 2 0 5 0 7C0 5 2 2 5 2C12 2 18 12 0 26Z" fill="#fff"/>',
  mcd: '<rect x="-46" y="-36" width="92" height="72" rx="14" fill="#c42a34" stroke="#150c1c" stroke-width="5"/><path d="M-26 24Q-24-22-13-22Q-2-22 0 14Q2-22 13-22Q24-22 26 24" fill="none" stroke="#ffc72c" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>',
};
function openPlaces() {
  if (document.querySelector('dialog[open]') || Room.moving) return;
  $('placeGrid').innerHTML = PLACEORDER.map(k => [k, PLACES[k]]).map(([k, p]) => `<button type="button" data-go="${k}"${k === Room.place ? ' aria-current="true"' : ''}><svg viewBox="-60 -44 120 88" aria-hidden="true">${PLACEICON[k]}</svg><span><b>${esc(p.n)}</b><small>${k === Room.place ? 'You’re here' : p.about}</small></span></button>`).join(''); $('places').showModal();
}
/* the little buttons under the title change with the place */
function placeBar() {
  const p = Room.place, extra = { kitchen: [['cook', 'Cook together'], ['feed', 'Feed each other']], mcd: [['order', 'Order food'], ['feed', 'Feed each other']], bedroom: [['scroll', 'Doomscroll']], stream: [['stream', 'Join in']], mall: [['feed', 'Get a snack']], living: [['feed', 'Share snacks'], ['scroll', 'Doomscroll']], his: [['stream', 'Watch him stream'], ['ball', 'Basketball'], ['jam', 'Guitar'], ['scroll', 'Doomscroll']], scent: [['scent', 'Try perfumes']], cotton: [['tryon', 'Try outfits on']], dessert: [['order', 'Order dessert'], ['feed', 'Feed each other']] }[p] || [];
  $('placeBar').innerHTML = `<button type="button" class="here" data-bar="go"><svg viewBox="-60 -44 120 88" aria-hidden="true">${PLACEICON[p]}</svg>${esc(PLACES[p].n)}</button><button type="button" data-bar="wear">Dress up</button>` + extra.map(x => `<button type="button" data-bar="${x[0]}">${x[1]}</button>`).join('');
}
function wirePlaces() {
  Panel.build(); Wear.build(); placeBar();
  $('placeBar').onclick = e => { const b = e.target.closest('[data-bar]'); if (b) ({ go: openPlaces, wear: () => Wear.open(), cook: () => Cook.open(), order: () => Order.open(Room.place), feed: () => Feed.open(), stream: () => Stream.open(), scroll: () => Room.play('scroll', null, 60), scent: () => Scent.open(), tryon: () => TryOn.open(), ball: () => Room.play('ball', null, 60), jam: () => Room.play('jam', null, 60) })[b.dataset.bar](); };
  $('placeGrid').onclick = e => { const b = e.target.closest('[data-go]'); if (b) { $('places').close(); Room.go(b.dataset.go); } };
}

/* ---------- activities that belong to the new places ---------- */
Object.assign(SCENES, {
  talk: { name: 'Chatting', spot: 'any', hidden: 1, talk: 1, quiet: 1, pose: t => ({ him: { look: 1.1, hr: 3 }, her: { look: -1.1, hr: -3 } }) },
  soda: { name: 'Zero sugar soda', spot: 'any', talk: ['soda', 'soda2', 'soda3'], quiet: 1, words: MOMENTS.soda.words, pose: () => SCENES.talk.pose(0) },
  cooking: { name: 'Cooking together', spot: 'stove', hidden: 1, panel: 1, quiet: 1, pose: t => Cook.pose(t) },
  order: { name: 'Choosing what to eat', spot: 'counter', hidden: 1, panel: 1, pose: t => Order.pose(t) },
  feed: { name: 'Feeding each other', spot: 'table', panel: 1, quiet: 1, stage: 1, enter: () => { if (Panel.on !== Feed) Feed.tray = Feed.stock().slice(0, 4); Feed.enter(); }, tick: ts => Feed.tick(ts), pose: t => Feed.pose(t) },
  mcd: { name: 'McDonald’s date', spot: 'booth', panel: 1, quiet: 1, stage: 1, words: /\b(mcd'?s?|mc ?donald'?s?|maccas|mcdeluxe|happy meal|nuggets?)\b/gi, enter: () => SCENES.feed.enter(), tick: ts => Feed.tick(ts), pose: t => Feed.pose(t) },
  photo: { name: 'Photo booth', spot: 'photobooth', quiet: 1, words: /\b(photo ?booth|photoshoot|selfies?|polaroids?)\b/gi, cue: [[1.9, 'x', 'flash'], [4.4, 'x', 'flash'], [6.9, 'x', 'flash'], [9.4, 'x', 'flash']], moment: 10, who: () => 'her',
    pose: (t, u = 1) => { const v = u % 10; return v < 2.5 ? { him: { R: [148, 12], L: [20, -20], eyes: 'wink', mouth: 'open', hr: 6 }, her: { L: [148, 12], R: [20, -20], eyes: 'happy', mouth: 'open', hr: -6 } } : v < 5 ? { him: { eyes: 'mad', mouth: 'oh', L: [84, -188], R: [84, -188], hr: -8 }, her: { eyes: 'meh', mouth: 'grr', L: [150, -30], R: [150, -30], hr: 9 } } : v < 7.5 ? { him: { x: 24, look: 2.6, hr: 12, rot: 4, R: [66, -60], eyes: 'shut', mouth: 'kiss', blush: 1 }, her: { x: -22, look: -.4, hr: -8, L: [62, -204], R: [30, -110], eyes: 'happy', mouth: 'smile', blush: 1 } } : { him: giggling(v), her: giggling(v + .4) }; } },
});
Object.assign(SCENES.shop, { spot: 'shops', back: undefined });
Object.assign(SCENES.cook, { spot: 'stove', front: undefined, top: () => at(900, 800, worktop.pot('#ef9fc4', 1)) });
SCENES.eat.words = new RegExp(SCENES.eat.words.source.replace("|mcd'?s?", ''), 'gi');
