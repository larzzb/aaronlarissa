/* What they say to each other. A line is [who, words, mood, the other one's mood].
   {her} and {him} become the names saved under Us, or a pet name when there are none.
   at: only in these places. during: only while doing these activities. hold: things in their hands. */
const TALKS = {
  /* silly */
  silly1: { lines: [['him', 'If I were a worm, would you still love me?', 'tease'], ['her', 'I’d get you a tiny hat', 'happy'], ['him', 'You’re so silly', 'laugh', 'laugh']] },
  silly2: { lines: [['her', 'I named the spider in the corner Kevin', 'happy'], ['him', 'You’re so silly, gorgeous', 'laugh'], ['her', 'Kevin pays more rent than you', 'tease', 'shock']] },
  silly3: { lines: [['him', 'Watch this. I can lick my elbow', 'tease'], ['her', 'That’s your wrist', 'meh'], ['him', 'Close enough', 'laugh'], ['her', 'You’re so silly!', 'laugh']] },
  silly4: { lines: [['her', 'Do fish know they’re wet?', ''], ['him', 'You’re so silly', 'love'], ['her', 'That’s not an answer!', 'cross', 'laugh']] },
  silly5: { lines: [['her', 'You’re so silly', 'happy'], ['him', 'No, YOU’RE so silly', 'tease'], ['her', 'You’re the silliest', 'laugh'], ['him', 'Okay, fair', 'laugh', 'laugh']] },
  silly6: { lines: [['him', 'I had a dream you were a duck', ''], ['her', 'Was I a pretty duck?', 'shy'], ['him', 'The prettiest duck on the pond', 'love', 'shy']] },
  /* squares */
  square1: { lines: [['her', 'Somebody chewed so loudly near me today', 'cross'], ['him', 'What a square', 'meh'], ['her', 'SUCH a square', 'laugh', 'laugh']] },
  square2: { lines: [['him', 'A man told me to walk faster', 'meh'], ['her', 'Square', 'meh'], ['him', 'Four corners and everything', 'laugh', 'laugh']] },
  square3: { lines: [['her', 'Are we squares?', 'shock'], ['him', 'Never. We’re at least triangles', 'tease'], ['her', 'You’re so silly', 'laugh']] },
  square4: { lines: [['him', 'They put pineapple in the bin!', 'shock'], ['her', 'Squares, the lot of them', 'cross', 'laugh']] },
  square: { at: ['mall'], lines: [['her', 'Psst. Look at that square', 'tease'], ['him', 'An actual, literal square', 'shock'], ['her', 'Shhh! They’ll hear you!', 'laugh', 'laugh']] },
  squarewalk: { at: ['mall'], lines: [['him', 'Slow walker, two o’clock', 'meh'], ['her', 'Ugh. Square', 'meh'], ['him', 'Overtaking on the left, pretty girl. Hold on', 'tease', 'laugh']] },
  /* the soda campaign */
  soda: { hold: { him: ['', sodaCan(0)] }, lines: [['him', 'Try it, gorgeous. It’s zero sugar!', 'offer'], ['her', 'No thank you. I hate it', 'no'], ['him', 'Just one tiny sip?', 'offer'], ['her', 'Nope! It tastes like a battery', 'no'], ['him', 'More for me then', 'sip'], ['him', 'Ahhh. You’ll love it one day', 'burp', 'meh']] },
  soda2: { hold: { him: ['', sodaCan(0)] }, lines: [['him', 'Pretty girl. New flavour. Zero sugar', 'offer'], ['her', 'Babe. We’ve talked about this', 'no'], ['him', 'But this one’s different', 'offer'], ['her', 'You said that last time!', 'cross', 'laugh'], ['him', 'Worth a try', 'sip', 'laugh']] },
  soda3: { hold: { him: ['', sodaCan(0)] }, lines: [['him', 'Close your eyes and open your mouth', 'offer'], ['her', 'Is it zero sugar soda?', 'meh'], ['him', '…no', 'tease'], ['her', 'I can hear it fizzing!', 'no', 'laugh'], ['him', 'You’re too clever for me, gorgeous', 'sip', 'laugh']] },
  soda4: { lines: [['him', 'What if I hid zero sugar soda in your tea?', 'tease'], ['her', 'Then I’d hide you in the bin', 'cross'], ['him', 'Understood', 'shock', 'laugh']] },
  /* sweet */
  sweet1: { lines: [['him', 'Hey, gorgeous', 'love'], ['her', 'Hi, babe', 'shy'], ['him', 'That’s all. I just wanted to say it', 'happy', 'love']] },
  sweet2: { lines: [['him', 'How’s my pretty girl?', 'happy'], ['her', 'Better now', 'shy', 'love']] },
  sweet3: { lines: [['her', 'Why are you staring at me?', 'shy'], ['him', 'Because you’re gorgeous', 'love'], ['her', 'Stoppp', 'shy'], ['him', 'No', 'tease', 'laugh']] },
  sweet4: { lines: [['her', 'What’s your favourite thing about today?', 'happy'], ['him', 'You. Then lunch', 'tease'], ['her', 'I’ll take it', 'laugh']] },
  sweet5: { lines: [['him', 'Come here, pretty girl', 'love'], ['her', 'I’m already here', 'tease'], ['him', 'Closer', 'love', 'shy']] },
  sweet6: { lines: [['her', 'I missed you today', 'shy'], ['him', 'I missed you more, gorgeous', 'love'], ['her', 'Impossible', 'tease', 'happy']] },
  sweet7: { lines: [['her', 'Do you like my hair like this?', 'shy'], ['him', 'You look gorgeous. You always look gorgeous', 'love'], ['her', 'You have to say that', 'shy'], ['him', 'I get to say that', 'happy', 'love']] },
  sweet8: { lines: [['him', 'Guess what', ''], ['her', 'What?', 'happy'], ['him', 'I love you', 'love'], ['her', 'I love you too, silly', 'love', 'happy']] },
  sweet9: { lines: [['her', 'Let’s stay like this forever', 'love'], ['him', 'Deal. What about snacks?', 'tease'], ['her', 'Okay, forever with snack breaks', 'laugh', 'laugh']] },
  sweet10: { lines: [['him', 'Have you eaten, pretty girl?', ''], ['her', 'Do crisps count?', 'shy'], ['him', 'No, silly. Let’s get you some food', 'happy', 'happy']] },
  sweet11: { lines: [['her', 'Carry me', 'tease'], ['him', 'Where to, gorgeous?', 'happy'], ['her', 'Just around. For fun', 'laugh', 'laugh']] },
  /* places */
  bed1: { at: ['bedroom'], lines: [['her', 'Five more minutes', 'sleepy'], ['him', 'You said that an hour ago, pretty girl', 'laugh'], ['her', 'Five more hours then', 'sleepy', 'laugh']] },
  bed2: { at: ['bedroom'], lines: [['him', 'Your plushies are looking at me', 'shock'], ['her', 'They’re judging your socks', 'laugh', 'meh']] },
  bed3: { at: ['bedroom'], lines: [['her', 'Morsel ate my hair clip', 'cross'], ['him', 'Morsel is a bat of taste', 'tease', 'laugh']] },
  live1: { at: ['living'], lines: [['him', 'You pick the film, gorgeous', 'happy'], ['her', 'You’ll fall asleep in ten minutes', 'tease'], ['him', 'Eight', 'laugh', 'laugh']] },
  live2: { at: ['living'], lines: [['her', 'Best of three?', 'tease'], ['him', 'You only say that when you lose', 'laugh'], ['her', 'BEST. OF. THREE.', 'cross', 'laugh']] },
  live3: { at: ['living'], lines: [['her', 'The fire’s so cosy', 'happy'], ['him', 'You’re so cosy', 'love', 'shy']] },
  kit1: { at: ['kitchen'], lines: [['her', 'What shall we cook?', 'happy'], ['him', 'Something spicy', 'tease'], ['her', 'You always say spicy!', 'laugh', 'laugh']] },
  kit2: { at: ['kitchen'], lines: [['him', 'Kiss the chef?', 'tease'], ['her', 'You boiled water', 'meh'], ['him', 'And I boiled it with love', 'love', 'laugh']] },
  kit3: { at: ['kitchen'], lines: [['her', 'Who finished the strawberries?', 'cross'], ['him', 'Must have been some square', 'tease'], ['her', 'There’s juice on your chin!', 'laugh', 'shy']] },
  mall1: { at: ['mall'], lines: [['her', 'We’re only looking today', ''], ['him', 'You said that last time', 'tease'], ['her', 'And I looked at everything I bought', 'laugh', 'laugh']] },
  mall2: { at: ['mall'], lines: [['him', 'That would look so good on you, gorgeous', 'love'], ['her', 'That’s a lamp', 'meh'], ['him', 'Everything looks good on you', 'happy', 'laugh']] },
  mall3: { at: ['mall'], lines: [['her', 'Hold my hand so we don’t get lost', 'shy'], ['him', 'I was holding it anyway, pretty girl', 'love', 'shy']] },
  mall4: { at: ['mall'], lines: [['him', 'I can smell fries', 'shock'], ['her', 'We’ve been here four minutes', 'laugh'], ['him', 'It’s calling to me', 'love', 'laugh']] },
  mcd1: { at: ['mcd'], lines: [['him', 'My favourite place in the world', 'love'], ['her', 'I thought I was your favourite', 'tease'], ['him', 'You’re my favourite person IN my favourite place', 'love', 'shy']] },
  mcd2: { at: ['mcd'], lines: [['her', 'Let me guess. Spicy Chicken McDeluxe?', 'tease'], ['him', 'You know me so well, gorgeous', 'love', 'happy']] },
  mcd3: { at: ['mcd'], lines: [['her', 'Did you steal my fries?', 'cross'], ['him', 'Fry tax', 'tease'], ['her', 'You’re so silly', 'laugh', 'laugh']] },
  mcd4: { at: ['mcd'], lines: [['him', 'Dip a fry in the ice cream. Trust me', 'tease'], ['her', '…okay, that’s actually good', 'shock', 'laugh']] },
  /* over the top of whatever they are doing */
  film1: { during: ['movie'], lines: [['her', 'Don’t go in there!', 'shock'], ['him', 'They went in there', 'meh'], ['her', 'What a square', 'laugh', 'laugh']] },
  film2: { during: ['movie'], lines: [['her', 'Who’s that again?', ''], ['him', 'I don’t know, gorgeous. I was looking at you', 'love', 'shy']] },
  film3: { during: ['movie'], lines: [['him', 'Are you crying, pretty girl?', ''], ['her', 'NO. There’s popcorn in my eye', 'cross', 'happy']] },
  game1: { during: ['gaming'], lines: [['her', 'Stop pushing me off!', 'cross'], ['him', 'I was helping!', 'laugh'], ['her', 'You’re so silly', 'laugh', 'laugh']] },
  game2: { during: ['gaming'], lines: [['him', 'I’ll protect you, gorgeous', 'happy'], ['him', '…I died', 'shock', 'laugh']] },
  board1: { during: ['board'], lines: [['him', 'That’s not a real word', 'meh'], ['her', 'It is if you believe in it', 'tease', 'laugh']] },
  board2: { during: ['board'], lines: [['her', 'I win again!', 'laugh'], ['him', 'I let you, pretty girl', 'tease'], ['her', 'You did NOT', 'cross', 'laugh']] },
  read1: { during: ['read'], lines: [['her', 'Are you actually reading?', 'tease'], ['him', 'I’ve been on this page for ten minutes', 'laugh', 'laugh']] },
  draw1: { during: ['draw'], lines: [['him', 'I drew you', 'shy'], ['her', 'Is that a potato?', 'laugh'], ['him', 'A gorgeous potato', 'love', 'laugh']] },
  shop1: { during: ['shop'], lines: [['her', 'Do we need another plushie?', 'shy'], ['him', 'Need is a strong word. Yes', 'happy', 'love']] },
  shop2: { during: ['shop'], lines: [['him', 'How many bags is that?', 'shock'], ['her', 'Don’t count them. Counting’s for squares', 'tease', 'laugh']] },
  cook1: { during: ['cook'], lines: [['him', 'Taste this, gorgeous', 'happy'], ['her', 'Ooh! More salt', 'happy'], ['him', 'Yes, chef', 'love', 'laugh']] },
  dance1: { during: ['dance'], lines: [['her', 'What IS that move?', 'laugh'], ['him', 'The shopping trolley', 'tease'], ['her', 'You’re so silly!', 'laugh', 'laugh']] },
  nap1: { during: ['snooze'], lines: [['him', 'Night night, pretty girl', 'sleepy'], ['her', 'Night, babe', 'sleepy']] },
  nap2: { during: ['snooze'], lines: [['her', 'You were snoring', 'sleepy'], ['him', 'That was Morsel', 'sleepy']] },
};
/* one-liners when they are tapped */
const POKES = { her: ['Hehe, hi!', 'Hey! That tickles', 'You’re so silly', 'What’s up, square?', 'No zero sugar soda, please', 'Yes, babe?'], him: ['Hey, gorgeous', 'Hi, pretty girl', 'You’re so silly', 'Is it McDonald’s time?', 'Fancy a zero sugar soda?', 'Oi, square'] };

