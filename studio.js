/* The sticker maker: pick who, what, words, outfit and background, and it becomes a looping GIF.
   Studio.make({ who, move, text, ink, fit, back }) returns the finished GIF as a blob. */
const Studio = {
  SIZE: 320, FPS: 10, o: { who: 'both', move: 'hug', text: null, ink: '#d9508f', fit: null, back: 'clear' },
  BACKS: { clear: ['Clear', ''], night: ['Night', '#241733'], pink: ['Pink', '#f9c4dc'], lilac: ['Lilac', '#d5c3f0'], teal: ['Teal', '#9fded3'] },
  INKS: ['#d9508f', '#7d57b8', '#2c8f86', '#3f62b8', '#2d1d2a', '#e0344f'],
  CSS: `.o0,.o1,.o2,.e,.m{display:none}[data-o="0"] .o0,[data-o="1"] .o1,[data-o="2"] .o2{display:inline}${['open', 'happy', 'shut', 'wink', 'love', 'mad', 'meh', 'cry'].map(e => `[data-eyes=${e}] .e.${e}`)},${['smile', 'open', 'big', 'kiss', 'oh', 'chew', 'sad', 'flat', 'grr'].map(m => `[data-mouth=${m}] .m.${m}`)}{display:inline}`,

  build() {
    const chips = (id, list, key) => { $(id).innerHTML = list.map(([v, t]) => `<button type="button" data-v="${v}">${t}</button>`).join(''); $(id).onclick = e => { const b = e.target.closest('[data-v]'); if (b) this.set({ [key]: b.dataset.v }); }; };
    chips('stuFit', [[0, 'What we’re wearing'], [1, 'Pyjamas'], [2, 'Dressed up']], 'fit'); chips('stuBack', Object.entries(this.BACKS).map(([k, v]) => [k, v[0]]), 'back');
    $('stuInk').innerHTML = this.INKS.map((c, i) => `<button type="button" data-v="${c}" style="--c:${c}" aria-label="Word colour ${i + 1}"></button>`).join(''); $('stuInk').onclick = e => { const b = e.target.closest('[data-v]'); if (b) this.set({ ink: b.dataset.v }); };
    $('stuWho').onclick = e => { const b = e.target.closest('[data-v]'); if (!b) return; const who = b.dataset.v, two = who === 'both'; this.set({ who, ...(!two && MOVES[this.o.move].both ? { move: 'love' } : {}) }); };
    $('stuMove').onclick = e => { const b = e.target.closest('[data-v]'); if (!b) return; const v = b.dataset.v, m = MOVES[v]; this.set({ move: v, text: null, fit: null, ...(m.both ? { who: 'both' } : {}) }); };
    $('stuText').oninput = () => { this.o.text = $('stuText').value; this.fresh(); this.stage(); };
    $('stuMake').onclick = () => this.run(); $('stuAgain').onclick = () => { this.fresh(); this.stage(); };
    $('stuSave').onclick = () => this.save(); $('stuKeep').onclick = () => this.keep();
    $('studio').addEventListener('close', () => { cancelAnimationFrame(this.raf); this.job = null; $('stuStage').innerHTML = ''; });
  },
  open() { const n = w => nameOf(w); $('stuWho').innerHTML = [['her', n('her')], ['him', n('him')], ['both', 'Both of you']].map(x => `<button type="button" data-v="${x[0]}">${esc(x[1])}</button>`).join(''); $('studio').showModal(); $('studio').scrollTop = 0; this.set({}); },
  set(p) {
    Object.assign(this.o, p); const f = this.full(this.o);
    $('stuMove').innerHTML = Object.entries(MOVES).map(([k, m]) => `<button type="button" data-v="${k}">${m.name}</button>`).join('');
    for (const [id, v] of [['stuWho', this.o.who], ['stuMove', this.o.move], ['stuInk', f.ink], ['stuFit', f.fit], ['stuBack', f.back]]) $(id).querySelectorAll('[data-v]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === String(v)));
    if (document.activeElement !== $('stuText')) $('stuText').value = f.text; this.fresh(); this.stage();
  },
  fresh() { this.job = null; this.gif = null; $('stuDone').hidden = true; $('stuBar').hidden = true; $('stuMake').hidden = false; $('stuMake').disabled = false; $('stuNote').textContent = ''; },
  full(o) { const m = MOVES[o.move] || MOVES.hi; return { ...o, m, who: m.both ? 'both' : o.who || 'her', text: o.text ?? m.cap, ink: /^#[0-9a-f]{6}$/i.test(o.ink || '') ? o.ink : this.INKS[0], fit: +(o.fit ?? m.fit ?? 0), back: this.BACKS[o.back] ? o.back : 'clear' }; },

  /* ---- the drawing: one svg that can be set to any point of the loop ---- */
  rig(o) {
    const f = this.full(o), m = f.m, two = f.who === 'both', k = two ? .66 : .8, svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 320 320'); svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    const who = two ? ['him', 'her'] : [f.who], place = { him: two ? 104 : 160, her: two ? 216 : 160 }, y = two ? 212 : 206;
    svg.innerHTML = `<rect class="bg" width="320" height="320" fill="${this.BACKS[f.back][1] || 'none'}"/>${f.back === 'night' ? stars(26, 6, 6, 308, 308, '#c9b0ec') : ''}<g class="all">${who.map(w => `<g transform="translate(${place[w]} ${y}) scale(${k / SIZE})">${charArt(w).replace(/ id="h(er|im)"/, '').replace(/role="button" tabindex="0" aria-label="[^"]*"/, '')}</g>`).join('')}<g class="bits"></g></g>`;
    const cs = {};
    who.forEach((w, i) => {
      const el = svg.querySelectorAll('.chibi')[i], p = {}; el.querySelectorAll('[data-p]').forEach(n => { p[n.dataset.p] = n; }); p.gz = [...el.querySelectorAll('.gz')]; el.dataset.o = f.fit; p.shadow.remove();
      const hold = m.hold2 ? m.hold2[w] : m.hold || ['', '']; p.Lh.innerHTML = hold[0]; p.Rh.innerHTML = hold[1];
      cs[w] = { el, p, cur: { ...REST }, base: [0, 0], sq: 1, lap: '', plain: 1 };
    });
    const bits = [], add = (kind, place) => { bits.push({ art: bitArt(kind), place }); };
    for (const [kind, n, x0, y0, x1, y1, s, spin] of m.drift || []) for (let i = 0; i < n; i++) add(kind, q => { const p = (q + i / n) % 1, z = s * Math.min(1, p * 5, (1 - p) * 4); return z > .02 && `translate(${x0 + (x1 - x0) * p + sn((p + i / n) * TAU) * 9} ${y0 + (y1 - y0) * p}) rotate(${spin * p}) scale(${z})`; });
    for (const [kind, a, b, x, py, s] of m.pop || []) add(kind, q => { const p = (q - a) / (b - a); if (p < 0 || p > 1) return ''; const z = s * Math.min(1, p * 5, (1 - p) * 6) * (1 + .12 * Math.max(0, sn(p * 9)) * (p < .35)); return z > .02 && `translate(${x} ${py - p * 8}) scale(${z})`; });
    const layer = svg.querySelector('.bits'); layer.innerHTML = bits.map(b => `<g>${b.art}</g>`).join('');
    const nodes = [...layer.children];
    return { svg, f, frames: Math.max(6, Math.round(m.secs * this.FPS)), at: (q, dt) => {
      const a = q * TAU, pose = two && !m.both ? null : m.pose(a);
      for (const w of who) {
        /* when one move is shared by both, the second one is half a beat behind and mirrored */
        let p = m.both ? pose[w] : m.pose(two && w === 'her' ? (a + TAU / 2) % TAU : a); if (two && !m.both && w === 'her') p = { ...p, L: p.R, R: p.L, hr: -(p.hr || 0), rot: -(p.rot || 0) }; if (two && !m.both && m.hold && w === 'her') p = m.pose(a);
        const c = cs[w], goal = { ...REST, ...p, L1: p.L ? p.L[0] : 12, L2: p.L ? p.L[1] : -10, R1: p.R ? p.R[0] : 12, R2: p.R ? p.R[1] : -10 }, ease = 1 - Math.pow(.0000025, dt);
        for (const key in REST) c.cur[key] += (goal[key] - c.cur[key]) * ease;
        Room.draw(c, c.cur, p, 1, w);
      }
      bits.forEach((b, i) => { const t = b.place(q); nodes[i].style.display = t ? '' : 'none'; if (t) nodes[i].setAttribute('transform', t); });
    } };
  },
  /* live preview: plain lines, cheap enough for any phone */
  stage() {
    cancelAnimationFrame(this.raf); const r = this.rig(this.o), box = $('stuStage'); box.replaceChildren(r.svg);
    const t = document.createElementNS('http://www.w3.org/2000/svg', 'text'); t.setAttribute('x', 160); t.setAttribute('y', 304); t.setAttribute('fill', r.f.ink); t.setAttribute('stroke', '#fff'); t.textContent = r.f.text; r.svg.append(t);
    const w = t.getBBox().width; if (w > 296) t.style.fontSize = 36 * 296 / w + 'px';
    const step = 1000 / 14; let last = 0, n0 = performance.now(); r.at(0, 1);
    const go = ts => { this.raf = requestAnimationFrame(go); if (ts - last < step) return; const dt = Math.min(.2, (ts - last) / 1000); last = ts; r.at(calm.matches ? .2 : ((ts - n0) / 1000 / r.f.m.secs % 1 + 1) % 1, dt); };
    this.raf = requestAnimationFrame(go);
  },

  /* ---- turning it into a GIF ---- */
  async make(o, tick, alive = () => true) {
    const r = this.rig(o), S = this.SIZE, dt = r.f.m.secs / r.frames, host = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); host.append(r.svg); host.setAttribute('class', 'sr'); document.body.append(host);
    try {
      await Promise.race([document.fonts ? document.fonts.load('600 36px Mali', r.f.text || 'a') : 0, new Promise(k => setTimeout(k, 3000))]);
      for (let i = 0; i < r.frames; i++) r.at(i / r.frames, dt); /* one silent lap so the loop joins up */
      const make = () => { const c = document.createElement('canvas'); c.width = c.height = S; return [c, c.getContext('2d', { willReadFrequently: true })]; }, [pic, px] = make(), [mask, mx] = make(), [full, fx] = make(), frames = [], clear = r.f.back === 'clear', ser = new XMLSerializer();
      for (let i = 0; i < r.frames; i++) {
        r.at(i / r.frames, dt); const copy = r.svg.cloneNode(true);
        for (const ch of copy.querySelectorAll('.chibi')) { const face = ch.querySelector('[data-eyes]'); ch.querySelectorAll('.o0,.o1,.o2').forEach(n => { if (!n.classList.contains('o' + r.f.fit)) n.remove(); }); ch.querySelectorAll('.e').forEach(n => { if (!n.classList.contains(face.dataset.eyes)) n.remove(); }); ch.querySelectorAll('.m').forEach(n => { if (!n.classList.contains(face.dataset.mouth)) n.remove(); }); }
        copy.querySelectorAll('[style*="display: none"]').forEach(n => n.remove()); const bg = copy.querySelector('.bg'); bg.remove(); copy.querySelector('.all').setAttribute('filter', 'url(#soft)'); copy.setAttribute('width', S); copy.setAttribute('height', S);
        const src = ser.serializeToString(copy).replace(/(<svg[^>]*>)/, `$1${DEFS}<defs>${this.SOFT}</defs>`), img = new Image();
        await new Promise((ok, no) => { img.onload = ok; img.onerror = () => no(new Error('drawing')); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(src); });
        px.clearRect(0, 0, S, S); px.drawImage(img, 0, 0, S, S); this.words(px, r.f);
        /* a white edge all round, so it reads on light and dark chats */
        mx.globalCompositeOperation = 'source-over'; mx.clearRect(0, 0, S, S); for (let k = 0; k < 16; k++) mx.drawImage(pic, Math.cos(k / 16 * TAU) * 4, sn(k / 16 * TAU) * 4); mx.globalCompositeOperation = 'source-in'; mx.fillStyle = '#fff'; mx.fillRect(0, 0, S, S);
        fx.clearRect(0, 0, S, S); if (!clear) { fx.fillStyle = this.BACKS[r.f.back][1]; fx.fillRect(0, 0, S, S); } fx.drawImage(mask, 0, 0); fx.drawImage(pic, 0, 0);
        frames.push(fx.getImageData(0, 0, S, S)); if (tick) tick((i + 1) / r.frames * .8); await new Promise(k => setTimeout(k)); if (!alive()) return null;
      }
      return await makeGif(frames, Math.round(dt * 100), clear, n => tick && tick(.8 + n * .2));
    } finally { host.remove(); }
  },
  SOFT: `<filter id="soft" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".45" numOctaves="2" seed="11"/><feColorMatrix values="0 0 0 0 .13  0 0 0 0 .07  0 0 0 0 .13  .5 0 0 0 -.27"/><feComposite in2="d" operator="in" result="k"/><feMerge><feMergeNode in="d"/><feMergeNode in="k"/></feMerge></filter>`,
  words(x, f) {
    if (!f.text.trim()) return; const font = n => `600 ${n}px Mali, "Comic Sans MS", sans-serif`; x.font = font(36); const w = x.measureText(f.text).width; if (w > 292) x.font = font(36 * 292 / w);
    x.textAlign = 'center'; x.lineJoin = 'round'; x.lineWidth = 9; x.strokeStyle = '#fff'; x.fillStyle = f.ink; x.strokeText(f.text, 160, 304); x.fillText(f.text, 160, 304);
  },
  async run() {
    const job = this.job = {}, bar = $('stuBar'); $('stuMake').disabled = true; bar.hidden = false; bar.firstElementChild.style.width = 0; $('stuNote').textContent = 'Drawing each frame';
    try {
      const gif = await this.make({ ...this.o }, n => { if (this.job === job) bar.firstElementChild.style.width = n * 100 + '%'; }, () => this.job === job); if (!gif || this.job !== job) return;
      this.gif = gif; cancelAnimationFrame(this.raf); if (this.url) URL.revokeObjectURL(this.url); this.url = URL.createObjectURL(gif);
      const im = new Image(); im.alt = 'Your finished sticker'; im.src = this.url; $('stuStage').replaceChildren(im); bar.hidden = true; $('stuMake').hidden = true; $('stuDone').hidden = false; $('stuNote').textContent = 'All done! Send it in a chat or stick it on a notebook page.';
    } catch (e) { console.warn(e); if (this.job === job) { this.fresh(); $('stuNote').textContent = 'That sticker didn’t work in this browser. Try another one, or open the page in Chrome or Safari.'; } }
  },
  fileName() { const f = this.full(this.o); return `our-sticker-${f.who === 'both' ? 'us' : f.who}-${this.o.move}.gif`; },
  async save() {
    if (!this.gif) return;
    if (HOSTED) {
      /* phones get the share sheet, which can save to photos or send it straight to a chat */
      const f = new File([this.gif], this.fileName(), { type: 'image/gif' });
      if (matchMedia('(pointer:coarse)').matches && navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
      const a = document.createElement('a'); a.href = this.url; a.download = this.fileName(); a.click(); return; }
    try { const d = this.dl || await window.claude.use('downloads'); if (!d) throw {}; await d.save({ filename: this.fileName(), data: this.gif }); toast('Saved'); }
    catch (e) { if (e && e.code === 'declined') return; $('stuNote').textContent = e && e.code === 'rate_limited' ? 'One moment, then press Save again.' : 'Saving isn’t available here. Press and hold the picture (or right-click it) to save it.'; }
  },
  async keep() {
    if (!this.gif) return; const b = $('stuKeep'); b.disabled = true;
    try { const ref = await Store.addImage(this.gif); await Store.addSticker({ ref, ar: 1, at: Date.now() }); toast('Added. Find it under Stickers on any notebook page', 4200); } catch (e) { toast(Store.explain(e), 5000); }
    b.disabled = false;
  },
};
if (window.claude && window.claude.use) window.claude.use('downloads').then(d => { Studio.dl = d; }, () => {});
