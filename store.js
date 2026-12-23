/* Where pages, photos and dates are kept.
   On claude.ai: the page's shared database plus uploaded assets, so both people see the same diary.
   Opened as a plain file: this browser's IndexedDB. */
const HOSTED = !(window.claude && window.claude.use);
const Store = {
  mode: null, entries: null, stickers: [], settings: {}, note: '', _subs: [],
  on(f) { this._subs.push(f); }, _tell(what) { this._subs.forEach(f => f(what)); },
  newId: () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8),

  async init() {
    if (window.claude && window.claude.use) {
      const [db, assets] = await Promise.all([window.claude.use('db'), window.claude.use('assets')]);
      if (db) return this._cloud(db, assets);
      this.note = 'Shared diary not available here, so pages are saved in this browser only.';
    }
    else this.note = 'Pages are kept on this device only, so nobody else can see them and they don’t show up on your other devices.';
    return this._local();
  },

  /* ---- shared ---- */
  _cloud(db, assets) {
    this.mode = 'cloud'; this._db = db; this._assets = assets;
    const slow = setTimeout(() => { this.note = 'The diary is taking a while to answer. Pages may be out of date.'; this._tell('note'); }, 10000);
    const fail = e => { clearTimeout(slow); this.note = 'Lost touch with the diary. Reload to try again.'; this.entries = this.entries || []; this._tell('note'); console.warn(e.code); };
    const rows = s => s.docs.map(d => ({ ...d.data(), id: d.id }));
    db.collection('entries').onSnapshot(s => {
      if (s.metadata.fromCache && s.empty && !this.entries) return;
      if (!s.metadata.fromCache) { clearTimeout(slow); this.note = ''; }
      this.entries = rows(s); this._tell('entries');
    }, fail);
    db.collection('stickers').onSnapshot(s => { this.stickers = rows(s); this._tell('stickers'); }, fail);
    db.doc('settings/us').onSnapshot(s => { if (s.exists) { this.settings = s.data(); this._tell('settings'); } }, fail);
  },
  async _retry(f) {
    try { return await f(); } catch (e) {
      if (e && e.code === 'unavailable') { await new Promise(r => setTimeout(r, 500 + Math.random() * 700)); return f(); }
      throw e;
    }
  },
  explain(e) {
    const c = e && e.code;
    if (c === 'invalid_argument') return 'Couldn’t save. You may only have view access: ask for Editor access.';
    if (c === 'quota_exceeded') return 'The diary is full. Delete a page or two and try again.';
    if (c === 'photos') return e.message;
    return 'Couldn’t save just now. Your page is still open, so try again in a moment.';
  },

  /* ---- this browser only ---- */
  async _local() {
    this.mode = 'local'; this._blobs = {};
    try {
      this._idb = await new Promise((ok, no) => {
        const r = indexedDB.open('our-little-room', 1);
        r.onupgradeneeded = () => ['entries', 'stickers', 'settings', 'blobs'].forEach(n => r.result.createObjectStore(n));
        r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
      });
      const all = n => new Promise((ok, no) => { const o = {}, c = this._idb.transaction(n).objectStore(n).openCursor(); c.onsuccess = () => { const k = c.result; if (k) { o[k.key] = k.value; k.continue(); } else ok(o); }; c.onerror = () => no(c.error); });
      for (const [k, b] of Object.entries(await all('blobs'))) this._blobs[k] = URL.createObjectURL(b);
      this.stickers = Object.entries(await all('stickers')).map(([id, v]) => ({ ...v, id }));
      this.settings = (await all('settings')).us || {};
      this.entries = Object.entries(await all('entries')).map(([id, v]) => ({ ...v, id }));
    } catch (e) { this.entries = []; this.note = 'This browser won’t let the page keep anything, so pages last until you close it.'; }
    this._tell('settings'); this._tell('stickers'); this._tell('entries'); this._tell('note');
  },
  _put(n, k, v) {
    if (!this._idb) return Promise.resolve();
    return new Promise((ok, no) => { const t = this._idb.transaction(n, 'readwrite'); v === undefined ? t.objectStore(n).delete(k) : t.objectStore(n).put(v, k); t.oncomplete = ok; t.onerror = () => no(t.error); });
  },

  /* ---- same calls for both ---- */
  async saveEntry(id, data) {
    if (this.mode === 'cloud') return this._retry(() => this._db.doc('entries/' + id).set(data));
    await this._put('entries', id, data);
    this.entries = [...this.entries.filter(e => e.id !== id), { ...data, id }]; this._tell('entries');
  },
  async deleteEntry(id) {
    const e = (this.entries || []).find(x => x.id === id);
    const refs = ((e && e.items) || []).filter(i => i.t === 'photo' && i.ref && !this.stickers.some(s => s.ref === i.ref)).map(i => i.ref);
    if (this.mode === 'cloud') {
      await this._retry(() => this._db.doc('entries/' + id).delete());
      if (this._assets) for (const r of refs) this._assets.delete(r).catch(() => {});
      return;
    }
    await this._put('entries', id); for (const r of refs) await this._put('blobs', r);
    this.entries = this.entries.filter(x => x.id !== id); this._tell('entries');
  },
  async saveSettings(patch) {
    if (this.mode === 'cloud') {
      const ref = this._db.doc('settings/us');
      return this._retry(async () => (await ref.get()).exists ? ref.update(patch) : ref.set(patch));
    }
    this.settings = { ...this.settings, ...patch }; await this._put('settings', 'us', this.settings); this._tell('settings');
  },
  async addImage(blob) {
    if (this.mode === 'cloud') {
      if (!this._assets) throw { code: 'photos', message: 'Adding pictures needs Editor access to this page.' };
      return (await this._assets.upload(blob)).id;
    }
    const k = 'b' + this.newId(); await this._put('blobs', k, blob); this._blobs[k] = URL.createObjectURL(blob); return k;
  },
  url(ref) { return this.mode === 'cloud' ? '/_blob/' + encodeURIComponent(ref) : (this._blobs || {})[ref] || ''; },
  async addSticker(s) {
    const id = this.newId();
    if (this.mode === 'cloud') return this._retry(() => this._db.doc('stickers/' + id).set(s));
    await this._put('stickers', id, s); this.stickers = [...this.stickers, { ...s, id }]; this._tell('stickers');
  },
  async deleteSticker(id) {
    if (this.mode === 'cloud') return this._retry(() => this._db.doc('stickers/' + id).delete());
    await this._put('stickers', id); this.stickers = this.stickers.filter(s => s.id !== id); this._tell('stickers');
  },
};
