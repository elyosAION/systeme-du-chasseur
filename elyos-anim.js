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
    (S.L || []).forEach((sp, i) => {
      const side = i ? 1 : -1, root = front ? [S.hip[0] + side * 4.5, S.hip[1]] : S.hip, [K, A] = limb(root, sp, LEN.thigh, LEN.shin, side, front);
      P['P' + i] = root; P['K' + i] = K; P['A' + i] = A;
      if (!front) { const sd = [A[0] - K[0], A[1] - K[1]], l = Math.hypot(sd[0], sd[1]) || 1; P['T' + i] = add(A, [sd[1] / l, -sd[0] / l], LEN.foot); }
    });
    (S.A || []).forEach((sp, i) => {
      const side = i ? 1 : -1, root = front ? add(P.N, [side * 7, 0], 1) : P.N, [E, W] = limb(root, sp, LEN.ua, LEN.fa, side, front);
      P['S' + i] = root; P['E' + i] = E; P['W' + i] = W;
    });
    return P;
  }
  const lerp = (a, b, k) => typeof a === 'number' ? a + (b - a) * k : Array.isArray(a) ? a.map((x, i) => lerp(x, b[i], k)) : a && typeof a === 'object' ? Object.fromEntries(Object.keys(a).map(q => [q, q === 'b' ? a[q] : lerp(a[q], b[q], k)])) : a;
  const pt = (P, v) => typeof v === 'string' ? P[v] : v;
  const f1 = n => Math.round(n * 10) / 10;
  function draw(svg, an, S) {
    const P = pose(S, an.view), hl = an.hl || [], o = [];
    o.push('<line x1="0" y1="82" x2="120" y2="82" stroke="#2a3040" stroke-width="1"/>');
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
    if (an.view !== 'side') seg([P.H[0] - 4.5, P.H[1]], [P.H[0] + 4.5, P.H[1]], '#cfe9ff', 3), seg([P.N[0] - 7, P.N[1]], [P.N[0] + 7, P.N[1]], '#cfe9ff', 3);
    seg(P.H, P.N, hl.includes('T') ? '#ffd25a' : '#cfe9ff', 3.6);
    o.push(`<circle cx="${f1(P.C[0])}" cy="${f1(P.C[1])}" r="${LEN.head}" fill="#0d1220" stroke="#cfe9ff" stroke-width="2"/>`);
    if (hl.includes('G')) o.push(`<circle cx="${f1(P.H[0])}" cy="${f1(P.H[1])}" r="4.5" fill="rgba(255,210,90,.35)" stroke="#ffd25a" stroke-width=".8"/>`);
    legs(0); arms(0);
    for (const pr of an.props || []) {
      if (pr.k === 'db') { const a = pt(P, pr.p); o.push(`<rect x="${f1(a[0] - 4)}" y="${f1(a[1] - 1.6)}" width="8" height="3.2" rx="1" fill="#9aa6bd"/><rect x="${f1(a[0] - 5)}" y="${f1(a[1] - 3)}" width="2.4" height="6" fill="#6c7890"/><rect x="${f1(a[0] + 2.6)}" y="${f1(a[1] - 3)}" width="2.4" height="6" fill="#6c7890"/>`); }
      if (pr.k === 'disc') { const a = pt(P, pr.p); o.push(`<circle cx="${f1(a[0])}" cy="${f1(a[1])}" r="${pr.r || 6}" fill="#2a3246" stroke="#9aa6bd" stroke-width="1.4"/>`); }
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
  /* même schéma pour des exercices proches */
  const alias = { squat_smith: 'squat_bar', sumo: 'squat_gob', rdl: 'rdl_db', hipthrust_m: 'hipthrust', bridge: 'hipthrust', curl_ez: 'curl_db', hammer: 'curl_db', curl_c: 'curl_db', pulldown_c: 'pulldown', lat_c: 'lat_db', lat_m: 'lat_db', incl_db: 'bench_db', bench_bar: 'bench_db', close_bench: 'bench_db' };
  for (const k in alias) window.EXANIM[k] = window.EXANIM[alias[k]];
})();
