/* Elyos — garage des motos : modèles, coloris, échappements, son moteur synthétisé.
   Chargé avant l'application ; le moteur 3D (elyos3d.js) lit ElyMoto.cfg(id) pour construire la moto. */
(function () {
  'use strict';
  /* c : [principale, secondaire, filet] ; rim : jantes ; fr : cadre ; t : nom du coloris */
  const L = (t, a, b, c, rim, fr) => ({ t, c: [a, b, c], rim, fr });
  const BLK = 0x141518, NOIR = 0x0c0c0e, BLANC = 0xf0f1f3, ALU = 0x9aa0a8;
  /* eng : architecture moteur pour le son — i4 (vilebrequin à plat), cp4 (crossplane), i3, v2_45, v2_75, v2_90, t270, box2, f6, elec, ombre */
  const MODELS = {
    zx10r: { name: 'Kawasaki Ninja ZX-10R', label: 'ZX-10R', brand: 'Kawasaki', type: 'sport', cc: 998, hp: 203, eng: 'i4', idle: 1150, red: 14000, hl: 'ninja',
      liv: [L('Vert lime KRT', 0x4cc22c, BLK, BLANC, BLK, BLK), L('Noir intégral', 0x18191c, NOIR, 0x3a3d44, NOIR, NOIR), L('Graphite et vert', 0x4a4e55, BLK, 0x6ad13d, 0x6ad13d, BLK)] },
    zx6r: { name: 'Kawasaki Ninja ZX-6R', label: 'ZX-6R', brand: 'Kawasaki', type: 'sport', cc: 636, hp: 130, eng: 'i4', idle: 1300, red: 16000, hl: 'ninja', small: 1,
      liv: [L('Vert lime', 0x55c22f, BLK, BLANC, BLK, BLK), L('Noir intégral', 0x18191c, NOIR, 0x2e3036, NOIR, NOIR), L('Blanc perle', 0xe8e9ec, 0x22242a, 0x5ac22f, BLK, 0x22242a)] },
    r6: { name: 'Yamaha YZF-R6', label: 'R6', brand: 'Yamaha', type: 'sport', cc: 599, hp: 118, eng: 'i4', idle: 1300, red: 16500, hl: 'r', small: 1,
      liv: [L('Bleu Racing', 0x1546b8, BLANC, NOIR, 0x1546b8, 0x2a2d33), L('Noir intégral', 0x17181b, NOIR, 0x30343c, NOIR, NOIR), L('Blanc et rouge', BLANC, 0xd8202a, NOIR, 0xd8202a, ALU)] },
    r1: { name: 'Yamaha YZF-R1', label: 'R1', brand: 'Yamaha', type: 'sport', cc: 998, hp: 200, eng: 'cp4', idle: 1250, red: 14000, hl: 'r',
      liv: [L('Bleu Icon', 0x1446b4, NOIR, 0x3fb2ff, 0x1446b4, 0x2a2d33), L('Noir intégral', 0x141518, NOIR, 0x2f3c66, NOIR, NOIR), L('Blanc et rouge', BLANC, 0xd8202a, NOIR, 0xffc21a, ALU)] },
    gsxr1000: { name: 'Suzuki GSX-R1000R', label: 'GSX-R1000', brand: 'Suzuki', type: 'sport', cc: 999, hp: 202, eng: 'i4', idle: 1200, red: 14500, hl: 'gsxr',
      liv: [L('Bleu MotoGP', 0x1c3faa, 0xd9dde2, NOIR, 0x1c3faa, ALU), L('Noir mat', 0x18181b, NOIR, 0xc81e1e, NOIR, NOIR), L('Gris et rouge', 0x5a5e66, NOIR, 0xd82a2a, 0xd82a2a, NOIR)] },
    gsxr600: { name: 'Suzuki GSX-R600', label: 'GSX-R600', brand: 'Suzuki', type: 'sport', cc: 599, hp: 125, eng: 'i4', idle: 1300, red: 15500, hl: 'gsxr', small: 1,
      liv: [L('Bleu et blanc', 0x1c3faa, BLANC, NOIR, 0x1c3faa, ALU), L('Noir intégral', 0x18181b, NOIR, 0x34363c, NOIR, NOIR), L('Jaune', 0xf3cf1f, NOIR, NOIR, NOIR, NOIR)] },
    s1000rr: { name: 'BMW S 1000 RR', label: 'S 1000 RR', brand: 'BMW', type: 'sport', cc: 999, hp: 210, eng: 'i4', idle: 1150, red: 14600, hl: 'bmw',
      liv: [L('Motorsport', BLANC, 0x1c49b8, 0xd8202a, 0x1c49b8, ALU), L('Noir Storm', 0x1a1b1f, NOIR, 0x50545c, NOIR, NOIR), L('Argent Hockenheim', 0xb8bdc6, 0x1d1e22, 0x2a6dd6, NOIR, NOIR)] },
    cbr600rr: { name: 'Honda CBR600RR', label: 'CBR600RR', brand: 'Honda', type: 'sport', cc: 599, hp: 121, eng: 'i4', idle: 1300, red: 15000, hl: 'cbr', small: 1,
      liv: [L('Tricolore HRC', BLANC, 0xc8102e, 0x1a3e9e, 0xc8102e, ALU), L('Noir mat', 0x1c1d20, NOIR, 0xc8102e, NOIR, NOIR), L('Rouge Grand Prix', 0xc8102e, NOIR, BLANC, NOIR, NOIR)] },
    cbr1000: { name: 'Honda CBR1000RR-R Fireblade SP', label: 'FIREBLADE SP', brand: 'Honda', type: 'sport', cc: 1000, hp: 217, eng: 'i4', idle: 1200, red: 15500, hl: 'cbr', ohlins: 1,
      liv: [L('Tricolore HRC', BLANC, 0xc8102e, 0x1a3e9e, 0xffc21a, ALU), L('Noir mat', 0x1b1c1f, NOIR, 0xc8102e, NOIR, NOIR), L('Rouge Grand Prix', 0xc8102e, BLANC, 0x1a3e9e, 0xffc21a, ALU)] },
    fatboy: { name: 'Harley-Davidson Fat Boy 114', label: 'FAT BOY', brand: 'Harley-Davidson', type: 'cruiser', cc: 1868, hp: 94, eng: 'v2_45', idle: 850, red: 5500,
      liv: [L('Noir Vivid', 0x0e0e10, 0x0e0e10, 0xc9ccd3, 0xc9ccd3, NOIR), L('Gris granit', 0x4b5057, NOIR, 0xc9ccd3, 0xc9ccd3, NOIR), L('Rouge Redline', 0x8a1018, NOIR, 0xc9ccd3, 0xc9ccd3, NOIR)] },
    mt09: { name: 'Yamaha MT-09', label: 'MT-09', brand: 'Yamaha', type: 'naked', cc: 890, hp: 119, eng: 'i3', idle: 1250, red: 11000, hl: 'mt',
      liv: [L('Bleu Icon', 0x1446b4, 0x2a2d32, 0x00b4ff, 0x1446b4, 0x2a2d32), L('Noir Tech', 0x18191c, NOIR, 0x3c4048, NOIR, NOIR), L('Cyan Storm', 0x7a8590, 0x1a1b1f, 0x29d0ff, 0x29d0ff, 0x1a1b1f)] },
    z900: { name: 'Kawasaki Z900', label: 'Z900', brand: 'Kawasaki', type: 'naked', cc: 948, hp: 125, eng: 'i4', idle: 1100, red: 11500, hl: 'z',
      liv: [L('Noir et vert', 0x15161a, 0x2a2c30, 0x5ac22f, 0x5ac22f, 0x5ac22f), L('Rouge candy', 0xa1141e, NOIR, 0x9aa0a8, NOIR, NOIR), L('Gris et noir', 0x5a5e66, NOIR, 0xe0e0e0, NOIR, NOIR)] },
    speed3: { name: 'Triumph Speed Triple 1200 RS', label: 'SPEED TRIPLE', brand: 'Triumph', type: 'naked', cc: 1160, hp: 180, eng: 'i3', idle: 1100, red: 11150, hl: 'twin', ohlins: 1,
      liv: [L('Noir saphir', 0x101116, 0x8a8e96, 0xffc300, NOIR, NOIR), L('Argent et rouge Diablo', 0xbcc0c7, NOIR, 0xc81e1e, NOIR, NOIR), L('Blanc cristal', BLANC, NOIR, 0xc81e1e, NOIR, NOIR)] },
    gs1300: { name: 'BMW R 1300 GS', label: 'R 1300 GS', brand: 'BMW', type: 'adv', cc: 1300, hp: 145, eng: 'box2', idle: 1000, red: 9000, hl: 'gs', boxer: 1, bags: 1,
      liv: [L('Trophy', BLANC, 0x1c49b8, 0xd8202a, 0xffc21a, 0x1c49b8), L('Triple Black', 0x18191c, NOIR, 0x3c4048, NOIR, NOIR), L('Option 719', 0x2b3f5c, 0xc9ccd3, 0xd8a530, 0xd8a530, NOIR)] },
    ktm1290: { name: 'KTM 1290 Super Adventure S', label: '1290 SUPER ADV', brand: 'KTM', type: 'adv', cc: 1301, hp: 160, eng: 'v2_75', idle: 1100, red: 9500, hl: 'ktm',
      liv: [L('Orange KTM', 0xff6a00, 0x1a1a1a, BLANC, NOIR, 0xff6a00), L('Noir', 0x18191c, NOIR, 0xff6a00, NOIR, NOIR), L('Blanc', BLANC, 0x1a1a1a, 0xff6a00, 0xff6a00, 0xff6a00)] },
    africa: { name: 'Honda CRF1100L Africa Twin', label: 'AFRICA TWIN', brand: 'Honda', type: 'adv', cc: 1084, hp: 102, eng: 't270', idle: 1100, red: 8500, hl: 'at',
      liv: [L('Tricolore', BLANC, 0xc8102e, 0x1a3e9e, 0xd9b44a, 0xc8102e), L('Noir', 0x18191c, NOIR, 0xc8102e, NOIR, NOIR), L('Gris', 0x6a6e76, NOIR, 0xc8102e, NOIR, NOIR)] },
    goldwing: { name: 'Honda Gold Wing Tour', label: 'GOLD WING', brand: 'Honda', type: 'tour', cc: 1833, hp: 126, eng: 'f6', idle: 800, red: 6000,
      liv: [L('Rouge candy', 0x8e0f1c, 0x3a0a10, 0xc9ccd3, 0x2a2b2f, NOIR), L('Noir', 0x121316, NOIR, 0xc9ccd3, 0x2a2b2f, NOIR), L('Blanc perle', 0xe9e6df, 0x5a1a22, 0xc9ccd3, 0x2a2b2f, NOIR)] },
    varg: { name: 'Stark Varg (électrique)', label: 'VARG', brand: 'Stark', type: 'cross', cc: 0, hp: 80, eng: 'elec', idle: 0, red: 12000,
      liv: [L('Blanc', BLANC, 0x1a1a1a, 0x2a6dd6, NOIR, 0x2a2d33), L('Noir', 0x18191c, NOIR, 0x29d0ff, NOIR, NOIR), L('Rouge', 0xc81e1e, BLANC, NOIR, NOIR, 0x2a2d33)] },
    /* les six motos du récit, reconstruites sur les mêmes bases */
    vesper: { name: 'Moto noire « Vesper »', label: 'VESPER', type: 'sport', cc: 998, hp: 200, eng: 'i4', idle: 1150, red: 14000, hl: 'ninja', glow: 0x9b6bff,
      liv: [L('Nuit', 0x121216, NOIR, 0x9b6bff, NOIR, NOIR)] },
    ecarlate: { name: 'Moto rouge « Écarlate »', label: 'ÉCARLATE', type: 'naked', cc: 890, hp: 115, eng: 'i3', idle: 1200, red: 11000, hl: 'mt',
      liv: [L('Écarlate', 0xd8202a, 0x1a1a1a, BLANC, NOIR, 0x1a1a1a)] },
    tempete: { name: 'Moto bleue « Tempête »', label: 'TEMPÊTE', type: 'sport', cc: 750, hp: 150, eng: 'i4', idle: 1250, red: 15000, hl: 'r', glow: 0x38bdf8,
      liv: [L('Orage', 0x1d5fd0, 0x0e1830, 0x7fe3ff, 0x7fe3ff, 0x1a1a1a)] },
    soleil: { name: 'Moto dorée « Soleil »', label: 'SOLEIL', type: 'sport', cc: 1000, hp: 210, eng: 'cp4', idle: 1200, red: 14500, hl: 'bmw', glow: 0xffc24a, gold: 1,
      liv: [L('Or', 0xd9a520, 0x2a1d08, 0xfff1b8, 0xd9a520, 0x2a1d08)] },
    monarque: { name: 'Moto d’ombre « Monarque »', label: 'MONARQUE', type: 'sport', cc: 0, hp: 250, eng: 'ombre', idle: 0, red: 12000, hl: 'ninja', glow: 0x7a3cff,
      liv: [L('Ombre', 0x0a0a0d, 0x1a0f2e, 0x7a3cff, NOIR, NOIR)] },
    eternite: { name: 'Moto d’éther « Éternité »', label: 'ÉTERNITÉ', type: 'sport', cc: 0, hp: 300, eng: 'ether', idle: 0, red: 12000, hl: 'cbr', glow: 0xfff1b8,
      liv: [L('Éther', 0xf4f1ea, 0xc8b06a, 0x9ffcff, 0xfff1b8, 0xc8b06a)] }
  };
  const BY_ID = { m3: 'vesper', m16: 'ecarlate', m19: 'tempete', m25: 'soleil', m31: 'monarque', m36: 'eternite',
    m42: 'zx6r', m43: 'r6', m44: 'gsxr600', m45: 'cbr600rr', m46: 'zx10r', m47: 'r1', m48: 'gsxr1000', m49: 's1000rr', m50: 'cbr1000',
    m51: 'fatboy', m52: 'mt09', m53: 'z900', m54: 'speed3', m55: 'gs1300', m56: 'ktm1290', m57: 'africa', m58: 'goldwing', m59: 'varg' };
  /* Échappements : look (forme du silencieux), full (ligne complète : collecteurs titane), son */
  const EXH = [
    { id: 'stock', name: 'D’origine', price: 0, look: 'stock', s: { vol: 1, bass: 0, rasp: .12, bright: 0, crack: .04 } },
    { id: 'akra_so', name: 'Akrapovič Slip-On titane', price: 1800, look: 'akra', s: { vol: 1.3, bass: 3, rasp: .3, bright: 2, crack: .3 } },
    { id: 'akra_ev', name: 'Akrapovič Evolution (ligne complète)', price: 5200, look: 'akra', full: 1, s: { vol: 1.55, bass: 5, rasp: .42, bright: 3, crack: .55 } },
    { id: 'sc_crt', name: 'SC-Project CR-T carbone', price: 1700, look: 'sc', s: { vol: 1.45, bass: 2, rasp: .55, bright: 4, crack: .5 } },
    { id: 'sc_s1', name: 'SC-Project S1 (ligne complète)', price: 4900, look: 'sc1', full: 1, s: { vol: 1.75, bass: 4, rasp: .7, bright: 5, crack: .85 } },
    { id: 'arrow_pr', name: 'Arrow Pro-Race titane', price: 1500, look: 'arrow', s: { vol: 1.35, bass: 2, rasp: .4, bright: 3, crack: .35 } },
    { id: 'arrow_cp', name: 'Arrow Competition (ligne complète)', price: 4600, look: 'arrow', full: 1, s: { vol: 1.65, bass: 4, rasp: .55, bright: 4, crack: .65 } },
    { id: 'termi', name: 'Termignoni Force (ligne complète)', price: 4800, look: 'termi', full: 1, s: { vol: 1.6, bass: 6, rasp: .5, bright: 2, crack: .6 } },
    { id: 'yoshi', name: 'Yoshimura Alpha T', price: 1600, look: 'yoshi', s: { vol: 1.35, bass: 3, rasp: .38, bright: 2, crack: .3 } },
    { id: 'vh', name: 'Vance & Hines Hi-Output', price: 1900, look: 'vh', only: ['cruiser'], s: { vol: 1.6, bass: 7, rasp: .45, bright: 1, crack: .5 } }
  ];
  const EXH_BY = Object.fromEntries(EXH.map(e => [e.id, e]));
  /* Accessoires : bulles, protection de réservoir, numéros de course */
  const ACC = [
    { id: 'scr_dark', grp: 'scr', name: 'Bulle fumée foncée', price: 350, types: ['sport', 'naked', 'adv', 'tour'] },
    { id: 'scr_clear', grp: 'scr', name: 'Bulle claire', price: 300, types: ['sport', 'naked', 'adv', 'tour'] },
    { id: 'scr_iri', grp: 'scr', name: 'Bulle iridium', price: 450, types: ['sport', 'naked', 'adv', 'tour'] },
    { id: 'scr_high', grp: 'scr', name: 'Bulle haute double courbure', price: 400, types: ['sport', 'adv', 'tour'] },
    { id: 'pad', grp: 'pad', name: 'Protection de réservoir carbone', price: 250, types: ['sport', 'naked', 'adv'] },
    { id: 'num', grp: 'num', name: 'Numéros de course', price: 300, types: ['sport', 'naked', 'adv', 'cross'] }
  ];
  const ACC_BY = Object.fromEntries(ACC.map(e => [e.id, e]));
  const accFor = M => ACC.filter(a => a.types.includes(M.type));
  const TYPES = { sport: 'Sportive', naked: 'Roadster', cruiser: 'Custom', adv: 'Trail', tour: 'Grand tourisme', cross: 'Cross électrique' };
  const hex = n => '#' + (n >>> 0).toString(16).padStart(6, '0');
  const num = s => typeof s === 'number' ? s : parseInt(String(s).replace('#', ''), 16) || 0;
  let garage = {}, ovr = null;
  function modelOf(id) { const k = BY_ID[id]; return k ? Object.assign({ key: k }, MODELS[k]) : null; }
  function exhFor(M) { return M.eng === 'elec' || M.eng === 'ombre' || M.eng === 'ether' ? [] : EXH.filter(e => !e.only || e.only.includes(M.type)); }
  /* configuration résolue pour la 3D et le son : couleurs, échappement */
  function cfg(id) {
    const M = modelOf(id); if (!M) return null;
    const g = (ovr && ovr[id]) || garage[id] || {}, li = Math.max(0, Math.min(M.liv.length - 1, g.l | 0)), lv = M.liv[li];
    let c = { a: lv.c[0], b: lv.c[1], c: lv.c[2], rim: lv.rim, fr: lv.fr };
    if (g.l === -1 && g.c) for (const k of ['a', 'b', 'c', 'rim', 'fr']) if (g.c[k] != null) c[k] = num(g.c[k]);
    const xs = exhFor(M), x = xs.find(e => e.id === (g.px || g.x)) || xs[0] || null;
    const A = Object.assign({}, g.a || {}, g.pa || {}), acc = {};
    for (const a of accFor(M)) if (A[a.grp] === a.id) acc[a.grp] = a.id;
    acc.n = String(g.num || '46').slice(0, 3);
    return { id, M, col: c, exh: x, acc };
  }
  function svg(id, sz, inner) {
    const C = cfg(id); if (!C) return '';
    const { M, col } = C, a = hex(col.a), b = hex(col.b), cc = hex(col.c), rim = hex(col.rim), T = M.type;
    const W = (x, r) => `<circle cx="${x}" cy="44" r="${r}" fill="#0b0b0e" stroke="#2b2b31" stroke-width="2.2"/><circle cx="${x}" cy="44" r="${r * .55}" fill="none" stroke="${rim}" stroke-width="1.6"/><circle cx="${x}" cy="44" r="1.6" fill="#888"/>`;
    let body;
    if (T === 'sport') body = `<path d="M9 33L18 29H27L32 25H40L47 21L57 25L56 33L51 36L40 40H26L20 35Z" fill="${a}" stroke="#0005"/><path d="M28 40L40 40L49 35L50 39L40 44H30Z" fill="${b}"/><path d="M47 21L53 17L55 22Z" fill="#9cc7e8" opacity=".8"/><path d="M30 34L46 27" stroke="${cc}" stroke-width="2"/><path d="M9 33L16 28L26 28" stroke="#111" stroke-width="2.4" fill="none"/>`;
    else if (T === 'naked') body = `<path d="M12 33L20 30H30L34 25H44L50 27L48 33L40 38H28Z" fill="${a}" stroke="#0005"/><rect x="28" y="33" width="14" height="9" rx="2" fill="#2a2a30"/><circle cx="52" cy="28" r="3.2" fill="#ffe9a8"/><path d="M48 20L46 26" stroke="#222" stroke-width="2"/><path d="M14 32L22 29" stroke="#111" stroke-width="2.4"/>`;
    else if (T === 'cruiser') body = `<path d="M8 40Q10 31 20 32L26 36H31L34 28Q40 25 46 28L49 33L47 37H32Z" fill="${a}" stroke="#0005"/><path d="M30 37L36 44M36 37L32 44" stroke="#c9ccd3" stroke-width="2.6"/><path d="M26 34Q22 30 16 32" stroke="#1a1a1a" stroke-width="3" fill="none"/><path d="M46 28L50 18L54 19" stroke="#c9ccd3" stroke-width="1.8" fill="none"/><path d="M8 46H30" stroke="#c9ccd3" stroke-width="2"/>`;
    else if (T === 'adv') body = `<path d="M10 31L22 28H32L36 22H46L52 26L56 31L48 36H26Z" fill="${a}" stroke="#0005"/><path d="M46 22L50 12L53 14L51 23Z" fill="#9cc7e8" opacity=".8"/><rect x="8" y="30" width="13" height="11" rx="2" fill="#8a9099"/><path d="M52 31L60 34" stroke="${b}" stroke-width="3"/><path d="M28 34H40" stroke="${cc}" stroke-width="2"/>`;
    else if (T === 'tour') body = `<path d="M6 30L12 22H20L26 28H34L38 22L50 18L58 26L56 34L46 38H14Z" fill="${a}" stroke="#0005"/><path d="M50 18L54 10L58 12L56 22Z" fill="#9cc7e8" opacity=".8"/><rect x="6" y="30" width="16" height="10" rx="3" fill="${a}" stroke="#0005"/><path d="M14 34H44" stroke="${cc}" stroke-width="1.5"/>`;
    else body = `<path d="M10 30L24 31L32 25H42L50 22L54 26L46 32L30 36Z" fill="${a}" stroke="#0005"/><path d="M50 22L57 27" stroke="${a}" stroke-width="3"/><path d="M14 30L30 30" stroke="#111" stroke-width="2.6"/><path d="M34 32L42 30" stroke="${cc}" stroke-width="2"/>`;
    const wb = T === 'cruiser' ? [15, 50, 10.5] : T === 'cross' || T === 'adv' ? [15, 51, 10] : [15, 50, 9.5];
    const g = `<ellipse cx="32" cy="55" rx="27" ry="2.6" fill="#000" opacity=".5"/>${W(wb[0], wb[2])}${W(wb[1], wb[2])}<path d="M${wb[0]} 44L28 36M${wb[1]} 44L46 30" stroke="#55585f" stroke-width="2.4"/>${body}`;
    return inner ? g : `<svg viewBox="0 0 64 64" width="${sz || 64}" height="${sz || 64}">${g}</svg>`;
  }

  /* ───────── Son moteur ─────────
     Synthèse par impulsions d'échappement : chaque cylindre « tire » à son angle de vilebrequin (cycle de 720°),
     ce qui donne la signature de chaque architecture (le hurlement régulier d'un 4 cylindres à plat,
     le grondement irrégulier du crossplane, le « patate-patate » d'un V2 à 45°, le battement d'un flat-twin…).
     Le silencieux colore ensuite le son (graves, rugosité, brillance, pétarades au lever de gaz). */
  const FIRE = { i4: [0, 180, 360, 540], cp4: [0, 270, 450, 540], i3: [0, 240, 480], v2_45: [0, 315], v2_75: [0, 435], v2_90: [0, 270], t270: [0, 270], box2: [0, 360], f6: [0, 120, 240, 360, 480, 600] };
  const PULSE = { i4: [380, .0035, .5], cp4: [300, .005, .65], i3: [260, .006, .7], v2_45: [70, .03, 1], v2_75: [95, .022, .95], v2_90: [90, .022, .95], t270: [120, .016, .9], box2: [105, .02, .95], f6: [180, .008, .6] };
  let AC = null, OUT = null;
  function ac() {
    if (AC) { if (AC.state === 'suspended') AC.resume().catch(() => {}); return AC; }
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return null;
    AC = new A(); const comp = AC.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 5; comp.connect(AC.destination);
    OUT = AC.createGain(); OUT.gain.value = 1; OUT.connect(comp); return AC;
  }
  function vol() { const V = window.ElyosAudio; if (!V) return 1; const a = V.all == null ? 1 : +V.all, b = V.fx == null ? 1 : +V.fx; return Math.max(0, Math.min(1, a * b)); }
  const REF = 3000; /* tr/min de référence du tampon */
  function engBuffer(c, eng) {
    const sr = c.sampleRate, cyc = 2 * 60 / REF, N = 8, len = Math.round(sr * cyc * N), buf = c.createBuffer(1, len, sr), d = buf.getChannelData(0);
    const F = FIRE[eng], P = PULSE[eng];
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let k = 0; k < N; k++) for (let j = 0; j < F.length; j++) {
      const t0 = (k + F[j] / 720) * cyc + (rnd() - .5) * cyc * .006, amp = .75 + rnd() * .35 + (j === 0 ? .08 : 0), st = Math.round(t0 * sr);
      const dl = Math.round(sr * Math.min(cyc * .9, P[1] * 6));
      let lp = 0;
      for (let s = 0; s < dl; s++) {
        const t = s / sr, env = Math.exp(-t / P[1]), n = rnd() * 2 - 1; lp += (n - lp) * .35;
        const v = amp * env * (Math.sin(2 * Math.PI * P[0] * t) * P[2] + lp * (1.1 - P[2]) + (t < .0008 ? 1 - t / .0008 : 0) * .9);
        d[(st + s) % len] += v;
      }
    }
    let m = 0; for (let s = 0; s < len; s++) m = Math.max(m, Math.abs(d[s])); for (let s = 0; s < len; s++) d[s] /= m || 1;
    return buf;
  }
  const BUFS = {};
  function noiseBuf(c) { if (BUFS._n) return BUFS._n; const b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return (BUFS._n = b); }
  function curve(k) { const n = 1024, a = new Float32Array(n); for (let i = 0; i < n; i++) { const x = i / (n - 1) * 2 - 1; a[i] = (1 + k) * x / (1 + k * Math.abs(x)); } return a; }
  /* Un moteur : start(), set(rpm 0..1 normalisé, charge 0..1), stop() */
  function Engine(id) {
    const C = cfg(id); if (!C) return null; const c = ac(); if (!c) return null;
    const M = C.M, X = C.exh ? C.exh.s : { vol: 1, bass: 0, rasp: .1, bright: 0, crack: 0 }, eng = M.eng;
    const g = c.createGain(); g.gain.value = 0; g.connect(OUT);
    const nodes = [], self = { M, X, rpm: M.idle || 0, load: 0, on: false, g };
    if (eng === 'elec' || eng === 'ombre' || eng === 'ether') {
      const base = eng === 'elec' ? 2 : eng === 'ombre' ? .35 : .5;
      const o1 = c.createOscillator(), o2 = c.createOscillator(), o3 = c.createOscillator(); o1.type = 'sawtooth'; o2.type = 'sine'; o3.type = eng === 'ether' ? 'sine' : 'triangle';
      const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 3; bp.frequency.value = 900;
      const gw = c.createGain(); gw.gain.value = .05 * base; const gs = c.createGain(); gs.gain.value = .12 * base; const g3 = c.createGain(); g3.gain.value = eng === 'elec' ? .03 : .1;
      o1.connect(bp); bp.connect(gw); gw.connect(g); o2.connect(gs); gs.connect(g); o3.connect(g3); g3.connect(g);
      const nz = c.createBufferSource(); nz.buffer = noiseBuf(c); nz.loop = true; const nf = c.createBiquadFilter(); nf.type = eng === 'elec' ? 'highpass' : 'lowpass'; nf.frequency.value = eng === 'elec' ? 2500 : 300; const ng = c.createGain(); ng.gain.value = 0; nz.connect(nf); nf.connect(ng); ng.connect(g);
      [o1, o2, o3, nz].forEach(n => n.start()); nodes.push(o1, o2, o3, nz);
      self.upd = (r, l) => {
        const t = c.currentTime, f = 180 + r * 1700;
        o1.frequency.setTargetAtTime(f, t, .05); o2.frequency.setTargetAtTime(eng === 'elec' ? f * 2.01 : 40 + r * 60, t, .05); o3.frequency.setTargetAtTime(eng === 'ether' ? 523 + r * 520 : f * .5, t, .05);
        bp.frequency.setTargetAtTime(600 + r * 3000, t, .05); gw.gain.setTargetAtTime((.02 + r * .06 + l * .05) * base, t, .05); ng.gain.setTargetAtTime((eng === 'elec' ? .02 + r * .06 : .05 + l * .08) * base, t, .08);
      };
    } else {
      const k = eng; if (!BUFS[k]) BUFS[k] = engBuffer(c, k);
      const tb = X.bass + (k.startsWith('v2') || k === 'box2' ? 4 : 0), comp = Math.sqrt(X.vol) / (1 + tb * .1 + X.rasp * 1.5);
      const src = c.createBufferSource(); src.buffer = BUFS[k]; src.loop = true;
      const sh = c.createWaveShaper(); sh.curve = curve(2 + X.rasp * 14); sh.oversample = '2x';
      const pre = c.createGain(); pre.gain.value = .6;
      const lo = c.createBiquadFilter(); lo.type = 'lowshelf'; lo.frequency.value = 160; lo.gain.value = tb;
      const pk = c.createBiquadFilter(); pk.type = 'peaking'; pk.frequency.value = 1800; pk.Q.value = .8; pk.gain.value = X.bright;
      const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = .7; lp.frequency.value = 900;
      const eg = c.createGain(); eg.gain.value = .5 * comp;
      src.connect(pre); pre.connect(sh); sh.connect(lo); lo.connect(pk); pk.connect(lp); lp.connect(eg); eg.connect(g);
      /* admission / mécanique : souffle filtré qui suit le régime */
      const nz = c.createBufferSource(); nz.buffer = noiseBuf(c); nz.loop = true; const nb = c.createBiquadFilter(); nb.type = 'bandpass'; nb.Q.value = 1.2; const ng = c.createGain(); ng.gain.value = 0;
      nz.connect(nb); nb.connect(ng); ng.connect(g);
      src.start(); nz.start(); nodes.push(src, nz);
      const ID = M.idle, RED = M.red;
      self.upd = (r, l) => {
        const t = c.currentTime, rpm = ID + (RED - ID) * r;
        src.playbackRate.setTargetAtTime(Math.max(.05, rpm / REF), t, .03);
        lp.frequency.setTargetAtTime(Math.min(16000, 700 + r * 5200 + l * 3800 + X.bright * 500), t, .04);
        pre.gain.setTargetAtTime(.45 + l * .55 + r * .25, t, .05);
        eg.gain.setTargetAtTime((.32 + l * .35 + r * .2) * comp, t, .05);
        nb.frequency.setTargetAtTime(500 + r * 4000, t, .05); ng.gain.setTargetAtTime(.012 + l * r * .06, t, .06);
      };
      /* pétarades au lever de gaz (plus fortes avec une ligne complète) */
      self.pop = () => {
        if (Math.random() > .35 + X.crack * .6) return;
        const t = c.currentTime + Math.random() * .05, s = c.createBufferSource(); s.buffer = noiseBuf(c);
        const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 280 + Math.random() * 500; f.Q.value = 1.4;
        const gg = c.createGain(); gg.gain.setValueAtTime(0, t); gg.gain.linearRampToValueAtTime(.2 + X.crack * .5, t + .004); gg.gain.exponentialRampToValueAtTime(.001, t + .05 + Math.random() * .06);
        s.connect(f); f.connect(gg); gg.connect(g); s.start(t, Math.random() * 1.5, .15);
      };
    }
    self.start = () => { self.on = true; const t = c.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(.45 * vol(), t + .35); self.set(0, .6); setTimeout(() => self.on && self.set(0, 0), 450); };
    self.set = (r, l) => {
      r = Math.max(0, Math.min(1.02, r)); l = Math.max(0, Math.min(1, l));
      if (self.pop && self.r > .45 && r < self.r - .02 && l < .15) { self.pop(); if (Math.random() < .5) setTimeout(() => self.pop && self.pop(), 60 + Math.random() * 90); }
      self.r = r; self.l = l; self.upd(r, l);
    };
    self.stop = () => { self.on = false; const t = c.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + .4); setTimeout(() => { nodes.forEach(n => { try { n.stop(); } catch (e) {} }); try { g.disconnect(); } catch (e) {} }, 600); };
    self.r = 0; self.l = 0;
    return self;
  }
  /* Conduite dans le monde : appelé à chaque image par le moteur 3D ; boîte de vitesses simulée */
  let RIDE = null, rideLast = 0;
  const GEARS = [0, .16, .29, .42, .56, .74, 1.0];
  function ride(id, speed, vmax, dt) {
    if (!id || !modelOf(id)) { if (RIDE) { RIDE.e.stop(); RIDE = null; } return; }
    rideLast = performance.now();
    if (!RIDE || RIDE.id !== id || RIDE.key !== keyOf(id)) { if (RIDE) RIDE.e.stop(); const e = Engine(id); if (!e) return; e.start(); RIDE = { id, key: keyOf(id), e, v: 0, gear: 1 }; }
    const R = RIDE, u = Math.max(0, Math.min(1.05, speed / Math.max(1, vmax))), acc = (u - R.v) / Math.max(.001, dt || .016);
    R.v = u;
    if (R.e.M.eng === 'elec' || R.e.M.eng === 'ombre' || R.e.M.eng === 'ether') { R.e.set(u, Math.max(0, Math.min(1, acc * 3))); return; }
    const o = gearSim(R, u, acc); R.e.set(o[0], o[1]);
  }
  /* boîte à 6 rapports : régime et charge à partir de la vitesse (0..1) et de l'accélération */
  function gearSim(R, u, acc) {
    let g = R.gear || 1; while (g < 6 && u > GEARS[g] * .98) g++; while (g > 1 && u < GEARS[g - 1] * .82) g--; R.gear = g;
    const lo = GEARS[g - 1], hi = GEARS[g], f = (u - lo * .7) / (hi - lo * .7);
    return [u < .02 ? 0 : Math.max(.08, .25 + f * .72), acc > .02 ? Math.min(1, .5 + acc * 2) : acc < -.02 ? 0 : .25];
  }
  function keyOf(id) { const g = garage[id] || {}; return (g.px || g.x || 'stock') + (g.l ?? 0); }
  /* sécurité : si le monde s'arrête sans prévenir, le moteur se coupe */
  setInterval(() => { if (RIDE && performance.now() - rideLast > 700) { RIDE.e.stop(); RIDE = null; } }, 500);

  window.ElyMoto = {
    look: o => { ovr = o || null; }, rev: (r, l) => { if (RIDE) RIDE.e.set(r, l); }, MODELS, BY_ID, EXH, EXH_BY, ACC, ACC_BY, accFor, TYPES, cfg, svg, modelOf, exhFor, Engine, ride, gearSim, hex, num,
    isMoto: id => !!BY_ID[id],
    setGarage(g) { garage = g || {}; },
    get garage() { return garage; },
    stopAll() { if (RIDE) { RIDE.e.stop(); RIDE = null; } }
  };
})();
