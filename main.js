/* Dates, names, activity picker, and start-up. */
const pad2 = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const today = () => iso(new Date());
const parseDay = s => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ''); return m ? new Date(+m[1], m[2] - 1, +m[3]) : null; };
const niceDate = s => { const d = parseDay(s); return d ? d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : ''; };
const dayGap = (a, b) => Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / 864e5);
const nameOf = who => (Store.settings.names && Store.settings.names[who]) || (HOSTED ? (who === 'her' ? 'Her' : 'Him') : who === 'her' ? 'You' : 'Boyfriend');
function toast(msg, ms = 2600) { const t = $('toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), ms); if (t.showPopover) { try { t.hidePopover(); } catch (e) {} try { t.showPopover(); } catch (e) {} } }

/* recent pages that have something to act out, newest first */
function memories() {
  return [...(Store.entries || [])].sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.updated || 0) - (a.updated || 0))
    .flatMap(e => (e.acts || []).filter(a => SCENES[a]).slice(0, 2).map(id => ({ id, source: e.id }))).slice(0, 8);
}

/* ---- dates ---- */
function nextTime(d, yearly) {
  const now = new Date(); if (!yearly) return d;
  let y = now.getFullYear(), n = new Date(y, d.getMonth(), d.getDate()); if (dayGap(now, n) < 0) n = new Date(y + 1, d.getMonth(), d.getDate());
  return n < d ? d : n;
}
function countdown() {
  const a = parseDay(Store.settings.anniv), now = new Date(); $('annivSet').hidden = !!a && !countdown.edit; $('annivShow').hidden = !a || countdown.edit;
  if (!a) return; const n = nextTime(a, true), gap = dayGap(now, n), years = n.getFullYear() - a.getFullYear(), since = dayGap(a, now);
  const s = Math.max(0, Math.floor((n - now) / 1000));
  $('annivHead').textContent = gap === 0 && years > 0 ? `Happy ${years} year${years > 1 ? 's' : ''}!` : years > 0 ? `Until ${years} year${years > 1 ? 's' : ''} together` : 'Until your big day';
  $('clock').innerHTML = gap === 0 ? '<b class="todayis">It’s today</b>' : [[Math.floor(s / 86400), 'days'], [Math.floor(s / 3600) % 24, 'hours'], [Math.floor(s / 60) % 60, 'minutes'], [s % 60, 'seconds']].map(x => `<span><b>${x[0]}</b>${x[1]}</span>`).join('');
  $('since').textContent = since >= 0 ? `${since.toLocaleString()} days together, since ${niceDate(Store.settings.anniv)}` : `Starts ${niceDate(Store.settings.anniv)}`;
}
function renderDates() {
  countdown();
  const list = (Store.settings.dates || []).map(d => ({ ...d, day: parseDay(d.date) })).filter(d => d.day).map(d => ({ ...d, gap: dayGap(new Date(), nextTime(d.day, d.yearly)) })).sort((a, b) => (a.gap < 0) - (b.gap < 0) || a.gap - b.gap);
  $('dateList').innerHTML = list.map(d => `<li><b>${d.gap === 0 ? 'Today' : d.gap < 0 ? 'Past' : d.gap}</b><span>${esc(d.label)}<small>${d.gap > 0 ? (d.gap === 1 ? 'day to go' : 'days to go') + ', ' : ''}${esc(niceDate(iso(nextTime(d.day, d.yearly))))}</small></span><button type="button" data-rm="${esc(d.id)}" aria-label="Remove ${esc(d.label)}">×</button></li>`).join('');
  const m = renderDates.m || (renderDates.m = new Date(new Date().getFullYear(), new Date().getMonth(), 1)), first = (m.getDay() + 6) % 7, n = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
  $('monthName').textContent = m.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
  const wrote = {}; (Store.entries || []).forEach(e => { wrote[e.date] = e.id; });
  const md = s => (s || '').slice(5), special = d => md(Store.settings.anniv) === md(d) && !!Store.settings.anniv || (Store.settings.dates || []).some(x => x.yearly ? md(x.date) === md(d) : x.date === d);
  $('month').innerHTML = 'Mo Tu We Th Fr Sa Su'.split(' ').map(x => `<i>${x}</i>`).join('') + '<i></i>'.repeat(first) + Array.from({ length: n }, (_, i) => { const d = iso(new Date(m.getFullYear(), m.getMonth(), i + 1)), cl = [d === today() ? 'now' : '', special(d) ? 'special' : '', wrote[d] ? 'wrote' : ''].join(' ');
    return wrote[d] ? `<button type="button" class="${cl}" data-open="${esc(wrote[d])}" aria-label="Open the page from ${niceDate(d)}">${i + 1}</button>` : `<span class="${cl}">${i + 1}</span>`; }).join('');
}
function openDates() { renderDates(); $('dates').showModal(); clearInterval(openDates.t); openDates.t = setInterval(countdown, 1000); }
const saveSet = (patch, ok) => Store.saveSettings(patch).then(() => ok && toast(ok), e => toast(Store.explain(e), 5000));

