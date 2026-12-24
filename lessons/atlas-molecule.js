/* 格物视界 · 三维分子 / 晶胞 / 立体几何 / 生物大分子引擎 */
(function () {
  'use strict';
  var A = Atlas, C = LessonShell.COL, clamp = A.clamp, fmt = A.fmt;

  // ---------- 简单三维投影 ----------
  function rot3(p, rx, ry) {
    var cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
    var x1 = p[0] * cy + p[2] * sy, z1 = -p[0] * sy + p[2] * cy, y1 = p[1];
    return [x1, y1 * cx - z1 * sx, y1 * sx + z1 * cx];
  }
  function cam(pts3, rx, ry, box) {
    var arr = pts3.map(function (p) { return rot3(p, rx, ry); });
    var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    arr.forEach(function (p) { minX = Math.min(minX, p[0]); maxX = Math.max(maxX, p[0]); minY = Math.min(minY, p[1]); maxY = Math.max(maxY, p[1]); });
    var sx = box.w / Math.max(0.01, maxX - minX), sy = box.h / Math.max(0.01, maxY - minY), sc = Math.min(sx, sy) * 0.88;
    var cx = box.x + box.w / 2 - (minX + maxX) / 2 * sc, cy = box.y + box.h / 2 + (minY + maxY) / 2 * sc;
    return { arr: arr, X: function (p) { return cx + p[0] * sc; }, Y: function (p) { return cy - p[1] * sc; }, sc: sc };
  }
  var ELC = { H: '#eef6f8', C: '#7f95a3', O: '#ff6b57', N: '#6ea8ff', Cl: '#7ef0b2', P: '#ffb454', S: '#ffd166', F: '#a7f3d0', Br: '#d08cff', Na: '#c084fc', Cs: '#f472b6', Ca: '#ff8f6b', Mg: '#7ef0b2', Fe: '#ffd166', Cu: '#ff9f6b', Zn: '#9bb2bd', B: '#ffb3c1', Si: '#ffd166', I: '#c084fc' };
  var ELR = { H: 0.26, C: 0.42, O: 0.4, N: 0.4, Cl: 0.46, P: 0.46, S: 0.48, F: 0.34, Br: 0.5, Na: 0.5, Cs: 0.62, Ca: 0.54, Mg: 0.48, Fe: 0.5, Cu: 0.5, Zn: 0.48, B: 0.4, Si: 0.48, I: 0.55 };

  // ---------- 分子库 ----------
  function mol(atoms, bonds) { return { atoms: atoms, bonds: bonds }; }
  function ringC(r, n, z) { var a = []; for (var i = 0; i < n; i++) { var th = i * 2 * Math.PI / n; a.push([Math.cos(th) * r, Math.sin(th) * r, z || 0]); } return a; }
  var MOL = {};
  (function build() {
    var t = 1.09 / Math.sqrt(3);
    MOL.CH4 = mol([['C', 0, 0, 0], ['H', t, t, t], ['H', t, -t, -t], ['H', -t, t, -t], ['H', -t, -t, t]], [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]]);
    MOL.C2H6 = mol([['C', -0.77, 0, 0], ['C', 0.77, 0, 0], ['H', -1.15, 0.9, 0.35], ['H', -1.15, -0.55, 0.85], ['H', -1.15, -0.35, -0.85], ['H', 1.15, -0.9, -0.35], ['H', 1.15, 0.55, -0.85], ['H', 1.15, 0.35, 0.85]], [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [1, 5, 1], [1, 6, 1], [1, 7, 1]]);
    MOL.C2H4 = mol([['C', -0.67, 0, 0], ['C', 0.67, 0, 0], ['H', -1.24, 0.93, 0], ['H', -1.24, -0.93, 0], ['H', 1.24, 0.93, 0], ['H', 1.24, -0.93, 0]], [[0, 1, 2], [0, 2, 1], [0, 3, 1], [1, 4, 1], [1, 5, 1]]);
    MOL.C2H2 = mol([['C', -0.6, 0, 0], ['C', 0.6, 0, 0], ['H', -1.66, 0, 0], ['H', 1.66, 0, 0]], [[0, 1, 3], [0, 2, 1], [1, 3, 1]]);
    var bc = ringC(1.4, 6), ba = [['C', bc[0][0], bc[0][1], 0]]; for (var i = 1; i < 6; i++) ba.push(['C', bc[i][0], bc[i][1], 0]);
    for (var j = 0; j < 6; j++) { var hx = bc[j][0] / 1.4 * 2.48, hy = bc[j][1] / 1.4 * 2.48; ba.push(['H', hx, hy, 0]); }
    var bb = []; for (var k = 0; k < 6; k++) { var k2 = (k + 1) % 6; bb.push([k, k2, k % 2 === 0 ? 2 : 1]); bb.push([k, 6 + k, 1]); }
    MOL.C6H6 = mol(ba, bb);
    var pc = ringC(1.4, 6), pa = [], pb = [];
    for (var pi = 0; pi < 6; pi++) pa.push(['C', pc[pi][0], pc[pi][1], 0]);
    for (var pj = 1; pj < 6; pj++) pa.push(['H', pc[pj][0] / 1.4 * 2.48, pc[pj][1] / 1.4 * 2.48, 0]);
    pa.push(['O', 2.76, 0, 0]);
    pa.push(['H', 3.52, 0.68, 0]);
    for (var pk = 0; pk < 6; pk++) { var pk2 = (pk + 1) % 6; pb.push([pk, pk2, pk % 2 === 0 ? 2 : 1]); }
    for (var ph = 1; ph < 6; ph++) pb.push([ph, 5 + ph, 1]);
    pb.push([0, 11, 1], [11, 12, 1]);
    MOL.C6H5OH = mol(pa, pb);
    MOL.NH3 = mol([['N', 0, 0, 0.18], ['H', 0.94, 0, -0.28], ['H', -0.47, 0.81, -0.28], ['H', -0.47, -0.81, -0.28]], [[0, 1, 1], [0, 2, 1], [0, 3, 1]]);
    MOL.H2O = mol([['O', 0, 0, 0], ['H', 0.76, 0.59, 0], ['H', 0.76, -0.59, 0]], [[0, 1, 1], [0, 2, 1]]);
    MOL.CO2 = mol([['O', -1.16, 0, 0], ['C', 0, 0, 0], ['O', 1.16, 0, 0]], [[1, 0, 2], [1, 2, 2]]);
    MOL.SO2 = mol([['S', 0, 0, 0], ['O', -1.22, 0.68, 0], ['O', 1.22, 0.68, 0]], [[0, 1, 2], [0, 2, 2]]);
    MOL.BF3 = mol([['B', 0, 0, 0], ['F', 1.31, 0, 0], ['F', -0.655, 1.134, 0], ['F', -0.655, -1.134, 0]], [[0, 1, 1], [0, 2, 1], [0, 3, 1]]);
    MOL.PCl5 = mol([['P', 0, 0, 0], ['Cl', 2.02, 0, 0], ['Cl', -2.02, 0, 0], ['Cl', 0, 2.02, 0], ['Cl', 0, -2.02, 0], ['Cl', 0, 0, 2.14], ['Cl', 0, 0, -2.14]], [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [0, 5, 1], [0, 6, 1]]);
    MOL.SF6 = mol([['S', 0, 0, 0], ['F', 1.56, 0, 0], ['F', -1.56, 0, 0], ['F', 0, 1.56, 0], ['F', 0, -1.56, 0], ['F', 0, 0, 1.56], ['F', 0, 0, -1.56]], [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [0, 5, 1], [0, 6, 1]]);
    MOL.CH3Cl = mol([['C', 0, 0, 0], ['Cl', 0, 0, 1.78], ['H', 1.03, 0.2, -0.36], ['H', -0.48, 0.9, -0.36], ['H', -0.55, -0.72, -0.36]], [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]]);
    MOL.CH3OH = mol([['C', -0.7, 0, 0], ['O', 0.72, 0, 0], ['H', 1.1, 0.85, 0], ['H', -1.05, 0.95, 0.35], ['H', -1.05, -0.45, 0.88], ['H', -1.05, -0.5, -0.88]], [[0, 1, 1], [1, 2, 1], [0, 3, 1], [0, 4, 1], [0, 5, 1]]);
    MOL.CH3CH2OH = mol([['C', -1.55, 0, 0], ['C', -0.25, 0.2, 0], ['O', 0.85, -0.3, 0], ['H', 1.55, 0.35, 0], ['H', -2.0, 0.95, 0.3], ['H', -1.9, -0.45, 0.85], ['H', -1.9, -0.5, -0.85], ['H', -0.1, 1.15, 0.35], ['H', 0.0, -0.25, 0.95]], [[0, 1, 1], [1, 2, 1], [2, 3, 1], [0, 4, 1], [0, 5, 1], [0, 6, 1], [1, 7, 1], [1, 8, 1]]);
    MOL.HCHO = mol([['C', 0, 0, 0], ['O', 1.2, 0, 0], ['H', -0.58, 0.9, 0], ['H', -0.58, -0.9, 0]], [[0, 1, 2], [0, 2, 1], [0, 3, 1]]);
    MOL.CH3CHO = mol([['C', -1.2, 0.15, 0], ['C', 0.1, -0.1, 0], ['O', 0.65, 1.0, 0], ['H', 0.68, -1.03, 0], ['H', 0.0, 0.62, 0.92], ['H', -1.65, 1.05, 0], ['H', -1.55, -0.45, 0.86], ['H', -1.55, -0.5, -0.86]], [[0, 1, 1], [1, 2, 2], [1, 3, 1], [0, 5, 1], [0, 6, 1], [0, 7, 1]]);
    MOL.CH3COOH = mol([['C', -1.3, 0, 0], ['C', 0.05, 0, 0], ['O', 0.68, 0.98, 0], ['O', 0.62, -1.1, 0], ['H', 1.58, -1.05, 0], ['H', -1.65, 0.95, 0.4], ['H', -1.65, -0.45, 0.88], ['H', -1.65, -0.5, -0.86]], [[0, 1, 1], [1, 2, 2], [1, 3, 1], [3, 4, 1], [0, 5, 1], [0, 6, 1], [0, 7, 1]]);
    MOL.CH3COOCH3 = mol([['C', -1.7, 0.1, 0], ['C', -0.4, -0.25, 0], ['O', 0.15, -1.25, 0], ['O', 0.28, 0.85, 0], ['C', 1.65, 0.75, 0], ['H', 2.05, 0.1, 0.85], ['H', 1.95, 1.78, 0.85], ['H', 2.02, 0.28, -0.85], ['H', -0.9, 0.98, 0.3], ['H', -2.1, -0.79, 0.3], ['H', -1.98, 0.72, 0.85]], [[0, 1, 1], [1, 2, 2], [1, 3, 1], [3, 4, 1], [4, 5, 1], [4, 6, 1], [4, 7, 1], [0, 8, 1], [0, 9, 1], [0, 10, 1]]);
    MOL.CH3COCH3 = mol([['C', -1.65, 0.25, 0], ['C', -0.35, 0, 0], ['O', 0.05, -1.2, 0], ['C', 0.75, 1.05, 0], ['H', -2.05, 1.1, 0.55], ['H', -2.05, -0.4, 0.85], ['H', -2.05, -0.45, -0.85], ['H', 0.7, 1.8, 0.82], ['H', 1.79, 0.75, 0.3], ['H', 0.68, 1.55, -0.9]], [[0, 1, 1], [1, 2, 2], [1, 3, 1], [0, 4, 1], [0, 5, 1], [0, 6, 1], [3, 7, 1], [3, 8, 1], [3, 9, 1]]);
    // 葡萄糖六元环（简化为平面吡喃环）
    var gr = ringC(1.45, 5), ga = [['O', gr[0][0], gr[0][1], 0]], gb = []; for (var g = 1; g < 5; g++) ga.push(['C', gr[g][0], gr[g][1], 0]);
    for (var h = 1; h < 4; h++) { ga.push(['O', gr[h][0] * 1.55, gr[h][1] * 1.55, h % 2 ? 0.55 : -0.55]); ga.push(['H', gr[h][0] * 1.4 + 0.5, gr[h][1] * 1.4 + 0.5, -0.55]); ga.push(['H', gr[h][0] * 1.55 + 0.55, gr[h][1] * 1.55 - 0.35, -0.85]); }
    ga.push(['C', gr[4][0] * 1.7, gr[4][1] * 1.7, 0.15]); ga.push(['O', gr[4][0] * 2.1 + 0.9, gr[4][1] * 2.0 - 0.45, 0.15]); ga.push(['H', gr[4][0] * 2.0, gr[4][1] * 1.95, 1.0]);
    for (var g2 = 0; g2 < 5; g2++) gb.push([g2, (g2 + 1) % 5, 1]);
    gb.push([1, 6, 1], [2, 9, 1], [3, 12, 1], [4, 14, 1], [14, 15, 1], [15, 16, 1]);
    MOL.GLUCOSE = mol(ga, gb);
    MOL.GLYCINE = mol([['N', -1.55, 0.35, 0], ['C', -0.25, -0.15, 0], ['C', 0.9, 0.65, 0], ['O', 1.95, 0.1, 0], ['O', 0.68, 1.75, 0], ['H', 2.48, 1.72, 0], ['H', -0.25, -1.2, 0], ['H', -0.15, -0.3, 0.94], ['H', -2.05, -0.45, 0.3], ['H', -2.1, 0.95, 0.42]], [[0, 1, 1], [1, 2, 1], [2, 3, 2], [2, 4, 1], [4, 5, 1], [1, 6, 1], [1, 7, 1], [0, 8, 1], [0, 9, 1]]);
  })();
  Object.keys(MOL).forEach(function (k) { MOL[k].name = k; });

  function drawMol(ctx, env, task, s, t) {
    var w = env.w, h = env.h, m = MOL[task.molecule] || MOL.CH4;
    var ry = s.rot != null ? s.rot * 6.28318 : 0.5 + Math.sin(t * 0.35 + 0.4) * 0.55, rx = s.rot != null ? 0.28 : 0.26 + Math.sin(t * 0.22) * 0.12;
    var box = { x: 26, y: 42, w: w - 52, h: h - 86 };
    var cam0 = cam(m.atoms.map(function (a) { return [a[1], a[2], a[3]]; }), rx, ry, box);
    // 键
    var order = m.bonds.map(function (b, i) { return { b: b, i: i, z: (cam0.arr[b[0]][2] + cam0.arr[b[1]][2]) / 2 }; }).sort(function (a, b) { return a.z - b.z; });
    order.forEach(function (it) {
      var a = it.b[0], b = it.b[1], ord = it.b[2] || 1, hl = task.highlightBonds && task.highlightBonds.indexOf(it.i) >= 0;
      var x1 = cam0.X(cam0.arr[a]), y1 = cam0.Y(cam0.arr[a]), x2 = cam0.X(cam0.arr[b]), y2 = cam0.Y(cam0.arr[b]);
      var col = hl ? C.gold : 'rgba(210,228,238,0.62)', dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1, ox = -dy / len, oy = dx / len;
      for (var o = 0; o < ord; o++) { var off = (o - (ord - 1) / 2) * 6; A.line(ctx, x1 + ox * off, y1 + oy * off, x2 + ox * off, y2 + oy * off, col, hl ? 2.8 : 2.2); }
    });
    var atoms = m.atoms.map(function (a, i) { return { i: i, el: a[0], x: cam0.X(cam0.arr[i]), y: cam0.Y(cam0.arr[i]), z: cam0.arr[i][2] }; }).sort(function (a, b) { return a.z - b.z; });
    atoms.forEach(function (a) {
      var r = (ELR[a.el] || 0.42) * cam0.sc * 0.9 + 2.4, hl = task.highlight && task.highlight.indexOf(a.i) >= 0;
      var col = ELC[a.el] || '#9bb2bd';
      ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 10; A.circle(ctx, a.x, a.y, r, hl ? C.gold : col, col, hl ? 3 : 1.2); ctx.restore();
      if (a.el !== 'H' || task.showH) A.text(ctx, a.el, a.x, a.y + 4, a.el === 'C' ? '#0f1a22' : '#0f1a22', '700 ' + (a.el === 'H' ? 9 : 11) + 'px ui-monospace, monospace', 'center');
    });
    // 孤对电子
    if (task.lonePairs && task.lonePairs.length) {
      task.lonePairs.forEach(function (lp) {
        var p = rot3(m.atoms[lp[0]] ? [m.atoms[lp[0]][1] + lp[1], m.atoms[lp[0]][2] + lp[2], m.atoms[lp[0]][3] + (lp[3] || 0)] : [0, 0, 0], rx, ry);
        var x = cam0.X(p), y = cam0.Y(p);
        A.circle(ctx, x - 4, y, 3, C.gold, C.gold, 1); A.circle(ctx, x + 4, y, 3, C.gold, C.gold, 1);
      });
    }
    A.pill(ctx, task.label || m.name, 14, 12, C.gold);
    A.text(ctx, '球棍模型 · 自动缓慢旋转，观察原子空间取向', w - 14, 20, C.muted, '10px ui-monospace, monospace', 'right');
    var cnt = {}; m.atoms.forEach(function (a) { cnt[a[0]] = (cnt[a[0]] || 0) + 1; });
    var formula = Object.keys(cnt).sort().map(function (k) { return k + (cnt[k] > 1 ? cnt[k] : ''); }).join('');
    return { phen: (task.phen || '球棍模型中球代表原子、棍代表共价键；观察键角与空间构型'), num: '原子数 ' + m.atoms.length + '，共价键 ' + m.bonds.length + ' 条；元素组成 ' + formula + (task.extraNum ? '；' + task.extraNum : '') };
  }

  // ---------- 晶胞库 ----------
  function latticeFrom(key) {
    var defs = {
      NaCl: { cell: 'FCC 岩盐', counts: 'Na⁺ 4 个，Cl⁻ 4 个 → 化学式 NaCl', pts: [] },
      CsCl: { cell: '简单立方', counts: 'Cs⁺ 1 个，Cl⁻ 1 个 → CsCl', pts: [] },
      diamond: { cell: '金刚石型', counts: 'C 8 个 → 配位数 4，最小环 6 元环', pts: [] },
      FCC: { cell: '面心立方最密堆积', counts: '金属原子 4 个 → 配位数 12，空间利用率 74%', pts: [] },
      HCP: { cell: '六方最密堆积', counts: '六方晶胞含 2 个原子（ABAB…）', pts: [] },
      CaF2: { cell: '萤石型', counts: 'Ca²⁺ 4 个，F⁻ 8 个 → CaF₂', pts: [] },
      graphite: { cell: '层状结构', counts: '每层 C 为 sp² 杂化，层间范德华力', pts: [] },
      ice: { cell: '冰的六方开放结构', counts: '每个水分子周围 4 个氢键，空间利用率低', pts: [] }
    };
    var d = defs[key] || defs.NaCl, pts = [];
    function push(x, y, z, el) { pts.push([x, y, z, el]); }
    if (key === 'NaCl') {
      for (var x = 0; x <= 2; x++) for (var y = 0; y <= 2; y++) for (var z = 0; z <= 2; z++) { var s = x + y + z; push(x - 1, y - 1, z - 1, s % 2 === 0 ? 'Cl' : 'Na'); }
    } else if (key === 'CsCl') {
      for (var a = 0; a < 8; a++) push(((a & 1) ? 1 : -1), ((a & 2) ? 1 : -1), ((a & 4) ? 1 : -1), 'Cl');
      push(0, 0, 0, 'Cs');
    } else if (key === 'diamond') {
      var base = [[0, 0, 0], [2, 0, 0], [0, 2, 0], [0, 0, 2], [2, 2, 0], [2, 0, 2], [0, 2, 2], [2, 2, 2], [1, 1, 1], [1, 1, 3], [1, 3, 1], [1, 3, 3], [3, 1, 1], [3, 1, 3], [3, 3, 1], [3, 3, 3]];
      base.forEach(function (p) { push(p[0] - 1.5, p[1] - 1.5, p[2] - 1.5, 'C'); });
    } else if (key === 'FCC') {
      [[0, 0, 0], [2, 2, 0], [2, 0, 2], [0, 2, 2], [2, 2, 2]].forEach(function (p) { push(p[0] - 1, p[1] - 1, p[2] - 1, 'Cu'); });
    } else if (key === 'HCP') {
      for (var i = 0; i < 6; i++) { var th = i * Math.PI / 3; push(Math.cos(th) * 1.7, Math.sin(th) * 1.7, -0.8, 'Mg'); }
      push(0, 0, 0, 'Mg'); push(0.85, 0.49, 0.9, 'Mg'); push(-0.85, -0.49, 0.9, 'Mg');
    } else if (key === 'CaF2') {
      [[0, 0, 0], [2, 2, 0], [2, 0, 2], [0, 2, 2], [2, 2, 2]].forEach(function (p) { push(p[0] - 1, p[1] - 1, p[2] - 1, 'Ca'); });
      for (var ix = 0; ix < 2; ix++) for (var iy = 0; iy < 2; iy++) for (var iz = 0; iz < 2; iz++) push(ix ? 0.5 : -0.5, iy ? 0.5 : -0.5, iz ? 0.5 : -0.5, 'F');
      for (var bx = 0; bx < 2; bx++) for (var by = 0; by < 2; by++) for (var bz = 0; bz < 2; bz++) push(bx ? 1.5 : -1.5, by ? 1.5 : -1.5, bz ? 1.5 : -1.5, 'F');
    } else if (key === 'graphite') {
      for (var ly = 0; ly < 2; ly++) for (var row = 0; row < 2; row++) for (var col = 0; col < 3; col++) push((col * 1.6 + (row % 2) * 0.8) - 1.6, ly * 1.4 - 0.7, row * 1.5 - 0.75, 'C');
    } else {
      [[-1, -1, -1], [1, 1, -1], [-1, 1, 1], [1, -1, 1], [0, 0, 0]].forEach(function (p) { push(p[0], p[1], p[2], 'O'); });
      [[0, -1, 0], [0, 1, 0], [1, 0, -1], [-1, 0, 1]].forEach(function (p) { push(p[0], p[1], p[2], 'H'); });
    }
    return { d: d, pts: pts, key: key };
  }
  function drawLattice(ctx, env, task, s, t) {
    var w = env.w, h = env.h, key = task.lattice || 'NaCl', L = latticeFrom(key), pts = L.pts;
    var ry = s.rot != null ? s.rot * 6.28318 : 0.62 + Math.sin(t * 0.28) * 0.32, rx = 0.38;
    var cellB = key === 'graphite' || key === 'ice' ? 2.4 : 1.1;
    var cube = []; for (var a = 0; a < 8; a++) cube.push([(a & 1 ? cellB : -cellB), (a & 2 ? cellB : -cellB), (a & 4 ? cellB : -cellB)]);
    var all = cube.concat(pts.map(function (p) { return [p[0], p[1], p[2]]; }));
    var box = { x: 32, y: 46, w: w - 64, h: h - 96 }, cam0 = cam(all, rx, ry, box);
    // 晶胞轮廓（虚线）
    var edges = [[0, 1], [0, 2], [0, 4], [1, 3], [1, 5], [2, 3], [2, 6], [3, 7], [4, 5], [4, 6], [5, 7], [6, 7]];
    edges.forEach(function (e) { var p = cam0.arr[e[0]], q = cam0.arr[e[1]]; A.line(ctx, cam0.X(p), cam0.Y(p), cam0.X(q), cam0.Y(q), 'rgba(155,178,189,0.4)', 1.2, [5, 4]); });
    // 近邻连线（示意）
    if (task.bonds !== false) {
      for (var i = 0; i < pts.length; i++) for (var j = i + 1; j < pts.length; j++) {
        var dx = pts[i][0] - pts[j][0], dy = pts[i][1] - pts[j][1], dz = pts[i][2] - pts[j][2], dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        var lim = key === 'diamond' ? 1.8 : key === 'graphite' ? 1.75 : key === 'ice' ? 1.6 : 1.35;
        if (dist > 0.6 && dist < lim) { A.line(ctx, cam0.X(cam0.arr[8 + i]), cam0.Y(cam0.arr[8 + i]), cam0.X(cam0.arr[8 + j]), cam0.Y(cam0.arr[8 + j]), 'rgba(210,228,238,0.38)', 1.6); }
      }
    }
    var order = pts.map(function (p, i) { return { p: p, i: i, z: cam0.arr[8 + i][2] }; }).sort(function (a, b) { return a.z - b.z; });
    order.forEach(function (o) {
      var idx = 8 + o.i, x = cam0.X(cam0.arr[idx]), y = cam0.Y(cam0.arr[idx]), el = o.p[3], col = ELC[el] || '#9bb2bd', r = Math.max(4, (ELR[el] || 0.45) * cam0.sc * 0.55);
      ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 8; A.circle(ctx, x, y, r, col, col, 1.2); ctx.restore();
    });
    A.pill(ctx, task.label || key, 14, 12, C.gold);
    A.text(ctx, L.d.cell, w - 14, 20, C.muted, '11px ui-monospace, monospace', 'right');
    return { phen: '晶胞三维模型：原子按一定规律在三维空间周期性堆积，虚线为晶胞棱', num: '晶胞类型：' + L.d.cell + '；' + (task.countNote || L.d.counts), formula: task.formula || L.d.counts };
  }

  // ---------- 立体几何 ----------
  function shapeGeo(shape) {
    var V = [], E = [], F = [];
    if (shape === 'pyramid') {
      V = [[-1, -1, 0], [1, -1, 0], [1, 1, 0], [-1, 1, 0], [0, 0, 1.5]];
      E = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [1, 4], [2, 4], [3, 4]];
      F = [[0, 1, 2, 3], [0, 1, 4], [1, 2, 4], [2, 3, 4], [3, 0, 4]];
    } else if (shape === 'tetra') {
      V = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]];
      E = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]]; F = [[0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3]];
    } else if (shape === 'prism') {
      V = [[-1, -0.9, -0.9], [1, -0.9, -0.9], [0, 1.4, -0.9], [-1, -0.9, 0.9], [1, -0.9, 0.9], [0, 1.4, 0.9]];
      E = [[0, 1], [1, 2], [2, 0], [3, 4], [4, 5], [5, 3], [0, 3], [1, 4], [2, 5]];
      F = [[0, 1, 2], [3, 4, 5], [0, 1, 4, 3], [1, 2, 5, 4], [2, 0, 3, 5]];
    } else if (shape === 'cylinder' || shape === 'cone') {
      var n = 20, topR = shape === 'cone' ? 0 : 1;
      for (var i = 0; i < n; i++) { var th = i / n * Math.PI * 2; V.push([Math.cos(th), -1, Math.sin(th)]); if (shape === 'cylinder') V.push([Math.cos(th), 1, Math.sin(th)]); }
      if (shape === 'cone') V.push([0, 1, 0]);
      var baseN = n, rings = shape === 'cone' ? 1 : 2;
      for (var j = 0; j < n; j++) { var j2 = (j + 1) % n; E.push([j, j2]); if (shape === 'cylinder') { E.push([n + j, n + j2]); E.push([j, n + j]); } else E.push([j, n]); }
      return { V: V, E: E, F: [], curved: shape };
    } else if (shape === 'sphere') {
      return { V: [], E: [], F: [], curved: 'sphere' };
    } else {
      V = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]];
      E = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
      F = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
      if (shape === 'cuboid') V = V.map(function (p) { return [p[0] * 1.25, p[1] * 0.8, p[2]]; });
    }
    return { V: V, E: E, F: F };
  }
  function sectionCube(c) {
    var V = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]];
    var E = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
    var pts = [];
    function val(p) { return p[0] + p[1] + p[2] - c; }
    E.forEach(function (e) {
      var a = V[e[0]], b = V[e[1]], fa = val(a), fb = val(b);
      if (Math.abs(fa) < 1e-9) pts.push([a[0], a[1], a[2]]);
      if (Math.abs(fb) < 1e-9) pts.push([b[0], b[1], b[2]]);
      if (fa * fb < 0) { var t = fa / (fa - fb); pts.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]); }
    });
    var uniq = []; pts.forEach(function (p) { if (!uniq.some(function (q) { return Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) < 1e-4; })) uniq.push(p); });
    return uniq;
  }
  function drawSolid(ctx, env, task, s, t) {
    var w = env.w, h = env.h, shape = s.shape || task.shape || 'cube', geo = shapeGeo(shape);
    var ry = 0.68 + Math.sin(t * 0.3) * 0.38, rx = 0.36;
    var box = { x: 34, y: 46, w: w - 68, h: h - 88 };
    if (geo.curved === 'sphere') {
      // 球：经纬线
      var R = Math.min(box.w, box.h) * 0.36, cx = w / 2, cy = h / 2 + 4;
      A.circle(ctx, cx, cy, R, C.cyan, 'rgba(79,220,247,0.06)', 2.2);
      for (var i = 1; i < 6; i++) { var lat = -Math.PI / 2 + i * Math.PI / 6; ctx.save(); ctx.strokeStyle = 'rgba(79,220,247,0.35)'; ctx.beginPath(); ctx.ellipse(cx, cy + Math.sin(lat) * R, Math.cos(lat) * R, Math.cos(lat) * R * 0.24, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
      for (var j = 0; j < 6; j++) { var lon = j * Math.PI / 6 + ry; ctx.save(); ctx.strokeStyle = 'rgba(79,220,247,0.28)'; ctx.beginPath(); ctx.ellipse(cx, cy, Math.abs(Math.cos(lon)) * R, R, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
      A.line(ctx, cx - R, cy, cx + R, cy, C.gold, 1.4, [6, 4]); A.dot(ctx, cx, cy, 3.5, C.gold);
      A.text(ctx, 'O', cx + 6, cy - 6, C.gold, '12px ui-monospace, monospace');
      A.pill(ctx, '球体 · 半径 R', 14, 12, C.gold);
      return { phen: '球面上每一点到球心距离相等；截面圆半径 r=√(R²−d²)', num: '表面积 S=4πR²，体积 V=4/3πR³；大圆周长 2πR' + (task.extraNum ? '；' + task.extraNum : '') };
    }
    var cam0 = cam(geo.V, rx, ry, box);
    var section = [];
    if (shape === 'cube' && task.section) section = sectionCube(s.cut != null ? s.cut : 2.0);
    // 面
    if (task.faces !== false && geo.F.length) {
      geo.F.forEach(function (f, fi) {
        var z = f.reduce(function (a, i) { return a + cam0.arr[i][2]; }, 0) / f.length;
        var hl = task.highlightFace === fi;
        ctx.save(); ctx.beginPath(); f.forEach(function (i, k) { var x = cam0.X(cam0.arr[i]), y = cam0.Y(cam0.arr[i]); if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }); ctx.closePath();
        ctx.fillStyle = hl ? 'rgba(255,209,102,0.22)' : (z > 0 ? 'rgba(79,220,247,0.07)' : 'rgba(79,220,247,0.025)'); ctx.fill();
        ctx.strokeStyle = 'rgba(200,225,235,0.28)'; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
      });
    }
    // 棱
    geo.E.forEach(function (e) {
      var a = cam0.arr[e[0]], b = cam0.arr[e[1]];
      A.line(ctx, cam0.X(a), cam0.Y(a), cam0.X(b), cam0.Y(b), 'rgba(220,238,248,0.86)', 1.8);
    });
    // 顶点与字母（正方体）
    if (shape === 'cube' || task.labels) {
      geo.V.forEach(function (v, i) {
        var x = cam0.X(cam0.arr[i]), y = cam0.Y(cam0.arr[i]);
        A.dot(ctx, x, y, 3.6, C.cyan);
        if (task.labels) A.text(ctx, task.labels[i] || '', x + 6, y - 6, C.white, '600 11px ui-monospace, monospace');
      });
    }
    // 截面
    if (section.length) {
      var secCam = cam(geo.V.concat(section), rx, ry, box);
      var off = geo.V.length, ptsS = section.map(function (_, i) { return secCam.arr[off + i]; });
      var cx = 0, cy = 0; ptsS.forEach(function (p) { cx += p[0]; cy += p[1]; }); cx /= ptsS.length; cy /= ptsS.length;
      ptsS.sort(function (a, b) { return Math.atan2(a[1] - cy, a[0] - cx) - Math.atan2(b[1] - cy, b[0] - cx); });
      ctx.save(); ctx.beginPath(); ptsS.forEach(function (p, i) { var x = secCam.X(p), y = secCam.Y(p); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }); ctx.closePath();
      ctx.fillStyle = 'rgba(255,209,102,0.26)'; ctx.fill(); ctx.strokeStyle = C.gold; ctx.lineWidth = 2.4; ctx.stroke(); ctx.restore();
      ptsS.forEach(function (p) { A.dot(ctx, secCam.X(p), secCam.Y(p), 4, C.gold); });
      var nSec = section.length, kindSec = nSec === 3 ? '三角形' : nSec === 4 ? '四边形' : nSec === 5 ? '五边形' : nSec === 6 ? '六边形' : nSec + ' 边形';
      A.pill(ctx, '截面：' + kindSec, 14, 12, C.gold);
    } else {
      A.pill(ctx, (task.label || shape) + ' · 三维线框', 14, 12, C.gold);
    }
    var n = section.length;
    var kind = n === 3 ? '三角形' : n === 4 ? '四边形' : n === 5 ? '五边形' : n === 6 ? '六边形' : '—';
    return { phen: task.phen || '三维几何体绕轴旋转，虚线/半透明面帮助辨认被遮挡的棱', num: section.length ? '平面 x+y+z=' + fmt(s.cut != null ? s.cut : 2.0, 2) + ' 截正方体，截面顶点数=' + n + '，形状为' + kind : (task.countNote || '顶点 ' + geo.V.length + ' 个，棱 ' + geo.E.length + ' 条' + (geo.F.length ? '，面 ' + geo.F.length + ' 个' : '')) };
  }

  // ---------- 核外电子排布 ----------
  function drawOrbital(ctx, env, task, s, t) {
    var w = env.w, h = env.h, Z = clamp(Math.round(s.Z != null ? s.Z : 11), 1, 36);
    var shells = [2, 8, 18, 32], left = Z, counts = [];
    for (var i = 0; i < shells.length; i++) { var c = Math.min(shells[i], left); counts.push(c); left -= c; if (left <= 0) break; }
    var cx = env.compact ? w * 0.5 : w * 0.42, cy = h / 2 + 8, maxR = Math.min(env.compact ? w * 0.42 : w * 0.34, h * 0.4), n = counts.length;
    // 电子层
    for (var l = 0; l < n; l++) {
      var rr = maxR * (l + 1) / n;
      A.circle(ctx, cx, cy, rr, 'rgba(155,178,189,0.45)', null, 1.4);
      for (var e = 0; e < counts[l]; e++) {
        var th = e / counts[l] * Math.PI * 2 + t * (0.5 - l * 0.09) + l * 0.6;
        var x = cx + Math.cos(th) * rr, y = cy + Math.sin(th) * rr;
        A.circle(ctx, x, y, 3.4, null, l === 0 ? C.gold : l === 1 ? C.cyan : l === 2 ? C.coral : C.mint, 1.2);
      }
      A.text(ctx, 'KL MN'.charAt(l) || '?', cx + rr + 4, cy - 6, C.muted, '11px ui-monospace, monospace');
    }
    A.circle(ctx, cx, cy, 16, C.coral, 'rgba(255,122,92,0.35)', 1.8); A.text(ctx, '+' + Z, cx, cy + 4, C.white, '700 12px ui-monospace, monospace', 'center');
    // 右侧信息卡
    if (!env.compact) {
      var px = w * 0.67, py = 52, pw = w * 0.29;
      ctx.fillStyle = 'rgba(15,25,32,0.55)'; A.rc(ctx, px, py, pw, h - 104, 6); ctx.fill();
      A.text(ctx, '电子排布', px + 12, py + 22, C.gold, '600 12px ui-sans-serif, system-ui, sans-serif');
      A.text(ctx, shellNames(counts), px + 12, py + 46, C.white, '13px ui-monospace, monospace');
      A.text(ctx, '价电子：' + (task.valence ? task.valence(Z) : counts[counts.length - 1]), px + 12, py + 72, C.cyan, '12px ui-monospace, monospace');
      if (task.note) A.wrap(ctx, task.note, px + 12, py + 96, pw - 24, 18, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
    }
    return { phen: '原子核外电子分层排布：离核越近能量越低，每层最多容纳 2n² 个电子', num: 'Z=' + Z + '，各层电子数 ' + counts.join('-') + '；电子层数=' + n + (env.compact ? '' : '；价电子 ' + (task.valence ? task.valence(Z) : counts[counts.length - 1])) };
  }
  function shellNames(counts) { return counts.map(function (c, i) { return '第' + (i + 1) + '层 ' + c; }).join(' · '); }

  // ---------- 链状/高分子/生物大分子 ----------
  function drawChain(ctx, env, task, s, t) {
    var w = env.w, h = env.h, kind = task.kind || 'addition', n = Math.round(s.n != null ? s.n : 4), cross = s.cross != null ? s.cross : 0, fold = s.fold != null ? s.fold : 0;
    if (kind === 'dna') {
      var cxm = w / 2, amp = Math.min(46, h * 0.16), y0 = h / 2 - 70, y1 = h / 2 + 70, sep = s.sep != null ? s.sep : 0;
      for (var i = 0; i <= 44; i++) {
        var xx = 40 + (w - 80) * i / 44, ph = i / 44 * Math.PI * 5 + t * 0.5, z = Math.sin(ph);
        var yy1 = h / 2 + Math.cos(ph) * amp * (1 - sep * 0.2), yy2 = h / 2 - Math.cos(ph) * amp * (1 - sep * 0.2);
        if (i % 2 === 0) {
          var bases = ['A', 'T', 'G', 'C'], b1 = bases[Math.floor(i / 2 + (task.seqOffset || 0)) % 4], b2 = { A: 'T', T: 'A', G: 'C', C: 'G' }[b1];
          A.line(ctx, xx, yy1, xx, yy2, b1 === 'A' ? C.mint : b1 === 'T' ? C.coral : b1 === 'G' ? C.cyan : C.gold, 2);
          if (env.w > 520 || i % 4 === 0) { A.text(ctx, b1, xx, yy1 - 5, C.white, '10px ui-monospace, monospace', 'center'); A.text(ctx, b2, xx, yy2 + 15, C.white, '10px ui-monospace, monospace', 'center'); }
        }
      }
      ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 3.2; ctx.beginPath();
      for (var j = 0; j <= 44; j++) { var x2 = 40 + (w - 80) * j / 44, yy = h / 2 + Math.cos(j / 44 * Math.PI * 5 + t * 0.5) * amp; if (j === 0) ctx.moveTo(x2, yy); else ctx.lineTo(x2, yy); } ctx.stroke();
      ctx.strokeStyle = C.magenta; ctx.beginPath();
      for (var k = 0; k <= 44; k++) { var x3 = 40 + (w - 80) * k / 44, yy3 = h / 2 - Math.cos(k / 44 * Math.PI * 5 + t * 0.5) * amp; if (k === 0) ctx.moveTo(x3, yy3); else ctx.lineTo(x3, yy3); } ctx.stroke(); ctx.restore();
      A.pill(ctx, task.label || 'DNA 双螺旋', 14, 12, C.gold);
      return { phen: '两条反向平行的脱氧核苷酸链盘绕成双螺旋，碱基对 A—T、G—C 通过氢键连接', num: task.extraNum || '双螺旋直径约 2 nm；每圈约 10 个碱基对，螺距约 3.4 nm；A 与 T 之间 2 个氢键，G 与 C 之间 3 个氢键' };
    }
    if (kind === 'protein' || kind === 'peptide') {
      var count = Math.max(4, Math.round(s.n != null ? s.n : 6)), pts = [];
      for (var p = 0; p < count; p++) {
        var px = 46 + (w - 92) * p / (count - 1), py = h / 2 + Math.sin(p * 1.3) * (18 + fold * 32) - (fold > 0.5 ? Math.sin((p / (count - 1)) * Math.PI * 2) * fold * 42 : 0);
        pts.push([px, py]);
      }
      ctx.save(); ctx.strokeStyle = 'rgba(200,225,235,0.65)'; ctx.lineWidth = 2.6; ctx.beginPath(); pts.forEach(function (q, i) { if (i === 0) ctx.moveTo(q[0], q[1]); else ctx.lineTo(q[0], q[1]); }); ctx.stroke(); ctx.restore();
      pts.forEach(function (q, i) { var col = i === 0 ? C.mint : i === count - 1 ? C.coral : C.cyan; A.circle(ctx, q[0], q[1], 10, col, 'rgba(15,25,32,0.95)', 1.8); A.text(ctx, 'Aa', q[0], q[1] + 3, col, '9px ui-monospace, monospace', 'center'); });
      A.text(ctx, '肽键 —CO—NH— 连接相邻氨基酸；折叠程度随滑块变化', 16, h - 16, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
      return { phen: '氨基酸脱水缩合形成肽链，肽链盘曲折叠形成空间结构', num: '氨基酸数=' + count + '，肽键数=' + (count - 1) + '，脱去水分子=' + (count - 1) + '；折叠程度=' + fmt(fold, 2) };
    }
    if (kind === 'sugar') {
      var cnt = Math.round(s.n != null ? s.n : 2), bw = 62, gap = 26, totalW = cnt * bw + (cnt - 1) * gap, sx = (w - totalW) / 2, sy = h / 2 - 34;
      for (var q = 0; q < cnt; q++) {
        var ox = sx + q * (bw + gap);
        ctx.save(); ctx.strokeStyle = q === 0 ? C.gold : C.cyan; ctx.fillStyle = 'rgba(79,220,247,0.1)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ox + 12, sy + 20); ctx.lineTo(ox + 46, sy); ctx.lineTo(ox + bw - 6, sy + 28); ctx.lineTo(ox + 40, sy + 58); ctx.lineTo(ox + 10, sy + 44); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
        A.text(ctx, q === 0 ? '葡萄糖' : '单糖', ox + bw / 2 - 2, sy + 33, C.white, '11px ui-sans-serif, system-ui, sans-serif', 'center');
        if (q < cnt - 1) { A.line(ctx, ox + bw - 4, sy + 34, ox + bw + gap + 6, sy + 18, C.coral, 2.4); A.text(ctx, '糖苷键', ox + bw + 2, sy + 8, C.coral, '10px ui-sans-serif, system-ui, sans-serif'); }
      }
      A.text(ctx, cnt === 1 ? '单糖：不能再水解' : cnt === 2 ? '二糖：两分子单糖经脱水缩合形成 1 个糖苷键' : '多糖：多个单糖经糖苷键连接成链', 16, h - 18, C.muted, '12px ui-sans-serif, system-ui, sans-serif');
      return { phen: '单糖通过脱水缩合形成二糖/多糖，连接键为糖苷键', num: '单糖单元数=' + cnt + '，糖苷键数=' + (cnt - 1) + '，水解时每 1 个糖苷键消耗 1 分子水' };
    }
    if (kind === 'crosslink') {
      var chains = 3, cw = w - 120, x0 = 60, ys = [h * 0.3, h * 0.52, h * 0.74];
      for (var c = 0; c < chains; c++) {
        ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 3; ctx.beginPath(); for (var x = 0; x <= 40; x++) { var xx2 = x0 + cw * x / 40, yy4 = ys[c] + Math.sin(x * 0.7 + c + t) * 8; if (x === 0) ctx.moveTo(xx2, yy4); else ctx.lineTo(xx2, yy4); } ctx.stroke(); ctx.restore();
      }
      for (var lk = 0; lk < Math.round(cross * 8); lk++) {
        var lx = x0 + cw * (lk + 0.5) / 8, row = lk % 2;
        A.line(ctx, lx, ys[row], lx + 8, ys[row + 1], C.coral, 2.6); A.circle(ctx, lx, ys[row], 3, C.coral, C.coral, 1); A.circle(ctx, lx + 8, ys[row + 1], 3, C.coral, C.coral, 1);
      }
      A.text(ctx, '交联把线型链连成网状：交联度↑ → 强度↑、弹性↓、不再熔融', 16, h - 18, C.muted, '12px ui-sans-serif, system-ui, sans-serif');
      return { phen: '三条高分子链之间由交联键连接；交联点越多网络越密', num: '交联度=' + fmt(cross, 2) + '，示意交联点=' + Math.round(cross * 8) + ' 个；线型链可溶可熔，网状交联后不溶不熔' };
    }
    // 加聚 / 缩聚
    var units = Math.round(s.n != null ? s.n : 4), mono = task.monomer || (kind === 'condensation' ? 'HO—R—COOH' : 'CH₂=CH₂'), bw2 = 64, gap2 = 12, tw = units * bw2 + (units - 1) * gap2, sx2 = Math.max(16, (w - tw) / 2), sy2 = h / 2 - 26;
    for (var u = 0; u < units; u++) {
      var bx = sx2 + u * (bw2 + gap2);
      ctx.fillStyle = u === 0 ? 'rgba(255,209,102,0.2)' : 'rgba(79,220,247,0.14)'; A.rc(ctx, bx, sy2, bw2, 52, 5); ctx.fill();
      ctx.strokeStyle = u === 0 ? C.gold : C.cyan; ctx.lineWidth = 1.8; A.rc(ctx, bx, sy2, bw2, 52, 5); ctx.stroke();
      A.text(ctx, task.unitLabel || (kind === 'condensation' ? '—R—' : '—CH₂—CH₂—'), bx + bw2 / 2, sy2 + 30, C.white, '10px ui-monospace, monospace', 'center');
      if (u < units - 1) { A.line(ctx, bx + bw2, sy2 + 26, bx + bw2 + gap2, sy2 + 26, kind === 'condensation' ? C.coral : C.mint, 3); }
    }
    A.text(ctx, kind === 'condensation' ? '缩聚：单体官能团之间脱去小分子（如水），重复单元含酯键/肽键等' : '加聚：双键打开连成长链，链节与单体最简式相同，无小分子生成', 16, h - 18, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
    return { phen: kind === 'condensation' ? '缩聚物链由重复单元通过缩合反应连接，每连一节脱去 1 个小分子' : '加聚物链由单体双键加成连接而成，链节保留单体骨架', num: '聚合度 n=' + units + '；重复单元 ' + units + ' 个' + (kind === 'condensation' ? '，脱去小分子 ' + (units - 1) + ' 个' : '，无小分子脱去') + (task.extraNum ? '；' + task.extraNum : '') };
  }

  // ---------- 细胞 / 细胞器 ----------
  function drawCell(ctx, env, task, s, t) {
    var w = env.w, h = env.h, mode = task.mode || 'animal', focus = s.focus || task.defaultFocus || '整体', info = (task.focusMap || {})[focus] || '';
    var cx = w / 2, cy = h / 2 + 6, rx = Math.min(w * 0.38, 340), ry = Math.min(h * 0.36, 210);
    var plant = mode === 'plant', prok = mode === 'prokaryote';
    ctx.save();
    if (plant) { ctx.fillStyle = 'rgba(126,240,178,0.08)'; A.rc(ctx, cx - rx - 18, cy - ry - 14, rx * 2 + 36, ry * 2 + 28, 18); ctx.fill(); ctx.strokeStyle = 'rgba(126,240,178,0.75)'; ctx.lineWidth = 5; ctx.stroke(); }
    ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = prok ? 'rgba(255,209,102,0.07)' : 'rgba(79,220,247,0.07)'; ctx.fill(); ctx.strokeStyle = prok ? C.gold : C.cyan; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
    if (prok) {
      // 拟核 + 核糖体 + 鞭毛
      ctx.save(); ctx.strokeStyle = C.magenta; ctx.lineWidth = 2; ctx.beginPath(); for (var i = 0; i <= 30; i++) { var a = i / 30 * Math.PI * 4; var px = cx - 40 + i * 2.2 + Math.sin(a) * 12, py = cy - 10 + Math.cos(a) * 10; if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); } ctx.stroke(); ctx.restore();
      for (var r = 0; r < 26; r++) A.circle(ctx, cx - rx * 0.55 + (r * 71 % (rx * 1.2)), cy - ry * 0.4 + (r * 43 % (ry * 0.85)), 2.6, null, C.cyan, 1);
      A.text(ctx, '拟核（环状 DNA）', cx - 52, cy - 34, C.magenta, '11px ui-sans-serif, system-ui, sans-serif');
      A.text(ctx, '核糖体', cx + 28, cy + 52, C.cyan, '11px ui-sans-serif, system-ui, sans-serif');
      A.text(ctx, '细胞壁 / 细胞膜 / 荚膜', cx, cy + ry + 28, C.gold, '11px ui-sans-serif, system-ui, sans-serif', 'center');
    } else {
      // 细胞核
      var nx = plant ? cx - rx * 0.42 : cx - rx * 0.05, ny = cy - ry * 0.12, nr = Math.min(rx * 0.26, 52);
      A.circle(ctx, nx, ny, nr, C.magenta, 'rgba(232,121,249,0.14)', 2.4); A.circle(ctx, nx + nr * 0.2, ny - nr * 0.1, nr * 0.32, null, 'rgba(232,121,249,0.5)', 2);
      A.text(ctx, '细胞核', nx, ny + nr + 16, C.magenta, '11px ui-sans-serif, system-ui, sans-serif', 'center');
      // 线粒体
      [[cx + rx * 0.35, cy - ry * 0.3], [cx - rx * 0.38, cy + ry * 0.35]].forEach(function (p) { ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(-0.35); A.rc(ctx, -22, -11, 44, 22, 11); ctx.fillStyle = 'rgba(255,122,92,0.2)'; ctx.fill(); ctx.strokeStyle = C.coral; ctx.lineWidth = 2; ctx.stroke(); ctx.beginPath(); for (var q = -12; q <= 12; q += 8) { ctx.moveTo(q, -8); ctx.lineTo(q + 7, 8); } ctx.strokeStyle = 'rgba(255,122,92,0.8)'; ctx.lineWidth = 1.4; ctx.stroke(); ctx.restore(); });
      // 内质网
      ctx.save(); ctx.strokeStyle = 'rgba(79,220,247,0.6)'; ctx.lineWidth = 2; for (var e = 0; e < 4; e++) { ctx.beginPath(); ctx.ellipse(cx + rx * 0.16, cy + ry * 0.16, rx * (0.22 + e * 0.045), ry * (0.16 + e * 0.04), -0.25, 0.2, Math.PI * 1.55); ctx.stroke(); } ctx.restore();
      // 高尔基体
      ctx.save(); ctx.strokeStyle = 'rgba(255,209,102,0.8)'; ctx.lineWidth = 2; for (var g = 0; g < 4; g++) { ctx.beginPath(); ctx.arc(cx + rx * 0.5, cy + ry * 0.24 + g * 7, 24 - g * 2, Math.PI * 0.2, Math.PI * 1.05); ctx.stroke(); } ctx.restore();
      // 核糖体 / 溶酶体 / 液泡 / 叶绿体
      for (var rr = 0; rr < 18; rr++) A.circle(ctx, cx - rx * 0.6 + (rr * 67 % (rx * 1.2)), cy - ry * 0.55 + (rr * 39 % (ry * 1.1)), 2.4, null, C.cyan, 1);
      if (plant) {
        A.circle(ctx, cx + rx * 0.25, cy - ry * 0.12, Math.min(rx * 0.32, 64), 'rgba(126,240,178,0.55)', 'rgba(126,240,178,0.08)', 2.2);
        A.text(ctx, '液泡', cx + rx * 0.25, cy - ry * 0.12 + 4, C.mint, '11px ui-sans-serif, system-ui, sans-serif', 'center');
        [[cx + rx * 0.52, cy + ry * 0.38], [cx - rx * 0.42, cy - ry * 0.48]].forEach(function (p) { ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(0.5); ctx.beginPath(); ctx.ellipse(0, 0, 24, 12, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(126,240,178,0.28)'; ctx.fill(); ctx.strokeStyle = C.mint; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); A.text(ctx, '叶绿体', p[0], p[1] + 27, C.mint, '10px ui-sans-serif, system-ui, sans-serif', 'center'); });
      } else {
        A.circle(ctx, cx + rx * 0.55, cy - ry * 0.42, 11, C.gold, 'rgba(255,209,102,0.16)', 2); A.text(ctx, '溶酶体', cx + rx * 0.55, cy - ry * 0.42 - 17, C.gold, '10px ui-sans-serif, system-ui, sans-serif', 'center');
      }
      // 分泌路径动画（内质网→高尔基体→细胞膜）
      if (task.showPath !== false) {
        var phase = (t * 0.35) % 1, vgx = cx + rx * 0.42, vgy = cy + ry * 0.1, vmx = cx + rx * 0.95, vmy = cy - ry * 0.2;
        var vx = phase < 0.55 ? (cx + rx * 0.2 + (vgx - cx - rx * 0.2) * (phase / 0.55)) : (vgx + (vmx - vgx) * ((phase - 0.55) / 0.45));
        var vy = phase < 0.55 ? (cy + ry * 0.05 + (vgy - cy - ry * 0.05) * (phase / 0.55)) : (vgy + (vmy - vgy) * ((phase - 0.55) / 0.45));
        A.circle(ctx, vx, vy, 5, C.gold, C.gold, 1.4);
      }
    }
    A.pill(ctx, '焦点：' + focus, 14, 12, C.gold);
    if (info) A.wrap(ctx, info, 16, h - 52, w - 32, 16, C.white, '11px ui-sans-serif, system-ui, sans-serif');
    return { phen: task.phen || (mode === 'secretory' ? '分泌蛋白在核糖体合成，经内质网、高尔基体加工，囊泡运输到细胞膜外排' : '细胞结构示意图：关注高亮结构与功能的分工'), num: info || task.extraNum || '真核细胞具有核膜包被的细胞核与多种具膜细胞器；原核细胞只有核糖体一种细胞器' };
  }

  // ---------- 中心法则 / 序列 ----------
  var CODON = { ATG: 'Met(甲硫氨酸)', GCT: 'Ala(丙氨酸)', GCC: 'Ala(丙氨酸)', TAC: 'Tyr(酪氨酸)', TAA: 'Stop(终止)', TAG: 'Stop(终止)', CGT: 'Arg(精氨酸)', GCA: 'Ala(丙氨酸)', GAT: 'Asp(天冬氨酸)', TTT: 'Phe(苯丙氨酸)', TTC: 'Phe(苯丙氨酸)', GAA: 'Glu(谷氨酸)', CAA: 'Gln(谷氨酰胺)', AAA: 'Lys(赖氨酸)', CCG: 'Pro(脯氨酸)', GGA: 'Gly(甘氨酸)', CAT: 'His(组氨酸)', CTG: 'Leu(亮氨酸)', CTC: 'Leu(亮氨酸)', ACA: 'Thr(苏氨酸)', AAG: 'Lys(赖氨酸)', TGC: 'Cys(半胱氨酸)', TGG: 'Trp(色氨酸)', GAG: 'Glu(谷氨酸)', GAC: 'Asp(天冬氨酸)', TAT: 'Tyr(酪氨酸)' };
  var COMP = { A: 'T', T: 'A', C: 'G', G: 'C' };
  function drawSequence(ctx, env, task, s, t) {
    var w = env.w, h = env.h, seq = (task.dna || 'ATGGCTTACGATTTTGAA').replace(/\s+/g, '').toUpperCase();
    var pos = Math.round(s.pos != null ? s.pos : 0), mutated = task.mode === 'mutation' && s.mut != null && s.mut > 0.5;
    var codons = seq.match(/.{1,3}/g) || [], rna = seq.replace(/T/g, 'U'), cw = Math.min(78, (w - 80) / Math.max(1, codons.length));
    var x0 = (w - cw * codons.length) / 2, y0 = 88;
    function cellText(x, y, str, col, sub) { A.text(ctx, str, x, y, col, '700 14px ui-monospace, monospace', 'center'); if (sub) A.text(ctx, sub, x, y + 15, C.muted, '9px ui-monospace, monospace', 'center'); }
    A.text(ctx, 'DNA 模板链', 16, y0 - 14, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
    A.text(ctx, 'DNA 编码链', 16, y0 + 18, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
    A.text(ctx, 'mRNA', 16, y0 + 62, C.gold, '11px ui-sans-serif, system-ui, sans-serif');
    for (var i = 0; i < seq.length; i++) {
      var cxi = x0 + i * cw + cw / 2, codonIdx = Math.floor(i / 3), hi = codonIdx === pos;
      if (hi) { ctx.fillStyle = 'rgba(255,209,102,0.16)'; ctx.fillRect(x0 + codonIdx * 3 * cw, y0 - 30, 3 * cw - 2, 118); }
      var base = seq[i];
      A.text(ctx, base, cxi, y0 + 4, C.cyan, '600 12px ui-monospace, monospace', 'center');
      A.text(ctx, COMP[base], cxi, y0 + 36, C.magenta, '600 12px ui-monospace, monospace', 'center');
      var rb = hi && mutated && i === codonIdx * 3 + 1 ? (task.mutBase || 'G') : (seq[i] === 'T' ? 'U' : seq[i]);
      A.text(ctx, rb, cxi, y0 + 68, rb !== (seq[i] === 'T' ? 'U' : seq[i]) ? C.coral : C.gold, '700 12px ui-monospace, monospace', 'center');
    }
    // 密码子 / 氨基酸
    codons.forEach(function (cd, ci) {
      var mx = x0 + (ci * 3 + 1.5) * cw, hi = ci === pos;
      var c3 = cd.slice(0, 3), aa = CODON[c3] || CODON[cd.replace(/^./, function (x) { return x === 'T' ? 'A' : x; })] || '—';
      if (hi && mutated) aa = task.mutAa || '错义突变';
      A.text(ctx, c3, mx, y0 + 104, hi ? C.gold : C.muted, '11px ui-monospace, monospace', 'center');
      A.text(ctx, (mutated && hi && task.mutAa ? '⚠ ' : '') + aa, mx, y0 + 132, hi ? C.coral : C.white, (hi ? '700 ' : '') + '12px ui-sans-serif, system-ui, sans-serif', 'center');
    });
    A.text(ctx, '3 个碱基决定 1 个氨基酸（密码子 → 反密码子配对）', 16, h - 28, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
    A.pill(ctx, task.label || '中心法则：DNA → RNA → 蛋白质', 14, 12, C.gold);
    var cds = seq.slice(pos * 3, pos * 3 + 3), aa = CODON[cds] || '—';
    if (mutated) aa = task.mutAa || '错义突变（氨基酸改变）';
    return { phen: '碱基序列按三联体密码子分组：模板链转录成 mRNA，核糖体沿 mRNA 移动翻译出肽链', num: 'DNA 碱基 ' + seq.length + ' 个，密码子 ' + codons.length + ' 个（含终止密码子）；当前第 ' + (pos + 1) + ' 个密码子 ' + cds + ' → ' + aa + (mutated ? '；当前为突变序列，'+ (task.mutEffect || '碱基替换可能改变氨基酸') : '') };
  }

  A.register('molecule.mol', { draw: drawMol });
  A.register('molecule.lattice', { draw: drawLattice });
  A.register('molecule.solid', { draw: drawSolid });
  A.register('molecule.orbital', { draw: drawOrbital });
  A.register('molecule.chain', { draw: drawChain });
  A.register('molecule.cell', { draw: drawCell });
  A.register('molecule.helix', { draw: drawChain });
  A.register('molecule.sequence', { draw: drawSequence });
})();
