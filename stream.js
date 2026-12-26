/* His stream, and doomscrolling.
   The stream is a call drawn as a split screen: him at his PC on the left, her tucked up in bed on the right, and
   his game live between them. He plays, explains, wins, rages and chats; she comments, cheers, teases and sings. */

const headset = `<path d="M-70-50C-80-136-40-146 0-146C40-146 80-136 70-50" fill="none" stroke="${INK}" stroke-width="17" stroke-linecap="round"/><path d="M-70-50C-80-136-40-146 0-146C40-146 80-136 70-50" fill="none" stroke="#4b4456" stroke-width="9" stroke-linecap="round"/>${[-1, 1].map(s => `<rect x="${s * 70 - 13}" y="-66" width="26" height="44" rx="12" fill="#2a252f" ${O3}/><path d="M${s * 70}-56V-32" stroke="#5fd3c1" stroke-width="6" stroke-linecap="round"/>`).join('')}<path d="M-68-26Q-60-6-34-8" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><circle cx="-32" cy="-8" r="6" fill="#5fd3c1" ${O3}/>`;
const phoneBack = c => `<path d="M-13-28H13Q18-28 18-23V25Q18 30 13 30H-13Q-18 30-18 25V-23Q-18-28-13-28Z" fill="${c}" ${O3}/><rect x="-13" y="-23" width="13" height="15" rx="4" fill="#fff" fill-opacity=".5"/><circle cx="-6.500" cy="-19" r="2.600" fill="${INK}"/><circle cx="-6.500" cy="-12" r="2.600" fill="${INK}"/><g transform="translate(4 12) scale(.2)"><path d="${heartPath}" fill="#fff"/></g>`;
const phoneFlat = (x, y, c, r = -64) => hot('phone', 'Phone: doomscroll together', `<g class="live squish" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="42" fill="#fff" fill-opacity="0"/><g transform="translate(${x} ${y}) rotate(${r}) scale(1.150)"><path d="M-14-28H14Q19-28 19-23V25Q19 30 14 30H-14Q-19 30-19 25V-23Q-19-28-14-28Z" fill="${c}" ${O3}/><rect x="-13" y="-22" width="26" height="45" rx="2" fill="#d9f5ee"/><rect x="-10" y="-18" width="20" height="16" fill="#f59cc7"/><path d="M-9 4H9M-9 11H3" stroke="#8c68cb" stroke-width="4" stroke-linecap="round"/></g></g>`);