function wire() {
  $('dockBook').onclick = () => Book.open(); $('dockDates').onclick = openDates;
  $('dockWrite').onclick = () => { Book.open(); Book.edit(); $('eText').focus({ preventScroll: true }); };
  $('dockStick').onclick = () => Studio.open();
  $('dockDo').onclick = () => $('doing').showModal();
  $('dockUs').onclick = () => { const n = Store.settings.names || {}; $('herName').value = n.her || ''; $('himName').value = n.him || ''; $('us').showModal(); };
  $('actGrid').innerHTML = Object.entries(SCENES).filter(x => !x[1].roam && !x[1].hidden).map(([k, s]) => `<button type="button" data-act="${k}">${s.name}</button>`).join('');
  $('actGrid').onclick = e => { const b = e.target.closest('[data-act]'); if (b) { $('doing').close(); Room.queue = []; const a = b.dataset.act; if (a === 'cook') Cook.open(); else if (a === 'mcd') Order.open(); else if (a === 'sweets') Order.open('dessert'); else if (a === 'scent') Scent.open(); else if (a === 'stream') Stream.open(); else if (a === 'tryon') TryOn.open(); else if (a === 'feed' && Room.can('feed')) Feed.open(); else Room.play(a, null, 60); } };
  $('capFrom').onclick = () => { if (Room.source) Book.open(Room.source); };
  document.querySelectorAll('dialog .shut').forEach(b => b.onclick = () => b.closest('dialog').close());
  document.querySelectorAll('dialog.card').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));
  $('dates').addEventListener('close', () => clearInterval(openDates.t));
  $('moveAll').checked = calm.force; $('moveAll').onchange = () => { calm.force = $('moveAll').checked; try { localStorage.setItem('room-motion', calm.force ? 'on' : 'auto'); } catch (e) {} calm.apply(); };
  $('usForm').onsubmit = e => { e.preventDefault(); saveSet({ names: { her: $('herName').value.trim(), him: $('himName').value.trim() } }, 'Names saved'); $('us').close(); };
  $('annivForm').onsubmit = e => { e.preventDefault(); if (!parseDay($('annivDate').value)) return toast('Pick a date first'); countdown.edit = false; saveSet({ anniv: $('annivDate').value }, 'Anniversary saved'); };
  $('annivEdit').onclick = () => { countdown.edit = true; $('annivDate').value = Store.settings.anniv || ''; countdown(); $('annivDate').focus(); };
  $('dateForm').onsubmit = e => { e.preventDefault(); const label = $('dLabel').value.trim(), date = $('dDate').value; if (!label || !parseDay(date)) return toast('Add a name and a date'); saveSet({ dates: [...(Store.settings.dates || []), { id: Store.newId(), label, date, yearly: $('dYear').checked }] }, 'Date added'); e.target.reset(); };
  $('dateList').onclick = e => { const b = e.target.closest('[data-rm]'); if (b) saveSet({ dates: Store.settings.dates.filter(d => d.id !== b.dataset.rm) }, 'Date removed'); };
  $('mPrev').onclick = () => { const m = renderDates.m; renderDates.m = new Date(m.getFullYear(), m.getMonth() - 1, 1); renderDates(); };
  $('mNext').onclick = () => { const m = renderDates.m; renderDates.m = new Date(m.getFullYear(), m.getMonth() + 1, 1); renderDates(); };
  $('month').onclick = e => { const b = e.target.closest('[data-open]'); if (b) { $('dates').close(); Book.open(b.dataset.open); } };
}

function start(saved) {
  Room.build(); Book.build(); Studio.build(); wire(); wirePlaces();
  const now = new Date(); $('calM').textContent = now.toLocaleDateString(undefined, { month: 'short' }).toUpperCase(); $('calD').textContent = now.getDate();
  Room.play('movie', null, 14);
  /* the page opens like a little theatre once the crayon version is ready, or after a few seconds regardless */
  const lift = () => { if (lift.up) return; lift.up = 1; $('veil').classList.add('gone'); setTimeout(() => $('veil').remove(), 1700); if (calm.matches) toast('This device asks for less motion. You can switch animations on under Us.', 6000); };
  Room.inked.then(lift, lift); setTimeout(lift, 7000); Room.inked.then(async () => { if (Ink.rest) await Ink.rest(); await Room.warm(); for (const id of ['his', 'stream', 'mall', 'kitchen', 'mcd', 'living', 'dessert', 'cotton', 'scent']) await Room.prep(id, true); }).catch(e => console.warn('getting ready', e));
  let greeted = false;
  Store.on(what => {
    if (what === 'entries' || what === 'note') { Book.list(); if (Room.scene) Room.caption(); }
    if (what === 'stickers') Book.ownTray();
    if (what === 'settings') { placeBar(); dressShelf(); if (Store.settings.looks && !$('wear').open) for (const w of ['her', 'him']) { const l = Looks.clean(w, Store.settings.looks[w]); if (!Looks.same(l, Looks.now[w])) { Looks.now[w] = l; Looks.keep(); Room.redress(w); } }
      for (const w of ['her', 'him']) $(w).setAttribute('aria-label', nameOf(w)); const n = Store.settings.names || {}; $('roomName').textContent = n.her && n.him ? `${n.her} & ${n.him}` : 'Our little room'; }
    if (what !== 'note' && $('dates').open) renderDates();
    const a = parseDay(Store.settings.anniv);
    if (a && dayGap(new Date(), nextTime(a, true)) === 0 && !start.party) { start.party = greeted = true; Room.play('party', null, 40); toast('Happy anniversary, you two!', 5000); }
    if (what === 'entries' && !greeted && Store.entries) { greeted = true; const m = memories()[0]; if (m && !$('book').open && !Panel.on && !Room.moving && Room.can(m.id)) Room.play(m.id, m.source); }
  });
  Store.init();
  const h = window.claude && window.claude.hot;
  if (h && h.snapshot) h.snapshot(() => (Book.ed && !Book.blank(Book.ed.data) ? { page: Book.ed.id, draft: { ...Book.ed.data, items: Book.ed.data.items.filter(i => !i.busy) } } : {}));
  if (saved && saved.draft) { Book.open(); Book.edit(saved.page, saved.draft); }
}
{ const h = window.claude && window.claude.hot; if (h && h.ready) h.ready(start); else start((h && h.data) || {}); }
