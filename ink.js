/* Crayon texture. A live SVG filter would be far too slow on a phone, so each still piece of the
   drawing is run through the filter once, kept as a picture, and moved around from then on.
   If a browser can't do that, the plain drawing simply stays. */
const CRAYON = `<filter id="crayon" x="-8%" y="-8%" width="116%" height="116%" color-interpolation-filters="sRGB">
<feTurbulence type="fractalNoise" baseFrequency=".34" numOctaves="1" seed="4" result="n"/>
<feDisplacementMap in="SourceGraphic" in2="n" scale="3.8" xChannelSelector="R" yChannelSelector="G" result="d"/>
<feTurbulence type="fractalNoise" baseFrequency=".5" numOctaves="2" seed="11" result="g"/>
<feColorMatrix in="g" values="0 0 0 0 .13  0 0 0 0 .07  0 0 0 0 .13  1.05 0 0 0 -.53" result="dk"/>
<feColorMatrix in="g" values="0 0 0 0 1  0 0 0 0 .95  0 0 0 0 .98  0 .8 0 0 -.42" result="lt"/>
<feComposite in="dk" in2="d" operator="in" result="dk2"/><feComposite in="lt" in2="d" operator="in" result="lt2"/>
<feMerge><feMergeNode in="d"/><feMergeNode in="dk2"/><feMergeNode in="lt2"/></feMerge></filter>`;