/* ---------- the three games, each drawn 640 by 360 ---------- */
const blob = (x, y, r, c, eye = '#fff') => `<g transform="translate(${x} ${y})"><path d="M${-r} ${r * .7}Q${-r * 1.1} ${-r} 0 ${-r}Q${r * 1.1} ${-r} ${r} ${r * .7}Z" fill="${c}" ${O3}/><circle cx="${-r * .35}" cy="${-r * .2}" r="${r * .2}" fill="${eye}"/><circle cx="${r * .35}" cy="${-r * .2}" r="${r * .2}" fill="${eye}"/></g>`;
const lifebar = (x, y, w, k, c) => `<path d="M${x - w / 2} ${y}h${w}v9h${-w}z" fill="#1d1622"/><path d="M${x - w / 2 + 2} ${y + 2}h${(w - 4) * k}v5h${-(w - 4) * k}z" fill="${c}"/>`;
function dotaArt() {
  const trees = (pts, c) => pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${O3}/><circle cx="${x - r * .3}" cy="${y - r * .3}" r="${r * .4}" fill="#fff" opacity=".14"/>`).join('');
  const tower = (x, y, c) => `<path d="M${x - 20} ${y}L${x - 13} ${y - 62}H${x + 13}L${x + 20} ${y}Z" fill="#8d8698" ${O3}/><path d="M${x - 22} ${y - 58}h44l-6-18h-32z" fill="#6d6280" ${O3}/><circle class="live beat" cx="${x}" cy="${y - 88}" r="13" fill="${c}" ${O3}/>`;
  return `<path d="M0 0H640V360H0Z" fill="#3f7a4c"/><path d="M0 250L640 96V214L0 360Z" fill="#b7935e"/><path d="M236 0L330 0L454 360H342Z" fill="#3f9fb0"/><path d="M262 214L418 176L440 252L288 290Z" fill="#c9a870"/><path d="M280 60l18 0M318 120l22 0M372 300l24 0M398 332l22 0" stroke="#a9e0e6" stroke-width="5" stroke-linecap="round"/>
${trees([[40, 90, 30], [92, 66, 36], [150, 92, 28], [28, 150, 26], [196, 50, 26], [500, 300, 32], [560, 282, 28], [604, 316, 34], [470, 340, 26], [546, 336, 24]], '#2b5e43')}${trees([[70, 120, 24], [122, 128, 22], [530, 262, 22], [600, 262, 22]], '#357252')}
${tower(74, 296, '#8fe06a')}${tower(576, 170, '#ff5a5a')}
<g class="live march">${blob(196, 262, 15, '#8fcf6a')}${blob(232, 252, 15, '#8fcf6a')}${blob(214, 280, 15, '#6fae4c')}</g><g class="live march back">${blob(420, 208, 15, '#d9604a')}${blob(454, 200, 15, '#d9604a')}${blob(438, 226, 15, '#b8452f')}</g>
<g class="live spell"><ellipse cx="410" cy="214" rx="64" ry="32" fill="#c9b0ec" fill-opacity=".45" stroke="#fff" stroke-width="5"/></g>
<g class="live chain" style="transform-origin:300px 190px"><path d="M300 190H424" stroke="#e4e1ea" stroke-width="6" stroke-dasharray="9 5"/><path d="M420 172q26 0 22 20q-6 18-24 10" fill="none" stroke="#e4e1ea" stroke-width="8" stroke-linecap="round"/></g>
<g class="live duel"><path d="M252 236Q240 168 284 160Q330 166 320 236Z" fill="#6d4bb0" ${O3}/><circle cx="286" cy="160" r="25" fill="#dba681" ${O3}/><path d="M260 160Q256 128 288 130Q316 130 313 158L302 146L292 156L282 145L272 157Z" fill="#2b2230" ${O3}/><circle cx="279" cy="164" r="3.500" fill="${INK}"/><circle cx="296" cy="164" r="3.500" fill="${INK}"/>${lifebar(286, 112, 74, .72, '#7fe06a')}</g>
<g class="live duel foe"><path d="M470 176Q466 112 500 108Q538 112 532 176Z" fill="#a8324c" ${O3}/><circle cx="501" cy="108" r="22" fill="#e8dfe8" ${O3}/><path d="M484 92L474 68L492 86ZM518 92L528 68L510 86Z" fill="#e8dfe8" ${O3}/><path d="M492 106l7 4M511 106l-7 4" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>${lifebar(501, 54, 70, .4, '#ff5a5a')}</g>
<path d="M150 0H490L474 34H166Z" fill="#1d1622"/>${range(5, i => `<rect x="${172 + i * 24}" y="5" width="20" height="20" rx="3" fill="${['#6d4bb0', '#5fd3c1', '#ffd98a', '#4a63c9', '#8fcf6a'][i]}"/><rect x="${352 + i * 24}" y="5" width="20" height="20" rx="3" fill="${['#a8324c', '#e8743c', '#8d8698', '#d9508f', '#5b3324'][i]}"/>`)}<text x="320" y="23" text-anchor="middle" class="hud">31:07</text>
<path d="M6 262H100V354H6Z" fill="#1d1622"/><path d="M12 268H94V348H12Z" fill="#2f6b46"/><path d="M12 340L94 272" stroke="#c9a870" stroke-width="6"/><path d="M34 268L74 348" stroke="#3f9fb0" stroke-width="6"/><circle cx="36" cy="322" r="5" fill="#fff"/><circle cx="72" cy="292" r="5" fill="#ff5a5a"/>
<path d="M190 316H450V356H190Z" fill="#1d1622"/>${range(4, i => `<rect x="${200 + i * 36}" y="321" width="30" height="30" rx="4" fill="${['#8c68cb', '#d9508f', '#5fd3c1', '#ffb03a'][i]}"/>`)}<path d="M352 326h88" stroke="#7fe06a" stroke-width="9"/><path d="M352 343h64" stroke="#6f8fe0" stroke-width="9"/>`;
}
const csArt = () => `<path d="M0 0H640V360H0Z" fill="#8fc4dc"/><path d="M0 40L150 74V240L0 300ZM640 30L470 74V240L640 304Z" fill="#c9a26a"/><path d="M0 40L150 74M0 120L150 134M0 210L150 190M60 54V270M640 30L470 74M640 120L470 134M640 214L470 190M560 52V268" stroke="#a37f4c" stroke-width="4"/><path d="M150 66H470V240H150Z" fill="#e0bf86"/><path d="M150 66H470V84H150Z" fill="#b98d55"/><path d="M262 240V146Q262 106 308 106Q354 106 354 146V240Z" fill="#5b4434" ${O3}/><path d="M276 240V150Q276 120 308 120Q340 120 340 150V240Z" fill="#3a2b24"/><path d="M0 300L150 240H470L640 304V360H0Z" fill="#b58f5e"/><path d="M150 240L60 360M470 240L560 360M250 240L220 360M370 240L400 360" stroke="#94713f" stroke-width="4"/>
<g class="live peek"><path d="M394 226V178Q394 160 414 160Q434 160 434 178V226Z" fill="#4b4456" ${O3}/><circle cx="414" cy="146" r="18" fill="#dba681" ${O3}/><path d="M395 142Q396 122 414 122Q432 122 433 142Z" fill="#5b3324" ${O3}/><path d="M397 146h34" stroke="${INK}" stroke-width="8"/><path d="M400 186H366" stroke="#26232a" stroke-width="10" stroke-linecap="round"/></g>
<path d="M376 204H476V292H376Z" fill="#9a6a3c" ${O3}/><path d="M376 204L476 292M476 204L376 292" stroke="#6b4422" stroke-width="7"/><path d="M376 204H476V292H376Z" fill="none" stroke="#6b4422" stroke-width="8"/><path d="M168 226H226V280H168Z" fill="#7b8a5a" ${O3}/><path d="M168 246H226" stroke="#55623a" stroke-width="5"/>
<g class="live gunbob"><path class="live muzzle" d="M392 236L366 206L396 214L398 180L414 212L444 196L424 226Z" fill="#ffe08a" stroke="#ff9a3a" stroke-width="5"/><path d="M640 330L560 290L432 236L414 226L402 242L418 256L470 290L500 360H640Z" fill="#37323e" ${O}/><path d="M470 254L560 292L548 316L456 274Z" fill="#8a5632" ${O3}/><path d="M520 330Q526 294 566 300Q604 312 640 344V360H512Z" fill="#dba681" ${O}/><path d="M530 316l28 10M524 334l28 8" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></g>
<path d="M320 158V174M320 190V206M296 182H312M328 182H344" stroke="#7dff8a" stroke-width="5"/><path d="M230 0H410V32H230Z" fill="#1d1622"/><text x="320" y="23" text-anchor="middle" class="hud">11 : 9</text><path d="M6 6H100V96H6Z" fill="#1d1622"/><path d="M14 14H54V48H92V88H14Z" fill="#7b6a4c"/><circle cx="34" cy="70" r="6" fill="#7dff8a"/><circle cx="74" cy="66" r="5" fill="#6f8fe0"/><path d="M462 8H632V34H462Z" fill="#1d1622"/><text x="547" y="26" text-anchor="middle" class="hud small">him  ▸  square_01</text><path d="M8 320H142V354H8Z" fill="#1d1622"/><text x="75" y="344" text-anchor="middle" class="hud">♥ 100</text>`;
const monkey = (x, y, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-24" cy="-8" r="10" fill="#8a5632" ${O3}/><circle cx="24" cy="-8" r="10" fill="#8a5632" ${O3}/><path d="M-20 30Q-26 6 0 6Q26 6 20 30Z" fill="${c}" ${O3}/><circle cy="-10" r="23" fill="#8a5632" ${O3}/><path d="M-15-8Q-14-22 0-16Q14-22 15-8Q14 9 0 9Q-14 9-15-8Z" fill="#e6bd8c"/><circle cx="-7" cy="-9" r="3.600" fill="${INK}"/><circle cx="7" cy="-9" r="3.600" fill="${INK}"/><path d="M-5 0Q0 5 5 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g>`;
const loon = c => `<path d="M0 20V32" stroke="${INK}" stroke-width="3"/><path d="M0-22C22-22 20 10 0 21C-20 10-22-22 0-22Z" fill="${c}" ${O3}/><path d="M-5 20h10l-5-7z" fill="${c}" ${O3}/><path d="M-9-10q2-6 7-7" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
const bloonsArt = () => `<path d="M0 0H640V360H0Z" fill="#7fc45a"/>${range(26, i => `<path d="M${20 + i * 97 % 620} ${50 + i * 61 % 300}l4-9l4 9" fill="none" stroke="#5fa340" stroke-width="4"/>`)}<path d="M-20 124H200V244H420V104H660" fill="none" stroke="#8a6238" stroke-width="54" stroke-linejoin="round"/><path d="M-20 124H200V244H420V104H660" fill="none" stroke="#d9b27a" stroke-width="44" stroke-linejoin="round"/>
<path d="M470 210Q520 176 580 204Q622 240 570 278Q500 300 466 262Q448 232 470 210Z" fill="#5fb8d4" ${O3}/><path d="M500 232h30M536 256h28" stroke="#d6f1fb" stroke-width="5" stroke-linecap="round"/>
${monkey(110, 206, '#d8344c')}${monkey(308, 156, '#4a63c9')}${monkey(500, 160, '#8c68cb')}<path d="M487 128L500 98L514 128Z" fill="#6d4bb0" ${O3}/>
${range(9, i => `<g class="live loon" style="animation-delay:${(-i * 1.45).toFixed(2)}s"><g>${loon(['#e2263a', '#3f7fd9', '#4fae4a', '#ffd23a', '#f27fb8', '#e2263a', '#6d4bb0', '#3f7fd9', '#ffd23a'][i])}</g></g>`)}
<g class="live dart" style="animation-delay:-.4s"><path d="M110 196L160 146" stroke="#26232a" stroke-width="6" stroke-linecap="round"/><path d="M168 138l-16 4l12 12z" fill="#cfc9d6" ${O3}/></g><g class="live dart"><path d="M306 176L320 218" stroke="#26232a" stroke-width="6" stroke-linecap="round"/><path d="M324 230l-10-12h16z" fill="#cfc9d6" ${O3}/></g>
<path d="M0 0H640V36H0Z" fill="#6b4422"/><text x="80" y="25" text-anchor="middle" class="hud">♥ 150</text><text x="320" y="25" text-anchor="middle" class="hud">Round 40</text><text x="560" y="25" text-anchor="middle" class="hud">$2,310</text>`;

/* ---------- the split screen, 1700 wide ---------- */
function streamArt() {
  const W = 1700, zig = `M850 0${range(14, i => `Q${i % 2 ? 832 : 868} ${i * 72 + 36} 850 ${i * 72 + 72}`)}`;
  return `<path d="M0 0H850V700H0Z" fill="#53685f"/><path d="M850 0H${W}V700H850Z" fill="#4c3b78"/><path d="M0 0H850V120H0Z" fill="#6b4632"/>${range(6, i => `<path d="M0 ${18 + i * 18}H850" stroke="#4a2d1f" stroke-width="3" opacity=".6"/>`)}<path d="M0 116H850V140H0Z" fill="#c3c8bf" ${O3}/>${stars(70, 870, 20, 810, 560, '#c9b0ec')}<path d="M0 692H850V1000H0Z" fill="#40312c"/><path d="M850 692H${W}V1000H850Z" fill="#5a2a4c"/><path d="M0 672H850V692H0Z" fill="#c3c8bf" ${O3}/><path d="M850 672H${W}V692H850Z" fill="#c9b0ec" ${O3}/>
${hot('exit', 'Hang up and go to his room', `<path d="M36 236H206V692H36Z" fill="#aeb5aa" ${O}/><path d="M52 252H190V692H52Z" fill="#d5d9d0" ${O3}/><path d="M74 280H168V430H74ZM74 462H168V660H74Z" fill="none" stroke="#aab1a5" stroke-width="6"/><circle cx="174" cy="474" r="9" fill="#2a252f"/>${sign(121, 366, 'HIS ROOM', 21, '#53685f')}`)}
${hot('ledstrip', 'Light strip: change colour', `<path d="M236 162H520" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path class="vec led2" d="M236 162H520" stroke-width="9" stroke-linecap="round"/><ellipse class="vec led3" cx="380" cy="250" rx="230" ry="130" opacity=".2"/>`)}
<path d="M262 214H392V396H262Z" fill="#1d1a22" ${O}/><g transform="translate(327 262) scale(2.400)">${thorns(0, '#f1ebee', .95)}</g><circle cx="327" cy="336" r="28" fill="#cfc9d6"/><circle cx="339" cy="330" r="25" fill="#1d1a22"/>
${hot('streamguitar', 'His guitar', `<g class="live wig" style="transform-origin:460px 680px"><g transform="translate(456 552) rotate(6) scale(1.6)">${guitarArt('#f1ebee')}</g></g>`)}
${hot('pctower', 'His PC: change the lights', `<path d="M262 488H394V716H262Z" fill="#1d1a22" ${O}/><path d="M276 502H380V702H276Z" fill="#2b2635" ${O3}/>${[546, 610, 672].map(y => `<circle class="vec led4" cx="328" cy="${y}" r="24" fill="none" stroke-width="7"/><g class="live fan" style="transform-origin:328px ${y}px"><path d="M328 ${y - 14}V${y + 14}M314 ${y}H342" stroke="#d9d5e0" stroke-width="6" stroke-linecap="round"/></g>`).join('')}`)}
${hot('gamechair', 'His gaming chair', `<g class="squish" style="transform-origin:705px 850px"><path d="M600 860V610Q600 540 650 540H760Q810 540 810 610V860Z" fill="#26232a" ${O}/><path d="M630 850V620Q632 570 660 566V850ZM780 850V620Q778 570 750 566V850Z" fill="#a8324c" ${O3}/></g>`)}
${hot('hermoon', 'Her window', `<path d="M1236 200H1420V420H1236Z" fill="url(#gSky)" ${O}/>${stars(16, 1244, 208, 168, 200)}<circle cx="1360" cy="260" r="27" fill="#fff0c4"/><path class="shoot" d="M1260 230l60 34" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M1328 200V420M1236 310H1420" stroke="#c9b0ec" stroke-width="9"/>`)}
${hot('fairy', 'Fairy lights: on or off', `<path d="M1180 168Q1270 216 1360 170T1540 172T1690 166" fill="none" stroke="#2a1d3c" stroke-width="5"/>${range(9, i => `<circle class="vec bulb" style="animation-delay:${i * .3}s" cx="${1206 + i * 56}" cy="${[186, 194, 184, 182, 194, 186, 180, 192, 178][i]}" r="10" fill="${['#ffd98a', '#f59cc7', '#8fe0d2'][i % 3]}"/>`)}`)}
<path d="M1450 470H1640V488H1450Z" fill="#8c68cb" ${O}/>${hot('herplush', 'Her plushies', `<g class="squish" style="transform-origin:1545px 470px"><g transform="translate(1496 440) scale(.82)">${figurine()}</g><g transform="translate(1588 446) scale(.66)">${sleepyPlush}</g></g>`)}
<path d="M864 860V640Q864 590 914 590H1180Q1230 590 1230 640V860Z" fill="#7b4cc0" ${O}/><path d="M884 640Q1046 616 1210 640" fill="none" stroke="#a67fe0" stroke-width="7" stroke-linecap="round"/><path d="M880 700Q866 640 920 640H966Q1000 640 996 700ZM1100 700Q1096 640 1130 640H1176Q1230 640 1216 700Z" fill="#f59cc7" ${O}/><path d="M870 706H1224V880H870Z" fill="#f3dff0" ${O}/>
${hot('hersnacks', 'Her bedside snacks', `<path d="M1262 700H1390V850H1262Z" fill="#6b4a8c" ${O}/><path d="M1250 684H1402V706H1250Z" fill="#8c68cb" ${O}/><circle cx="1326" cy="776" r="9" fill="#ffd98a" ${O3}/><g transform="translate(1300 654) scale(.78)">${popcorn}</g><g transform="translate(1364 664) scale(.85)">${FOOD.matcha ? strawb : ''}</g>`)}
<path d="${zig}" fill="none" stroke="${INK}" stroke-width="19"/><path d="${zig}" fill="none" stroke="#f3dff0" stroke-width="10"/>
${hot('streamscreen', 'His stream: change the game', `<rect x="536" y="146" width="628" height="386" rx="16" fill="#150c1c" ${O}/><path d="M550 158H604Q612 158 612 166V170Q612 178 604 178H558Q550 178 550 170Z" fill="#e0344f"/><text x="581" y="174" text-anchor="middle" class="hud small">LIVE</text><text x="850" y="174" text-anchor="middle" class="hud small" id="gametitle">Dota 2</text><text x="1100" y="174" text-anchor="middle" class="hud small">1 viewer ♥</text><clipPath id="gscr"><path d="M0 0H640V360H0Z"/></clipPath><g transform="translate(548 184) scale(.944)"><g clip-path="url(#gscr)" class="live gscreen" id="gscreen" data-game="dota" data-ev=""><g class="t gm-dota">${dotaArt()}</g><g class="t gm-cs2">${csArt()}</g><g class="t gm-bloons">${bloonsArt()}</g><circle class="vec gmark" id="gmark" r="46" fill="none" stroke="#fff" stroke-width="8"/><g class="vec evlayer"><path class="evback" d="M0 0H640V360H0Z"/><text class="evword" id="evword" x="320" y="150" text-anchor="middle"></text><text class="evsub" id="evsub" x="320" y="190" text-anchor="middle"></text></g></g></g>`)}`;
}
const streamFore = () => `<path d="M560 832V1010M836 832V1010" stroke="#17111f" stroke-width="20"/>${hot('streamdesk', 'His keyboard: click clack', `<path d="M524 802H846V842H524Z" fill="#37323e" ${O}/><g class="live keys"><path d="M610 780H764L776 804H598Z" fill="#1d1a22" ${O3}/><path class="vec led2" d="M622 787H752M616 796H760" stroke-width="5" stroke-dasharray="9 5"/></g><path d="M790 804Q788 784 803 784Q818 784 816 804Z" fill="#1d1a22" ${O3}/>`)}${hot('streamcan', 'His zero sugar soda', `<g class="squish" style="transform-origin:556px 802px"><g transform="translate(556 778)">${sodaCan(0)}</g></g>`)}
<path d="M846 880Q940 822 1046 846Q1150 822 1246 880L1262 1010H852Z" fill="#8c68cb" ${O}/>${range(9, i => `<g transform="translate(${900 + i % 5 * 78} ${900 + Math.floor(i / 5) * 54}) scale(.26)"><path d="${heartPath}" fill="#f9d3e6"/></g>`)}
${hot('herlaptop', 'Her laptop: blow him a kiss', `<ellipse class="lampglow" cx="995" cy="776" rx="130" ry="90" fill="url(#gPink)"/><path d="M930 868H1060L1074 882H916Z" fill="#cfc9d6" ${O}/><path d="M934 806H1056Q1064 806 1064 814V870H926V814Q926 806 934 806Z" fill="#f59cc7" ${O}/><g transform="translate(995 838) scale(.5)"><path d="${heartPath}" fill="#fff"/></g>`)}`;

/* ---------- what happens on the stream. l: the lines, ev: what the game does, on: at which line, mark: what he points at ---------- */
const GAMES = { dota: 'Dota 2', cs2: 'CS2', bloons: 'Bloons' };
const EVWORD = { dota: { win: [['DOUBLE KILL!', '+800 gold'], ['TOWER DOWN!', 'push, push, push'], ['VICTORY!', 'best player: him']], die: [['YOU DIED', 'back in 54 seconds'], ['WIPED OUT', 'all five of them']] }, cs2: { win: [['ACE!', 'five out of five'], ['CLUTCH!', 'one against three'], ['HEADSHOT!', 'right on the nose']], die: [['ELIMINATED', 'by square_01'], ['ROUND LOST', '11 : 10']] }, bloons: { win: [['ROUND CLEAR!', 'pop pop pop'], ['ALL POPPED!', '+$1,200']], die: [['ONE GOT THROUGH', '♥ 149'], ['GAME OVER', 'the balloons win']] } };
const STREAM = {
  dota: {
    ask: [
      { mark: [214, 262], l: [['her', 'What are those little guys?', ''], ['him', 'Creeps! I hit them last and I get the gold', 'happy'], ['her', 'So you let the others do the work?', 'tease'], ['him', '…it’s called farming, gorgeous', 'laugh', 'laugh']] },
      { mark: [576, 110], l: [['him', 'See that tower? We break those first', ''], ['him', 'Then their base, then the big glowy Ancient', 'happy'], ['her', 'Rude. It’s just sitting there', 'cross', 'laugh']] },
      { mark: [54, 306], l: [['him', 'That’s the minimap. If they go missing, I run', ''], ['her', 'You’re not even looking at it', 'tease'], ['him', 'I’m looking at you, pretty girl', 'love', 'shy']] },
      { l: [['him', 'I’m the support, so I buy everything for everyone', ''], ['her', 'That’s so you', 'love'], ['him', 'And nobody ever says thank you', 'meh'], ['her', 'THANK YOU, BABE', 'laugh', 'laugh']] },
      { mark: [300, 326], l: [['him', 'These are my spells. This one’s my ultimate', 'happy'], ['her', 'Is it the purple one? I like the purple one', 'happy'], ['him', 'Then I’ll press the purple one for you', 'love', 'shy']] },
      { l: [['him', 'Wards let us see in the dark', ''], ['her', 'Like a night light?', 'shy'], ['him', 'Exactly like a night light, pretty girl', 'love', 'happy']] },
    ],
    win: [{ ev: 'win', l: [['him', 'DID YOU SEE THAT HOOK?!', 'laugh'], ['her', 'I saw it! You’re so good!', 'love', 'shy']] }, { ev: 'win', l: [['him', 'They walked right into it!', 'laugh'], ['her', 'What squares', 'tease', 'laugh']] }, { ev: 'win', l: [['her', 'Is that good? Did we win?', 'shock'], ['him', 'WE WON! You’re my lucky charm, gorgeous', 'love', 'laugh']] }],
    rage: [{ ev: 'die', l: [['him', 'WHERE IS MY TEAM?!', 'rage', 'shock'], ['her', 'Buying flowers?', 'shy'], ['him', 'THEY’RE IN THE JUNGLE!', 'rage', 'meh'], ['her', 'Deep breaths, babe', 'happy']] }, { ev: 'die', l: [['him', 'That’s it. I’m uninstalling', 'rage'], ['her', 'You said that yesterday', 'tease'], ['him', 'And I MEANT it', 'cross', 'laugh'], ['him', '…okay, one more', 'shy', 'laugh']] }, { ev: 'die', l: [['him', 'Our mid is SUCH A SQUARE!', 'rage', 'laugh'], ['her', 'Four corners and everything', 'laugh'], ['him', 'Okay. That helped', 'laugh']] }],
    tease: [{ ev: 'die', on: 1, l: [['her', 'Should you be standing there?', 'meh'], ['him', 'It’s fine, I know what I’m doi—', 'tease'], ['her', 'Mhm', 'tease', 'meh']] }, { l: [['her', 'You bought boots. Again', 'meh'], ['him', 'They’re FAST boots', 'cross'], ['her', 'You wouldn’t let me buy boots', 'cross', 'laugh']] }],
    sing: [['♪ Throw the hook, throw the hook ♪', '♪ through the trees and round the brook ♪'], ['♪ My baby’s in the middle lane ♪', '♪ and his whole team’s a pain ♪']],
  },
  cs2: {
    ask: [
      { l: [['him', 'We’re saving this round, so we buy nothing', ''], ['her', 'Like us after Cotton On', 'shy'], ['him', 'Exactly like us after Cotton On', 'laugh', 'laugh']] },
      { mark: [308, 180], l: [['him', 'They come through that door. So I wait', ''], ['her', 'For how long?', 'meh'], ['him', 'For as long as it takes, gorgeous', 'tease'], ['her', 'You can’t wait for toast', 'laugh', 'laugh']] },
      { l: [['him', 'If the bomb’s down, I’ve got forty seconds', ''], ['her', 'Forty seconds?! I’d just cry', 'shock'], ['him', 'I also just cry', 'meh', 'laugh']] },
      { l: [['him', 'A smoke blocks the door so they can’t see us', ''], ['her', 'Ooh, pretty cloud', 'happy'], ['him', 'Pretty girl', 'love', 'shy']] },
      { mark: [320, 182], l: [['her', 'What’s the green plus?', ''], ['him', 'My crosshair. It goes on their head', 'happy'], ['her', 'Yours goes on the wall a lot', 'tease', 'shock']] },
      { l: [['him', 'You have to listen really hard for footsteps', ''], ['her', '♪ Footsteps, footsteps, tippy tappy toes ♪', 'sing'], ['him', '…gorgeous, I can’t hear the footsteps', 'meh', 'laugh']] },
    ],
    win: [{ ev: 'win', l: [['him', 'ONE TAP! Are you watching?!', 'laugh'], ['her', 'My boyfriend is a PROFESSIONAL', 'love', 'shy']] }, { ev: 'win', l: [['her', 'Behind you! BEHIND YOU!', 'shock'], ['him', 'GOT HIM! Best teammate ever', 'love', 'laugh']] }],
    rage: [{ ev: 'die', l: [['him', 'HE WAS ONE HP! ONE!', 'rage', 'shock'], ['her', 'Is that a lot?', 'shy'], ['him', 'It’s the LEAST you can have!', 'rage', 'laugh']] }, { ev: 'die', l: [['him', 'HOW did that miss?!', 'rage'], ['her', 'You were aiming at the wall', 'meh'], ['him', 'That was LAG', 'cross', 'laugh']] }, { ev: 'die', l: [['him', 'WHO RUSHES WITH NO MONEY?!', 'rage', 'shock'], ['her', 'Me, at Cotton On', 'tease'], ['him', 'You’re allowed, pretty girl', 'love', 'laugh']] }],
    tease: [{ l: [['her', 'The other guy’s really good', 'tease'], ['him', 'Whose side are you on?!', 'cross'], ['her', 'Whoever’s winning', 'laugh', 'meh']] }, { ev: 'die', on: 2, l: [['her', 'You walked into a wall', 'meh'], ['him', 'It was tactical', 'tease'], ['him', 'Nobody gets past this corner', 'happy'], ['her', 'Somebody got past the corner', 'laugh', 'meh']] }],
    sing: [['♪ He’s peeking round the corner now ♪', '♪ somebody get him, POW POW POW ♪'], ['♪ Plant the bomb and hold my hand ♪', '♪ we’ll live forever in the sand ♪']],
  },
  bloons: {
    ask: [
      { mark: [110, 200], l: [['him', 'The monkeys pop the balloons before they get out', 'happy'], ['her', 'What did the balloons do?', 'shock'], ['him', '…nobody’s ever asked that', 'meh', 'laugh']] },
      { mark: [500, 160], l: [['him', 'That one’s a wizard monkey', 'happy'], ['her', 'I want to be the wizard monkey', 'love'], ['him', 'You’re my wizard monkey, gorgeous', 'love', 'laugh']] },
      { l: [['him', 'Camo ones are sneaky. Most monkeys can’t see them', ''], ['her', 'Do they need glasses?', 'shy'], ['him', 'You’d look so good to a monkey in glasses', 'laugh', 'meh']] },
      { l: [['him', 'Darts bounce off the lead ones. You need a bomb', ''], ['her', 'I also bounce off things when I’m tired', 'sleepy'], ['him', 'You’re so silly', 'love', 'happy']] },
      { l: [['her', 'Can we name the monkeys?', 'shy'], ['him', 'That’s Greg', 'happy'], ['her', 'I would die for Greg', 'love', 'laugh']] },
    ],
    win: [{ ev: 'win', l: [['her', 'GO GREG!', 'laugh'], ['him', 'Greg carried us that round', 'happy', 'laugh']] }, { ev: 'win', l: [['him', 'Pop pop pop pop pop', 'happy'], ['her', 'This is so satisfying', 'love', 'happy']] }],
    rage: [{ ev: 'die', l: [['him', 'ONE BALLOON! ONE!', 'rage', 'shock'], ['her', 'He just wanted to be free', 'shy', 'meh']] }, { ev: 'die', l: [['him', 'I FORGOT ABOUT THE CAMO ONES!', 'rage'], ['her', 'I reminded you!', 'cross'], ['him', 'I was looking at you!', 'cross', 'shy']] }],
    tease: [{ l: [['her', 'It says ages eight and up', 'tease'], ['him', 'It’s STRATEGY', 'cross', 'laugh']] }, { l: [['her', 'Why’s that monkey facing the wrong way?', 'meh'], ['him', 'He’s thinking', 'tease', 'laugh']] }],
    sing: [['♪ Pop goes the pink one, pop goes the blue ♪', '♪ I’m in love with a gamer, and Greg is too ♪'], ['♪ Five little monkeys guarding the hill ♪', '♪ one of them’s lazy and his name is Bill ♪']],
  },
  any: {
    cheer: [{ ev: 'win', on: 1, l: [['her', 'You’ve got this, babe!', 'happy'], ['him', 'For you, gorgeous', 'tease', 'love'], ['her', 'THAT’S MY BOYFRIEND!', 'laugh', 'laugh']] }, { l: [['her', 'You’re so clever at this', 'love'], ['him', 'Say that again, I’ll clip it', 'tease', 'laugh']] }, { l: [['her', 'You look so handsome when you concentrate', 'love'], ['him', 'Stop it, I’m going to miss', 'shy', 'happy']] }, { ev: 'win', l: [['her', 'WOOOO! Do it again!', 'laugh'], ['him', 'My biggest fan', 'love', 'happy']] }],
    sweet: [{ l: [['him', 'You still there, pretty girl?', ''], ['her', 'Always', 'shy', 'love']] }, { l: [['him', 'I play better when you’re watching', 'love'], ['her', 'You’ve died nine times', 'tease'], ['him', 'Imagine without you', 'laugh', 'laugh']] }, { l: [['him', 'Tell me about your day, gorgeous', 'happy'], ['her', 'Aren’t you in a match?', 'shock'], ['him', 'They can wait', 'love', 'shy']] }, { l: [['him', 'Are you comfy? Have you eaten?', ''], ['her', 'I have crisps', 'happy'], ['him', 'I can hear the crisps', 'laugh', 'laugh']] }, { l: [['her', 'One viewer. It says one viewer', 'tease'], ['him', 'The only one I need', 'love', 'shy']] }, { l: [['him', 'One more game and I’m all yours', 'shy'], ['her', 'You said that three games ago', 'meh'], ['him', 'This is a different one more', 'tease', 'laugh']] }, { l: [['her', 'I’m not sleepy', 'sleepy'], ['him', 'Your eyes are closed, pretty girl', 'love'], ['her', 'I’m listening to the monkeys', 'sleepy', 'laugh']], only: 'bloons' }],
    distract: [{ ev: 'die', on: 1, l: [['her', 'Babe. Babe. Babe. Look at my nails', 'happy'], ['him', 'Gorgeous! …and I’m dead', 'shock', 'shock'], ['her', 'Worth it?', 'shy'], ['him', 'Worth it', 'love', 'laugh']] }, { ev: 'die', on: 1, l: [['her', 'I’m changing my top, don’t look', 'tease'], ['him', 'WHAT— no no NO!', 'rage', 'laugh'], ['her', 'It’s a jumper. Over my jumper', 'laugh', 'meh']] }, { ev: 'die', on: 2, l: [['her', 'Quick question', 'tease'], ['him', 'Mid-fight, gorgeous', 'cross'], ['her', 'If I were a worm—', 'happy'], ['him', 'I’D STILL LOVE YOU! I’m dead', 'rage', 'laugh']] }],
    hum: [['him', 'Why is this stuck in my head now?', 'meh', 'laugh'], ['him', 'You’re so silly. Keep going', 'love', 'laugh'], ['him', 'My whole team can hear you, pretty girl', 'shock', 'laugh'], ['him', '♪ …la la la ♪', 'sing', 'love']],
  },
};
Object.assign(MOODS, { sing: { face: { eyes: 'happy', mouth: 'big', blush: .8 } }, rage: { face: { eyes: 'mad', mouth: 'grr', blush: 1 } } });

const Stream = {
  game: 'dota', next: 0, turn: 0, bags: {}, ev: '',
  open(game) { if (game) this.game = game; Room.go('stream', () => { Panel.on = this; Room.play('stream', null, 60); this.menu(); }); },
  menu() {
    Panel.open(this, Panel.head('His stream') + `<div class="chips">${Object.entries(GAMES).map(([k, n]) => `<button type="button" data-game="${k}" aria-pressed="${k === this.game}">${n}</button>`).join('')}</div><div class="chips">${[['cheer', 'Cheer'], ['tease', 'Tease'], ['ask', 'Ask'], ['sing', 'Sing'], ['distract', 'Distract him']].map(([k, n]) => `<button type="button" data-say="${k}">${n}</button>`).join('')}</div>`);
  },
  click(b) { if (b.dataset.game) return this.play(b.dataset.game); if (b.dataset.say && !Room.going) this.beat(b.dataset.say); },
  /* he loads up a different game */
  play(id) {
    this.game = id; this.show(); if (Panel.on === this) this.menu(); Talk.start({ lines: [pick({ dota: [['him', 'Okay, Dota time. Wish me luck, gorgeous', 'happy', 'happy'], ['him', 'Just one match. It’s only an hour', 'tease', 'meh']], cs2: [['him', 'CS2. Nobody breathe', 'happy', 'laugh'], ['him', 'Time to click on some heads', 'tease', 'happy']], bloons: [['him', 'Bloons. For my mental health', 'happy', 'laugh'], ['him', 'Monkey time, pretty girl', 'love', 'laugh']] }[id])] }); this.next = performance.now() + 5200;
  },
  show() { const g = $('gscreen'); if (!g) return; g.dataset.game = this.game; $('gametitle').textContent = GAMES[this.game]; this.event(''); this.mark(null); },
  event(ev) {
    const g = $('gscreen'); this.ev = ev; this.evAt = performance.now(); if (!g) return; g.dataset.ev = ev; if (!ev) return;
    const [a, b] = pick(EVWORD[this.game][ev]); $('evword').textContent = a; $('evsub').textContent = b; const [x, y] = Room.headOf('him');
    if (ev === 'win') for (let i = 0; i < 16; i++) Room.spawn('confetti', 850 + (Math.random() - .5) * 560, 210 + Math.random() * 60, { vy: 130, life: 2.4, s: .8, spin: 190, sway: 20 }); else for (let i = 0; i < 3; i++) Room.spawn('steam', x + (i - 1) * 60, y - 40, { vy: -80, life: 1.4, s: .9 });
  },
  mark(p) { const m = $('gmark'); if (!m) return; m.classList.toggle('on', !!p); if (p) { m.setAttribute('cx', p[0]); m.setAttribute('cy', p[1]); m.style.transformOrigin = `${p[0]}px ${p[1]}px`; } },
  /* the next bit of a kind, without repeats until all of them have had a turn */
  draw(kind) {
    const own = STREAM[this.game][kind], key = own ? this.game + kind : kind, all = (own || STREAM.any[kind]).filter(b => !b.only || b.only === this.game); let bag = this.bags[key];
    if (!bag || !bag.length) bag = this.bags[key] = [...all].sort(() => Math.random() - .5); let b = bag.pop(); if (b.only && b.only !== this.game) b = pick(all); return b;
  },
  beat(kind) {
    let b = this.draw(kind); if (kind === 'sing') b = { l: [...b.map(s => ['her', s, 'sing', '']), pick(STREAM.any.hum)], song: 1 };
    this.event(''); this.now = b; this.fired = false; this.mark(b.mark || null); Talk.start({ lines: b.l }); this.kind = kind;
  },
  tick(ts) {
    const c = Talk.cur, n = this.now;
    if (n && c && c.c.lines === n.l) {
      if (n.ev && !this.fired && c.i >= (n.on || 0)) { this.fired = true; this.event(n.ev); }
      const [who, , mood] = c.c.lines[Math.max(0, c.i)], [x, y] = Room.headOf(who);
      if (mood === 'sing' && ts > (this.noteAt || 0)) { this.noteAt = ts + 260; Room.spawn('note', x + (Math.random() - .5) * 200, y - 20, { vy: -70, life: 1.9, s: .7, sway: 20 }); }
      if (mood === 'rage' && ts > (this.grrAt || 0)) { this.grrAt = ts + 700; Room.spawn(Math.random() < .5 ? 'grr' : 'steam', x + (Math.random() < .5 ? -1 : 1) * 84, y - 60, { vy: -40, life: 1, s: .7 }); }
      this.next = ts + 2600 + Math.random() * 1800; return;
    }
    if (n) { this.now = null; this.mark(null); } if (this.ev && ts - this.evAt > 4200) this.event('');
    if (c || ts < this.next || document.querySelector('dialog[open]')) return;
    this.beat(['ask', 'sweet', 'win', 'ask', 'sing', 'rage', 'sweet', 'tease', 'ask', 'cheer', 'rage', 'sing', 'sweet', 'win', 'distract'][this.turn++ % 15]);
  },
  enter() { this.show(); this.now = null; this.next = performance.now() + 1500; },
  end() { this.now = null; this.mark(null); },
  pose(t) {
    const c = Talk.cur, l = c && c.i >= 0 && c.c.lines[c.i], mood = w => (l ? l[0] === w ? l[2] : l[3] : '') || '', hm = mood('him'), sm = mood('her'), v = l ? (performance.now() - c.t0) / 1000 : 0, ev = this.ev, e = (performance.now() - (this.evAt || 0)) / 1000, k = this.game === 'bloons' ? .4 : 1;
    /* hands on the keys and mouse, unless something is happening */
    let him = { look: Math.sin(t * .5) * .3, hy: 2 + wave(t, 1.7) * 1.2, hr: wave(t, .8) * 3, L: [20 + wave(t, 17) * 2.5 * k, -34 + wave(t, 23) * 4 * k], R: [30 + wave(t, 5) * 6 * k, -26 + wave(t, 3.1) * 7 * k], mouth: Math.sin(t * .6) > .5 ? 'chew' : 'flat' };
    if (hm === 'rage') him = { ...him, ...(v < 1.6 ? { L: [60, -196], R: [60, -196], hr: sn(v * 26) * 7, y: -Math.abs(sn(v * 12)) * 10, raw: [sn(v * 60) * 3, 0, 0] } : { L: [34 + Math.abs(sn(v * 13)) * 40, -20], R: [34 + Math.abs(sn(v * 13)) * 40, -20], y: -Math.abs(sn(v * 13)) * 8, raw: [sn(v * 50) * 2, 0, 0] }) };
    else if (hm === 'laugh' && ev === 'win') him = { ...him, L: [150, 8], R: [150, 8], y: -Math.abs(sn(v * 9)) * 16 };
    else if (hm === 'love') him = { ...him, R: [62, -204], blush: 1 }; else if (hm === 'shy') him = { ...him, L: [56, -198], R: [56, -198], hr: 7 };
    else if (hm === 'sing') him = { ...him, hr: sn(v * 5) * 9 };
    else if (l && l[0] === 'him' && this.kind === 'ask') him = { ...him, R: [66 + sn(v * 4) * 14, -72 + sn(v * 6) * 24] };
    if (ev === 'die' && !l) him = { ...him, eyes: 'shut', hr: 9, mouth: 'sad' };
    /* tucked up with her laptop, joining in with everything */
    let her = { look: -.5 + Math.sin(t * .7) * .3, hr: -5 + wave(t, .9) * 2, L: [18, -46], R: [22, -120 + wave(t, 1.3) * 3], eyes: Math.sin(t * .45) > .75 ? 'happy' : 'open', mouth: 'smile' };
    if (sm === 'sing') her = { ...her, look: 0, R: [74, -204], L: [116 + sn(v * 4) * 30, 8], hr: sn(v * 4) * 10, rot: sn(v * 4) * 5, y: -Math.abs(sn(v * 4)) * 9 };
    else if (sm === 'laugh') her = { ...her, L: ev === 'win' ? [150, 8] : [28, -112], R: ev === 'win' ? [150, 8] : [28, -112], y: -Math.abs(sn(v * 9)) * 10 };
    else if (sm === 'love') her = { ...her, L: [38, -132], R: [38, -132] }; else if (sm === 'shy') her = { ...her, L: [56, -198], R: [56, -198] }; else if (sm === 'cross') her = { ...her, L: [56, -118], R: [56, -118] };
    else if (sm === 'shock') her = { ...her, L: [66, -198], R: [66, -198] }; else if (sm === 'sleepy') her = { ...her, hr: -14, L: [16, -20], R: [16, -20] };
    else if (l && l[0] === 'her') her = { ...her, L: [48 + sn(v * 5) * 14, -56 + sn(v * 7) * 20] };
    const mic = sm === 'sing' ? singMic : ''; if (this.mic !== mic && Room.scene === 'stream' && !Room.going) { this.mic = mic; Room.put(Room.c.her.p.Rh, mic); }
    if (e < .4 && ev === 'win') him.mouth = 'big'; return { him, her };
  },
};

/* ---------- doomscrolling: a phone each, and whatever floats up out of them ---------- */
const FEEDPICS = [() => at(0, 0, FOOD.maggi.art, .62), () => at(0, 0, FOOD.bingsu.art, .7), () => at(0, 4, sleepyPlush, .72), () => at(0, 4, headArtSmall(), 1), () => at(0, 0, ball, .95), () => at(0, 26, flacon(SCENTS.cherry), .85), () => at(0, 2, STICKERS.ghost[1], .8), () => monkey(0, 0, '#d8344c', .85), () => at(0, 2, flutter(0, 0, 1.3, '#f59cc7', '#fff'), 1), () => `<rect x="-22" y="-22" width="44" height="44" rx="4" fill="#ffd98a" ${O3}/><path d="M-10-6v5M10-6v5M-10 9H10" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`];
const headArtSmall = () => `<path d="M-26 8L-30-24L-12-14H12L30-24L26 8Q22 26 0 26Q-22 26-26 8Z" fill="#e8a24a" ${O3}/><path d="M-12-2v5M12-2v5M-6 11Q0 16 6 11M-34 8h12M34 8h-12" stroke="${INK}" stroke-width="4" stroke-linecap="round" fill="none"/>`;
const feedCard = i => `<path d="M-38-50H38Q46-50 46-42V48Q46 56 38 56H-38Q-46 56-46 48V-42Q-46-50-38-50Z" fill="#fffaf4" ${O3}/><path d="M-38-42H38V28H-38Z" fill="${['#c9f2e9', '#f9d3e6', '#e5d6f7', '#ffe9b8'][i % 4]}"/><g transform="translate(0 -7)">${FEEDPICS[i % FEEDPICS.length]()}</g><g transform="translate(-28 42) scale(.24)"><path d="${heartPath}" fill="#e0344f"/></g><path d="M-14 42H26" stroke="#b9a9bd" stroke-width="5" stroke-linecap="round"/>`;
const Scroll = {
  at: 0, n: 0, order: [],
  enter() { this.at = performance.now() + 900; }, 
  tick(ts) {
    if (ts < this.at) return; const u = (ts - Room.began) / 1000 % 15, who = this.n++ % 2 ? 'him' : 'her', [x, y] = Room.headOf(who), d = who === 'him' ? -1 : 1; this.at = ts + 1500;
    if (!this.order.length) this.order = FEEDPICS.map((_, i) => i).sort(() => Math.random() - .5); const art = feedCard(this.order.pop());
    /* a good one gets sent straight across to the other phone */
    if (u > 6 && u < 11) { const [ox, oy] = Room.headOf(who === 'him' ? 'her' : 'him'); Room.spawn('art', x, y + 80, { art, vx: (ox - x) / 1.3, vy: -330, g: 510, s: .8, life: 1.3, spin: -d * 14, done: () => { if (Room.scene === 'scroll' || Room.scene === 'scrollup') Room.spawn(pick(['heart', 'ha']), ox - d * 74, oy - 40, { vy: -40, life: 1.2, s: .7 }); } }); }
    else Room.spawn('art', x + d * 70, y + 60, { art, vx: d * 24, vy: -86, s: .82, life: 2.9, sway: 9 });
  },
  hold: { him: ['', at(0, -8, phoneBack('#37323e'))], her: [at(0, -8, phoneBack('#f59cc7')), ''] },
  pose(t, u = 1) {
    const v = u % 15, flick = Math.pow(Math.max(0, sn(t * 3.4)), 6) * 9, flick2 = Math.pow(Math.max(0, sn(t * 2.9 + 1)), 6) * 9, base = { him: { look: .5, hr: 7, hy: 4, L: [18, -40], R: [34, -140 - flick], mouth: 'flat', eyes: Math.sin(t * .7) > .85 ? 'meh' : 'open' }, her: { look: -.5, hr: -8, hy: 4, R: [18, -40], L: [34, -140 - flick2], mouth: 'smile', eyes: 'open' } };
    if (v < 5) return base; if (v < 6) return { him: base.him, her: { ...base.her, mouth: 'oh', eyes: 'open', hy: -3 } };
    /* look at this one */
    if (v < 8.6) return { her: { ...base.her, x: -14, look: -1.6, hr: -11, L: [70, -92], eyes: 'happy', mouth: 'open', blush: .8 }, him: { ...base.him, x: 12, look: 1.8, hr: 11, mouth: v > 7.2 ? 'big' : 'oh', eyes: v > 7.2 ? 'happy' : 'open' } };
    if (v < 11) return { him: { ...giggling(v, 7), R: [34, -140] }, her: { ...giggling(v + .4, 7), L: [34, -140] } };
    return { him: { ...base.him, x: 12, hr: 13, eyes: Math.sin(t * .9) > .4 ? 'meh' : 'open' }, her: { ...base.her, x: -14, hr: -17, look: -.2, eyes: Math.sin(t * .9) > .2 ? 'meh' : 'open' } };
  },
};

/* ---------- joining it all up ---------- */
PLACES.stream = { get n() { return hisName().replace('room', 'stream'); }, go: 'Joining the call', about: 'Dota 2, CS2 and Bloons, live just for you', inside: 'his', only: 'stream', w: 1700, lo: 560, hi: 1160, home: 850, in: 760, art: streamArt, fore: streamFore, enter: () => Stream.show(), idle: ['stream'], spots: { setup: { him: [705, 775], her: [995, 775], cam: 850, sit: 1 } } };
PLACEORDER.splice(2, 0, 'stream');
PLACEICON.stream = `<rect x="-50" y="-36" width="100" height="66" rx="9" fill="#150c1c"/><rect x="-42" y="-28" width="84" height="50" rx="3" fill="#3f7a4c"/><g transform="translate(-14 2) scale(.9)">${loon('#e2263a')}</g><g transform="translate(18 0) scale(.62)">${monkey(0, 0, '#4a63c9')}</g><path d="M-16 40H16" stroke="#150c1c" stroke-width="8" stroke-linecap="round"/><circle cx="40" cy="-30" r="9" fill="#e0344f"/>`;
Object.assign(SCENES, {
  stream: { name: 'Watching him stream', spot: 'setup', panel: 1, quiet: 1, wear: { him: headset }, words: /\b((?:watch(?:ed|ing)? )?(?:(?:him|her|you|me) )?(?:play(?:ed|ing)? |stream(?:ed|ing)? )?(?:some )?(?:dota(?: ?2)?|cs ?2|cs ?go|counter-?strike|bloons|btd ?6?)|(?:watch(?:ed|ing)? )?(?:his|her|my|your|the) (?:live ?)?streams?|(?:he|she) (?:was )?stream(?:s|ed|ing)|livestream\w*|discord call)\b/gi, enter: () => Stream.enter(), tick: ts => Stream.tick(ts), pose: t => Stream.pose(t) },
  scroll: { name: 'Doomscrolling', spot: 'bed', dim: 1, hold: Scroll.hold, front: () => blanket(1617, 714, 172), words: /\b(doom ?-?scroll\w*|scroll(?:ed|ing)?|tik ?toks?|reels|instagram|on our phones|brain ?rot)\b/gi, enter: () => Scroll.enter(), tick: ts => Scroll.tick(ts), pose: (t, u) => Scroll.pose(t, u) },
  scrollup: { name: 'Doomscrolling', spot: 'any', hidden: 1, moment: 13, hold: Scroll.hold, enter: () => Scroll.enter(), tick: ts => Scroll.tick(ts), pose: (t, u) => Scroll.pose(t, u) },
});
{ const first = ['stream', 'scroll'], all = Object.entries(SCENES).sort((a, b) => first.includes(b[0]) - first.includes(a[0])); for (const [k] of all) delete SCENES[k]; for (const [k, s] of all) SCENES[k] = s; }
/* a phone lies about in every room with somewhere to flop */
for (const [id, x, y, c, r] of [['bedroom', 1690, 700, '#f59cc7', -64], ['living', 1752, 652, '#8c68cb', -72], ['his', 2196, 700, '#37323e', -60]]) { const P = PLACES[id], art = P.art; P.art = () => art() + phoneFlat(x, y, c, r); P.idle.push('scroll', 'scroll'); }

const buzz = line => { if (Room.scene === 'stream') { Stream.now = null; Stream.mark(null); Talk.start({ lines: line }); Stream.next = performance.now() + 5000; } };
const LEDS = ['#5fd3c1', '#f27fb8', '#8c68cb', '#ffb03a', '#e0344f'];
Object.assign(TOUCH, {
  phone: (el, R) => { boing(el, R); R.play('scroll', null, 60); }, hisdesk: () => Stream.open(),
  streamscreen: () => { const k = Object.keys(GAMES); Stream.play(k[(k.indexOf(Stream.game) + 1) % k.length]); },
  pctower: () => { Stream.led = ((Stream.led || 0) + 1) % LEDS.length; document.body.style.setProperty('--led', LEDS[Stream.led]); }, ledstrip: () => TOUCH.pctower(),
  gamechair: (el, R) => { boing(el, R); buzz([['him', pick(['It’s ergonomic, gorgeous', 'I’ve been in this chair since lunch']), 'tease', 'laugh']]); }, streamguitar: (el, R) => { R.jiggle(el, 'wiggle', 1500); R.burst(456, 480, 'note', 6); },
  streamdesk: (el, R) => { R.jiggle(el, 'clack', 900); R.burst(700, 780, 'spark', 5); buzz([['her', 'So loud! Is that you or rain?', 'tease', 'laugh']]); }, streamcan: (el, R) => { boing(el, R); R.burst(556, 740, 'fizz', 6); buzz(pick([[['him', 'Zero sugar. Fuel of champions', 'happy'], ['her', 'Fuel of batteries', 'meh', 'laugh']], [['him', 'I’d share if you were here, gorgeous', 'tease'], ['her', 'Thank goodness I’m over here', 'laugh', 'shock']]])); },
  hermoon: (el, R) => { R.jiggle(el, 'wish', 1500); buzz([['her', 'Can you see the moon from yours?', 'shy'], ['him', 'I can now. She’s on my screen', 'love', 'shy']]); }, fairy: el => toast(el.classList.toggle('off') ? 'Fairy lights off' : 'Fairy lights on'), herplush: (el, R) => { boing(el, R); R.burst(1545, 400, 'heart', 5); buzz([['her', 'They’re watching too', 'happy'], ['him', 'Okay, three viewers', 'laugh', 'laugh']]); },
  hersnacks: (el, R) => { boing(el, R); R.burst(1300, 620, 'corn', 6); buzz([['him', 'I can hear the crunching, pretty girl', 'laugh'], ['her', 'That’s the game', 'tease', 'laugh']]); }, herlaptop: (el, R) => { R.start('her', 'kiss'); },
});
Object.assign(TALKS, {
  scr1: { during: ['scroll', 'scrollup'], lines: [['her', 'Look at this one', 'laugh'], ['him', 'You sent me that yesterday', 'tease'], ['her', 'And it’s STILL funny', 'laugh', 'laugh']] },
  scr2: { during: ['scroll', 'scrollup'], lines: [['him', 'This is so us', 'laugh'], ['her', 'That’s two raccoons in a bin', 'meh'], ['him', 'Exactly', 'love', 'laugh']] },
  scr3: { during: ['scroll'], lines: [['her', 'What time is it?', 'shock'], ['him', 'Three in the morning', 'meh'], ['her', 'One more, then sleep', 'tease', 'laugh']] },
  scr4: { during: ['scroll', 'scrollup'], lines: [['her', 'Did you see the one I sent you?', 'happy'], ['him', 'You sent me forty-seven today, gorgeous', 'laugh'], ['her', 'The good one', 'cross', 'laugh']] },
  scr5: { during: ['scroll'], lines: [['him', 'My thumb hurts', 'meh'], ['her', 'Use the other thumb', 'tease', 'laugh']] },
  scr6: { during: ['scroll', 'scrollup'], lines: [['her', 'This man irons his socks', 'shock'], ['him', 'SQUARE!', 'laugh', 'laugh']] },
  scr7: { during: ['scroll'], lines: [['him', 'We should try this recipe', 'happy'], ['her', 'We saved two hundred recipes', 'tease'], ['him', 'And we’ll make maggi goreng', 'love', 'laugh']] },
  scr8: { during: ['scroll'], lines: [['her', 'Why am I crying at a duck video?', 'cross'], ['him', 'Come here, pretty girl. Show me the duck', 'love', 'shy']] },
  his6: { at: ['his'], lines: [['her', 'Are you streaming tonight?', 'happy'], ['him', 'Only if my favourite viewer’s coming', 'love', 'shy']] },
});
