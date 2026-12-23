/* A small animated GIF writer. frames: ImageData of one size; delay in hundredths of a second.
   One shared palette of up to 255 colours, the last slot is see-through. */
async function makeGif(frames, delay, clear, tick) {
  const W = frames[0].width, H = frames[0].height, count = new Map(), rest = () => new Promise(r => setTimeout(r));
  for (const f of frames) for (let i = 0, d = f.data; i < d.length; i += 4) if (!clear || d[i + 3] > 127) { const k = (d[i] >> 3) << 10 | (d[i + 1] >> 3) << 5 | d[i + 2] >> 3; count.set(k, (count.get(k) || 0) + 1); }
  /* median cut */
  const part = (c, ch) => (c >> [10, 5, 0][ch]) & 31;
  const box = cs => { let best = 0, ch = 0, n = 0; for (let a = 0; a < 3; a++) { let lo = 31, hi = 0; for (const c of cs) { const v = part(c, a); if (v < lo) lo = v; if (v > hi) hi = v; } if (hi - lo > best) { best = hi - lo; ch = a; } } for (const c of cs) n += count.get(c); return { cs, ch, rank: best * Math.sqrt(n) }; };
  let boxes = [box([...count.keys()])];
  while (boxes.length < 255) {
    let at = -1, top = 0; boxes.forEach((b, i) => { if (b.cs.length > 1 && b.rank > top) { top = b.rank; at = i; } }); if (at < 0) break;
    const b = boxes.splice(at, 1)[0], cs = b.cs.sort((x, y) => part(x, b.ch) - part(y, b.ch)), half = cs.reduce((n, c) => n + count.get(c), 0) / 2; let n = 0, cut = 0;
    while (cut < cs.length - 1 && n < half) n += count.get(cs[cut++]); cut = Math.max(1, cut); boxes.push(box(cs.slice(0, cut)), box(cs.slice(cut)));
  }
  const pal = new Uint8Array(768), near = new Uint8Array(32768);
  boxes.forEach((b, i) => { const s = [0, 0, 0]; let n = 0; for (const c of b.cs) { const w = count.get(c); n += w; for (let a = 0; a < 3; a++) s[a] += part(c, a) * w; near[c] = i; } for (let a = 0; a < 3; a++) pal[i * 3 + a] = Math.min(255, Math.round(s[a] / (n || 1) * 8.226)); });

  const out = []; let buf = new Uint8Array(65536), at = 0;
  const put = (...b) => { for (const x of b) { if (at === buf.length) { out.push(buf); buf = new Uint8Array(65536); at = 0; } buf[at++] = x; } };
  put(...[...'GIF89a'].map(c => c.charCodeAt(0)), W & 255, W >> 8, H & 255, H >> 8, 0xF7, 0, 0, ...pal);
  put(0x21, 0xFF, 11, ...[...'NETSCAPE2.0'].map(c => c.charCodeAt(0)), 3, 1, 0, 0, 0);
  const next = new Uint16Array(4096 * 256);
  for (let n = 0; n < frames.length; n++) {
    const d = frames[n].data;
    put(0x21, 0xF9, 4, clear ? 9 : 4, delay & 255, delay >> 8, 255, 0, 0x2C, 0, 0, 0, 0, W & 255, W >> 8, H & 255, H >> 8, 0, 8);
    let bits = 0, held = 0, size = 9, code = 258, cur = -1; const block = new Uint8Array(255); let bl = 0;
    const byte = b => { block[bl++] = b; if (bl === 255) { put(255, ...block); bl = 0; } };
    const emit = c => { held |= c << bits; bits += size; while (bits > 7) { byte(held & 255); held >>= 8; bits -= 8; } };
    next.fill(0); emit(256);
    for (let i = 0; i < d.length; i += 4) {
      const px = clear && d[i + 3] < 128 ? 255 : near[(d[i] >> 3) << 10 | (d[i + 1] >> 3) << 5 | d[i + 2] >> 3];
      if (cur < 0) { cur = px; continue; }
      const k = cur << 8 | px, go = next[k]; if (go) { cur = go; continue; }
      emit(cur);
      if (code < 4096) { if (code === 1 << size) size++; next[k] = code++; } else { emit(256); next.fill(0, 0, code << 8); size = 9; code = 258; }
      cur = px;
    }
    emit(cur); emit(257); if (bits) byte(held & 255); if (bl) put(bl, ...block.subarray(0, bl)); put(0);
    if (tick) tick((n + 1) / frames.length); await rest();
  }
  put(0x3B); out.push(buf.subarray(0, at)); return new Blob(out, { type: 'image/gif' });
}