const Ink = {
  /* anything that moves or toggles by itself is painted separately */
  LIVE: '.live,.hot,.swing,.spin,.mandala,.squish,.bob,.beat,.bulb,.flick,.t,.e,.m,.o0,.o1,.o2,.gz,[data-p],.wingL,.wingR,.tvfly,.tvhop,.plane,.dieroll,.curt,.vec,text,.lampglow,.shoot,.flicker,.shade',
  /* these stay as plain drawings: glows, writing, colour changes */
  VEC: '.vec,text,.lampglow,.shoot,.flicker,.shade,.bulb,filter,defs,clipPath',
  done: new Map(), pics: new Map(), broken: false, scale: 1.4,

  _runs(parent, out) {
    let run = [];
    const flush = () => {
      if (!run.length) return;
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); run[0].before(g); run.forEach(n => g.append(n)); out.push(g); run = [];
    };
    for (const n of [...parent.children]) {
      if (n.matches(this.VEC)) flush();
      else if (n.matches(this.LIVE) || n.querySelector(this.LIVE)) { flush(); this._runs(n, out); }
      else run.push(n);
    }
    flush();
  },
  /* finished pictures are kept on this device, so only the first visit has to wait for the painting */
  _name(s) { let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } return (a >>> 0).toString(36) + (b >>> 0).toString(36) + s.length.toString(36); },
  async recall() {
    this.kept = new Map();
    try {
      const db = await Promise.race([new Promise((ok, no) => { const r = indexedDB.open('our-room-ink', 1); r.onupgradeneeded = () => r.result.createObjectStore('p'); r.onsuccess = () => ok(r.result); r.onerror = no; r.onblocked = no; }), new Promise((_, no) => setTimeout(no, 5000))]);
      const st = db.transaction('p').objectStore('p'), get = m => new Promise((ok, no) => { const r = st[m](); r.onsuccess = () => ok(r.result); r.onerror = no; });
      const [keys, vals] = await Promise.all([get('getAllKeys'), get('getAll')]);
      if (keys.length > 3200) db.transaction('p', 'readwrite').objectStore('p').clear(); else keys.forEach((x, i) => this.kept.set(x, vals[i])); this.db = db;
    } catch (e) {}
  },
  _picture(key, body, b, k, clips) {
    if (this.pics.has(key)) return this.pics.get(key);
    const name = this._name(CRAYON + DEFS + clips + key + [b.x, b.y, b.width, b.height]), old = this.kept && this.kept.get(name);
    if (old) { const u = Promise.resolve(URL.createObjectURL(old)); this.pics.set(key, u); return u; }
    const keep = x => { try { if (this.db) this.db.transaction('p', 'readwrite').objectStore('p').put(x, name); } catch (e) {} };
    const job = new Promise((ok, no) => {
      const img = new Image(), w = Math.ceil(b.width * k), h = Math.ceil(b.height * k);
      img.onload = () => {
        try { const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(img, 0, 0, w, h); const s = atob(c.toDataURL('image/png').split(',')[1]), u8 = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u8[i] = s.charCodeAt(i); c.width = 0; const x = new Blob([u8], { type: 'image/png' }); keep(x); ok(URL.createObjectURL(x)); } catch (e) { no(e); }
      };
      img.onerror = () => no(new Error('picture'));
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${b.x} ${b.y} ${b.width} ${b.height}">${DEFS}<defs>${CRAYON}${clips}</defs><g filter="url(#crayon)">${body}</g></svg>`);
    });
    this.pics.set(key, job); return job;
  },
  /* paints every still piece under root; boost is the extra size it is shown at */
  async tree(root, boost = 1, tick, pace = {}) {
    if (this.broken) return;
    const svg = root.ownerSVGElement || root, runs = []; svg.classList.add('baking'); this._runs(root, runs);
    /* only what this drawing really uses, so the kept picture stays good wherever it is shown */
    const pool = new Map(); svg.querySelectorAll('clipPath,.inkdef').forEach(c => pool.set(c.id, c.outerHTML)); const clipsFor = b => [...pool].filter(([id]) => b.includes(`#${id})`)).map(x => x[1]).join('');
    const jobs = runs.map(g => { const r = g.getBBox(); return { g, big: g.closest('.chibi') ? 1.3 : 1, b: { x: Math.floor(r.x - 9), y: Math.floor(r.y - 9), width: Math.ceil(r.width + 18), height: Math.ceil(r.height + 18) }, body: g.innerHTML, real: r.width + r.height > 0 }; });
    svg.classList.remove('baking'); let n = 0;
    const later = root.id === 'world' ? jobs.filter(j => { const o = j.g.closest('.o0,.o1,.o2'), who = j.g.closest('.chibi'); return who && ((o && !o.classList.contains('o' + who.dataset.o)) || j.g.closest('.e:not(.open,.happy,.shut),.m:not(.smile,.open)')); }) : [];
    for (const j of later) jobs.splice(jobs.indexOf(j), 1); const first = jobs.length || 1;
    if (!this.kept) await this.recall();
    const work = async i => {
      for (let j; jobs.length;) {
        /* getting other places ready in the background: one piece at a time, only while nobody is busy */
        if (pace.slow) { if (i) { await new Promise(r => setTimeout(r, 200)); continue; } await this.quiet(); }
        if (!(j = jobs.shift())) break;
        if (j.real) {
          const area = j.b.width * j.b.height, k = Math.min(this.scale * boost * j.big, area > 9e5 ? 1.25 : 9);
          try {
            const url = await this._picture(j.body + k, j.body, j.b, k, clipsFor(j.body)), im = document.createElementNS('http://www.w3.org/2000/svg', 'image');
            for (const a in j.b) im.setAttribute(a, j.b[a]); im.setAttribute('href', url); im.setAttribute('preserveAspectRatio', 'none');
            const probe = new Image(); probe.src = url; if (probe.decode) await probe.decode().catch(() => {});
            j.g.replaceChildren(im);
          } catch (e) { this.fails = (this.fails || 0) + 1; if (this.fails > 6) this.broken = true; }
        }
        n++; if (tick) { try { tick(n / first); } catch (e) {} }
      }
    };
    await Promise.all([0, 1, 2, 3, 4, 5].map(work));
    if (later.length) this.rest = async () => { for (const j of later) { await this.quiet(); jobs.push(j); await work(0); } };
  },
  /* props come and go as text: the painted version when it exists, the plain one until then */
  html(s) { if (!s) return ''; const d = this.done.get(s); if (typeof d === 'string') return d; this.prep(s); return s; },
  prep(s) {
    if (!s || this.broken) return Promise.resolve(); const d = this.done.get(s); if (d) return Promise.resolve(d);
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = s; $('bench').append(g);
    const p = this.tree(g, 1.1).then(() => { const h = g.innerHTML; g.remove(); this.done.set(s, h); return h; });
    this.done.set(s, p); return p;
  },
  async quiet() { while (document.querySelector('dialog[open]')) await new Promise(r => setTimeout(r, 400)); await new Promise(r => (window.requestIdleCallback ? requestIdleCallback(r, { timeout: 1500 }) : setTimeout(r, 60))); },
  /* paints props ahead of time, only while nobody is busy in a dialog, so taps never have to wait for it */
  async warm(list) {
    for (const s of list) { await this.quiet(); await this.prep(s); }
  },
};
