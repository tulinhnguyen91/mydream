/* Tranh minh hoạ gốc cho nhân vật hư cấu JK. Không dùng ảnh người thật. */
const ART = (() => {
  const rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647);
  const lg = (id, stops, x2 = 0, y2 = 1) =>
    `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map((c, i) => `<stop offset="${i / (stops.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const rg = (id, a, b, o = 1) =>
    `<radialGradient id="${id}"><stop offset="0" stop-color="${a}" stop-opacity="${o}"/><stop offset="1" stop-color="${b}" stop-opacity="0"/></radialGradient>`;
  const svg = (defs, body) => `<svg viewBox="0 0 240 300" xmlns="http://www.w3.org/2000/svg" role="img" preserveAspectRatio="xMidYMid slice"><defs>${defs}</defs>${body}</svg>`;

  const head = (hood = '#1d1c2b') => `
<path d="M14 100 C17 79 33 71 50 71 C67 71 83 79 86 100Z" fill="${hood}"/>
<path d="M40 71 L50 81 L60 71" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="2"/>
<rect x="44" y="58" width="12" height="15" rx="5" fill="#e6b393"/>
<ellipse cx="33.5" cy="48" rx="3.5" ry="5" fill="#f1c6a8"/><ellipse cx="66.5" cy="48" rx="3.5" ry="5" fill="#f1c6a8"/>
<ellipse cx="50" cy="46" rx="16.5" ry="19.5" fill="#f6d2b8"/>
<path d="M32 47 C28 22 42 15 53 16 C67 17 74 27 68 47 C66 38 64 34 61 31 C57 36 49 38 42 36 C39 35 37 33 36 31 C34 36 33 41 32 47Z" fill="#191624"/>
<path d="M42 35 C46 32 49 28 50 24 M55 34 C57 30 58 27 58 24" stroke="#3a3352" stroke-width="1.3" fill="none"/>
<path d="M40.5 47.5 q3.2 -3 6.4 0" stroke="#2a2233" stroke-width="1.7" fill="none" stroke-linecap="round"/>
<path d="M53 47.5 q3.2 -3 6.4 0" stroke="#2a2233" stroke-width="1.7" fill="none" stroke-linecap="round"/>
<ellipse cx="41" cy="53" rx="3.5" ry="2" fill="#f49ab0" opacity=".45"/><ellipse cx="59" cy="53" rx="3.5" ry="2" fill="#f49ab0" opacity=".45"/>
<path d="M46 57 q4 3.2 8 0" stroke="#b0605f" stroke-width="1.5" fill="none" stroke-linecap="round"/>
<circle cx="66.8" cy="54" r="1.5" fill="#e8ecff"/>`;

  const avatar = () => `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="JK"><defs>${lg('avbg', ['#6d7cff', '#ffb3c7'], 1, 1)}<clipPath id="avc"><circle cx="50" cy="50" r="50"/></clipPath></defs><g clip-path="url(#avc)"><rect width="100" height="100" fill="url(#avbg)"/><circle cx="80" cy="20" r="9" fill="#fff6d6" opacity=".8"/><circle cx="84" cy="17" r="8" fill="#9aa0ff" opacity=".9"/>${head()}</g></svg>`;

  const stars = (n, seed, h = 150) => { const r = rnd(seed); let s = ''; for (let i = 0; i < n; i++) s += `<circle cx="${(r() * 240).toFixed(1)}" cy="${(r() * h).toFixed(1)}" r="${(r() * 1.2 + .3).toFixed(2)}" fill="#fff" opacity="${(r() * .6 + .3).toFixed(2)}"/>`; return s; };
  const skyline = (y, col, seed, win) => { const r = rnd(seed); let s = '', x = -5; while (x < 245) { const w = 14 + r() * 22, h = 30 + r() * 70; s += `<rect x="${x.toFixed(1)}" y="${(y - h).toFixed(1)}" width="${w.toFixed(1)}" height="${(h + 60).toFixed(1)}" fill="${col}"/>`; if (win) for (let wy = y - h + 6; wy < y - 4; wy += 8) for (let wx = x + 3; wx < x + w - 4; wx += 6) if (r() < .35) s += `<rect x="${wx.toFixed(1)}" y="${wy.toFixed(1)}" width="2.5" height="3.5" fill="${win}" opacity="${(r() * .6 + .4).toFixed(2)}"/>`; x += w + 1; } return s; };

  const scenes = {
    cafe: () => svg(lg('cf1', ['#2a1c2e', '#3d2620', '#1a110d']) + rg('cf2', '#ffcf7a', '#ffcf7a', .55) + lg('cf3', ['#8a5434', '#5d3520']),
      `<rect width="240" height="300" fill="url(#cf1)"/><rect x="20" y="24" width="200" height="120" rx="6" fill="#141a33"/>${stars(18, 7, 120).replace(/cy="/g, 'cy="2')}<circle cx="120" cy="60" r="110" fill="url(#cf2)"/><path d="M20 84 H220 M120 24 V144" stroke="#2a1c2e" stroke-width="5"/><text x="58" y="70" font-family="Patrick Hand, cursive" font-size="17" fill="#ffd77a" opacity=".9">Moonlight</text>
<rect x="0" y="200" width="240" height="100" fill="url(#cf3)"/><path d="M0 200 H240" stroke="#a8693f" stroke-width="2"/>
<ellipse cx="96" cy="262" rx="42" ry="8" fill="#000" opacity=".3"/><path d="M62 128 L130 128 L122 258 L70 258Z" fill="#e9f3ff" opacity=".35" stroke="#fff" stroke-opacity=".6"/><path d="M66 170 L126 170 L122 254 L70 254Z" fill="#5a2f1d" opacity=".85"/><rect x="74" y="150" width="18" height="16" rx="3" fill="#fff" opacity=".5" transform="rotate(-12 83 158)"/><rect x="98" y="156" width="16" height="15" rx="3" fill="#fff" opacity=".45" transform="rotate(10 106 163)"/><rect x="58" y="120" width="76" height="10" rx="4" fill="#f4f8ff" opacity=".7"/><path d="M104 120 L114 70" stroke="#ff8fae" stroke-width="5" stroke-linecap="round"/>
<rect x="73" y="196" width="46" height="30" rx="4" fill="#fffaf0" transform="rotate(-6 96 211)"/><text x="76" y="218" font-family="Patrick Hand, cursive" font-size="15" fill="#c2414b" transform="rotate(-6 96 211)">Cố lên!</text>
<rect x="150" y="226" width="62" height="40" rx="10" fill="#e8a64e"/><path d="M150 236 q31 -18 62 0" fill="#f6c46e"/><path d="M160 234 q8 8 18 -2 q8 8 20 0" stroke="#fff1b8" stroke-width="3" fill="none"/>`),

    selfie: () => svg(lg('sf1', ['#4a3b8f', '#c86fa0', '#ffc6a8']) + '<clipPath id="sfc"><rect x="18" y="18" width="204" height="210" rx="4"/></clipPath>',
      `<rect width="240" height="300" fill="#fbf7f2"/><g clip-path="url(#sfc)"><rect x="18" y="18" width="204" height="210" fill="url(#sf1)"/><circle cx="50" cy="60" r="18" fill="#fff" opacity=".18"/><circle cx="190" cy="80" r="26" fill="#fff" opacity=".14"/><circle cx="170" cy="40" r="9" fill="#fff" opacity=".25"/><g transform="translate(15 48) scale(2.1)">${head('#22203a')}</g></g><text x="120" y="268" text-anchor="middle" font-family="Patrick Hand, cursive" font-size="20" fill="#3b3250">JK · bằng chứng</text>`),

    gym: () => svg(lg('gy1', ['#1e2a3d', '#0d1219']) + lg('gy2', ['#2e3a4c', '#1a2230']),
      `<rect width="240" height="300" fill="url(#gy1)"/>${[30, 80, 130, 180].map(x => `<rect x="${x}" y="20" width="44" height="150" fill="#2b3b55" opacity=".55"/><rect x="${x + 4}" y="24" width="8" height="142" fill="#9fc3ff" opacity=".12"/>`).join('')}<rect y="170" width="240" height="130" fill="url(#gy2)"/><path d="M0 170 H240" stroke="#4b6a99" stroke-width="2"/>
<rect x="20" y="150" width="200" height="8" rx="3" fill="#3c4a60"/>${[34, 62, 90, 118, 146, 174, 200].map((x, i) => `<rect x="${x}" y="${136 - i}" width="8" height="${14 + i}" rx="2" fill="#11161f"/>`).join('')}
<ellipse cx="120" cy="262" rx="90" ry="10" fill="#000" opacity=".35"/><rect x="58" y="226" width="124" height="10" rx="4" fill="#b9c4d6"/><rect x="40" y="200" width="22" height="62" rx="6" fill="#151b25" stroke="#3e4b5f"/><rect x="62" y="208" width="12" height="46" rx="4" fill="#1d2532"/><rect x="178" y="200" width="22" height="62" rx="6" fill="#151b25" stroke="#3e4b5f"/><rect x="166" y="208" width="12" height="46" rx="4" fill="#1d2532"/><text x="51" y="236" text-anchor="middle" font-size="9" fill="#ffd77a" font-family="sans-serif" transform="rotate(-90 51 232)">20KG</text>
<path d="M150 270 q20 -30 60 -20 l-6 30 q-30 -6 -54 -10z" fill="#e7577d"/><rect x="24" y="230" width="16" height="36" rx="5" fill="#7fd6ff" opacity=".8"/><rect x="27" y="224" width="10" height="7" rx="2" fill="#ddd"/>`),

    practice: () => svg(lg('pr1', ['#d9dde6', '#a9b1c2']) + lg('pr2', ['#b47a4c', '#7a4c2c']),
      `<rect width="240" height="300" fill="url(#pr1)"/><rect x="10" y="30" width="220" height="150" fill="#c7d4ea" stroke="#8d98ad" stroke-width="3"/>${[60, 120, 180].map(x => `<path d="M${x} 30 V180" stroke="#8d98ad" stroke-width="2"/>`).join('')}<path d="M20 40 L70 170 M130 40 L170 170" stroke="#fff" stroke-opacity=".5" stroke-width="6"/>
<path d="M0 180 H240 V300 H0Z" fill="url(#pr2)"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${120 - (i - 2.5) * 20} 180 L${120 - (i - 2.5) * 90} 300" stroke="#5e3920" stroke-opacity=".35"/>`).join('')}
<rect x="22" y="130" width="34" height="56" rx="4" fill="#1b1b22"/><circle cx="39" cy="150" r="10" fill="#33333d"/><circle cx="39" cy="174" r="6" fill="#33333d"/>
<path d="M120 250 q30 -26 74 -6 q-10 24 -50 26 q-20 0 -24 -20z" fill="#2c2f45"/><path d="M150 236 q8 -10 22 -4" stroke="#55597a" stroke-width="3" fill="none"/>
<rect x="88" y="214" width="14" height="40" rx="5" fill="#9ee6ff" opacity=".85"/><rect x="90" y="208" width="10" height="7" rx="2" fill="#2b6bd6"/><ellipse cx="95" cy="256" rx="12" ry="3" fill="#000" opacity=".2"/>`),

    studio: () => svg(lg('st1', ['#1b1530', '#0b0a14']) + rg('st2', '#ff9ec0', '#ff9ec0', .4),
      `<rect width="240" height="300" fill="url(#st1)"/>${Array.from({ length: 60 }, (_, i) => `<rect x="${(i % 10) * 24 + 2}" y="${Math.floor(i / 10) * 24 + 10}" width="20" height="20" rx="3" fill="#251d40"/>`).join('')}<circle cx="120" cy="110" r="110" fill="url(#st2)"/>
<rect x="114" y="150" width="12" height="110" fill="#38354a"/><ellipse cx="120" cy="264" rx="40" ry="8" fill="#2a2838"/><rect x="96" y="70" width="48" height="84" rx="24" fill="#cfd2de"/><rect x="100" y="74" width="40" height="76" rx="20" fill="url(#st1)" opacity=".5"/>${[84, 96, 108, 120, 132, 144].map(y => `<path d="M100 ${y} H140" stroke="#9aa0b8" stroke-width="1.2"/>`).join('')}<circle cx="120" cy="112" r="48" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="4"/><circle cx="120" cy="112" r="44" fill="#000" opacity=".18"/>
<path d="M170 226 q0 -40 34 -40 q34 0 34 40" fill="none" stroke="#e2e2ee" stroke-width="7" transform="translate(-28 10)"/><rect x="136" y="228" width="16" height="26" rx="6" fill="#e7577d"/><rect x="194" y="228" width="16" height="26" rx="6" fill="#e7577d"/>
<rect x="0" y="270" width="240" height="30" fill="#14121f"/>${Array.from({ length: 24 }, (_, i) => `<circle cx="${8 + i * 10}" cy="284" r="2" fill="${['#7cf2c0', '#ffd77a', '#ff7f9c'][i % 3]}"/>`).join('')}`),

    river: () => svg(lg('rv1', ['#0b1030', '#2b2560', '#7a4a8a']) + lg('rv2', ['#1a1d45', '#090b1d']),
      `<rect width="240" height="300" fill="url(#rv1)"/>${stars(40, 3, 110)}<circle cx="190" cy="50" r="14" fill="#fff3c4"/><circle cx="196" cy="45" r="12" fill="#151a40"/>${skyline(170, '#12143a', 11, '#ffd77a')}
<rect y="170" width="240" height="130" fill="url(#rv2)"/><path d="M-10 160 Q60 120 120 160 Q180 120 250 160" stroke="#cfd6ff" stroke-width="2" fill="none"/><rect x="-10" y="158" width="260" height="6" fill="#2c2f60"/>${Array.from({ length: 26 }, (_, i) => `<circle cx="${i * 10}" cy="160" r="1.8" fill="${i % 2 ? '#ff9ec0' : '#7cd8ff'}"/>`).join('')}
${Array.from({ length: 30 }, (_, i) => { const r = rnd(i + 5); return `<rect x="${(r() * 240).toFixed(0)}" y="${(178 + r() * 110).toFixed(0)}" width="${(10 + r() * 30).toFixed(0)}" height="2" rx="1" fill="${r() < .5 ? '#ffd77a' : '#ff9ec0'}" opacity="${(.2 + r() * .4).toFixed(2)}"/>`; }).join('')}`),

    stage: () => svg(lg('sg1', ['#090611', '#1a0f2e']) + lg('sg2', ['#fff', '#fff0'], 0, 1),
      `<rect width="240" height="300" fill="url(#sg1)"/>${[[40, '#7cd8ff'], [120, '#ffd77a'], [200, '#ff9ec0']].map(([x, c]) => `<path d="M${x} 0 L${x - 60} 220 L${x + 60} 220Z" fill="${c}" opacity=".18"/><circle cx="${x}" cy="4" r="8" fill="${c}"/>`).join('')}
<rect x="20" y="180" width="200" height="14" fill="#2b1d47"/><path d="M110 180 q10 -34 20 0z" fill="#16101f"/><circle cx="120" cy="140" r="7" fill="#16101f"/><path d="M112 150 L128 150 L132 180 L108 180Z" fill="#16101f"/>
${(() => { const r = rnd(9); let s = ''; for (let i = 0; i < 260; i++) { const y = 200 + r() * 100; s += `<circle cx="${(r() * 240).toFixed(1)}" cy="${y.toFixed(1)}" r="${(1 + (y - 200) / 40).toFixed(2)}" fill="${r() < .85 ? '#5ff0e0' : '#ffd77a'}" opacity="${(.4 + r() * .6).toFixed(2)}"/>`; } return s; })()}`),

    window: () => svg(lg('wn1', ['#0c1430', '#2a2a6a', '#b45a7a']),
      `<rect width="240" height="300" fill="#2a2433"/><rect x="24" y="24" width="192" height="190" fill="url(#wn1)"/>${stars(20, 21, 90).replace(/cx="/g, 'cx="2')}${skyline(214, '#101233', 17, '#ffe6a0')}<path d="M150 214 L160 90 L170 214Z" fill="none" stroke="#ff5a4e" stroke-width="2.5"/><path d="M152 180 H168 M154 150 H166 M157 120 H163" stroke="#ff5a4e" stroke-width="2"/><circle cx="160" cy="88" r="3" fill="#fff"/>
<rect x="24" y="24" width="192" height="190" fill="none" stroke="#8f8297" stroke-width="8"/><path d="M120 24 V214" stroke="#8f8297" stroke-width="5"/><rect x="0" y="230" width="240" height="70" fill="#efe6dc"/><path d="M0 230 q120 -14 240 0" fill="#fff"/><rect x="160" y="240" width="50" height="36" rx="4" fill="#3a6b5e"/><text x="168" y="263" font-family="sans-serif" font-size="9" fill="#fff">matcha</text>`),

    airport: () => svg(lg('ap1', ['#ffb36b', '#ff7f9c', '#6b5bb0']),
      `<rect width="240" height="300" fill="#d7d9e2"/><rect x="20" y="30" width="200" height="200" rx="20" fill="url(#ap1)"/><rect x="20" y="170" width="200" height="60" fill="#47436b"/><path d="M20 170 H220" stroke="#ffd77a" stroke-width="2" opacity=".6"/>
<g transform="translate(70 128)"><path d="M0 22 L120 14 q14 0 14 8 q0 8 -14 8 L0 30Z" fill="#f4f6ff"/><path d="M50 22 L84 -6 L96 -6 L74 22Z" fill="#dfe3f7"/><path d="M54 30 L78 52 L90 52 L76 30Z" fill="#c7cdea"/><path d="M4 22 L-6 -4 L6 -4 L18 22Z" fill="#7c8ce8"/>${[30, 42, 54, 66, 78, 90, 102].map(x => `<circle cx="${x}" cy="21" r="1.6" fill="#47436b"/>`).join('')}</g>
<rect x="20" y="30" width="200" height="200" rx="20" fill="none" stroke="#b9bccb" stroke-width="10"/><rect x="0" y="250" width="240" height="50" fill="#9a9db0"/><rect x="40" y="236" width="40" height="30" rx="5" fill="#1d1c2b"/><rect x="52" y="226" width="16" height="12" rx="3" fill="none" stroke="#1d1c2b" stroke-width="3"/>`),

    necklace: () => svg(lg('nk1', ['#1c2350', '#0e122c']) + lg('nk2', ['#fff2b8', '#e6b84f', '#b98a2a'], 1, 1),
      `<rect width="240" height="300" fill="url(#nk1)"/><rect x="30" y="60" width="180" height="190" rx="14" fill="#161c40" stroke="#2c3570" stroke-width="3"/><path d="M60 70 Q120 230 180 70" fill="none" stroke="#e6c46a" stroke-width="2" stroke-dasharray="3 2"/>
<g transform="translate(120 172)"><circle r="26" fill="url(#nk2)"/><circle cx="11" cy="-7" r="23" fill="#161c40"/><circle cx="-16" cy="-10" r="2" fill="#fff"/></g>${stars(14, 41, 300)}<text x="120" y="282" text-anchor="middle" font-family="Patrick Hand, cursive" font-size="16" fill="#ffd77a">Gửi người viết chữ Cố lên</text>`),

    pho: () => svg(lg('ph1', ['#e9d6bd', '#cdb393']) + rg('ph2', '#e8a855', '#b36b2a'),
      `<rect width="240" height="300" fill="url(#ph1)"/>${Array.from({ length: 8 }, (_, i) => `<path d="M0 ${i * 40 + 10} H240" stroke="#b99b76" stroke-opacity=".4"/>`).join('')}<circle cx="120" cy="150" r="96" fill="#f7f4ee"/><circle cx="120" cy="150" r="96" fill="none" stroke="#3f6fb5" stroke-width="5" stroke-dasharray="10 8"/><circle cx="120" cy="150" r="80" fill="#c98a3c"/><circle cx="120" cy="150" r="80" fill="url(#ph2)" opacity=".5"/>
${Array.from({ length: 14 }, (_, i) => `<path d="M${60 + i * 9} ${110 + (i % 3) * 8} q20 30 -6 70" stroke="#fbf3df" stroke-width="3" fill="none" opacity=".9"/>`).join('')}${[[95, 120], [140, 130], [110, 175], [150, 170]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="18" ry="11" fill="#8a4a3a" transform="rotate(20 ${x} ${y})"/>`).join('')}
${(() => { const r = rnd(4); let s = ''; for (let i = 0; i < 26; i++) s += `<circle cx="${(70 + r() * 100).toFixed(0)}" cy="${(105 + r() * 90).toFixed(0)}" r="${(3 + r() * 3).toFixed(1)}" fill="none" stroke="#5fae4c" stroke-width="2.2"/>`; return s; })()}<path d="M150 20 L60 290 M164 22 L74 292" stroke="#7a4b2a" stroke-width="5" stroke-linecap="round"/>`),

    porridge: () => svg(lg('pg1', ['#f3e5d7', '#e2cdb8']),
      `<rect width="240" height="300" fill="url(#pg1)"/><path d="M80 110 q-14 -24 4 -44 q14 -18 -2 -40 M120 104 q-14 -24 4 -44 q14 -18 -2 -40 M160 110 q-14 -24 4 -44 q14 -18 -2 -40" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>
<ellipse cx="120" cy="150" rx="86" ry="24" fill="#f7f0e3"/><path d="M34 150 q6 90 86 94 q80 -4 86 -94z" fill="#fff" stroke="#e7d8c4" stroke-width="2"/><path d="M50 196 q70 30 140 0" stroke="#8bc0d9" stroke-width="5" fill="none"/><ellipse cx="120" cy="152" rx="76" ry="18" fill="#f5ecd2"/>${[[100, 150], [130, 146], [148, 156]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#5fae4c"/>`).join('')}<ellipse cx="116" cy="154" rx="10" ry="5" fill="#d7a35b"/>
<path d="M170 140 L222 260" stroke="#c9ced8" stroke-width="7" stroke-linecap="round"/><ellipse cx="166" cy="134" rx="14" ry="8" fill="#d9dde6" transform="rotate(60 166 134)"/><rect x="70" y="262" width="100" height="22" rx="4" fill="#fff" opacity=".85"/><text x="120" y="278" text-anchor="middle" font-family="Patrick Hand, cursive" font-size="14" fill="#c2414b">Ăn hết nha! — JK</text>`),

    food: () => svg(lg('fd1', ['#2b1f2f', '#151018']),
      `<rect width="240" height="300" fill="url(#fd1)"/><ellipse cx="120" cy="170" rx="100" ry="70" fill="#d9dde6"/><ellipse cx="120" cy="166" rx="86" ry="58" fill="#c7322f"/>${(() => { const r = rnd(12); let s = ''; for (let i = 0; i < 16; i++) { const x = 60 + r() * 120, y = 130 + r() * 70, a = r() * 180; s += `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="30" height="11" rx="5.5" fill="#f2cbb0" transform="rotate(${a.toFixed(0)} ${(x + 15).toFixed(0)} ${(y + 5).toFixed(0)})"/>`; } return s; })()}<path d="M90 150 l20 10 M140 180 l20 -6" stroke="#5fae4c" stroke-width="4"/><ellipse cx="150" cy="140" rx="16" ry="13" fill="#fff"/><circle cx="150" cy="140" r="6" fill="#ffc23a"/>`),

    snow: () => svg(lg('sn1', ['#2b3266', '#5a5f9a', '#b9b6d9']),
      `<rect width="240" height="300" fill="url(#sn1)"/>${skyline(230, '#232750', 31, '#ffe6a0')}<rect y="230" width="240" height="70" fill="#eef0fb"/><path d="M170 300 V110" stroke="#1b1d3a" stroke-width="5"/><path d="M152 110 H188 L182 98 H158Z" fill="#1b1d3a"/><path d="M140 122 L200 122 L230 260 L110 260Z" fill="#ffe6a0" opacity=".25"/><circle cx="170" cy="116" r="6" fill="#ffe6a0"/>
${(() => { const r = rnd(8); let s = ''; for (let i = 0; i < 90; i++) s += `<circle cx="${(r() * 240).toFixed(1)}" cy="${(r() * 300).toFixed(1)}" r="${(r() * 2.4 + .6).toFixed(1)}" fill="#fff" opacity="${(.5 + r() * .5).toFixed(2)}"/>`; return s; })()}<path d="M40 262 q14 -6 28 0 M80 270 q12 -6 24 0" stroke="#c9cde8" stroke-width="3" fill="none"/>`),

    members: () => svg(lg('mb1', ['#123a4a', '#0b1c2e']),
      `<rect width="240" height="300" fill="url(#mb1)"/><text x="120" y="36" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="14" font-weight="700" fill="#5ff0e0">B</text>
${[['Haneul', '#7cd8ff', 30, 70], ['Dowon', '#ffd77a', 130, 70], ['Seojin', '#b4a0ff', 30, 170], ['Ryu', '#7cf2a0', 130, 170]].map(([n, c, x, y]) => `<rect x="${x}" y="${y}" width="80" height="86" rx="14" fill="#fff" opacity=".07"/><circle cx="${x + 40}" cy="${y + 32}" r="16" fill="${c}"/><path d="M${x + 16} ${y + 70} q24 -28 48 0" fill="${c}"/><text x="${x + 40}" y="${y + 82}" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#dfe">${n}</text>`).join('')}
<text x="120" y="278" text-anchor="middle" font-family="Patrick Hand, cursive" font-size="16" fill="#ffd77a">"Bao giờ cho gặp em dâu?"</text>`),

    moon: () => svg(lg('mn1', ['#070a22', '#1d2160', '#3d2c6e']) + rg('mn2', '#fff1c2', '#fff1c2', .5),
      `<rect width="240" height="300" fill="url(#mn1)"/>${stars(60, 13, 220)}<circle cx="132" cy="110" r="90" fill="url(#mn2)"/><circle cx="132" cy="110" r="42" fill="#fff1c2"/><circle cx="150" cy="100" r="36" fill="#191c58"/>${skyline(300, '#0a0c22', 51, '#ffd77a').replace(/height="(\d+\.?\d*)"/g, (m, h) => `height="${h}"`)}`),

    ring: () => svg(lg('rg1', ['#2b1d3f', '#120c1d']) + lg('rg2', ['#fff', '#e6e9f5', '#9aa2bf'], 1, 1),
      `<rect width="240" height="300" fill="url(#rg1)"/><rect x="60" y="120" width="120" height="110" rx="12" fill="#3a2654"/><path d="M60 140 h120" stroke="#25163a" stroke-width="3"/><rect x="66" y="60" width="108" height="66" rx="12" fill="#4a3168" transform="rotate(-6 120 92)"/><ellipse cx="120" cy="176" rx="40" ry="24" fill="#25163a"/>
<ellipse cx="120" cy="160" rx="26" ry="30" fill="none" stroke="url(#rg2)" stroke-width="7"/><path d="M114 128 l6 -10 l6 10 l-6 6z" fill="#ffe6a0"/><path d="M180 70 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4z" fill="#fff" opacity=".8"/><path d="M50 210 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3z" fill="#ffd77a" opacity=".8"/>`)
  };
  scenes.note = () => svg(lg('nt1', ['#e9eef7', '#c9d2e4']) + lg('nt2', ['#bfe6ff', '#7cc4f0']),
      `<rect width="240" height="300" fill="url(#nt1)"/><rect x="0" y="210" width="240" height="90" fill="#b98a5e"/><path d="M0 210 H240" stroke="#8a5e3a" stroke-width="2"/>
<ellipse cx="88" cy="262" rx="40" ry="8" fill="#000" opacity=".18"/><rect x="58" y="70" width="60" height="190" rx="18" fill="url(#nt2)" opacity=".85"/><rect x="66" y="52" width="44" height="24" rx="6" fill="#2b6bd6"/><rect x="62" y="110" width="52" height="60" fill="#fff" opacity=".25"/>
<g transform="rotate(-8 88 150)"><rect x="54" y="118" width="70" height="66" fill="#ffe46b"/><path d="M54 118 h70 v8 h-70z" fill="#f5d34a"/><text x="60" y="160" font-family="Patrick Hand, cursive" font-size="21" fill="#c2414b">Cố lên!</text><path d="M104 168 q6 -6 12 0" stroke="#c2414b" stroke-width="2" fill="none"/></g>
<rect x="136" y="196" width="88" height="62" rx="8" fill="#f3efe6" stroke="#d9cfbd" stroke-width="2"/><rect x="142" y="202" width="36" height="50" rx="4" fill="#fff"/><circle cx="160" cy="222" r="9" fill="#fff8ec" stroke="#e7dcc8"/><rect x="182" y="202" width="36" height="22" rx="4" fill="#f6c94c"/><path d="M182 202 h10 v22 h-10z" fill="#9a6a2e" opacity=".7"/><rect x="182" y="228" width="36" height="24" rx="4" fill="#7cb35f"/>
<text x="120" y="290" text-anchor="middle" font-family="Patrick Hand, cursive" font-size="15" fill="#5a3a22">10 năm trước</text>`);
  scenes.practice2 = scenes.practice;
  return { avatar, scene: k => (scenes[k] || scenes.moon)(), keys: Object.keys(scenes) };
})();
