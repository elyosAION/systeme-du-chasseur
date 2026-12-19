/* Schémas animés des exercices : bonhomme filaire en SVG (vue de profil ou de face/dos).
   Pose = { hip:[x,y], t: inclinaison du buste en degrés (0 = droit, + = vers l'avant) ou tTo:[x,y] (buste dirigé vers ce point),
            L:[jambe0, jambe1], A:[bras0, bras1] } ; membre = { a:[segment haut, segment bas] } en angles absolus
            (0 = vers le bas, + = vers l'avant ou vers l'extérieur) ou { to:[x,y], b:[bx,by] } (cible + sens de pliure).
   Membre 0 = côté proche (vif), 1 = côté éloigné (estompé). hl : membres surlignés (travail). Repère 120 × 90, sol à y = 82. */
(function () {
  const LEN = { torso: 26, thigh: 20, shin: 20, foot: 6, ua: 14, fa: 13, neck: 7, head: 5 };
  const R = Math.PI / 180, dn = a => [Math.sin(a * R), Math.cos(a * R)];
  const add = (p, d, l) => [p[0] + d[0] * l, p[1] + d[1] * l];
  function ik(P, T, L1, L2, b) {
    let dx = T[0] - P[0], dy = T[1] - P[1], d = Math.hypot(dx, dy) || 1e-3, dd = Math.min(d, L1 + L2 - .01);
    const ux = dx / d, uy = dy / d, ca = Math.max(-1, Math.min(1, (L1 * L1 + dd * dd - L2 * L2) / (2 * L1 * dd))), a = Math.acos(ca);
    const c1 = [P[0] + (ux * Math.cos(a) - uy * Math.sin(a)) * L1, P[1] + (ux * Math.sin(a) + uy * Math.cos(a)) * L1];
    const c2 = [P[0] + (ux * Math.cos(-a) - uy * Math.sin(-a)) * L1, P[1] + (ux * Math.sin(-a) + uy * Math.cos(-a)) * L1];
    const m = [(P[0] + T[0]) / 2, (P[1] + T[1]) / 2], s = c => (c[0] - m[0]) * b[0] + (c[1] - m[1]) * b[1];
    const K = s(c1) >= s(c2) ? c1 : c2; if (d <= dd) return [K, T];
    const ex = T[0] - K[0], ey = T[1] - K[1], l = Math.hypot(ex, ey) || 1; return [K, [K[0] + ex / l * L2, K[1] + ey / l * L2]];
  }
  function limb(root, sp, L1, L2, side, front) {
    if (sp.k) { L1 *= sp.k[0]; L2 *= sp.k[1]; }
    if (sp.to) return ik(root, sp.to, L1, L2, sp.b || [1, 0]);
    const d1 = dn(sp.a[0]), d2 = dn(sp.a[1]);
    if (front) { d1[0] *= side; d2[0] *= side; }
    const J = add(root, d1, L1); return [J, add(J, d2, L2)];
  }
  function pose(S, view) {
    const front = view !== 'side', P = { H: S.hip };
    let td;
    if (S.tTo) { const dx = S.tTo[0] - S.hip[0], dy = S.tTo[1] - S.hip[1], l = Math.hypot(dx, dy) || 1; td = [dx / l, dy / l]; }
    else td = [Math.sin((S.t || 0) * R) * (front ? 0 : 1), -Math.cos((S.t || 0) * R)];
    P.N = add(S.hip, td, LEN.torso); P.C = add(P.N, td, LEN.neck);
    const perp = [-td[1], td[0]], rel = sp => sp.tf == null ? sp : Object.assign({}, sp, { to: add(add(S.hip, td, LEN.torso * sp.tf), perp, sp.off || 0), b: sp.b || [0, 1] });
    (S.L || []).forEach((sp, i) => {
      const side = i ? 1 : -1, root = front ? [S.hip[0] + side * 4.5, S.hip[1]] : S.hip, [K, A] = limb(root, rel(sp), LEN.thigh, LEN.shin, side, front);
      P['P' + i] = root; P['K' + i] = K; P['A' + i] = A;
      if (!front) { const sd = [A[0] - K[0], A[1] - K[1]], l = Math.hypot(sd[0], sd[1]) || 1; P['T' + i] = sp.ft != null ? add(A, [Math.cos(sp.ft * R), -Math.sin(sp.ft * R)], LEN.foot) : add(A, [sd[1] / l, -sd[0] / l], LEN.foot); }
    });
    (S.A || []).forEach((sp, i) => {
      const side = i ? 1 : -1, root = front ? add(P.N, [side * 7, -(S.sh || 0)], 1) : P.N, [E, W] = limb(root, rel(sp), LEN.ua, LEN.fa, side, front);
      P['S' + i] = root; P['E' + i] = E; P['W' + i] = W;
    });
    return P;
  }
  const lerp = (a, b, k) => typeof a === 'number' ? a + (b - a) * k : Array.isArray(a) ? a.map((x, i) => lerp(x, b[i], k)) : a && typeof a === 'object' ? Object.fromEntries(Object.keys(a).map(q => [q, q === 'b' ? a[q] : lerp(a[q], b[q], k)])) : a;
  const pt = (P, v) => typeof v === 'string' ? P[v] : v;
  const f1 = n => Math.round(n * 10) / 10;
  function draw(svg, an, S) {
    const P = pose(S, an.view), hl = an.hl || [], o = [];
    svg.setAttribute && svg.setAttribute('viewBox', an.vb || '0 0 120 90');
    an.nofloor || o.push('<line x1="-20" y1="82" x2="140" y2="82" stroke="#2a3040" stroke-width="1"/>');
    for (const pr of an.props || []) {
      if (pr.k === 'rect') o.push(`<rect x="${pr.x}" y="${pr.y}" width="${pr.w}" height="${pr.h}" rx="1.5" fill="${pr.f || '#1c2232'}" stroke="#3a4560" stroke-width=".8"/>`);
    }
    for (const pr of an.props || []) {
      if (pr.k === 'line') { const a = pt(P, pr.a), b = pt(P, pr.b); o.push(`<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" stroke="${pr.c || '#8a95ad'}" stroke-width="${pr.w || .8}"${pr.d ? ' stroke-dasharray="2 2"' : ''}/>`); }
    }
    const seg = (a, b, c, w) => o.push(`<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`);
    const col = (k, near) => hl.includes(k) ? (near ? '#ffd25a' : '#b8913c') : near ? '#bfefff' : '#56708a';
    const legs = i => { if (!P['K' + i]) return; const c = col('L' + i, an.view !== 'side' || !i); seg(P['P' + i], P['K' + i], c, 3.2); seg(P['K' + i], P['A' + i], c, 2.8); P['T' + i] && seg(P['A' + i], P['T' + i], c, 2.2); };
    const arms = i => { if (!P['E' + i]) return; const c = col('A' + i, an.view !== 'side' || !i); seg(P['S' + i], P['E' + i], c, 2.6); seg(P['E' + i], P['W' + i], c, 2.3); };
    legs(1); arms(1);
    if (an.view !== 'side') seg([P.H[0] - 4.5, P.H[1]], [P.H[0] + 4.5, P.H[1]], '#cfe9ff', 3), seg([P.N[0] - 7, P.N[1] - (S.sh || 0)], [P.N[0] + 7, P.N[1] - (S.sh || 0)], '#cfe9ff', 3);
    seg(P.H, P.N, hl.includes('T') ? '#ffd25a' : '#cfe9ff', 3.6);
    o.push(`<circle cx="${f1(P.C[0])}" cy="${f1(P.C[1])}" r="${LEN.head}" fill="#0d1220" stroke="#cfe9ff" stroke-width="2"/>`);
    if (hl.includes('G')) o.push(`<circle cx="${f1(P.H[0])}" cy="${f1(P.H[1])}" r="4.5" fill="rgba(255,210,90,.35)" stroke="#ffd25a" stroke-width=".8"/>`);
    legs(0); arms(0);
    for (const pr of an.props || []) {
      if (pr.k === 'db') { const a = pt(P, pr.p); o.push(`<rect x="${f1(a[0] - 4)}" y="${f1(a[1] - 1.6)}" width="8" height="3.2" rx="1" fill="#9aa6bd"/><rect x="${f1(a[0] - 5)}" y="${f1(a[1] - 3)}" width="2.4" height="6" fill="#6c7890"/><rect x="${f1(a[0] + 2.6)}" y="${f1(a[1] - 3)}" width="2.4" height="6" fill="#6c7890"/>`); }
      if (pr.k === 'disc') { const a = pt(P, pr.p); o.push(`<circle cx="${f1(a[0])}" cy="${f1(a[1])}" r="${pr.r || 6}" fill="#2a3246" stroke="#9aa6bd" stroke-width="1.4"/>`); }
      if (pr.k === 'seg') { const a = pt(P, pr.p); o.push(`<line x1="${f1(a[0] - pr.dx)}" y1="${f1(a[1] - pr.dy)}" x2="${f1(a[0] + pr.dx)}" y2="${f1(a[1] + pr.dy)}" stroke="${pr.c || '#9aa6bd'}" stroke-width="${pr.w || 2.4}" stroke-linecap="round"/>`); }
      if (pr.k === 'pt') { const a = pt(P, pr.p); o.push(`<circle cx="${f1(a[0])}" cy="${f1(a[1])}" r="${pr.r || 2}" fill="${pr.c || '#9aa6bd'}"/>`); }
    }
    svg.innerHTML = o.join('');
  }
  function at(an, t) {
    const F = an.f, n = F.length - 1, d = an.d || 750, hold = an.hold ?? 350, one = n * d + hold, T = 2 * one;
    let x = t % T, back = x >= one; if (back) x -= one;
    if (x >= n * d) return F[back ? 0 : n];
    let i = Math.floor(x / d), k = (x - i * d) / d; k = k * k * (3 - 2 * k);
    return back ? lerp(F[n - i], F[n - i - 1], k) : lerp(F[i], F[i + 1], k);
  }
  let raf = 0, last = 0;
  function loop(now) {
    const L = document.querySelectorAll('svg.exa'); if (!L.length) { raf = 0; return; }
    if (now - last > 30) { last = now; for (const s of L) { if (!s.getClientRects().length) continue; const an = window.EXANIM[s.dataset.anim]; if (!an) continue; if (!s._t0) s._t0 = now; draw(s, an, at(an, now - s._t0)); } }
    raf = requestAnimationFrame(loop);
  }
  window.exaStart = function () { if (!raf) raf = requestAnimationFrame(loop); };
  window.exaPose = pose;
  window.exaAt = (svg, key, ms) => { const an = window.EXANIM[key]; an && draw(svg, an, at(an, ms)); };
  window.exaDur = key => { const an = window.EXANIM[key]; return an ? 2 * ((an.f.length - 1) * (an.d || 750) + (an.hold ?? 350)) : 0; };

  /* ---------- animations ---------- */
  const machine = { k: 'rect', x: 100, y: 14, w: 8, h: 68 };
  const kickBase = (L0f, extra) => ({
    view: 'side', hl: ['L0', 'G'], d: 800,
    props: [machine, { k: 'line', a: [100, 79], b: 'A0', c: '#9aa6bd', d: 1 }, { k: 'pt', p: [100, 79], r: 2.2 }],
    f: L0f.map(a => Object.assign({ hip: [56, 42], t: 38, L: [{ a }, { to: [58, 80], b: [1, 0] }], A: [{ to: [99, 44], b: [0, 1] }, { to: [99, 46], b: [0, 1] }] }, extra || {}))
  });
  window.EXANIM = {
    kick_c: kickBase([[8, 8], [-30, -26], [-52, -44]]),
    'kick_c|En scoop (classique)': Object.assign(kickBase([[34, -18], [6, -62], [-30, -70], [-54, -50]]), { d: 650 }),
    'kick_c|Jambe tendue': kickBase([[10, 10], [-50, -50]]),
    'kick_c|Buste très penché': Object.assign(kickBase([[10, 10], [-60, -55], [-80, -76]], { hip: [54, 41], t: 62 }), {}),
    'kick_c|Jambes croisées': {
      view: 'back', hl: ['L0', 'G'], d: 850, label: 'Vue de dos',
      props: [],
      f: [
        { hip: [60, 42], t: 0, L: [{ a: [-14, -12] }, { to: [55, 80], b: [0, -1] }], A: [{ a: [14, 8] }, { a: [14, 8] }] },
        { hip: [60, 42], t: 0, L: [{ a: [36, 30] }, { to: [55, 80], b: [0, -1] }], A: [{ a: [14, 8] }, { a: [14, 8] }] }
      ]
    },
    hipthrust: {
      view: 'side', hl: ['G'], d: 900, hold: 500,
      props: [{ k: 'rect', x: 8, y: 52, w: 26, h: 30 }, { k: 'disc', p: 'W0', r: 6.5 }],
      f: [
        { hip: [52, 69], tTo: [30, 52], L: [{ to: [80, 80], b: [0, -1] }, { to: [80, 80], b: [0, -1] }], A: [{ to: [51, 63], b: [0, -1] }, { to: [51, 63], b: [0, -1] }] },
        { hip: [56, 52], tTo: [30, 52], L: [{ to: [80, 80], b: [0, -1] }, { to: [80, 80], b: [0, -1] }], A: [{ to: [55, 46], b: [0, -1] }, { to: [55, 46], b: [0, -1] }] }
      ]
    },
    rdl_db: {
      view: 'side', hl: ['G', 'L0'], d: 1100,
      props: [{ k: 'db', p: 'W0' }],
      f: [
        { hip: [58, 41], t: 2, L: [{ to: [62, 79], b: [1, 0] }, { to: [62, 79], b: [1, 0] }], A: [{ a: [4, 4] }, { a: [4, 4] }] },
        { hip: [43, 46], t: 76, L: [{ to: [62, 79], b: [1, 0] }, { to: [62, 79], b: [1, 0] }], A: [{ a: [0, 0] }, { a: [0, 0] }] }
      ]
    },
    squat_gob: {
      view: 'side', hl: ['L0', 'G'], d: 1000,
      props: [{ k: 'db', p: 'W0' }],
      f: [
        { hip: [57, 41], t: 5, L: [{ to: [63, 79], b: [1, 0] }, { to: [63, 79], b: [1, 0] }], A: [{ to: [63, 25], b: [0, 1] }, { to: [63, 25], b: [0, 1] }] },
        { hip: [43, 63], t: 34, L: [{ to: [63, 79], b: [1, 0] }, { to: [63, 79], b: [1, 0] }], A: [{ to: [64, 50], b: [0, 1] }, { to: [64, 50], b: [0, 1] }] }
      ]
    },
    squat_bar: {
      view: 'side', hl: ['L0', 'G'], d: 1100,
      props: [{ k: 'disc', p: 'N', r: 7 }],
      f: [
        { hip: [57, 41], t: 8, L: [{ to: [63, 79], b: [1, 0] }, { to: [63, 79], b: [1, 0] }], A: [{ to: [56, 17], b: [0, 1] }, { to: [56, 17], b: [0, 1] }] },
        { hip: [42, 62], t: 42, L: [{ to: [63, 79], b: [1, 0] }, { to: [63, 79], b: [1, 0] }], A: [{ to: [54, 43], b: [0, 1] }, { to: [54, 43], b: [0, 1] }] }
      ]
    },
    bulgare: null, 'bulgare|Orientée fessiers': null, 'bulgare|Orientée quadriceps': null,
    lat_db: {
      view: 'front', hl: ['A0', 'A1'], d: 900,
      props: [{ k: 'db', p: 'W0' }, { k: 'db', p: 'W1' }],
      f: [
        { hip: [60, 42], t: 0, L: [{ a: [4, 3] }, { a: [4, 3] }], A: [{ a: [14, 10] }, { a: [14, 10] }] },
        { hip: [60, 42], t: 0, L: [{ a: [4, 3] }, { a: [4, 3] }], A: [{ a: [86, 78] }, { a: [86, 78] }] }
      ]
    },
    pulldown: {
      view: 'side', hl: ['A0', 'T'], d: 950,
      props: [{ k: 'rect', x: 36, y: 64, w: 26, h: 18 }, { k: 'rect', x: 68, y: 50, w: 12, h: 5 }, { k: 'line', a: [62, 0], b: 'W0', c: '#9aa6bd' }],
      f: [
        { hip: [52, 62], t: -10, L: [{ to: [78, 80], b: [1, -1] }, { to: [78, 80], b: [1, -1] }], A: [{ to: [61, 10], b: [-.3, 1] }, { to: [61, 10], b: [-.3, 1] }] },
        { hip: [52, 62], t: -18, L: [{ to: [78, 80], b: [1, -1] }, { to: [78, 80], b: [1, -1] }], A: [{ to: [57, 33], b: [-.3, 1] }, { to: [57, 33], b: [-.3, 1] }] }
      ]
    },
    curl_db: {
      view: 'side', hl: ['A0'], d: 850,
      props: [{ k: 'db', p: 'W0' }],
      f: [
        { hip: [58, 41], t: 0, L: [{ a: [2, 2] }, { a: [-2, -2] }], A: [{ a: [2, 4] }, { a: [4, 6] }] },
        { hip: [58, 41], t: 0, L: [{ a: [2, 2] }, { a: [-2, -2] }], A: [{ a: [6, 150] }, { a: [4, 6] }] }
      ]
    },
    tri_rope: {
      view: 'side', hl: ['A0'], d: 800,
      props: [{ k: 'rect', x: 88, y: 2, w: 10, h: 6 }, { k: 'line', a: [90, 8], b: 'W0', c: '#9aa6bd' }],
      f: [
        { hip: [58, 41], t: 12, L: [{ a: [4, 2] }, { a: [-4, -4] }], A: [{ a: [-6, 125] }, { a: [-6, 125] }] },
        { hip: [58, 41], t: 12, L: [{ a: [4, 2] }, { a: [-4, -4] }], A: [{ a: [-6, 2] }, { a: [-6, 2] }] }
      ]
    },
    bench_db: {
      view: 'side', hl: ['A0', 'T'], d: 950,
      props: [{ k: 'rect', x: 22, y: 56, w: 50, h: 6 }, { k: 'rect', x: 44, y: 62, w: 6, h: 20 }, { k: 'db', p: 'W0' }],
      f: [
        { hip: [62, 53], tTo: [30, 53], L: [{ to: [84, 80], b: [0, -1] }, { to: [84, 80], b: [0, -1] }], A: [{ to: [44, 47], b: [0, 1] }, { to: [44, 47], b: [0, 1] }] },
        { hip: [62, 53], tTo: [30, 53], L: [{ to: [84, 80], b: [0, -1] }, { to: [84, 80], b: [0, -1] }], A: [{ to: [43, 26], b: [0, 1] }, { to: [43, 26], b: [0, 1] }] }
      ]
    },
  };
  const bulg = (foot, tTop, tBot, hipTop, hipBot) => ({
    view: 'side', hl: ['L0', 'G'], d: 1000,
    props: [{ k: 'rect', x: 14, y: 58, w: 24, h: 24 }, { k: 'db', p: 'W0' }],
    f: [
      { hip: hipTop, t: tTop, L: [{ to: [foot, 79], b: [1, 0] }, { to: [33, 57], b: [0, 1] }], A: [{ a: [0, 0] }, { a: [0, 0] }] },
      { hip: hipBot, t: tBot, L: [{ to: [foot, 79], b: [1, 0] }, { to: [33, 57], b: [0, 1] }], A: [{ a: [0, 0] }, { a: [0, 0] }] }
    ]
  });
  window.EXANIM.bulgare = bulg(74, 22, 32, [54, 41], [52, 59]);
  window.EXANIM['bulgare|Orientée fessiers'] = bulg(76, 26, 36, [54, 42], [51, 60]);
  window.EXANIM['bulgare|Orientée quadriceps'] = bulg(68, 2, 6, [55, 41], [57, 60]);
  /* ---------- compléments : tous les exercices de la base ---------- */
  (function () {
    const E = window.EXANIM, to = (x, y, bx, by) => ({ to: [x, y], b: [bx ?? 1, by ?? 0] }), an = (a, b, k) => k ? { a: [a, b], k } : { a: [a, b] },
      tf = (f, off, bx, by) => ({ tf: f, off: off || 0, b: [bx ?? 0, by ?? 1] }), P = (hip, t, L, A, x) => Object.assign({ hip, t, L, A }, x || {}),
      mk = (view, hl, props, f, d, x) => Object.assign({ view, hl, props, f, d: d || 900 }, x || {}),
      tt = (hip, tTo, L, A, x) => Object.assign({ hip, tTo, L, A }, x || {});
    const stand = [an(2, 2), an(-2, -2)], hang = [an(3, 3), an(3, 3)], dbW = { k: 'db', p: 'W0' };
    /* --- presse et squats guidés --- */
    const press = (fb, ft) => mk('side', ['L0', 'G'], [{ k: 'line', a: [12, 70], b: [34, 40], w: 5, c: '#3a4560' }, { k: 'rect', x: 24, y: 64, w: 26, h: 18 }, { k: 'line', a: [40, 78], b: [112, 18], w: 1, c: '#2f3850' }, { k: 'seg', p: 'A0', dx: 6, dy: 7 }],
      [tt([42, 62], [22, 40], [to(fb[0], fb[1], .3, -1), to(fb[0], fb[1], .3, -1)], [to(44, 66, 0, 1), to(44, 66, 0, 1)]),
       tt([42, 62], [22, 40], [to(ft[0], ft[1], .3, -1), to(ft[0], ft[1], .3, -1)], [to(44, 66, 0, 1), to(44, 66, 0, 1)])], 1000);
    E.presse = press([60, 46], [76, 33]);
    E.presse_h = press([56, 40], [71, 26]);
    E['presse|Unilatérale'] = E.presse;
    E.hack = mk('side', ['L0', 'G'], [{ k: 'line', a: [66, 72], b: [37, 10], w: 4, c: '#3a4560' }, { k: 'rect', x: 62, y: 79, w: 18, h: 3 }],
      [P([52, 42], -25, [to(68, 79), to(68, 79)], [tf(.85, 3, 1, 0), tf(.85, 3, 1, 0)]), P([59.6, 58.4], -25, [to(68, 79), to(68, 79)], [tf(.85, 3, 1, 0), tf(.85, 3, 1, 0)])], 1000);
    /* --- fentes et step-up --- */
    E.fente_r = mk('side', ['L0', 'G'], [dbW],
      [P([60, 41], 4, [to(64, 79), to(58, 79, 1, 0)], [an(0, 0), an(0, 0)]), P([57, 46], 8, [to(64, 79), to(44, 70, 0, 1)], [an(0, 0), an(0, 0)]), P([53, 60], 10, [to(64, 79), to(34, 78, 0, 1)], [an(0, 0), an(0, 0)])], 650);
    E.fente_m = mk('side', ['L0', 'G'], [dbW],
      [P([58, 42], 4, [to(74, 79), to(42, 79, 0, 1)], [an(0, 0), an(0, 0)]), P([57, 60], 8, [to(74, 79), to(42, 79, 0, 1)], [an(0, 0), an(0, 0)])], 900);
    E.stepup = mk('side', ['L0', 'G'], [{ k: 'rect', x: 62, y: 72, w: 30, h: 10 }, dbW],
      [P([52, 43], 16, [to(72, 71), to(52, 80)], [an(0, 0), an(0, 0)]), P([62, 36], 10, [to(72, 71), to(62, 72, 1, 0)], [an(0, 0), an(0, 0)]), P([70, 33], 3, [to(72, 71), to(76, 64, 1, 0)], [an(0, 0), an(0, 0)])], 750, { vb: '-8 -12 136 102' });
    /* --- charnière de hanche --- */
    E.hyper = mk('side', ['G', 'T'], [{ k: 'rect', x: 46, y: 54, w: 12, h: 6 }, { k: 'line', a: [24, 82], b: [52, 58], w: 4, c: '#3a4560' }],
      [P([52, 52], 140, [to(26, 81, -1, 0), to(26, 81, -1, 0)], [tf(.7, 3), tf(.7, 3)]), P([52, 52], 42, [to(26, 81, -1, 0), to(26, 81, -1, 0)], [tf(.7, 3), tf(.7, 3)])], 1000);
    E.pullthr = mk('side', ['G'], [{ k: 'rect', x: 4, y: 14, w: 8, h: 68 }, { k: 'line', a: [12, 78], b: 'W0', c: '#9aa6bd' }],
      [P([58, 41], 4, [to(62, 79), to(62, 79)], [to(54, 58, 0, 1), to(54, 58, 0, 1)]), P([44, 47], 72, [to(62, 79), to(62, 79)], [to(50, 72, 1, 0), to(50, 72, 1, 0)])], 1000);
    E.deadlift = mk('side', ['G', 'L0', 'T'], [{ k: 'disc', p: 'W0', r: 7.5 }],
      [P([46, 57], 56, [to(62, 79), to(62, 79)], [to(63, 74, 0, 1), to(63, 74, 0, 1)]), P([50, 49], 38, [to(62, 79), to(62, 79)], [to(62, 66, 0, 1), to(62, 66, 0, 1)]), P([57, 41], 2, [to(61, 79), to(61, 79)], [to(60, 59, 0, 1), to(60, 59, 0, 1)])], 800);
    E.goodm = mk('side', ['G', 'L0'], [{ k: 'disc', p: 'N', r: 6.5 }],
      [P([58, 41], 6, [to(61, 79), to(61, 79)], [tf(1, -3), tf(1, -3)]), P([47, 45], 78, [to(61, 79), to(61, 79)], [tf(1, -3), tf(1, -3)])], 1000);
    E.bridge_1 = mk('side', ['G'], [],
      [tt([50, 76], [26, 77], [to(68, 80, 0, -1), to(84, 70, 1, 0)], [to(26, 80, 0, 1), to(26, 80, 0, 1)]), tt([52, 60], [27, 72], [to(68, 80, 0, -1), to(90, 50, 1, 0)], [to(28, 80, 0, 1), to(28, 80, 0, 1)])], 900, { hold: 500 });
    E.bridge = mk('side', ['G'], [],
      [tt([50, 77], [26, 77], [to(70, 80, 0, -1), to(70, 80, 0, -1)], [to(28, 80, 0, 1), to(28, 80, 0, 1)]), tt([52, 61], [27, 72], [to(70, 80, 0, -1), to(70, 80, 0, -1)], [to(28, 80, 0, 1), to(28, 80, 0, 1)])], 900, { hold: 500 });
    /* --- fessiers en isolation --- */
    E.kick_m = E.kick_c;
    const four = (L0a, L0b) => mk('side', ['L0', 'G'], [],
      [P([50, 60], 90, [an(L0a[0], L0a[1]), to(30, 80, 1, 1)], [to(77, 80, 0, 1), to(77, 80, 0, 1)]), P([50, 60], 90, [an(L0b[0], L0b[1]), to(30, 80, 1, 1)], [to(77, 80, 0, 1), to(77, 80, 0, 1)])], 800);
    E.quadru = four([0, -90], [-90, -180]);
    E['quadru|Jambe tendue'] = four([0, -90], [-92, -92]);
    const seatF = (aa, ab, hl) => mk('front', hl, [{ k: 'rect', x: 44, y: 60, w: 32, h: 8 }, { k: 'rect', x: 50, y: 68, w: 20, h: 14 }],
      [P([60, 60], 0, [an(aa, 0, [.45, 1]), an(aa, 0, [.45, 1])], [an(30, 10), an(30, 10)]), P([60, 60], 0, [an(ab, 8, [.45, 1]), an(ab, 8, [.45, 1])], [an(30, 10), an(30, 10)])], 800);
    E.abd_m = seatF(20, 75, ['L0', 'L1']);
    E.abd_lean = E.abd_m;
    E.add_m = seatF(75, 18, ['L0', 'L1']);
    E.abd_c = mk('front', ['L0', 'G'], [{ k: 'rect', x: 100, y: 14, w: 8, h: 68 }, { k: 'line', a: [100, 79], b: 'A0', c: '#9aa6bd', d: 1 }],
      [P([62, 42], 0, [an(-10, -10), an(3, 3)], [an(10, 5), to(99, 40, 0, 1)]), P([62, 42], 0, [an(36, 36), an(3, 3)], [an(10, 5), to(99, 40, 0, 1)])], 800);
    E.bandwalk = mk('front', ['L0', 'L1', 'G'], [{ k: 'line', a: 'K0', b: 'K1', c: '#ff7a8a', w: 1.6 }],
      [P([58, 47], 0, [to(46, 80, -1, 0), to(66, 80, 1, 0)], [an(20, 50), an(20, 50)]), P([63, 47], 0, [to(55, 80, -1, 0), to(66, 80, 1, 0)], [an(20, 50), an(20, 50)]), P([58, 47], 0, [to(55, 80, -1, 0), to(75, 80, 1, 0)], [an(20, 50), an(20, 50)])], 600);
    E.abd_side = mk('side', ['L0', 'G'], [],
      [tt([46, 76], [20, 74], [an(92, 92), an(90, 90)], [tf(.95, -2), to(16, 72, 0, 1)]), tt([46, 76], [20, 74], [an(128, 126), an(90, 90)], [tf(.95, -2), to(16, 72, 0, 1)])], 800);
    E.copenhague = mk('side', ['L0', 'L1', 'T'], [{ k: 'rect', x: 86, y: 57, w: 22, h: 25 }],
      [tt([52, 66], [28, 66], [to(90, 57, 0, -1), to(78, 72, 1, 1)], [an(0, -90), tf(.6, -2)]), tt([52, 60], [28, 63], [to(90, 57, 0, -1), to(80, 66, 1, 1)], [an(0, -90), tf(.6, -2)])], 900, { hold: 700 });
    /* --- quadriceps, ischios, mollets --- */
    const seat = [{ k: 'rect', x: 28, y: 62, w: 36, h: 8 }, { k: 'rect', x: 26, y: 28, w: 6, h: 42 }, { k: 'rect', x: 40, y: 70, w: 10, h: 12 }];
    E.legext = mk('side', ['L0'], seat.concat([{ k: 'pt', p: 'A0', r: 2.6, c: '#c08a3c' }]),
      [P([46, 60], -4, [an(90, 2), an(90, 2)], [to(50, 66, 0, 1), to(50, 66, 0, 1)]), P([46, 60], -4, [an(90, 86), an(90, 86)], [to(50, 66, 0, 1), to(50, 66, 0, 1)])], 800);
    E.curl_seat = mk('side', ['L0'], seat.concat([{ k: 'pt', p: 'A0', r: 2.6, c: '#c08a3c' }]),
      [P([46, 60], 14, [an(90, 86), an(90, 86)], [to(52, 66, 0, 1), to(52, 66, 0, 1)]), P([46, 60], 14, [an(90, -12), an(90, -12)], [to(52, 66, 0, 1), to(52, 66, 0, 1)])], 850);
    E.curl_lying = mk('side', ['L0'], [{ k: 'rect', x: 12, y: 58, w: 60, h: 5 }, { k: 'rect', x: 38, y: 63, w: 8, h: 19 }, { k: 'pt', p: 'A0', r: 2.6, c: '#c08a3c' }],
      [tt([50, 54], [22, 54], [an(90, 90), an(90, 90)], [to(20, 60, 0, 1), to(20, 60, 0, 1)]), tt([50, 54], [22, 54], [an(90, 168), an(90, 168)], [to(20, 60, 0, 1), to(20, 60, 0, 1)])], 850);
    E.curl_stand = mk('side', ['L0'], [{ k: 'rect', x: 100, y: 14, w: 8, h: 68 }, { k: 'line', a: [100, 79], b: 'A0', c: '#9aa6bd', d: 1 }],
      [P([62, 42], 14, [an(8, 6), to(64, 80)], [to(99, 42, 0, 1), to(99, 44, 0, 1)]), P([62, 42], 14, [an(8, -112), to(64, 80)], [to(99, 42, 0, 1), to(99, 44, 0, 1)])], 800);
    E.nordic = mk('side', ['L0', 'L1'], [{ k: 'rect', x: 12, y: 74, w: 10, h: 8 }],
      [P([40, 60], 0, [to(20, 80, 1, 1), to(20, 80, 1, 1)], [to(45, 44, 0, 1), to(45, 44, 0, 1)]), P([55, 67], 52, [to(20, 80, 1, 1), to(20, 80, 1, 1)], [to(73, 58, 0, 1), to(73, 58, 0, 1)]), P([57, 70], 60, [to(20, 80, 1, 1), to(20, 80, 1, 1)], [to(80, 79, 0, 1), to(80, 79, 0, 1)])], 1100);
    E.sissy = mk('side', ['L0'], [],
      [P([57, 41], 0, [{ to: [60, 77], b: [1, 0], ft: -40 }, { to: [60, 77], b: [1, 0], ft: -40 }], [an(30, 60), an(30, 60)]), P([68, 58], -34, [{ to: [60, 77], b: [1, 0], ft: -40 }, { to: [60, 77], b: [1, 0], ft: -40 }], [an(40, 70), an(40, 70)])], 1000);
    E.calf_st = mk('side', ['L0'], [{ k: 'rect', x: 56, y: 78, w: 22, h: 4 }, dbW],
      [P([58, 38], 0, [{ to: [60, 76], b: [1, 0], ft: 12 }, { to: [60, 76], b: [1, 0], ft: 12 }], [an(0, 0), an(0, 0)]), P([58, 31], 0, [{ to: [60, 69], b: [1, 0], ft: -55 }, { to: [60, 69], b: [1, 0], ft: -55 }], [an(0, 0), an(0, 0)])], 700, { hold: 500, vb: '-8 -12 136 102' });
    E.calf_press = E.calf_st;
    E.calf_seat = mk('side', ['L0'], [{ k: 'rect', x: 30, y: 60, w: 26, h: 22 }, { k: 'seg', p: 'K0', dx: 6, dy: 0, w: 4 }],
      [P([44, 58], 2, [{ to: [66, 78], b: [1, -1], ft: 10 }, { to: [66, 78], b: [1, -1], ft: 10 }], [to(62, 56, 0, 1), to(62, 56, 0, 1)]), P([44, 58], 2, [{ to: [66, 73], b: [1, -1], ft: -50 }, { to: [66, 73], b: [1, -1], ft: -50 }], [to(62, 52, 0, 1), to(62, 52, 0, 1)])], 700, { hold: 500 });
    /* --- pectoraux --- */
    const benchP = [{ k: 'rect', x: 22, y: 56, w: 50, h: 6 }, { k: 'rect', x: 44, y: 62, w: 6, h: 20 }];
    E.incl = mk('side', ['A0', 'T'], [{ k: 'line', a: [56, 66], b: [28, 36], w: 5, c: '#3a4560' }, { k: 'rect', x: 46, y: 64, w: 16, h: 18 }, dbW],
      [tt([54, 62], [30, 38], [to(80, 80, 0, -1), to(80, 80, 0, -1)], [to(42, 42, -.4, 1), to(42, 42, -.4, 1)]), tt([54, 62], [30, 38], [to(80, 80, 0, -1), to(80, 80, 0, -1)], [to(40, 18, -.4, 1), to(40, 18, -.4, 1)])], 950, { vb: '-8 -12 136 102' });
    E.incl_db = E.incl_bar = E.incl_m = E.incl;
    E.incl_bar = Object.assign({}, E.incl, { props: [E.incl.props[0], E.incl.props[1], { k: 'disc', p: 'W0', r: 6 }] });
    E.chest_m = mk('side', ['A0', 'T'], seat,
      [P([46, 60], -6, [an(90, 2), an(90, 2)], [to(54, 38, -1, .3), to(54, 38, -1, .3)]), P([46, 60], -6, [an(90, 2), an(90, 2)], [to(70, 38, -1, .3), to(70, 38, -1, .3)])], 900);
    E.shoulder_m = mk('side', ['A0'], seat,
      [P([46, 60], -6, [an(90, 2), an(90, 2)], [to(48, 32, -.5, 1), to(48, 32, -.5, 1)]), P([46, 60], -6, [an(90, 2), an(90, 2)], [to(47, 10, -.5, 1), to(47, 10, -.5, 1)])], 900, { vb: '-8 -12 136 102' });
    const pushB = (feet, hands, top, bot, props) => mk('side', ['A0', 'T'], props || [],
      [P(top[0], top[1], [to(feet[0], feet[1], 0, -1), to(feet[0], feet[1], 0, -1)], [to(hands[0], hands[1], -1, -.4), to(hands[0], hands[1], -1, -.4)]),
       P(bot[0], bot[1], [to(feet[0], feet[1], 0, -1), to(feet[0], feet[1], 0, -1)], [to(hands[0], hands[1], -1, -.4), to(hands[0], hands[1], -1, -.4)])], 850);
    E.pushup = pushB([20, 80], [80, 80], [[57, 63], 67], [[59.5, 75], 83]);
    E.pushup_inc = pushB([20, 58], [80, 80], [[59.5, 56], 95], [[59, 65], 102], [{ k: 'rect', x: 6, y: 58, w: 22, h: 24 }]);
    E.dips_ch = mk('side', ['A0', 'T'], [{ k: 'rect', x: 62, y: 46, w: 4, h: 36 }, { k: 'pt', p: [64, 46], r: 2.6 }],
      [P([54, 44], 22, [an(20, -70), an(20, -70)], [to(64, 46, -1, -.2), to(64, 46, -1, -.2)]), P([43, 55], 35, [an(20, -80), an(20, -80)], [to(64, 46, -1, -.2), to(64, 46, -1, -.2)])], 900, { vb: '-8 -12 136 102' });
    const flyF = (a0, a1, k0, k1, x) => mk('front', ['A0', 'A1'], (x && x.props) || [],
      [P([60, 42], 0, stand.map(() => an(3, 3)), [an(a0[0], a0[1], k0), an(a0[0], a0[1], k0)]), P([60, 42], 0, stand.map(() => an(3, 3)), [an(a1[0], a1[1], k1), an(a1[0], a1[1], k1)])], 900, x);
    E.fly_c = flyF([80, 72], [78, 60], [1, 1], [.3, .3], { props: [{ k: 'rect', x: 4, y: 10, w: 6, h: 72 }, { k: 'rect', x: 110, y: 10, w: 6, h: 72 }, { k: 'line', a: [10, 24], b: 'W0', c: '#9aa6bd' }, { k: 'line', a: [110, 24], b: 'W1', c: '#9aa6bd' }] });
    E.pec_deck = flyF([88, 88], [88, 88], [1, 1], [.25, .25]);
    E.fly_db = E.pec_deck;
    E.fly_low = flyF([22, 14], [120, 140], [1, 1], [.55, .45], { props: [{ k: 'rect', x: 4, y: 10, w: 6, h: 72 }, { k: 'rect', x: 110, y: 10, w: 6, h: 72 }, { k: 'line', a: [10, 78], b: 'W0', c: '#9aa6bd' }, { k: 'line', a: [110, 78], b: 'W1', c: '#9aa6bd' }] });
    E.rear = flyF([88, 88], [88, 88], [.25, .25], [1, 1], { label: 'Vue de dos' });
    E.rev_deck = E.oiseau = E.oiseau_c = E.rear;
    /* --- épaules --- */
    const ohpF = props => mk('front', ['A0', 'A1'], props,
      [P([60, 44], 0, [an(3, 3), an(3, 3)], [an(96, 172), an(96, 172)]), P([60, 44], 0, [an(3, 3), an(3, 3)], [an(160, 176), an(160, 176)])], 900, { vb: '-8 -12 136 102' });
    const seatFP = [{ k: 'rect', x: 44, y: 60, w: 32, h: 8 }, { k: 'rect', x: 50, y: 68, w: 20, h: 14 }], sl = [an(20, 0, [.45, 1]), an(20, 0, [.45, 1])],
      dbs = [{ k: 'db', p: 'W0' }, { k: 'db', p: 'W1' }];
    E.ohp_db = mk('front', ['A0', 'A1'], seatFP.concat(dbs),
      [P([60, 60], 0, sl, [an(96, 172), an(96, 172)]), P([60, 60], 0, sl, [an(160, 176), an(160, 176)])], 900);
    E.arnold = mk('front', ['A0', 'A1'], seatFP.concat(dbs),
      [P([60, 60], 0, sl, [an(20, -170), an(20, -170)]), P([60, 60], 0, sl, [an(96, 172), an(96, 172)]), P([60, 60], 0, sl, [an(160, 176), an(160, 176)])], 750);
    E.ohp = ohpF([{ k: 'line', a: 'W0', b: 'W1', c: '#9aa6bd', w: 2.2 }, { k: 'disc', p: 'W0', r: 4 }, { k: 'disc', p: 'W1', r: 4 }]);
    E.landmine = mk('side', ['A0'], [{ k: 'line', a: [14, 80], b: 'W0', c: '#9aa6bd', w: 2.2 }],
      [P([56, 41], 8, stand, [tf(.95, 5, -.4, 1), tf(.95, 5, -.4, 1)]), P([56, 41], 8, stand, [tf(1.6, 22, -.4, 1), tf(1.6, 22, -.4, 1)])], 900);
    E.upright = mk('front', ['A0', 'A1'], [{ k: 'line', a: 'W0', b: 'W1', c: '#9aa6bd', w: 2.2 }],
      [P([60, 42], 0, [an(3, 3), an(3, 3)], [an(10, -6), an(10, -6)]), P([60, 42], 0, [an(3, 3), an(3, 3)], [an(92, -150), an(92, -150)])], 850);
    E.front = mk('side', ['A0'], [dbW],
      [P([58, 41], 0, stand, [an(6, 6), an(0, 0)]), P([58, 41], 0, stand, [an(96, 98), an(0, 0)])], 850);
    E.face_pull = mk('side', ['A0'], [{ k: 'rect', x: 100, y: 10, w: 8, h: 72 }, { k: 'line', a: [100, 26], b: 'W0', c: '#9aa6bd' }],
      [P([56, 41], -4, stand, [to(82, 24, 0, -1), to(82, 24, 0, -1)]), P([56, 41], -4, stand, [to(60, 16, -.6, -1), to(60, 16, -.6, -1)])], 850);
    E.shrug = mk('front', ['T'], [{ k: 'db', p: 'W0' }, { k: 'db', p: 'W1' }],
      [P([60, 42], 0, [an(3, 3), an(3, 3)], [an(3, 3), an(3, 3)], { sh: 0 }), P([60, 42], 0, [an(3, 3), an(3, 3)], [an(3, 3), an(3, 3)], { sh: 5 })], 650, { hold: 500 });
    /* --- dos --- */
    E.pullup = mk('front', ['A0', 'A1', 'T'], [{ k: 'line', a: [28, 4], b: [92, 4], c: '#9aa6bd', w: 2.4 }],
      [P([60, 56], 0, [an(-4, -18, [1, .55]), an(-4, -18, [1, .55])], [to(44, 4, 1, .6), to(76, 4, -1, .6)]), P([60, 37], 0, [an(-4, -18, [1, .55]), an(-4, -18, [1, .55])], [to(44, 4, 1, .6), to(76, 4, -1, .6)])], 1000, { vb: '-8 -12 136 102', nofloor: 1 });
    E.pullover = mk('side', ['A0'], [{ k: 'rect', x: 100, y: 2, w: 10, h: 6 }, { k: 'line', a: [102, 8], b: 'W0', c: '#9aa6bd' }],
      [P([54, 42], 28, [to(60, 79), to(60, 79)], [an(150, 152), an(150, 152)]), P([54, 42], 28, [to(60, 79), to(60, 79)], [an(16, 16), an(16, 16)])], 900, { vb: '-8 -12 136 102' });
    const row = (hip, t, legs, a0, a1, props) => mk('side', ['A0', 'T'], props || [dbW], [P(hip, t, legs, [an(a0[0], a0[1]), an(a0[0], a0[1])]), P(hip, t, legs, [an(a1[0], a1[1]), an(a1[0], a1[1])])], 850);
    E.row_bar = row([50, 45], 52, [to(62, 79), to(62, 79)], [2, 2], [-62, 8], [{ k: 'disc', p: 'W0', r: 4.5 }]);
    E.tbar = E.row_bar;
    E.row_chest = row([44, 62], 40, [to(66, 80, 1, -1), to(66, 80, 1, -1)], [4, 4], [-66, 6], [{ k: 'line', a: [54, 56], b: [63, 45], w: 4, c: '#3a4560' }, { k: 'rect', x: 62, y: 56, w: 4, h: 26 }, { k: 'rect', x: 34, y: 64, w: 16, h: 18 }]);
    E.row_m = E.row_chest;
    const supB = [{ k: 'rect', x: 22, y: 58, w: 62, h: 5 }, { k: 'rect', x: 34, y: 63, w: 6, h: 19 }, { k: 'rect', x: 70, y: 63, w: 6, h: 19 }],
      sup = A0 => P([50, 38], 85, [to(54, 79, 1, 0), an(0, -90)], [A0, to(80, 58, 0, 1)]);
    E.row_db = mk('side', ['A0', 'T'], supB.concat([dbW]), [sup(an(4, 4)), sup(an(-64, 6))], 850);
    E.row_c = mk('side', ['A0', 'T'], [{ k: 'rect', x: 26, y: 66, w: 26, h: 16 }, { k: 'rect', x: 104, y: 50, w: 8, h: 32 }, { k: 'line', a: [104, 64], b: 'W0', c: '#9aa6bd' }],
      [P([40, 64], 14, [to(82, 76, 0, -1), to(82, 76, 0, -1)], [an(92, 92), an(92, 92)]), P([40, 64], -4, [to(82, 76, 0, -1), to(82, 76, 0, -1)], [an(-28, 86), an(-28, 86)])], 900);
    /* --- bras --- */
    E.curl_incl = mk('side', ['A0'], [{ k: 'line', a: [52, 68], b: [30, 32], w: 5, c: '#3a4560' }, { k: 'rect', x: 44, y: 66, w: 16, h: 16 }, dbW],
      [tt([54, 62], [36, 40], [to(76, 80, 0, -1), to(76, 80, 0, -1)], [an(-4, -4), an(-4, -4)]), tt([54, 62], [36, 40], [to(76, 80, 0, -1), to(76, 80, 0, -1)], [an(-4, 140), an(-4, 140)])], 850);
    E.preacher = mk('side', ['A0'], [{ k: 'line', a: [56, 30], b: [72, 46], w: 5, c: '#3a4560' }, { k: 'rect', x: 62, y: 46, w: 6, h: 36 }, dbW],
      [P([50, 60], 22, [to(70, 80, 1, -1), to(70, 80, 1, -1)], [an(46, 38), an(46, 38)]), P([50, 60], 22, [to(70, 80, 1, -1), to(70, 80, 1, -1)], [an(46, 168), an(46, 168)])], 850);
    E.concentr = mk('side', ['A0'], [{ k: 'rect', x: 30, y: 64, w: 26, h: 18 }, dbW],
      [P([44, 62], 42, [to(70, 80, 1, -1), to(70, 80, 1, -1)], [an(8, 6), an(8, 6)]), P([44, 62], 42, [to(70, 80, 1, -1), to(70, 80, 1, -1)], [an(8, 150), an(8, 150)])], 850);
    E.tri_low = mk('side', ['A0'], [{ k: 'rect', x: 6, y: 50, w: 8, h: 32 }, { k: 'line', a: [14, 76], b: 'W0', c: '#9aa6bd' }],
      [P([60, 42], 28, [to(64, 79), to(48, 79)], [an(150, -30), an(150, -30)]), P([60, 42], 28, [to(64, 79), to(48, 79)], [an(150, 154), an(150, 154)])], 850, { vb: '-8 -12 136 102' });
    E.skull = mk('side', ['A0'], benchP.concat([{ k: 'disc', p: 'W0', r: 4 }]),
      [tt([62, 53], [30, 53], [to(84, 80, 0, -1), to(84, 80, 0, -1)], [an(-160, -70), an(-160, -70)]), tt([62, 53], [30, 53], [to(84, 80, 0, -1), to(84, 80, 0, -1)], [an(-160, -168), an(-160, -168)])], 850);
    E.tri_oh = mk('side', ['A0'], [dbW],
      [P([58, 44], 2, stand, [an(168, -15), an(168, -15)]), P([58, 44], 2, stand, [an(172, 178), an(172, 178)])], 850, { vb: '-8 -12 136 102' });
    E.tri_kick = mk('side', ['A0'], supB.concat([dbW]), [sup(an(-82, 4)), sup(an(-82, -88))], 750);
    E.dips_bench = mk('side', ['A0'], [{ k: 'rect', x: 22, y: 54, w: 22, h: 28 }],
      [P([46, 56], 0, [to(80, 80, 0, -1), to(80, 80, 0, -1)], [to(40, 54, -1, 0), to(40, 54, -1, 0)]), P([46, 70], 4, [to(80, 80, 0, -1), to(80, 80, 0, -1)], [to(40, 54, -1, 0), to(40, 54, -1, 0)])], 850);
    /* --- abdominaux --- */
    E.cable_crunch = mk('side', ['T'], [{ k: 'rect', x: 66, y: 2, w: 10, h: 6 }, { k: 'line', a: [70, 8], b: 'W0', c: '#9aa6bd' }],
      [P([54, 60], 18, [to(36, 80, 1, 1), to(36, 80, 1, 1)], [tf(1.15, 3, -1, 0), tf(1.15, 3, -1, 0)]), P([54, 60], 105, [to(36, 80, 1, 1), to(36, 80, 1, 1)], [tf(1.15, 3, -1, 0), tf(1.15, 3, -1, 0)])], 850);
    E.legraise = mk('side', ['T', 'L0'], [{ k: 'line', a: [40, -2], b: [80, -2], c: '#9aa6bd', w: 2.4 }],
      [P([58, 50], 0, [an(3, 3), an(3, 3)], [to(58, -2, -1, 0), to(58, -2, -1, 0)]), P([58, 50], -12, [an(98, 96), an(98, 96)], [to(58, -2, -1, 0), to(58, -2, -1, 0)])], 900, { vb: '-8 -12 136 102', nofloor: 1 });
    E.wheel = mk('side', ['T'], [{ k: 'disc', p: 'W0', r: 3.5 }],
      [P([46, 60], 112, [to(26, 80, 1, 1), to(26, 80, 1, 1)], [to(62, 77, 0, -1), to(62, 77, 0, -1)]), P([60, 70], 98, [to(26, 80, 1, 1), to(26, 80, 1, 1)], [to(96, 77, 0, -1), to(96, 77, 0, -1)])], 1000);
    E.crunch = mk('side', ['T'], [],
      [tt([56, 78], [30, 78], [to(76, 80, 0, -1), to(76, 80, 0, -1)], [tf(1.1, 3, -1, 0), tf(1.1, 3, -1, 0)]), tt([56, 78], [36, 62], [to(76, 80, 0, -1), to(76, 80, 0, -1)], [tf(1.1, 3, -1, 0), tf(1.1, 3, -1, 0)])], 750);
    E.pallof = mk('front', ['T'], [{ k: 'rect', x: 4, y: 14, w: 8, h: 68 }, { k: 'line', a: [12, 32], b: 'W0', c: '#9aa6bd' }],
      [P([60, 42], 0, [to(54, 80, -1, 0), to(66, 80, 1, 0)], [an(10, -110, [1, .75]), an(10, -110, [1, .75])]), P([60, 42], 0, [to(54, 80, -1, 0), to(66, 80, 1, 0)], [an(30, -30, [.35, .35]), an(30, -30, [.35, .35])])], 900, { hold: 700 });
    E.plank = mk('side', ['T'], [],
      [P([58.8, 71.5], 76, [to(20, 80, 0, -1), to(20, 80, 0, -1)], [an(0, 90), an(0, 90)]), P([58.8, 70.5], 75, [to(20, 80, 0, -1), to(20, 80, 0, -1)], [an(1, 90), an(1, 90)])], 1400, { hold: 200 });
    /* ---------- variantes animées ---------- */
    const cl = (k, fn, x) => { const o = JSON.parse(JSON.stringify(E[k])); fn && o.f.forEach((f, i) => fn(f, i, o)); return Object.assign(o, x || {}); };
    const uni = (k, part) => cl(k, (f, i, o) => { if (i) f[part][1] = JSON.parse(JSON.stringify(o.f[0][part][1])); }, { hl: E[k].hl.filter(h => h !== part + '1') });
    const V = (k, v, an) => { E[k + '|' + v] = an; };
    /* unilatéral : le membre éloigné reste immobile */
    V('presse_h', 'Unilatérale', uni('presse_h', 'L'));
    V('legext', 'Unilatérale', uni('legext', 'L'));
    V('curl_lying', 'Unilatéral', uni('curl_lying', 'L'));
    V('curl_seat', 'Unilatéral', uni('curl_seat', 'L'));
    V('chest_m', 'Unilatéral', uni('chest_m', 'A'));
    V('row_m', 'Unilatéral', uni('row_chest', 'A'));
    V('row_c', 'Unilatéral', uni('row_c', 'A'));
    V('pulldown', 'Unilatéral', uni('pulldown', 'A'));
    V('incl_m', 'Unilatéral', uni('incl', 'A'));
    V('bench_db', 'Unilatéral', uni('bench_db', 'A'));
    V('rev_deck', 'Unilatéral', uni('rear', 'A'));
    V('fly_c', 'Unilatéral', uni('fly_c', 'A'));
    V('calf_st', 'Unilatéral', cl('calf_st', f => { f.L[1] = an(14, -80); }));
    /* placement et amplitude */
    V('presse', 'Pieds bas et serrés', press([64, 52], [80, 40]));
    V('presse_h', 'Pieds hauts et larges', press([53, 36], [67, 22]));
    V('squat_gob', 'Talons surélevés', cl('squat_gob', (f, i) => { f.L.forEach(l => { l.to = [63, 76]; }); if (i) { f.hip = [47, 62]; f.t = 22; } }, { props: [{ k: 'rect', x: 56, y: 77, w: 12, h: 5 }, { k: 'db', p: 'W0' }] }));
    V('squat_gob', 'Tempo 3-1-1', Object.assign({}, E.squat_gob, { d: 1800, hold: 900 }));
    V('squat_bar', 'Pause squat', Object.assign({}, E.squat_bar, { hold: 1300 }));
    V('squat_bar', 'Barre basse', cl('squat_bar', (f, i) => { f.t = i ? 52 : 14; if (i) f.hip = [40, 61]; }));
    V('fente_r', 'Déficit', mk('side', ['L0', 'G'], [{ k: 'rect', x: 56, y: 75, w: 18, h: 7 }, dbW],
      [P([60, 37], 4, [to(64, 74), to(58, 74, 1, 0)], [an(0, 0), an(0, 0)]), P([56, 44], 8, [to(64, 74), to(44, 68, 0, 1)], [an(0, 0), an(0, 0)]), P([52, 60], 12, [to(64, 74), to(32, 79, 0, 1)], [an(0, 0), an(0, 0)])], 650));
    V('fente_r', 'Fente croisée (curtsy)', mk('front', ['L0', 'G'], [dbW, { k: 'db', p: 'W1' }],
      [P([60, 42], 0, [to(54, 80, -1, 0), to(66, 80, 1, 0)], [an(3, 3), an(3, 3)]), P([58, 56], 0, [to(54, 80, -1, 0), to(46, 80, 1, -1)], [an(3, 3), an(3, 3)])], 900, { label: 'Vue de face' }));
    V('rdl_db', 'Unilatéral', mk('side', ['G', 'L0'], [dbW],
      [P([58, 41], 2, [to(62, 79), an(2, 2)], [an(4, 4), an(4, 4)]), P([50, 44], 80, [to(62, 79), an(-78, -80)], [an(0, 0), an(0, 0)])], 1100));
    V('rdl', 'Stiff-leg', cl('rdl_db', (f, i) => { if (i) { f.hip = [46, 43]; f.t = 84; } }, { props: [{ k: 'disc', p: 'W0', r: 5 }] }));
    V('deadlift', 'Sumo', mk('front', ['G', 'L0', 'L1'], [{ k: 'line', a: 'W0', b: 'W1', c: '#9aa6bd', w: 2.2 }, { k: 'disc', p: 'W0', r: 5 }, { k: 'disc', p: 'W1', r: 5 }],
      [P([60, 64], 45, [to(38, 80, -1, 0), to(82, 80, 1, 0)], [an(4, 4), an(4, 4)]), P([60, 42], 0, [to(40, 80, -1, 0), to(80, 80, 1, 0)], [an(2, 2), an(2, 2)])], 900, { label: 'Vue de face' }));
    V('goodm', 'Assis', mk('side', ['G', 'T'], [{ k: 'rect', x: 30, y: 62, w: 34, h: 20 }, { k: 'disc', p: 'N', r: 6 }],
      [P([46, 60], 4, [to(70, 80, 1, -1), to(70, 80, 1, -1)], [tf(1, -3), tf(1, -3)]), P([46, 60], 70, [to(70, 80, 1, -1), to(70, 80, 1, -1)], [tf(1, -3), tf(1, -3)])], 1000));
    V('hipthrust', 'Pause en haut', Object.assign({}, E.hipthrust, { hold: 1500 }));
    V('hipthrust', 'B-stance', cl('hipthrust', (f, i) => { f.L[1] = to(92, 80, 0, -1); }));
    V('hipthrust', 'Avec élastique aux genoux', Object.assign({}, E.hipthrust, { props: E.hipthrust.props.concat([{ k: 'pt', p: 'K0', r: 2.6, c: '#ff7a8a' }]) }));
    V('hipthrust_m', 'Unilatéral', cl('hipthrust', f => { f.L[1] = an(80, 80); f.A = f.A; }));
    V('bridge', 'Pieds surélevés', mk('side', ['G'], [{ k: 'rect', x: 72, y: 64, w: 22, h: 18 }],
      [tt([50, 77], [26, 77], [to(80, 63, 0, -1), to(80, 63, 0, -1)], [to(28, 80, 0, 1), to(28, 80, 0, 1)]), tt([54, 60], [28, 73], [to(80, 63, 0, -1), to(80, 63, 0, -1)], [to(30, 80, 0, 1), to(30, 80, 0, 1)])], 900, { hold: 500 }));
    V('kick_m', 'Jambe tendue', E['kick_c|Jambe tendue']);
    V('kick_m', 'Genou plié', kickBase([[10, -60], [-40, -140], [-62, -150]]));
    V('pushup', 'Sur les genoux', mk('side', ['A0', 'T'], [],
      [P([50, 64], 62, [to(26, 70, 0, 1), to(26, 70, 0, 1)], [to(77, 80, -1, -.4), to(77, 80, -1, -.4)]), P([52, 72], 74, [to(26, 70, 0, 1), to(26, 70, 0, 1)], [to(77, 80, -1, -.4), to(77, 80, -1, -.4)])], 850));
    V('pushup', 'Mains surélevées', mk('side', ['A0', 'T'], [{ k: 'rect', x: 80, y: 60, w: 26, h: 22 }],
      [P([52, 54], 58, [to(18, 80, 0, -1), to(18, 80, 0, -1)], [to(84, 60, -1, -.4), to(84, 60, -1, -.4)]), P([56, 62], 66, [to(18, 80, 0, -1), to(18, 80, 0, -1)], [to(84, 60, -1, -.4), to(84, 60, -1, -.4)])], 850));
    V('dips_bench', 'Pieds surélevés', cl('dips_bench', f => { f.L = [to(84, 60, 0, -1), to(84, 60, 0, -1)]; }, { props: E.dips_bench.props.concat([{ k: 'rect', x: 80, y: 60, w: 24, h: 22 }]) }));
    V('landmine', 'À genoux', mk('side', ['A0'], [{ k: 'line', a: [10, 80], b: 'W0', c: '#9aa6bd', w: 2.2 }],
      [P([54, 58], 8, [to(34, 80, 1, 1), to(34, 80, 1, 1)], [tf(.95, 5, -.4, 1), tf(.95, 5, -.4, 1)]), P([54, 58], 8, [to(34, 80, 1, 1), to(34, 80, 1, 1)], [tf(1.6, 22, -.4, 1), tf(1.6, 22, -.4, 1)])], 900));
    V('ohp', 'Assis', cl('ohp_db', null, { props: seatFP.concat([{ k: 'line', a: 'W0', b: 'W1', c: '#9aa6bd', w: 2.2 }, { k: 'disc', p: 'W0', r: 4 }, { k: 'disc', p: 'W1', r: 4 }]) }));
    V('incl_db', 'Banc à 15°', cl('incl', f => { f.tTo = [28, 52]; f.A.forEach(a => { a.to = [a.to[0] + 2, a.to[1] + 8]; }); }, { props: [{ k: 'line', a: [58, 66], b: [26, 56], w: 5, c: '#3a4560' }, { k: 'rect', x: 46, y: 64, w: 16, h: 18 }, dbW] }));
    const grip = (x0, x1) => cl('pullup', f => { f.A[0].to = [x0, 4]; f.A[1].to = [x1, 4]; });
    V('pullup', 'Supination (paumes vers toi)', grip(52, 68));
    V('pullup', 'Prise neutre', grip(50, 70));
    V('row_db', 'Pieds au sol (sans banc)', mk('side', ['A0', 'T'], [dbW],
      [P([50, 44], 58, [to(64, 79), to(40, 80)], [an(4, 4), to(66, 56, 0, 1)]), P([50, 44], 58, [to(64, 79), to(40, 80)], [an(-60, 8), to(66, 56, 0, 1)])], 850));
    V('row_bar', 'Pendlay', mk('side', ['A0', 'T'], [{ k: 'disc', p: 'W0', r: 4.5 }],
      [P([46, 50], 84, [to(62, 79), to(62, 79)], [an(0, 0), an(0, 0)]), P([46, 50], 84, [to(62, 79), to(62, 79)], [an(-72, 10), an(-72, 10)])], 600, { hold: 150 }));
    V('curl_db', 'Alterné', mk('side', ['A0', 'A1'], [dbW, { k: 'db', p: 'W1' }],
      [P([58, 41], 0, stand, [an(2, 4), an(4, 6)]), P([58, 41], 0, stand, [an(6, 150), an(4, 6)]), P([58, 41], 0, stand, [an(2, 4), an(4, 6)]), P([58, 41], 0, stand, [an(2, 4), an(8, 150)])], 750, { hold: 100 }));
    V('skull', 'Aux haltères', Object.assign({}, E.skull, { props: benchP.concat([dbW]) }));
    V('tri_oh', 'À la poulie', E.tri_low);
    V('legraise', 'Genoux pliés', cl('legraise', (f, i) => { if (i) f.L = [an(100, 8), an(100, 8)]; }));
    V('crunch', 'Lesté', Object.assign({}, E.crunch, { props: [{ k: 'disc', p: 'N', r: 4.5 }] }));
    V('plank', 'Avec bras levé', cl('plank', (f, i) => { f.A[1] = i ? an(95, 95) : an(1, 90); f.hl = ['T']; }, { d: 1000, hold: 600 }));
  })();
  /* même schéma pour des exercices proches */
  const alias = { squat_smith: 'squat_bar', sumo: 'squat_gob', rdl: 'rdl_db', hipthrust_m: 'hipthrust', curl_ez: 'curl_db', hammer: 'curl_db', curl_c: 'curl_db', pulldown_c: 'pulldown', lat_c: 'lat_db', lat_m: 'lat_db', bench_bar: 'bench_db', close_bench: 'bench_db' };
  for (const k in alias) window.EXANIM[k] = window.EXANIM[alias[k]];
})();