/* moods: face goes on top of whatever they are doing, arms only when they are standing about chatting */
const MOODS = {
  '': { face: {} }, happy: { face: { eyes: 'happy' } }, laugh: { face: { eyes: 'happy', mouth: 'big' }, arms: { L: [28, -112], R: [28, -112] }, bounce: 1 }, shy: { face: { eyes: 'happy', blush: 1, hr: 7 }, arms: { L: [56, -198], R: [56, -198] } },
  love: { face: { eyes: 'love', blush: 1 }, arms: { L: [38, -132], R: [38, -132] } }, tease: { face: { eyes: 'wink', hr: 6 } }, cross: { face: { eyes: 'mad', blush: .8 }, arms: { L: [56, -118], R: [56, -118] } }, meh: { face: { eyes: 'meh', mouth: 'flat' } }, shock: { face: { mouth: 'oh', hy: -4 }, arms: { L: [66, -198], R: [20, -20] } }, sleepy: { face: { eyes: 'shut' } },
  offer: { face: { eyes: 'happy', x: 16, hr: 5 }, him: { R: [96, -8], L: [16, -20] } }, no: { face: { eyes: 'meh', mouth: 'flat', x: 16, away: 1 }, her: { L: [72, -170], R: [16, -20] } }, sip: { face: { eyes: 'shut', mouth: 'kiss', hr: -7 }, him: { R: [66, -206] }, mute: 1 }, burp: { face: { eyes: 'happy', mouth: 'open' }, him: { R: [62, -52] } },
};

