/* The notebook: a contents list, and pages with writing, photos, stickers and drawing.
   Scrapbook positions are percentages of the page; pen strokes use a 1000 x 1250 grid. */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const PENS = ['#f59cc7', '#d9508f', '#c9b0ec', '#8c68cb', '#6f8fe0', '#5fd3c1', '#ffd98a', '#ffffff', '#150c1c'];
const PAPERS = [['night', 'Night'], ['lilac', 'Lilac'], ['rose', 'Rose'], ['teal', 'Teal']];
const MAX_INK = 170000;

const Book = {
  ed: null, tool: 'move', pen: PENS[0], width: 9, sel: null, live: {}, past: [], future: [],

  build() {
    $('pens').innerHTML = PENS.map((c, i) => `<button type="button" data-pen="${c}" aria-label="Pen colour ${i + 1}" style="--c:${c}"></button>`).join('');
    $('papers').innerHTML = PAPERS.map(p => `<button type="button" class="paper-${p[0]}" data-paper="${p[0]}" aria-label="${p[1]} paper" title="${p[1]}"></button>`).join('');
    $('tray').innerHTML = Object.entries(STICKERS).map(([k, v]) => `<button type="button" data-st="${k}" aria-label="${v[0]} sticker" title="${v[0]}">${stickerSVG(k)}</button>`).join('');
    this.ctx = $('ink').getContext('2d');

    $('bookClose').onclick = () => this.done();
    $('toList').onclick = () => this.leavePage();
    $('newPage').onclick = $('firstPage').onclick = () => this.edit();
    $('search').oninput = () => this.list();
    $('pages').onclick = e => { const b = e.target.closest('[data-id]'); if (b) this.edit(b.dataset.id); };
    for (const id of ['eTitle', 'eText', 'eDate']) $(id).addEventListener('input', () => { const d = this.ed.data; d.title = $('eTitle').value; d.text = $('eText').value; d.date = $('eDate').value || d.date; this.notice(); this.touch(); });
    $('acts').onclick = e => { const b = e.target.closest('[data-play]'); if (b) this.done(b.dataset.play); };
    $('eDone').onclick = () => this.done();
    $('eDelete').onclick = () => { $('sure').hidden = false; $('sureNo').focus(); };
    $('sureNo').onclick = () => { $('sure').hidden = true; };
    $('sureYes').onclick = () => this.remove();

    $('tools').onclick = e => { const b = e.target.closest('[data-tool]'); if (b) this.setTool(b.dataset.tool); };
    $('pens').onclick = e => { const b = e.target.closest('[data-pen]'); if (b) { this.pen = b.dataset.pen; this.setTool('draw'); } };
    $('penSize').oninput = () => { this.width = +$('penSize').value; };
    $('papers').onclick = e => { const b = e.target.closest('[data-paper]'); if (b) { this.mark(); this.ed.data.paper = b.dataset.paper; this.paint(); this.touch(); } };
    $('undo').onclick = () => this.step(this.past, this.future); $('redo').onclick = () => this.step(this.future, this.past);
    $('photoBtn').onclick = () => $('photoFile').click();
    $('photoFile').onchange = e => { this.files(e.target.files, 'photo'); e.target.value = ''; };
    $('ownBtn').onclick = () => $('ownFile').click();
    $('ownFile').onchange = e => { this.files(e.target.files, 'own'); e.target.value = ''; };
    $('stickBtn').onclick = () => { const open = $('stickers').hidden; $('stickers').hidden = !open; $('stickBtn').setAttribute('aria-expanded', open); };
    $('stickers').onclick = e => {
      const x = e.target.closest('[data-del]'); if (x) return Store.deleteSticker(x.dataset.del).catch(er => toast(Store.explain(er)));
      const b = e.target.closest('[data-st]'), o = e.target.closest('[data-own]');
      if (b) this.add({ t: 'st', k: b.dataset.st, w: 26, ar: .72 }); else if (o) this.add({ t: 'photo', plain: 1, ref: o.dataset.own, w: 30, ar: +o.dataset.ar || 1 });
    };
    $('itemBar').onclick = e => { const b = e.target.closest('[data-do]'); if (b) this.adjust(b.dataset.do); };

    addEventListener('paste', e => {
      if (!this.ed || !$('book').open) return;
      const f = [...(e.clipboardData ? e.clipboardData.files : [])].filter(x => x.type.startsWith('image/'));
      if (f.length) { e.preventDefault(); this.files(f, 'photo'); }
    });
    const s = $('scrap');
    s.addEventListener('dragover', e => { e.preventDefault(); s.classList.add('over'); }); s.addEventListener('dragleave', () => s.classList.remove('over'));
    s.addEventListener('drop', e => { e.preventDefault(); s.classList.remove('over'); this.files(e.dataTransfer.files, 'photo'); });
    this.bindItems(); this.bindInk();
    $('book').addEventListener('cancel', e => { e.preventDefault(); this.done(); });
    /* however it gets closed, the page in it is still saved */
    $('book').addEventListener('close', () => { const e = this.ed; if (e) { clearTimeout(this.tm); this.ed = null; this.keep(e); } });
    addEventListener('keydown', e => {
      if (!this.ed || !$('book').open || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
      const z = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z';
      if (z) { e.preventDefault(); e.shiftKey ? this.step(this.future, this.past) : this.step(this.past, this.future); }
      else if (this.sel !== null) {
        const m = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', Delete: 'remove', Backspace: 'remove' }[e.key];
        if (m) { e.preventDefault(); this.adjust(m); }
      }
    });
  },

  /* ---- contents ---- */
  open(id) {
    if (!$('book').open) $('book').showModal();
    if (id) this.edit(id); else { this.show('list'); this.list(); }
  },
  show(v) { $('listView').hidden = v !== 'list'; $('pageView').hidden = v !== 'page'; $('toList').hidden = v !== 'page'; $('bookTitle').textContent = v === 'list' ? 'Our notebook' : 'A page of us'; $('saveState').textContent = ''; },
  list() {
    if ($('listView').hidden) return;
    const all = Store.entries, q = $('search').value.trim().toLowerCase();
    $('loading').hidden = !!all; $('empty').hidden = !all || all.length > 0; $('findBar').hidden = !all || !all.length;
    $('storeNote').textContent = Store.note || ''; if (!all) return;
    const rows = [...all].sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.updated || 0) - (a.updated || 0))
      .filter(e => !q || [e.title, e.text, niceDate(e.date), ...(e.acts || []).map(a => SCENES[a] ? SCENES[a].name : '')].join(' ').toLowerCase().includes(q));
    $('none').hidden = !all.length || rows.length > 0;
    $('pages').innerHTML = rows.map(e => {
      const ph = (e.items || []).find(i => i.t === 'photo' && i.ref), st = (e.items || []).find(i => i.t === 'st'), act = (e.acts || [])[0];
      const icon = { movie: 'popcorn', gaming: 'pad', board: 'die', eat: 'ramen', party: 'cake', snooze: 'moon', hug: 'heart', date: 'orange' }[act];
      return `<li><button type="button" data-id="${esc(e.id)}"><span class="thumb paper-${esc(e.paper || 'night')}">${ph ? `<img alt="" src="${esc(Store.url(ph.ref))}">` : stickerSVG(st ? st.k : icon || 'batheart')}</span><b>${esc(e.title || 'Untitled page')}</b><small>${esc(niceDate(e.date))}${act && SCENES[act] ? ' · ' + SCENES[act].name : ''}</small><span class="bit">${esc((e.text || '').slice(0, 120))}</span></button></li>`;
    }).join('');
  },
  ownTray() {
    $('own').innerHTML = Store.stickers.map(s => `<span><button type="button" data-own="${esc(s.ref)}" data-ar="${+s.ar || 1}" aria-label="Your sticker"><img alt="" src="${esc(Store.url(s.ref))}"></button><button type="button" class="x" data-del="${esc(s.id)}" aria-label="Remove this sticker from your set">×</button></span>`).join('');
  },

  /* ---- a page ---- */
  edit(id, draft) {
    const old = id && (Store.entries || []).find(e => e.id === id);
    const base = { date: today(), title: '', text: '', acts: [], paper: 'night', items: [], strokes: [], created: Date.now() };
    const { id: _drop, ...rest } = old || {};
    this.ed = { id: id || Store.newId(), isNew: !old, data: JSON.parse(JSON.stringify(draft || { ...base, ...rest })), dirty: !!draft };
    this.past = []; this.future = []; this.sel = null; this.live = {};
    const d = this.ed.data; $('eTitle').value = d.title; $('eText').value = d.text; $('eDate').value = d.date;
    $('sure').hidden = true; $('eDelete').hidden = this.ed.isNew; $('stickers').hidden = true; $('stickBtn').setAttribute('aria-expanded', false);
    this.show('page'); this.setTool('move'); this.notice(); this.paint(); this.ownTray(); $('pageView').scrollTop = 0; $('book').scrollTop = 0;
  },
  notice() {
    const d = this.ed.data; d.acts = detectScenes(d.title + ' ' + d.text).slice(0, 5);
    $('acts').innerHTML = d.acts.length ? `<span class="heads">${stickerSVG('him')}${stickerSVG('her')}</span><p>We noticed</p>${d.acts.map(a => `<button type="button" data-play="${a}">${SCENES[a].name}</button>`).join('')}`
      : `<span class="heads">${stickerSVG('him')}${stickerSVG('her')}</span><p>Write about your day, like a movie night, board games or dinner, and we’ll act it out.</p>`;
  },
  blank(d) { return !d.title.trim() && !d.text.trim() && !d.items.length && !d.strokes.length; },
  touch() { const e = this.ed; e.dirty = true; $('saveState').textContent = 'Editing'; clearTimeout(this.tm); this.tm = setTimeout(() => this.flush(e), 1000); },
  async flush(e) {
    if (e.gone) return true;
    if (e.saving) { await e.saving; return e.dirty ? this.flush(e) : true; }
    if (!e.dirty || (e.isNew && this.blank(e.data))) return true;
    e.dirty = false;
    const say = m => { if (this.ed === e) $('saveState').textContent = m; };
    const body = JSON.parse(JSON.stringify({ ...e.data, items: e.data.items.filter(i => !i.busy), updated: Date.now() }));
    say('Saving'); let ok = true;
    e.saving = Store.saveEntry(e.id, body).then(() => { e.isNew = false; if (this.ed === e) $('eDelete').hidden = false; say(e.dirty ? 'Editing' : 'Saved'); }, er => { ok = false; e.dirty = true; say('Not saved'); toast(Store.explain(er), 5000); });
    await e.saving; e.saving = null;
    return ok && e.dirty ? this.flush(e) : ok;
  },
  /* closing never waits for the network: the page goes on saving behind the scenes and comes back if it can't */
  async keep(e) {
    if (await this.flush(e) || e.gone) return;
    if (!$('book').open) { this.open(); this.edit(e.id, e.data); } else if (!this.ed) this.edit(e.id, e.data); else setTimeout(() => this.keep(e), 6000);
  },
  leavePage() {
    const e = this.ed; if (e && e.data.items.some(i => i.busy)) return toast('One second, a photo is still uploading');
    clearTimeout(this.tm); this.ed = null; this.show('list'); this.list(); if (e) this.keep(e);
  },
  done(playId) {
    const e = this.ed; let acts = [];
    if (e) {
      if (e.data.items.some(i => i.busy)) return toast('One second, a photo is still uploading');
      clearTimeout(this.tm); acts = this.blank(e.data) ? [] : e.data.acts;
    }
    this.ed = null; $('book').close(); if (e) this.keep(e);
    if (typeof playId === 'string') acts = [playId, ...acts.filter(a => a !== playId)];
    if (acts.length) { Room.queue = acts.slice(1).map(id => ({ id, source: e.id })); Room.play(acts[0], e.id, 16); }
  },  async remove() {
    const e = this.ed; e.gone = true; clearTimeout(this.tm); if (e.saving) await e.saving;
    try { await Store.deleteEntry(e.id); this.ed = null; this.show('list'); this.list(); toast('Page deleted'); } catch (er) { e.gone = false; toast(Store.explain(er), 5000); }
  },

  /* ---- undo ---- */
  snap() { const d = this.ed.data; return JSON.stringify({ items: d.items, strokes: d.strokes, paper: d.paper }); },
  mark(s) { this.past.push(s || this.snap()); if (this.past.length > 40) this.past.shift(); this.future = []; },
  step(from, to) {
    if (!from.length) return; to.push(this.snap()); const next = JSON.parse(from.pop());
    next.items.forEach(i => { const u = this.live[i.k2]; if (u && u.ref) { i.ref = u.ref; delete i.busy; } });
    Object.assign(this.ed.data, next); this.sel = null; this.paint(); this.touch();
  },

  /* ---- scrapbook ---- */
  setTool(t) {
    this.tool = t; $('scrap').dataset.tool = t; if (t !== 'move') this.sel = null;
    document.querySelectorAll('[data-tool]').forEach(b => b.setAttribute && b.id !== 'scrap' && b.setAttribute('aria-pressed', b.dataset.tool === t));
    document.querySelectorAll('[data-pen]').forEach(b => b.setAttribute('aria-pressed', t === 'draw' && b.dataset.pen === this.pen));
    if (this.ed) this.items();
  },
  paint() {
    const d = this.ed.data; $('scrap').className = 'paper-' + (PAPERS.some(p => p[0] === d.paper) ? d.paper : 'night');
    document.querySelectorAll('[data-paper]').forEach(b => b.setAttribute('aria-pressed', b.dataset.paper === d.paper));
    this.items(); this.ink();
  },
  src(i) { const u = this.live[i.k2]; return u ? u.url : Store.url(i.ref || ''); },
  items() {
    const d = this.ed.data;
    $('items').innerHTML = d.items.map((i, n) => `<div class="item ${i.t === 'photo' ? (i.plain ? 'plain' : 'photo') : 'st'}${n === this.sel ? ' sel' : ''}${i.busy ? ' busy' : ''}" data-n="${n}" style="left:${+i.x}%;top:${+i.y}%;width:${+i.w}%;transform:translate(-50%,-50%) rotate(${+i.r}deg)">${i.t === 'photo' ? `<img alt="Photo" draggable="false" src="${esc(this.src(i))}" style="aspect-ratio:${1 / (+i.ar || 1)}">` : stickerSVG(i.k)}${n === this.sel ? '<i class="grip" aria-hidden="true"></i>' : ''}</div>`).join('');
    $('itemBar').hidden = this.sel === null; $('hint').hidden = d.items.length > 0 || d.strokes.length > 0 || this.tool !== 'move';
    $('undo').disabled = !this.past.length; $('redo').disabled = !this.future.length;
  },
  add(i) {
    this.mark(); const n = this.ed.data.items.length;
    this.ed.data.items.push({ x: 34 + n * 17 % 36, y: 26 + n * 23 % 48, r: Math.round((Math.random() - .5) * 14), ...i });
    this.sel = this.ed.data.items.length - 1; this.setTool('move'); this.touch(); return this.ed.data.items[this.sel];
  },
  adjust(a) {
    const it = this.ed.data.items, i = it[this.sel]; if (!i) return; this.mark();
    if (a === 'remove') { it.splice(this.sel, 1); this.sel = null; }
    else if (a === 'front') { it.push(it.splice(this.sel, 1)[0]); this.sel = it.length - 1; }
    else if (a === 'big') i.w = Math.min(120, i.w * 1.15); else if (a === 'small') i.w = Math.max(7, i.w / 1.15);
    else if (a === 'turn') i.r = (i.r + 12) % 360; else if (a === 'left') i.x -= 1.5; else if (a === 'right') i.x += 1.5; else if (a === 'up') i.y -= 1.5; else if (a === 'down') i.y += 1.5;
    this.items(); this.touch();
  },
  bindItems() {
    const box = $('scrap'); let g = null;
    box.addEventListener('pointerdown', e => {
      if (this.tool !== 'move' || !this.ed) return;
      const el = e.target.closest('.item'); if (!el) { if (this.sel !== null) { this.sel = null; this.items(); } return; }
      const n = +el.dataset.n, i = this.ed.data.items[n], b = box.getBoundingClientRect(), cx = b.left + i.x / 100 * b.width, cy = b.top + i.y / 100 * b.height;
      const grip = e.target.classList.contains('grip'); this.sel = n; this.items();
      g = { id: e.pointerId, i, n, b, grip, sx: e.clientX, sy: e.clientY, x: i.x, y: i.y, w: i.w, r: i.r, cx, cy, d: Math.hypot(e.clientX - cx, e.clientY - cy), a: Math.atan2(e.clientY - cy, e.clientX - cx), before: this.snap(), moved: false };
      box.setPointerCapture(e.pointerId); e.preventDefault(); if (document.activeElement) document.activeElement.blur();
    });
    box.addEventListener('pointermove', e => {
      if (!g || e.pointerId !== g.id) return; const { i } = g;
      if (!g.moved && Math.hypot(e.clientX - g.sx, e.clientY - g.sy) < 3) return; g.moved = true;
      if (g.grip) { i.w = Math.max(7, Math.min(120, g.w * Math.hypot(e.clientX - g.cx, e.clientY - g.cy) / g.d)); i.r = g.r + (Math.atan2(e.clientY - g.cy, e.clientX - g.cx) - g.a) * 57.2958; }
      else { i.x = Math.max(0, Math.min(100, g.x + (e.clientX - g.sx) / g.b.width * 100)); i.y = Math.max(0, Math.min(100, g.y + (e.clientY - g.sy) / g.b.height * 100)); }
      for (const k of ['x', 'y', 'w', 'r']) i[k] = Math.round(i[k] * 10) / 10;
      const el = $('items').children[g.n]; el.style.left = i.x + '%'; el.style.top = i.y + '%'; el.style.width = i.w + '%'; el.style.transform = `translate(-50%,-50%) rotate(${i.r}deg)`;
    });
    const end = () => { if (g && g.moved) { this.mark(g.before); this.items(); this.touch(); } g = null; };
    box.addEventListener('pointerup', end); box.addEventListener('pointercancel', end);
  },

  /* ---- pictures ---- */
  async shrink(file) {
    const bmp = await createImageBitmap(file), k = Math.min(1, 1500 / Math.max(bmp.width, bmp.height)), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(bmp.width * k)); c.height = Math.max(1, Math.round(bmp.height * k)); c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    const clear = /png|webp|gif|svg/.test(file.type);
    const blob = await new Promise(r => c.toBlob(r, clear ? 'image/png' : 'image/jpeg', .85)); return { blob, ar: c.height / c.width };
  },
  async files(list, kind) {
    for (const f of [...list].slice(0, 8)) {
      if (!f.type.startsWith('image/') && f.type) { toast('That file isn’t a picture'); continue; }
      let pic; try { pic = await this.shrink(f); } catch (e) { toast('This browser can’t open that picture. Try a JPG or PNG.', 5000); continue; }
      const e = this.ed; if (!e) return;
      if (kind === 'own') {
        try { const ref = await Store.addImage(pic.blob); await Store.addSticker({ ref, ar: pic.ar, at: Date.now() }); toast('Added to your stickers'); } catch (er) { toast(Store.explain(er), 5000); } continue;
      }
      const k2 = Store.newId(); this.live[k2] = { url: URL.createObjectURL(pic.blob) };
      this.add({ t: 'photo', k2, busy: 1, w: pic.ar > 1.15 ? 42 : 54, ar: pic.ar });
      const mine = () => e.data.items.find(i => i.k2 === k2);
      try { const ref = await Store.addImage(pic.blob); if (this.live[k2]) this.live[k2].ref = ref; const i = mine(); if (i) { i.ref = ref; delete i.busy; } }
      catch (er) { e.data.items = e.data.items.filter(i => i.k2 !== k2); if (this.ed === e) this.sel = null; toast(Store.explain(er), 5000); }
      if (this.ed === e) { this.items(); this.touch(); } else { e.dirty = true; this.flush(e); }
    }
  },

  /* ---- drawing ---- */
  line(s) {
    const x = this.ctx, p = s.p.split(' ').map(a => a.split(',').map(Number)); if (!p.length) return;
    x.save(); x.globalCompositeOperation = s.e ? 'destination-out' : 'source-over'; x.strokeStyle = s.c; x.lineWidth = s.w; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.moveTo(p[0][0], p[0][1]);
    if (p.length === 1) x.lineTo(p[0][0] + .1, p[0][1]);
    for (let i = 1; i < p.length; i++) { const m = p[i + 1] ? [(p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2] : p[i]; x.quadraticCurveTo(p[i][0], p[i][1], m[0], m[1]); }
    x.stroke(); x.restore();
  },
  ink() { this.ctx.clearRect(0, 0, 1000, 1250); this.ed.data.strokes.forEach(s => this.line(s)); },
  bindInk() {
    const c = $('ink'); let s = null, last, id;
    const pt = e => { const b = c.getBoundingClientRect(); return [Math.round((e.clientX - b.left) / b.width * 1000), Math.round((e.clientY - b.top) / b.height * 1250)]; };
    c.addEventListener('pointerdown', e => {
      if (this.tool === 'move' || !this.ed || s) return;
      if (this.ed.data.strokes.reduce((n, k) => n + k.p.length, 0) > MAX_INK) return toast('This page is full of drawing. Start a new page for more.', 4500);
      this.mark(); id = e.pointerId; c.setPointerCapture(id); last = pt(e); s = { c: this.pen, w: this.tool === 'erase' ? this.width * 3 + 14 : this.width, p: last.join(',') }; if (this.tool === 'erase') s.e = 1;
      this.ed.data.strokes.push(s); this.line(s); e.preventDefault();
    });
    c.addEventListener('pointermove', e => { if (!s || e.pointerId !== id) return; const p = pt(e); if (Math.hypot(p[0] - last[0], p[1] - last[1]) < 5) return; const seg = { ...s, p: last.join(',') + ' ' + p.join(',') }; s.p += ' ' + p.join(','); last = p; this.line(seg); });
    const end = () => { if (!s) return; s = null; this.ink(); this.items(); this.touch(); };
    c.addEventListener('pointerup', end); c.addEventListener('pointercancel', end);
  },
};
