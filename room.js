/* The room, wherever that is right now: places, camera, animation loop, tap reactions and room objects. */
const $ = id => document.getElementById(id);
/* follows the device's "less motion" setting unless she switches animations on under Us */
const less = matchMedia('(prefers-reduced-motion: reduce)');
const calm = {
  force: (() => { try { return localStorage.getItem('room-motion') === 'on'; } catch (e) { return false; } })(),
  get matches() { return !this.force && less.matches; },
  apply() { document.body.classList.toggle('motion', !this.matches); },
};
const pick = a => a[Math.floor(Math.random() * a.length)];
const SIZE = 1.25;
const REST = { x: 0, y: 0, rot: 0, hy: 0, hr: 0, look: 0, L1: 12, L2: -10, R1: 12, R2: -10, Ll: 0, Lr: 0, blush: .35 };

const Room = {
  scene: null, source: null, sp: null, going: false, heldAt: -1e9, place: 'bedroom', places: {}, W: 2800, lights: true, queue: [], fx: [], react: {}, taps: { her: 0, him: 0 }, lastTap: {}, camX: 1690, camGoal: null, until: 0, turn: 0,

  /* read from what is really open, so it can never be left switched on by mistake */
  get paused() { return $('book').open || $('studio').open || $('wear').open; },

  build() {
    calm.apply(); less.addEventListener('change', () => calm.apply());
    $('world').innerHTML = DEFS + `<defs>${CRAYON}</defs><g id="place"><g>${PLACES.bedroom.art()}</g></g><rect id="dim" class="vec" width="2800" height="1000" fill="#0b0618"/><circle id="tvglow" class="vec" cx="2082" cy="470" r="420" fill="url(#gPink)"/><g id="back" class="live"></g>` + charArt('him') + charArt('her') + `<g id="front" class="live"></g><g id="placeFront"><g>${foregroundArt()}</g></g><g id="top" class="live"></g>` +
      `<g id="fly" class="hot" data-hot="morsel" role="button" tabindex="0" aria-label="Morsel the moth-bat: get a writing idea">${mascot('class="flap"')}</g><g id="fx" class="live" aria-hidden="true"></g>`;
    this.c = {};
    for (const who of ['him', 'her']) this.c[who] = { ...this.parts($(who)), cur: { ...REST }, base: [0, 0], sq: 1, lap: '' };
    this.world = $('world'); this.view = $('view');
    this.fit(); new ResizeObserver(() => this.fit()).observe(this.view);
    this.bind();
    Ink.scale = Math.max(1, Math.min(matchMedia('(pointer:coarse)').matches ? 1.5 : 2, this.view.clientHeight / 1000 * (devicePixelRatio || 1)));
    this.inked = Ink.tree(this.world, 1, n => { const b = $('veilbar'); if (b) b.style.width = n * 100 + '%'; });
    this.places.bedroom = { back: $('place').firstElementChild, front: $('placeFront').firstElementChild, job: this.inked, pace: {} };
    requestAnimationFrame(ts => this.tick(ts));
  },
  parts(el) { const p = {}; el.querySelectorAll('[data-p]').forEach(n => { p[n.dataset.p] = n; }); p.gz = [...el.querySelectorAll('.gz')]; return { el, p }; },
  /* new clothes or hair: painted out of sight first, then swapped in all at once */
  async redress(who) {
    const job = this.changing = { ...this.changing, [who]: {} }, mine = job[who], g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = charArt(who).replace(` id="${who}"`, ''); $('bench').append(g);
    await Promise.race([Ink.tree(g, 1.3), new Promise(r => setTimeout(r, 6000))]); const el = g.firstElementChild; if (this.changing[who] !== mine) return g.remove();
    const c = this.c[who], old = c.p, n = this.parts(el); el.id = who; el.dataset.o = c.el.dataset.o; el.setAttribute('aria-label', nameOf(who)); n.p.face.dataset.eyes = old.face.dataset.eyes; n.p.face.dataset.mouth = old.face.dataset.mouth;
    c.el.replaceWith(el); g.remove(); Object.assign(c, n); this.stance(c, c.sit); for (const k of ['Lh', 'Rh', 'lap', 'hat']) this.put(c.p[k], old[k]._s || ''); this.puff(...this.headOf(who), 9); this.dress();
  },

  /* ---- places ---- */
  prep(id, slow) {
    const old = this.places[id]; if (old) { if (!slow) old.pace.slow = false; return old.job; }
    const P = PLACES[id], pace = { slow: !!slow }, mk = h => { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = h; $('bench').append(g); return g; }, back = mk(P.art()), front = mk(P.fore()), bar = n => { if (this.moving === id) $('hopBar').style.width = n * 100 + '%'; };
    const job = Ink.tree(back, 1, bar, pace).then(() => Ink.tree(front, 1, null, pace)).then(() => { for (const g of [back, front]) if (g.parentNode === $('bench')) g.remove(); });
    this.places[id] = { back, front, job, pace }; return job;
  },
  can(id, place = this.place) { const s = SCENES[id], only = PLACES[place].only; return !!s && (only ? id === only :s.spot === 'any' || !!PLACES[place].spots[s.spot]); },
  /* curtains close, the place changes, curtains open */
  async go(id, then) {
    const P = PLACES[id]; if (!P || this.moving) return; if (id === this.place) { if (then) then(); return; }
    this.moving = id; if (Panel.on) Panel.close(true); Talk.stop(); const v = $('hop'), wait = ms => new Promise(r => setTimeout(r, ms)); $('hopName').textContent = P.go; $('hopBar').style.width = 0; v.hidden = false; v.getBoundingClientRect(); v.classList.add('shut');
    const job = this.prep(id); await wait(calm.matches ? 60 : 640); await Promise.race([job, wait(12000)]).catch(e => console.warn('place', e));
    try { this.enter(id, then); } finally { this.moving = null; v.classList.remove('shut'); setTimeout(() => { if (!this.moving) v.hidden = true; }, 700); }
  },
  enter(id, then) {
    /* coming back out of a shop, you are standing by its door */
    const P = PLACES[id], p = this.places[id], door = P.doors && P.doors[this.place], inn = door ? door - 85 : P.in; if (this.ac) { clearTimeout(this.acOff); clearTimeout(this.acShow); this.ac = false; document.body.classList.remove('windy'); this.world.querySelectorAll('[data-hot=ac],#gusts').forEach(n => n.classList.remove('on')); }
    this.fx.forEach(f => f.el.remove()); this.fx = []; this.react = {}; this.queue = []; this.nap = 0; this.want = null;
    this.place = id; this.W = P.w; $('place').replaceChildren(p.back); $('placeFront').replaceChildren(p.front); this.world.setAttribute('viewBox', `0 0 ${P.w} 1000`); this.world.setAttribute('aria-label', `${P.n}. Tap the two of you, or things around you.`); $('dim').setAttribute('width', P.w);
    if (P.tv) { $('tvglow').setAttribute('cx', P.tv[0]); $('tvglow').setAttribute('cy', P.tv[1]); }
    ['him', 'her'].forEach((w, i) => { const c = this.c[w]; c.walk = null; c.solo = null; this.stance(c, 0); c.base = [inn + (i ? 170 : 0), 785]; }); this.scene = 'roam'; this.sp = this.spot(door || P.home); this.flyX = inn + 90; this.heldAt = -1e9; if (P.enter) P.enter(); this.fit(); this.look(inn + 90, true); placeBar(); this.shade();
    /* on a call there is nowhere to walk to: you are simply both there */
    if (P.only) { const sp = this.resolve(SCENES[P.only]); for (const w of ['him', 'her']) this.c[w].base = [...sp[w]]; this.flyX = sp.cam; this.look(sp.cam, true); }
    if (then) then(); else if (P.only) this.play(P.only, null, 60, true); else { this.want = door || P.home; this.play('talk', null, 60, true); }
  },
  setTv(mode) { this.world.querySelectorAll('.tvset').forEach(t => { t.dataset.mode = mode; }); $('tvglow').classList.toggle('on', mode !== 'off' && !!PLACES[this.place].tv); },

  /* ---- camera ---- */
  fit() {
    const h = this.view.clientHeight, w = Math.max(h * this.W / 1000, this.view.clientWidth);
    this.world.style.width = w + 'px'; this.world.style.height = h + 'px'; this.k = w / this.W;
    this.look(this.camX, true);
  },
  look(x, now) {
    this.camX = x;
    const goal = Math.max(0, Math.min(x * this.k - this.view.clientWidth / 2, this.world.clientWidth - this.view.clientWidth));
    if (now || calm.matches) { this.view.scrollLeft = goal; this.camGoal = null; } else { if (this.camGoal === null) this.camPos = this.view.scrollLeft; this.camGoal = goal; }
  },

  /* ---- scenes ---- */
  mid() { return (this.c.him.base[0] + this.c.her.base[0]) / 2; },
  /* leave the view alone for a while after she has dragged it herself */
  follow(x) { if (performance.now() - this.heldAt > 12000) this.look(x); },
  /* narrow screens: shift the view just enough that neither of them is cut off */
  both(sp) { const v = this.view.clientWidth / this.k / 2, lo = sp.her[0] + 165 - v, hi = sp.him[0] - 165 + v; return lo > hi ? (sp.him[0] + sp.her[0]) / 2 : Math.max(lo, Math.min(hi, sp.cam)); },
  spot: x => ({ him: [x - 90, 780], her: [x + 90, 780], cam: x, cam0: x }),
  resolve(s) {
    const P = PLACES[this.place], own = P.spots[s.spot]; if (s.spot !== 'any' && own) return { ...own, cam0: (own.him[0] + own.her[0]) / 2 };
    const x = Math.max(P.lo + 90, Math.min(P.hi - 160, this.want ?? (this.scene ? this.mid() : P.home))); this.want = null; return this.spot(x);
  },
  /* the two of them get up, walk over, and start the activity when they arrive */
  play(id, source, secs = 28, auto) {
    if (auto && PLACES[this.place].only) id = PLACES[this.place].only;
    const s = SCENES[id]; if (!s || (this.moving && this.moving !== this.place)) return;
    /* some things only happen in certain places, so go there first */
    if (!this.can(id)) { const to = Object.keys(PLACES).find(p => this.can(id, p)); return auto || !to ? this.play('roam', null, 8, true) : this.go(to, () => this.play(id, source, secs)); }
    if (Panel.on && !s.panel) Panel.close(true); if (Feed.now && this.scene !== id) Feed.end();
    const now = performance.now(), again = this.scene === id && !s.roam, first = !this.scene, sp = again ? this.sp : this.resolve(s);
    this.source = source || null; this.until = now + secs * 1000; if (!auto) this.heldAt = -1e9;
    if (!again) {
      if (!s.panel || id === 'order') this.put($('top'), ''); Talk.stop();
      this.scene = id; this.sp = sp; this.react = {}; this.going = false; this.put($('back'), ''); this.put($('front'), ''); this.setTv('off');
      let longest = 0;
      for (const who of ['him', 'her']) {
        const c = this.c[who]; c.walk = null; c.wait = 0; c.solo = null; for (const k of ['Lh', 'Rh', 'lap', 'hat']) this.put(c.p[k], ''); c.lap = '';
        if (first || calm.matches) continue;
        if (c.sit) { this.stance(c, 0); c.base = [c.base[0], 790]; c.sq = .7; }
        if (!s.roam) longest = Math.max(longest, this.walk(c, sp[who][0], sp.sit ? 790 : sp[who][1], auto ? 330 : 560, auto ? 3000 : 1900));
      }
      this.shade();
      if (longest) { this.going = true; this.until += longest; } else this.arrive();
    }
    this.caption();
  },
  stance(c, sit) { c.sit = sit; c.p.sit.style.display = sit ? '' : 'none'; c.p.stand.style.display = sit ? 'none' : ''; },
  walk(c, x, y, speed, most) {
    const d = Math.abs(x - c.base[0]); if (d < 14) { c.base = [x, y]; return 0; }
    const ms = Math.max(350, Math.min(most, d / speed * 1000)); c.walk = { x0: c.base[0], y0: c.base[1], x1: x, y1: y, t0: performance.now(), ms, dir: x > c.base[0] ? 1 : -1, pace: Math.max(8, Math.min(17, d / ms * 26)) }; return ms;
  },
  arrive() {
    const s = SCENES[this.scene], sp = this.sp; this.going = false; this.began = performance.now(); this.was = 0; if (s.enter) s.enter();
    /* props are drawn for the bedroom, so shift them to wherever this is happening */
    const h = SPOT[s.spot], by = h && this.place !== 'bedroom' ? `translate(${sp.cam0 - (h.him[0] + h.her[0]) / 2} ${sp.him[1] - h.him[1]})` : ''; for (const n of ['back', 'front']) { $(n).setAttribute('transform', by); this.put($(n), s[n] ? s[n]() : ''); }
    if (s.top) this.put($('top'), s.top()); this.setTv(s.tv || 'off');
    ['him', 'her'].forEach((who, i) => {
      const c = this.c[who], hold = (s.hold && s.hold[who]) || ['', '']; c.walk = null;
      if (!s.roam || !c.base[0]) { c.base = [...sp[who]]; this.stance(c, sp.sit); if (sp.sit && !calm.matches) { c.sq = .72; this.puff(sp[who][0], sp[who][1] - 120, 4); } }
      this.put(c.p.Lh, hold[0]); this.put(c.p.Rh, hold[1]); this.put(c.p.hat, s.hats ? hat(s.hats[i]) : (s.wear && s.wear[who]) || '');
    });
    this.dress(); this.follow(s.roam ? sp.cam : this.both(sp));
    if (s.talk) { const k = this.topic || (Array.isArray(s.talk) && pick(s.talk)); this.topic = null; Talk.start(k ? TALKS[k] : Talk.choose(), true); }
  },
  caption() {
    const e = this.source && (Store.entries || []).find(x => x.id === this.source); $('capName').textContent = SCENES[this.scene].name;
    $('capFrom').hidden = !e; $('capFrom').textContent = e ? `From ${e.title ? '“' + e.title + '”' : 'your page'}, ${niceDate(e.date)}` : '';
  },
  /* pottering about between activities */
  roam(c, who, ts) {
    if (c.walk || ts < c.wait || calm.matches) return;
    const { lo, hi } = PLACES[this.place], o = this.c[who === 'him' ? 'her' : 'him'], s = who === 'him' ? -1 : 1;
    if (c.strolled) { c.strolled = false; c.solo = pick(SOLO); c.soloAt = ts; c.wait = ts + 1500 + Math.random() * 2300; return; }
    if (who === 'him' && Math.random() < .45) this.sp.cam = Math.max(lo + 60, Math.min(hi - 180, this.sp.cam + (Math.random() - .5) * 900));
    let x = this.sp.cam + s * (95 + Math.random() * 230); const ox = o.walk ? o.walk.x1 : o.base[0];
    if (s * (x - ox) < 190) x = ox + s * 200;
    this.walk(c, Math.max(lo, Math.min(hi, x)), 762 + Math.random() * 46, 215, 3600); c.strolled = true; c.solo = null;
  },  /* sets a prop, swapping in its crayon version as soon as there is one */
  put(el, s) { el._s = s; el.innerHTML = Ink.html(s); if (s && typeof Ink.done.get(s) !== 'string') Ink.prep(s).then(h => { if (h && el._s === s) el.innerHTML = h; }); },
  warm() {
    const list = [];
    for (const s of Object.values(SCENES)) {
      list.push(s.front && s.front(), s.back && s.back(), s.top && s.top(), ...(s.hats || []).map(hat)); const p = s.pose(1, 1);
      for (const w of ['him', 'her']) list.push(...((s.hold && s.hold[w]) || []), p[w].lap);
    }
    return Ink.warm([...new Set([...list, ...Object.values(STICKERS).map(x => x[1]), ...['burp', 'ha', 'grr', 'talk', 'fizz', 'dust'].map(k => bitArt(k)), ...Object.keys(FOOD).flatMap(k => [FOOD[k].art, foodInHand(k)])].filter(Boolean))]);
  },
  next() {
    if (this.queue.length) { const q = this.queue.shift(); return this.play(q.id, q.source, 14); }
    /* a stroll, a little moment, another stroll, then a proper activity */
    const now = ['roam', 'talk', 'act', 'talk', 'moment', 'roam', 'talk', 'act'][this.turn++ % 8], mem = memories().filter(m => this.can(m.id));
    if (now === 'talk') return this.play('talk', null, 60, true);
    if (!calm.matches && now === 'roam') return this.play('roam', null, 7 + Math.random() * 4, true);
    if (!calm.matches && now === 'moment') { if (!this.bag || !this.bag.length) this.bag = Object.keys(SCENES).filter(k => SCENES[k].moment && SCENES[k].spot === 'any').sort(() => Math.random() - .5); const k = this.bag.pop(); return this.play(k, null, SCENES[k].moment, true); }
    const m = mem.length && (this.memo = (this.memo || 0) + 1) % 3 && mem[this.memo % mem.length];
    if (m) return this.play(m.id, m.source, 24, true);
    const id = pick(PLACES[this.place].idle); this.play(id, null, SCENES[id].moment || (id === 'order' ? 9 : 24), true);
  },
  say2(line) { Talk.start({ lines: [line] }); },
  convo(id) { if (this.scene === 'talk' && Talk.cur) Talk.stop(); this.topic = id; this.scene = this.scene === 'talk' ? 'roam' : this.scene; this.play('talk', null, 60); },
  flash() { const f = $('flash'); f.classList.remove('on'); f.getBoundingClientRect(); if (!calm.matches) f.classList.add('on'); },
  burst(x, y, k = 'spark', n = 8) { for (let i = 0; i < n; i++) this.spawn(k, x + (Math.random() - .5) * 90, y + (Math.random() - .5) * 50, { vx: (Math.random() - .5) * 130, vy: -60 - Math.random() * 90, s: .4 + Math.random() * .4, life: 1.5, spin: 80 }); },
  dress() { const o = (SCENES[this.scene] || {}).outfit ?? 0; ['her', 'him'].forEach(w => this.c[w].el.dataset.o = o); },
  shade() { const d = SCENES[this.scene] ? SCENES[this.scene].dim || 0 : 0; $('dim').style.opacity = Math.min(.66, [.0, .3, .42][d] + (this.lights ? 0 : .36)); document.body.classList.toggle('lightsoff', !this.lights); },

  /* ---- effects ---- */
  headOf(who) { const c = this.c[who]; return [c.base[0] + c.cur.x, c.base[1] + c.cur.y - 120 * SIZE]; },
  spawn(kind, x, y, o = {}) {
    if (calm.matches || this.fx.length > 70) return;
    const art = bitArt(kind, o);
    const el = document.createElementNS('http://www.w3.org/2000/svg', 'g'); el.innerHTML = Ink.html(art); $('fx').append(el);
    this.fx.push({ el, x, y, vx: 0, vy: -50, g: 0, spin: 0, s: .5, life: 2, age: 0, sway: 0, ...o });
  },
  puff(x, y, n = 6) { for (let i = 0; i < n; i++) { const a = i / n * 6.28; this.spawn('spark', x, y, { vx: Math.cos(a) * 130, vy: Math.sin(a) * 130, life: .7, s: .5, spin: 120 }); } },
  hearts(x, y, n = 5) { for (let i = 0; i < n; i++) this.spawn('heart', x + (i - n / 2) * 24, y - 30, { vx: (i - n / 2) * 18, vy: -70 - Math.random() * 50, s: .34 + Math.random() * .3, life: 1.6, sway: 14 }); },
  ambient(kind) {
    const cx = this.mid(), y = this.c.him.base[1], r = Math.random() - .5;
    const o = {
      corn: [cx + r * 40, y - 20, { vx: r * 90, vy: -170, g: 330, life: 1.1, s: .5, spin: 200 }], zzz: [cx + 50 + r * 60, y - 230, { vx: 16, vy: -44, life: 2.6, s: .45 + Math.random() * .3, sway: 16 }],
      note: [cx + r * 480, y - 120, { vy: -60, life: 2.6, s: .8, sway: 22 }], leaf: [cx + r * 700, y - 500, { vx: -34, vy: 95, life: 5.4, s: .7, spin: 50, sway: 30 }],
      steam: [cx + r * 190, y - 10, { vy: -34, life: 2, s: .8 }], confetti: [cx + r * 640, y - 540, { vy: 150, life: 4.2, s: .9, spin: 190, sway: 22 }],
      spark: [cx + r * 340, y - 60 - Math.random() * 280, { vy: -20, life: 1.4, s: .5, spin: 60 }], heart: [cx + r * 180, y - 220, { vy: -60, life: 2.4, s: .45 + Math.random() * .3, sway: 18 }],
    }[kind];
    if (o) this.spawn(kind, ...o);
  },

  /* ---- reactions ---- */
  tapChibi(who) {
    const other = who === 'her' ? 'him' : 'her', now = performance.now(); if (Feed.now) return;
    if (!Panel.on && !PLACES[this.place].only && now - (this.lastTap[other] || -9999) < 1300 && this.scene !== 'hug') { this.lastTap = {}; this.queue = [{ id: this.scene, source: this.source }, ...this.queue]; this.play('hug', null, 8); $('live').textContent = 'You two are hugging'; return; }
    this.lastTap[who] = now;
    const kind = ['blush', 'kiss', 'giggle', who === 'him' ? 'boop' : 'love', 'wave', 'kiss'][this.taps[who]++ % 6];
    this.start(who, kind); if (!Talk.cur && !this.going && Math.random() < .6) this.say2([who, pick(POKES[who]), '']); this.until = Math.max(this.until, now + 6000);
    $('live').textContent = `${nameOf(who)}: ${{ blush: 'blushes', kiss: 'blows a kiss', giggle: 'giggles', boop: 'gets a star on the nose', love: 'has heart eyes', wave: 'waves' }[kind]}`;
  },
  start(who, kind) {
    this.react[who] = { kind, t0: performance.now(), dur: { kiss: 2300, blush: 2600, giggle: 1600, wave: 2000, love: 2400, boop: 2400, shiver: 5200 }[kind] };
    const [x, y] = this.headOf(who);
    if (kind === 'blush' || kind === 'love') this.hearts(x, y - 40);
    if (kind === 'boop') this.puff(x, y, 7);
  },
  reaction(who, p, t) {
    const r = this.react[who]; if (!r) return p;
    const k = (performance.now() - r.t0) / r.dur; if (k >= 1) { delete this.react[who]; return p; }
    const side = who === 'him' ? 'R' : 'L', to = who === 'him' ? 1 : -1, sin = (f) => calm.matches ? 0 : Math.sin(t * f);
    switch (r.kind) {
      case 'blush': return { ...p, L: [60, -206], R: [60, -206], eyes: 'happy', mouth: 'smile', blush: 1, hr: sin(5) * 6, y: (p.y || 0) + 3, look: 0 };
      case 'giggle': return { ...p, y: -Math.abs(sin(11)) * 20, eyes: 'happy', mouth: 'open', blush: .8, hr: sin(11) * 5 };
      case 'wave': return { ...p, [side]: [148 + sin(11) * 18, 12], eyes: 'happy', mouth: 'open', look: 0 };
      case 'love': return { ...p, L: [40, -130], R: [40, -130], eyes: 'love', mouth: 'open', blush: 1, y: -Math.abs(sin(6)) * 8 };
      case 'boop': return { ...p, eyes: k < .3 ? 'wink' : 'happy', mouth: k < .3 ? 'oh' : 'smile', blush: 1, look: 0, star: 1 };
      case 'shiver': {
        if (!calm.matches && Math.random() < .035) { const [x, y] = this.headOf(who); this.spawn(Math.random() < .5 ? 'brr' : 'steam', x + (Math.random() < .5 ? -1 : 1) * 104, y + 20, { vy: -24, life: .8, s: .6 }); }
        const shake = calm.matches ? 0 : Math.sin(t * 58) * (Math.sin(t * 3) > -.75 ? 1 : .2);
        return { ...p, x: (p.x || 0) + to * 14, L: [30, -128], R: [30, -128], eyes: Math.sin(t * 1.7) > .2 ? 'shut' : 'open', mouth: 'chew', blush: 1, look: to, hr: to * 7, raw: [shake * 4.500, shake * 1.300, shake * 2.500] };
      }
      case 'kiss':
        if (k > .42 && !r.sent) {
          r.sent = 1; const o = who === 'her' ? 'him' : 'her', [x, y] = this.headOf(who), [ox, oy] = this.headOf(o);
          this.spawn('heart', x + to * 60, y + 30, { vx: (ox - x - to * 60) / .95, vy: (oy - y - 20) / .95 - 55, g: 110, life: .95, s: .95, c: '#ef4f8f', done: () => { this.hearts(ox, oy - 30); if (!this.react[o]) this.start(o, 'blush'); } });
          if (calm.matches) this.start(o, 'blush');
        }
        return { ...p, look: to, [side]: k < .42 ? [84, -214] : [98, -16], eyes: k < .42 ? 'shut' : 'wink', mouth: k < .6 ? 'kiss' : 'smile', blush: .9 };
    }
    return p;
  },

  /* ---- every frame ---- */
  tick(ts) {
    requestAnimationFrame(x => this.tick(x));
    /* one bad frame must never stop the room: tidy up and carry on */
    try { this.frame(ts); } catch (e) {
      console.error('room', e); this.fx.forEach(f => f.el.remove()); this.fx = []; this.react = {}; this.queue = []; this.going = false;
      if (ts > (this.saved || 0) + 1500) { this.saved = ts; this.scene = null; try { this.play('roam', null, 12, true); } catch (x) { console.error('room', x); } }
    }
  },
  frame(ts) {
    const dt = Math.min(.12, (ts - (this.ts || ts)) / 1000), rest = this.paused; this.ts = ts;
    if (rest !== this.rested) { this.rested = rest; document.body.classList.toggle('resting', rest); }
    if (rest || !this.scene) return;
    if (Panel.on) this.until = Math.max(this.until, ts + 3000); if (SCENES[this.scene].tick && !this.going) SCENES[this.scene].tick(ts);
    if (SCENES[this.scene].talk && !this.going && !Talk.cur) this.until = 0;
    if (ts > this.until && !this.moving) this.next();
    Talk.tick(ts, SCENES[this.scene]);
    const t = calm.matches ? 2.2 : ts / 1000, s = SCENES[this.scene], u = calm.matches ? 2.2 : this.going ? 0 : Math.max(0, (ts - this.began) / 1000), pose = s.pose(t, u), side = s.tv && this.sp && this.sp.side, ease = calm.matches ? 1 : 1 - Math.pow(.0000025, dt);
    if (this.camGoal !== null) { this.camPos += (this.camGoal - this.camPos) * (1 - Math.pow(.02, dt)); this.view.scrollLeft = this.camPos; if (Math.abs(this.camGoal - this.camPos) < .8) this.camGoal = null; }
    for (const who of ['him', 'her']) {
      const c = this.c[who]; if (s.roam) this.roam(c, who, ts);
      let base = s.roam && c.solo ? c.solo((ts - c.soloAt) / 1000, who) : this.going ? { look: who === 'him' ? .6 : -.6 } : pose[who];
      if (side) base = { ...base, look: side * Math.abs(base.look || 0) };
      if (c.walk) {
        const w = c.walk, q = Math.min(1, (performance.now() - w.t0) / w.ms), a = (performance.now() - w.t0) / 1000 * w.pace; c.base = [w.x0 + (w.x1 - w.x0) * q, w.y0 + (w.y1 - w.y0) * q]; base = strut(a, w.dir);
        if (w.pace > 13 && ts > (c.dustAt || 0)) { c.dustAt = ts + 190; this.spawn('dust', c.base[0] - w.dir * 40, c.base[1] + 128, { vx: -w.dir * 60, vy: -18, life: .5, s: .5 }); }
        if (q >= 1) c.walk = null;
      }
      const p = this.reaction(who, Talk.over(who, base, ts), t), g = c.cur;
      const goal = { ...REST, ...p, L1: p.L ? p.L[0] : 12, L2: p.L ? p.L[1] : -10, R1: p.R ? p.R[0] : 12, R2: p.R ? p.R[1] : -10 };
      goal.hy += calm.matches ? 0 : Math.sin(t * 2 + (who === 'her' ? 1 : 0)) * 1.6;
      for (const k in REST) g[k] += (goal[k] - g[k]) * ease;
      c.sq += (1 - c.sq) * ease;
      this.draw(c, g, p, t, who);
    }
    if (this.going) { this.follow(this.mid()); if (!this.c.him.walk && !this.c.her.walk) this.arrive(); }
    else if (s.roam && !calm.matches && ts > (this.camAt || 0)) { this.camAt = ts + 400; this.follow(this.mid()); }
    if (s.cue && !this.going && !calm.matches) { for (const [at, who, kind, o] of s.cue) if (Math.floor((u - at) / s.moment) > Math.floor((this.was - at) / s.moment)) { if (kind === 'flash') { this.flash(); continue; } const w = who === 'x' ? s.who() : who, [x, y] = this.headOf(w), d = o || {}; this.spawn(kind, x + (d.dx || 0) * (w === 'him' ? -1 : 1), y + (d.dy ?? -60), { vy: -36, life: 1.3, s: 1, ...d }); } this.was = u; }
    if (s.fx && !this.going && !calm.matches && ts > (this.fxAt || 0)) { this.ambient(s.fx[0]); this.fxAt = ts + s.fx[1] * 1000; }
    if (this.ac && !calm.matches && ts > (this.acAt || 0)) {
      this.acAt = ts + 150; const cx = this.shivered ? this.mid() : 515, y = this.shivered ? this.c.him.base[1] - 420 : 160;
      this.spawn('snow', cx + (Math.random() - .5) * (this.shivered ? 560 : 170), y, { vx: 30 + Math.random() * 70, vy: 90 + Math.random() * 80, s: .3 + Math.random() * .35, life: 3, spin: 70, sway: 16 });
    }
    if (!calm.matches && ts > (this.glintAt || 3000)) { this.glintAt = ts + 3800; this.glint(); }
    this.fx = this.fx.filter(f => {
      f.age += dt; if (f.age > f.life) { f.el.remove(); f.done && f.done(); return false; }
      f.vy += f.g * dt; f.x += f.vx * dt; f.y += f.vy * dt; const q = f.age / f.life;
      f.el.setAttribute('transform', `translate(${(f.x + Math.sin(f.age * 3) * f.sway).toFixed(1)} ${f.y.toFixed(1)}) rotate(${(f.spin * f.age).toFixed(0)}) scale(${(f.s * Math.min(1, f.age * 7)).toFixed(3)})`);
      f.el.setAttribute('opacity', q > .7 ? ((1 - q) / .3).toFixed(2) : 1); return true;
    });
    const nap = ts < (this.nap || 0), perch = PLACES[this.place].only, mx = nap ? 1003 : perch ? 1178 : this.mid() + Math.sin(t * .31) * 210, goalY = nap ? 622 + Math.sin(t * 1.4) * 3 : perch ? 575 + Math.sin(t * 1.4) * 8 : 250 + Math.sin(t * .9) * 34 + Math.sin(t * .23) * 50, my = this.flyY === undefined ? goalY : this.flyY + (goalY - this.flyY) * (1 - Math.pow(.05, dt));
    if (nap && ts > (this.zAt || 0)) { this.zAt = ts + 900; this.spawn('zzz', 1040, 560, { vx: 14, vy: -46, life: 2.2, s: .4, sway: 12 }); }
    this.flyX = (this.flyX ?? mx) + (mx - (this.flyX ?? mx)) * (calm.matches ? 1 : 1 - Math.pow(.25, dt)); this.flyY = my;
    $('fly').setAttribute('transform', `translate(${this.flyX.toFixed(1)} ${my.toFixed(1)}) rotate(${(Math.cos(t * .31) * 7).toFixed(1)}) scale(.72)`);
  },
  draw(c, g, p, t, who) {
    const n = v => v.toFixed(2), q = c.p, J = p.raw || [0, 0, 0], set = (e, v) => e.setAttribute('transform', v), blinking = (t + (who === 'her' ? 1.7 : 0)) % 3.9 < .13;
    set(q.root, `translate(${n(c.base[0] + g.x + J[0])} ${n(c.base[1] + g.y)}) rotate(${n(g.rot + J[1])}) scale(${n(SIZE * (1.25 - c.sq * .25))} ${n(SIZE * c.sq)})`);
    set(q.shadow, `translate(${n(c.base[0] + g.x)} ${c.base[1] + (c.sit ? 72 : 136)}) scale(${n(1 + g.y / 160)})`);
    for (const [k, a] of [['L1', g.L1], ['R1', -g.R1], ['L2', g.L2], ['R2', -g.R2]]) { const r = `rotate(${n(a)})`; set(q[k], r); set(q[k + 'o'], r); }
    set(q.Lh, `translate(0 40) rotate(${n(-g.L1 - g.L2)})`); set(q.Rh, `translate(0 40) rotate(${n(g.R1 + g.R2)})`);
    const head = `translate(0 ${n(-60 + g.hy)}) rotate(${n(g.hr + J[2])})`; set(q.head, head); set(q.headB, head);
    set(q.face, `translate(${n(g.look * 6)} 0)`); for (const z of q.gz) set(z, `translate(${n(g.look * 4.6)} ${n(Math.sin(t * .7) * .8)})`); q.blush.style.opacity = n(g.blush);
    set(q.Ll, `rotate(${n(g.Ll)})`); set(q.Lr, `rotate(${n(g.Lr)})`);
    const eyes = blinking && (p.eyes || 'open') === 'open' ? 'shut' : p.eyes || 'open', mouth = p.mouth || 'smile';
    if (q.face.dataset.eyes !== eyes) q.face.dataset.eyes = eyes; if (q.face.dataset.mouth !== mouth) q.face.dataset.mouth = mouth;
    if (q.nosestar) q.nosestar.style.display = p.star ? '' : 'none';
    const lap = p.lap || ''; if (c.lap !== lap) { c.lap = lap; if (c.plain) q.lap.innerHTML = lap; else this.put(q.lap, lap); }
  },

  /* ---- touch ---- */
  bind() {
    let down = null, moved = false;
    const v = this.view;
    v.addEventListener('pointerdown', e => { moved = false; down = { x: e.clientX, s: v.scrollLeft, mouse: e.pointerType === 'mouse' }; if (e.pointerType !== 'mouse') this.camGoal = null; });
    addEventListener('pointermove', e => { if (!down) return; const d = e.clientX - down.x; if (Math.abs(d) > 7) { moved = true; this.camGoal = null; } if (moved) { this.heldAt = performance.now(); if (down.mouse) v.scrollLeft = down.s - d; } });
    addEventListener('pointerup', () => { down = null; }); addEventListener('pointercancel', () => { down = null; });
    v.addEventListener('wheel', () => { this.camGoal = null; this.heldAt = performance.now(); }, { passive: true });
    const act = e => { const c = e.target.closest('.chibi'), h = e.target.closest('.hot'); if (c) this.tapChibi(c.id); else if (h) this.touch(h.dataset.hot, h); return c || h; };
    v.addEventListener('click', e => { if (!moved) act(e); });
    v.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { if (act(e)) e.preventDefault(); } });
  },
  /* a quiet twinkle on something tappable that is on screen */
  glint() {
    const l = this.view.scrollLeft / this.k, r = l + this.view.clientWidth / this.k;
    const seen = [...this.world.querySelectorAll('.hot:not(#fly)')].map(h => h.getBBox()).filter(b => b.width < 330 && b.x > l && b.x + b.width < r);
    if (!seen.length) return; const b = pick(seen);
    for (let i = 0; i < 3; i++) this.spawn('spark', b.x + b.width * (.2 + Math.random() * .6), b.y + b.height * (.15 + Math.random() * .5), { vy: -12, s: .3 + Math.random() * .25, life: 1.1, spin: 40 });
  },
  hold(el, ms) { el.classList.add('on'); clearTimeout(el._h); el._h = setTimeout(() => el.classList.remove('on'), ms); },
  aircon(el) {
    clearTimeout(this.acOff); clearTimeout(this.acShow); this.ac = !this.ac; this.shivered = false;
    const show = on => { el.classList.toggle('on', on); $('gusts').classList.toggle('on', on); document.body.classList.toggle('windy', on); };
    show(this.ac); if (!this.ac) { delete this.react.her; delete this.react.him; return toast('Aircon off. Phew'); }
    toast('Aircon on full blast!');
    /* let the cold air be seen first, then follow it over to the two of them */
    this.acShow = setTimeout(() => { if (!this.ac) return; this.shivered = true; this.until = Math.max(this.until, performance.now() + 7000); this.look(this.mid()); this.start('her', 'shiver'); this.start('him', 'shiver'); toast('Brrr! So cold'); }, 1500);
    this.acOff = setTimeout(() => { this.ac = false; show(false); }, 8000);
  },
  jiggle(el, cls, ms) { el.classList.remove(cls); el.getBoundingClientRect(); el.classList.add(cls); clearTimeout(el._j); el._j = setTimeout(() => el.classList.remove(cls), ms); },
  touch(id, el) {
    if (this.moving) return; if (Object.hasOwn(TOUCH, id)) return TOUCH[id](el, this);
    const burst = (...a) => this.burst(...a);
    switch (id) {
      case 'notebook': return Book.open();
      case 'calendar': return openDates();
      case 'lamp': this.lights = !this.lights; this.shade(); return toast(this.lights ? 'Lights on' : 'Lights off, extra cosy');
      case 'globe': document.body.dataset.globe = ((+document.body.dataset.globe || 0) + 1) % 4; burst(868, 330); return toast('Sweet dreams caught');
      case 'tv': return this.play(this.scene === 'movie' ? 'gaming' : 'movie');
      case 'desk': return this.play('gaming');
      case 'cart': return this.play('ready');

      case 'ac': return this.aircon(el);
      case 'bones': this.jiggle($('bones'), 'boogie', 3200); for (let i = 0; i < 4; i++) setTimeout(() => this.spawn('note', 150 + Math.random() * 130, 300, { vy: -70, life: 2, s: .8, sway: 20 }), i * 500); return;
      case 'tapestry': this.jiggle(el, 'whirl', 2600); return burst(1490, 250, 'spark', 10);
      case 'plates': return this.jiggle(el, 'whirl', 1400);
      case 'window': this.jiggle(el, 'wish', 1500); return toast('A shooting star! Make a wish');
      case 'plush': case 'pile': this.jiggle(el, 'boing', 700); return id === 'pile' ? burst(2690, 520, 'heart', 5) : burst(1620, 590, 'heart', 5);
      case 'curtains': {
        const shut = el.classList.toggle('drawn'), first = this.world.querySelector('[data-hot=curtains]');
        $('beam').classList.toggle('off', first.classList.contains('drawn')); return toast(shut ? 'Curtains closed, nice and private' : 'Curtains open, hello moon');
      }

      case 'dress': this.jiggle(el, 'spinny', 1500); return burst(46, 420, 'spark', 9);
      case 'bin': this.spawn('paper', 560, 470, { vx: -345, vy: -330, g: 1010, spin: 420, s: 1.1, life: 1, done: () => { this.jiggle(el, 'boing', 700); toast('Nice shot!'); } }); if (calm.matches) toast('Nice shot!'); return;
      case 'shelf': this.hold(el, 3000); return burst(604, 420, 'heart', 4);
      case 'pc': this.hold(el, 5000); return burst(603, 610, 'spark', 5);
      case 'chair': this.jiggle(el, 'boing', 700); this.nap = performance.now() + 8000; return toast('Morsel is taking a nap');
      case 'cubby': this.jiggle(el, 'boing', 700); return burst(1243, 570, 'heart', 4);
      case 'coffin': this.hold(el, 2600); for (let i = 0; i < 5; i++) this.spawn('bat', 1173, 700, { vx: (i - 2) * 95, vy: -190 - Math.random() * 90, s: .3, life: 2.4, sway: 24 }); return;
      case 'handbag': this.jiggle(el, 'boing', 700); return this.play('date');
      case 'tote': this.jiggle(el, 'boing', 700); return this.play('shop');
      case 'case': this.jiggle(el, 'boing', 700); return this.play('travel');
      case 'poster': this.jiggle(el, 'wiggle', 1500); return burst(1959, 220, 'heart', 7);
      case 'shroom': el.classList.toggle('on'); this.jiggle(el, 'boing', 700); return burst(1912, 520, 'spark', 5);
      case 'cabinet': this.hold(el, 3200); for (let i = 0; i < 12; i++) this.spawn('corn', 2080, 640, { vx: (Math.random() - .5) * 420, vy: -220 - Math.random() * 230, g: 560, s: .5, life: 1.5, spin: 200 }); return toast('Secret snack stash!');
      case 'perfume': return burst(2710, 740, 'heart', 7);
      case 'morsel': this.puff(this.flyX, this.flyY, 9); this.jiggle(el.firstElementChild, 'twirl', 800); return toast(pick(['Morsel asks: what made you two laugh today?', 'Morsel asks: what did you eat together?', 'Morsel wants a photo for the notebook', 'Morsel asks: what was the best bit of this week?', 'Morsel asks: what are you looking forward to?', 'Morsel thinks you should draw each other']), 4200);
    }
  },
};