const Talk = {
  cur: null, bags: {}, next: 9000,
  names(s) { const n = Store.settings.names || {}; return s.replace(/\{her\}/g, n.her || 'gorgeous').replace(/\{him\}/g, n.him || 'babe'); },
  length: s => Math.max(1700, Math.min(4600, 1000 + s.length * 58)),
  /* start a whole conversation, or a single remark */
  start(c, arms) { this.stop(); if (!c) return; this.cur = { c, i: -1, end: 0, arms }; if (c.hold && arms) for (const w in c.hold) { Room.put(Room.c[w].p.Lh, c.hold[w][0]); Room.put(Room.c[w].p.Rh, c.hold[w][1]); this.held = true; } },
  say(line) { if (this.cur && this.cur.c.hold) this.stop(); const arms = this.cur && this.cur.arms; this.cur = { c: { lines: [line] }, i: -1, end: 0, arms: arms || false }; },
  stop() {
    this.cur = null; for (const w of ['her', 'him']) $('say-' + w).classList.remove('on');
    if (this.held) { this.held = false; for (const w of ['her', 'him']) { Room.put(Room.c[w].p.Lh, ''); Room.put(Room.c[w].p.Rh, ''); } }
    this.next = performance.now() + 8000 + Math.random() * 6000;
  },
  /* the next thing to talk about here, without repeating until everything has had a turn */
  choose(scene) {
    const place = Room.place, key = place + (scene || ''), fits = Object.keys(TALKS).filter(k => { const c = TALKS[k]; return scene ? c.during ? c.during.includes(scene) : !c.at && !c.hold : !c.during && (!c.at || c.at.includes(place)); });
    let bag = this.bags[key]; if (!bag || !bag.length) { /* things about this place and activity come up first */
      const rank = k => Math.random() + (TALKS[k].at || TALKS[k].during ? -.45 : 0); bag = this.bags[key] = fits.map(k => [rank(k), k]).sort((a, b) => b[0] - a[0]).map(x => x[1]).filter(k => k !== this.last); }
    return TALKS[this.last = bag.pop()];
  },
  tick(ts, s) {
    const c = this.cur;
    if (!c) { if (ts > this.next && !Room.going && !s.roam && !s.quiet && !Panel.on && !document.querySelector('dialog[open]')) this.start(this.choose(Room.scene)); return; }
    if (Room.going && c.arms) return;
    if (ts > c.end) {
      if (++c.i >= c.c.lines.length) return this.stop();
      const [who, text, mood] = c.c.lines[c.i], o = who === 'her' ? 'him' : 'her', b = $('say-' + who), line = this.names(text); c.who = who; c.t0 = ts; c.end = ts + this.length(line);
      $('say-' + o).classList.remove('on'); b.textContent = line; b.classList.add('on'); /* hug the words, even when they wrap */ b.style.width = ''; const r = document.createRange(); r.selectNodeContents(b); b.style.width = Math.ceil(r.getBoundingClientRect().width) + 30 + 'px'; this.box = [b.offsetWidth, b.offsetHeight];
      if (mood === 'love') Room.spawn('heart', ...(([x, y]) => [x + 60, y - 30])(Room.headOf(who)), { vy: -50, s: .5, life: 1.6, sway: 14 }); if (mood === 'burp') Room.spawn('burp', Room.headOf(who)[0] - 80, Room.headOf(who)[1] - 50, { vy: -20, s: .7, life: 1.5 });
    }
    this.put(c.who);
  },
  /* keeps the bubble above their head and inside the screen */
  put(who) {
    const c = Room.c[who], b = $('say-' + who), v = Room.view, k = Room.k, [w, h] = this.box, head = (c.base[0] + c.cur.x) * k - v.scrollLeft, x = Math.max(8, Math.min(v.clientWidth - w - 8, head - w * (who === 'him' ? .62 : .38)));
    const hat = Looks.now[who].hat ? 26 : 0, y = Math.max(64, v.clientHeight - (1000 - (c.base[1] + c.cur.y - 236 - hat)) * k - h);
    b.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; b.style.setProperty('--tip', Math.max(20, Math.min(w - 20, head - x)).toFixed(0) + 'px');
  },
  over(who, p, ts) {
    const c = this.cur; if (!c || c.i < 0 || !c.c.lines[c.i] || (Room.going && c.arms)) return p;
    const [w, , mood = '', other = ''] = c.c.lines[c.i], me = w === who, m = MOODS[me ? mood : other] || MOODS[''], side = who === 'him' ? 1 : -1, v = (ts - c.t0) / 1000, talking = me && !m.mute && ts < c.t0 + (c.end - c.t0) * .72;
    if (!me && !other && !c.arms) return p;
    const f = { ...m.face }, away = f.away; delete f.away; if (f.x) f.x *= who === 'him' ? 1 : 1; if (f.hr) f.hr *= side;
    const r = { ...p, ...f, look: away ? side * -1.6 : side * 1.2 };
    if (c.arms) { Object.assign(r, m.arms || {}, m[who] || {}); if (!m.arms && !m[who] && me) r[who === 'him' ? 'R' : 'L'] = [48 + Math.sin(v * 5) * 14, -50 + Math.sin(v * 7) * 20]; if (c.c.hold && who === 'him' && !m.him) r.R = [34, -60]; if (m.bounce) r.y = -Math.abs(Math.sin(v * 9)) * 8; }
    if (talking && !calm.matches) r.mouth = Math.sin(v * 15) > 0 ? (f.mouth === 'big' ? 'big' : 'open') : 'oh'; return r;
  },
};
