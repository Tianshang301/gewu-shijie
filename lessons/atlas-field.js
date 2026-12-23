/* 格物视界 · 静电场 / 电容器 / 磁场 / 电磁感应 / 交变电流 / 电磁振荡引擎 */
(function () {
  'use strict';
  var A = Atlas, C = LessonShell.COL, clamp = A.clamp, fmt = A.fmt, K = 8.99e9;
  function arrow(ctx, x1, y1, x2, y2, col, lw, dash) { A.arrow(ctx, x1, y1, x2, y2, col, lw, dash); }

  function drawCharges(ctx, env, task, s, t) {
    var w = env.w, h = env.h, q1 = s.q1 != null ? s.q1 : 3, q2 = s.q2 != null ? s.q2 : -2, px = s.px != null ? s.px : 1.2, py = s.py != null ? s.py : 1.4, lim = 4;
    var m = A.mapBox(40, 34, w - 80, h - 68, -lim, lim, -lim * (h - 68) / (w - 80), lim * (h - 68) / (w - 80));
    var ch = [{ q: q1, x: -1.5, y: 0 }, { q: q2, x: 1.5, y: 0 }];
    function field(x, y) { var ex = 0, ey = 0, v = 0; ch.forEach(function (c) { var dx = x - c.x, dy = y - c.y, r2 = dx * dx + dy * dy + 1e-6, r = Math.sqrt(r2); if (c.q !== 0) { var e = K * c.q * 1e-6 / r2; ex += e * dx / r; ey += e * dy / r; v += K * c.q * 1e-6 / Math.max(r, 0.12); } }); return { ex: ex, ey: ey, v: v }; }
    for (var gx = 0; gx < 15; gx++) for (var gy = 0; gy < 10; gy++) {
      var x = -lim + (gx + 0.5) * 2 * lim / 15, y = m.ymin + (gy + 0.5) * (m.ymax - m.ymin) / 10;
      if (Math.hypot(x + 1.5, y) < 0.35 || Math.hypot(x - 1.5, y) < 0.35) continue;
      var f = field(x, y), mag = Math.hypot(f.ex, f.ey); if (mag < 1e-3) continue;
      var ln = clamp(Math.log(1 + mag * 3e-6), 0.6, 2.2) * 8, ux = f.ex / mag, uy = f.ey / mag, sx = m.X(x), sy = m.Y(y);
      A.arrow(ctx, sx - ux * ln, sy + uy * ln, sx + ux * ln, sy - uy * ln, 'rgba(126,240,178,' + clamp(0.25 + Math.log(1 + mag * 3e-6) * 0.25, 0.25, 0.85) + ')', 1.5);
    }
    ch.forEach(function (c) { if (c.q === 0) return; A.circle(ctx, m.X(c.x), m.Y(0), 15, c.q > 0 ? C.coral : C.cyan, c.q > 0 ? 'rgba(255,122,92,0.3)' : 'rgba(79,220,247,0.3)', 2.2); A.text(ctx, (c.q > 0 ? '+' : '−') + fmt(Math.abs(c.q), 0) + 'μC', m.X(c.x), m.Y(0) + 30, c.q > 0 ? C.coral : C.cyan, '600 11px ui-monospace, monospace', 'center'); });
    var F = field(px, py), Emag = Math.hypot(F.ex, F.ey), qt = 1e-9;
    A.dot(ctx, m.X(px), m.Y(py), 5, C.gold); A.text(ctx, 'P(' + fmt(px, 2) + ', ' + fmt(py, 2) + ')', m.X(px) + 8, m.Y(py) - 8, C.gold, '600 11px ui-monospace, monospace');
    if (Emag > 1) {
      var al = clamp(Math.log(1 + Emag * 3e-6) * 26, 16, 74), u2x = F.ex / Emag, u2y = F.ey / Emag;
      A.arrow(ctx, m.X(px), m.Y(py), m.X(px) + u2x * al, m.Y(py) - u2y * al, C.gold, 2.5);
      ch.forEach(function (c) { var dx = px - c.x, dy = py - c.y, r = Math.hypot(dx, dy) + 1e-9, e = K * c.q * 1e-6 / (r * r), l = clamp(Math.log(1 + Math.abs(e) * 3e-6) * 16, 8, 54); if (Math.abs(c.q) > 0) A.arrow(ctx, m.X(px), m.Y(py), m.X(px) + dx / r * l * Math.sign(c.q) * 0.8, m.Y(py) - dy / r * l * Math.sign(c.q) * 0.8, c.q > 0 ? 'rgba(255,122,92,0.7)' : 'rgba(79,220,247,0.7)', 1.4, [3, 3]); });
    }
    A.pill(ctx, 'E 箭头：正试探电荷受力方向；P 为试探点', 12, 10, C.gold);
    var zeroTxt = '—';
    if (q1 * q2 < 0) { var r0 = Math.sqrt(Math.abs(q1)) / (Math.sqrt(Math.abs(q1)) + Math.sqrt(Math.abs(q2))), zx = -1.5 + r0 * 3; zeroTxt = (zx > -1.5 && zx < 1.5) ? '两电荷之间 x≈' + fmt(zx, 2) + ' m 处合场强为 0' : '零场点在两电荷连线的延长线上（靠近电荷量小的一侧）'; }
    else if (q1 * q2 > 0) zeroTxt = '两同号电荷之间连线中点场强不为 0；零场点在延长线上（|q₁|≠|q₂|）或不存在（等量同号）';
    return { phen: '电场线从正电荷指向负电荷（或无穷远）；空间各点合场强是各点电荷场强的矢量和，电场线越密场强越大', num: 'q₁=' + fmt(q1, 1) + ' μC，q₂=' + fmt(q2, 1) + ' μC；P(' + fmt(px, 2) + ', ' + fmt(py, 2) + ') 处 E=' + fmt(Emag / 1000, 2) + ' kV/m，方向 ' + fmt(Math.atan2(F.ey, F.ex) * 180 / Math.PI, 1) + '°，电势 φ=' + fmt(F.v / 1000, 2) + ' kV；q=+1 nC 受力 F=' + fmt(Emag * qt * 1e6, 3) + ' μN；' + zeroTxt };
  }

  function drawCapacitor(ctx, env, task, s, t) {
    var w = env.w, h = env.h, U = s.U != null ? s.U : 120, d = s.d != null ? s.d : 4, Scm = s.S != null ? s.S : 100, eps0 = 8.85e-12, Cc = eps0 * Scm * 1e-4 / (d * 1e-3), Q = Cc * U, E = U / (d * 1e-3), W = 0.5 * Cc * U * U;
    var cx = w / 2, cy = h * 0.44, gapPx = clamp(d * 16 + 26, 36, 150), pw = Math.min(w * 0.42, 260), ph = 13;
    ctx.save(); ctx.fillStyle = 'rgba(255,122,92,0.85)'; A.rc(ctx, cx - pw / 2, cy - gapPx / 2 - ph, pw, ph, 3); ctx.fill(); ctx.fillStyle = 'rgba(79,220,247,0.85)'; A.rc(ctx, cx - pw / 2, cy + gapPx / 2, pw, ph, 3); ctx.fill(); ctx.restore();
    A.text(ctx, '+Q', cx - pw / 2 - 8, cy - gapPx / 2 - 3, C.coral, '700 12px ui-monospace, monospace', 'right'); A.text(ctx, '−Q', cx - pw / 2 - 8, cy + gapPx / 2 + 12, C.cyan, '700 12px ui-monospace, monospace', 'right');
    for (var i = 0; i < 9; i++) { var x = cx - pw / 2 + 18 + (pw - 36) * i / 8; A.arrow(ctx, x, cy - gapPx / 2 + 2, x, cy + gapPx / 2 - 2, 'rgba(255,209,102,0.55)', 1.5); }
    A.text(ctx, 'E=' + fmt(E / 1000, 1) + ' kV/m', cx + pw / 2 + 10, cy, C.gold, '600 11px ui-monospace, monospace'); A.text(ctx, 'd=' + fmt(d, 1) + ' mm', cx + pw / 2 + 8, cy - 12, C.muted, '11px ui-monospace, monospace');
    var sy = h * 0.84, lx = cx - pw / 2 + 14, rx = cx + pw / 2 - 14;
    A.line(ctx, lx, cy - gapPx / 2 - ph + 2, lx, sy, 'rgba(200,225,235,0.45)', 1.4); A.line(ctx, rx, cy + gapPx / 2 + ph, rx, sy, 'rgba(200,225,235,0.45)', 1.4); A.line(ctx, lx, sy, cx - 16, sy, 'rgba(200,225,235,0.45)', 1.4); A.line(ctx, rx, sy, cx + 16, sy, 'rgba(200,225,235,0.45)', 1.4);
    A.line(ctx, cx - 16, sy - 13, cx - 16, sy + 13, C.gold, 2.6); A.line(ctx, cx + 16, sy - 8, cx + 16, sy + 8, C.gold, 2.6); A.text(ctx, 'U=' + fmt(U, 0) + ' V', cx, sy + 34, C.gold, '600 12px ui-monospace, monospace', 'center');
    A.pill(ctx, '平行板电容器：C=ε₀S/d，Q=CU', 12, 10, C.gold);
    A.text(ctx, '板间为匀强电场（忽略边缘效应）：E=U/d，方向由正极板指向负极板', 16, h - 18, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
    return { phen: '两块平行金属板间形成匀强电场（忽略边缘效应）；充电后与电源相连时 U 不变，断开后 Q 不变', num: 'U=' + fmt(U, 0) + ' V，d=' + fmt(d, 1) + ' mm，S=' + fmt(Scm, 0) + ' cm²；C=ε₀S/d=' + fmt(Cc * 1e12, 2) + ' pF，Q=CU=' + fmt(Q * 1e9, 3) + ' nC，E=U/d=' + fmt(E / 1000, 2) + ' kV/m，W=½CU²=' + fmt(W * 1e6, 2) + ' μJ；动态分析：d↑→C↓（U 不变时 Q↓、E 不变；Q 不变时 U↑、E↑）；插入电介质 εr↑→C↑' };
  }

  function drawMagnetic(ctx, env, task, s, t) {
    var w = env.w, h = env.h, mode = task.mode || 'charged';
    if (mode === 'selector') {
      var Ee = s.E != null ? s.E : 2, B = s.B != null ? s.B : 1, v = s.v != null ? s.v : 2, straight = Math.abs(Ee - v * B) < 0.06, cx = 60, cy = h / 2, len = Math.min(w - 130, 420);
      A.line(ctx, cx, h * 0.14, w - 66, h * 0.14, 'rgba(200,225,235,0.7)', 4); A.line(ctx, cx, h - 56, w - 66, h - 56, 'rgba(200,225,235,0.7)', 4);
      for (var i = 0; i < 10; i++) { var gx = cx + 12 + i * (len - 30) / 9; A.arrow(ctx, gx, h * 0.14 + 6, gx, h - 64, 'rgba(255,209,102,0.22)', 1.4); A.circle(ctx, gx, cy, 2.2, null, C.cyan, 1); }
      ctx.save(); ctx.strokeStyle = straight ? C.mint : C.gold; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(24, cy); ctx.lineTo(cx + len * 0.45, cy);
      if (straight) ctx.lineTo(w - 36, cy); else { var up = Ee > v * B; for (var j = 1; j <= 30; j++) { var xx = cx + len * 0.45 + (w - 56 - cx - len * 0.45) * j / 30; ctx.lineTo(xx, cy + (up ? -1 : 1) * Math.pow(xx - (cx + len * 0.45), 2) * 0.0045); } } ctx.stroke(); ctx.restore();
      A.dot(ctx, 24, cy, 5, C.gold); A.text(ctx, '带电粒子', 16, cy - 14, C.gold, '11px ui-sans-serif, system-ui, sans-serif');
      A.text(ctx, 'E=' + fmt(Ee, 2) + ' · B=' + fmt(B, 2) + ' · v=' + fmt(v, 2), cx, h - 28, C.muted, '12px ui-monospace, monospace');
      A.pill(ctx, straight ? 'qE = qvB：匀速直线通过' : 'qE ≠ qvB：向上/下偏转', 12, 10, straight ? C.mint : C.gold);
      return { phen: '速度选择器：上板正下板负电场向下，磁场垂直纸面向外；只有 qE=qvB 的粒子受力平衡、沿直线通过，与电荷量、质量、电性无关', num: 'E=' + fmt(Ee, 2) + '（归一化），B=' + fmt(B, 2) + '，v=' + fmt(v, 2) + '；vB=' + fmt(v * B, 3) + (straight ? '，qE=qvB → 轨迹为直线' : '，qE≠qvB → 轨迹弯曲（' + (Ee > v * B ? '电场力占优，向上偏' : '洛伦兹力占优，向下偏') + '）') + '；选择速度 v₀=E/B=' + fmt(Ee / B, 3) };
    }
    var B2 = s.B != null ? s.B : 1, v2 = s.v != null ? s.v : 3, qSign = s.charge != null ? s.charge : 1, r = v2 / (Math.abs(qSign) * B2), cx2 = w / 2, cy2 = h / 2, R = clamp(r * 26, 36, Math.min(w, h) * 0.32), ang = -t * 1.5 * Math.sign(qSign);
    ctx.save(); ctx.fillStyle = 'rgba(79,220,247,0.06)'; A.rc(ctx, 26, 44, w - 52, h - 92, 6); ctx.fill(); ctx.strokeStyle = 'rgba(79,220,247,0.35)'; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore();
    for (var gx2 = 0; gx2 < 12; gx2++) for (var gy2 = 0; gy2 < 7; gy2++) { var px = 44 + gx2 * (w - 96) / 11, py = 58 + gy2 * (h - 124) / 6; A.circle(ctx, px, py, 2.4, null, C.cyan, 1); if (B2 < 0) { A.line(ctx, px - 3, py - 3, px + 3, py + 3, C.coral, 1); A.line(ctx, px - 3, py + 3, px + 3, py - 3, C.coral, 1); } }
    A.circle(ctx, cx2, cy2, R, 'rgba(255,209,102,0.75)', null, 2.2);
    var bx = cx2 + R * Math.cos(ang), by = cy2 + R * Math.sin(ang);
    A.dot(ctx, cx2, cy2, 4, C.muted); A.line(ctx, cx2, cy2, bx, by, 'rgba(255,209,102,0.5)', 1.5, [4, 3]);
    arrow(ctx, bx, by, bx - Math.sin(ang) * 42 * (qSign > 0 ? 1 : -1), by + Math.cos(ang) * 42 * (qSign > 0 ? 1 : -1), C.mint, 2.2);
    arrow(ctx, bx, by, cx2 + (bx - cx2) * 0.55, cy2 + (by - cy2) * 0.55, C.coral, 2.4);
    A.dot(ctx, bx, by, 6, C.gold); A.text(ctx, 'v', bx - Math.sin(ang) * 54, by + Math.cos(ang) * 54, C.mint, '700 12px ui-monospace, monospace'); A.text(ctx, 'F洛', bx + (cx2 - bx) * 0.45 - 8, by + (cy2 - by) * 0.45 - 8, C.coral, '700 11px ui-monospace, monospace');
    A.pill(ctx, 'B=' + fmt(B2, 2) + ' T ' + (B2 >= 0 ? '⊙ 出页' : '⊗ 入页') + ' · q ' + (qSign > 0 ? '正' : '负'), 12, 10, C.gold);
    A.text(ctx, 'r=mv/(qB)=' + fmt(r, 3) + '（相对单位）；T=2πm/(qB) 与 v 无关', 16, h - 20, C.muted, '11px ui-monospace, monospace');
    return { phen: '带电粒子速度垂直于匀强磁场时，洛伦兹力始终垂直于速度、提供向心力，粒子做匀速圆周运动；洛伦兹力不做功，速率不变', num: 'B=' + fmt(B2, 2) + ' T，v=' + fmt(v2, 2) + '，电荷' + (qSign > 0 ? '正' : '负') + '；r=mv/(qB)=' + fmt(r, 3) + '（相对值，r∝v、1/B、1/q）；T=2πm/(qB)=' + fmt(2 * Math.PI / (Math.abs(qSign) * Math.abs(B2 || 1e-9)), 3) + '（与速度大小无关）；F洛=qvB=' + fmt(v2 * B2, 2) + '；用左手定则判断受力指向圆心' };
  }

  function drawInduction(ctx, env, task, s, t) {
    var w = env.w, h = env.h, N = Math.round(s.N != null ? s.N : 100), B = s.B != null ? s.B : 0.8, v = s.v != null ? s.v : 1.2, L = task.rod ? 0.25 : 0.2, emf = N * B * L * Math.abs(v), I = emf / 5, cy = h * 0.46;
    if (task.rod) {
      var x1 = 60, x2 = w - 70, y1 = cy - 70, y2 = cy + 70;
      A.line(ctx, x1, y1, x2, y1, 'rgba(200,225,235,0.75)', 3); A.line(ctx, x1, y2, x2, y2, 'rgba(200,225,235,0.75)', 3); A.line(ctx, x1, y1, x1, y2, 'rgba(200,225,235,0.75)', 3);
      for (var gx = x1 + 30; gx < x2; gx += 70) for (var gy = y1 + 26; gy < y2; gy += 38) A.circle(ctx, gx, gy, 3, null, C.cyan, 1.5);
      var bx = x1 + 80 + ((t * 50 * Math.abs(v)) % Math.max(120, x2 - x1 - 140)); if (v < 0) bx = x2 - 30 - ((t * 50 * Math.abs(v)) % Math.max(120, x2 - x1 - 140));
      A.line(ctx, bx, y1 - 12, bx, y2 + 12, C.gold, 6); A.dot(ctx, bx, y1, 4, C.gold); A.dot(ctx, bx, y2, 4, C.gold);
      arrow(ctx, bx + 16, y1 - 28, bx + 16 + Math.sign(v || 1) * 54, y1 - 28, C.mint, 2.4); A.text(ctx, 'v', bx + 26 + Math.sign(v || 1) * 40, y1 - 36, C.mint, '700 12px ui-monospace, monospace');
      var dir = v >= 0 ? -1 : 1; arrow(ctx, x1, y1, x1, y1 + dir * 46, C.coral, 2.4); A.text(ctx, 'I', x1 - 16, y1 + dir * 44, C.coral, '700 12px ui-monospace, monospace');
      A.text(ctx, '灯泡/电流表', x1 - 6, (y1 + y2) / 2 + 4, C.muted, '11px ui-sans-serif, system-ui, sans-serif'); A.pill(ctx, '导体棒切割磁感线：E = BLv', 12, 10, C.gold);
      return { phen: '导体棒在匀强磁场中垂直切割磁感线：自由电荷受洛伦兹力分离，棒两端产生动生电动势；用右手定则判断电流方向', num: 'B=' + fmt(B, 2) + ' T，有效长度 L=' + fmt(L, 2) + ' m，v=' + fmt(v, 2) + ' m/s；E=BLv=' + fmt(B * L * Math.abs(v), 3) + ' V，I=E/R=' + fmt(I, 3) + ' A（R=5 Ω）；方向：' + (v >= 0 ? '向右运动时由右手定则电流沿棒向上（b→a）' : '向左运动时电流反向') + '；能量：外力克服安培力做功转化为电能' };
    }
    var coilX = w * 0.6, coilY = cy, cw = Math.min(90, w * 0.16), chh = Math.min(120, h * 0.3);
    for (var i = 0; i < 5; i++) { ctx.save(); ctx.strokeStyle = 'rgba(255,209,102,0.8)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(coilX + i * 7, coilY, cw * 0.55, chh * 0.5, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
    var mx = w * 0.2 + Math.sin(t * 1.2) * Math.min(40, w * 0.06), my = cy, mw = 74, mh = 56;
    ctx.save(); ctx.fillStyle = 'rgba(255,122,92,0.55)'; A.rc(ctx, mx - mw / 2, my - mh / 2, mw / 2, mh, 4); ctx.fill(); ctx.fillStyle = 'rgba(79,220,247,0.55)'; A.rc(ctx, mx, my - mh / 2, mw / 2, mh, 4); ctx.fill(); ctx.strokeStyle = 'rgba(240,247,249,0.85)'; ctx.lineWidth = 2; A.rc(ctx, mx - mw / 2, my - mh / 2, mw, mh, 4); ctx.stroke(); ctx.restore();
    A.text(ctx, 'N', mx - mw / 4, my + 5, C.white, '700 16px ui-monospace, monospace', 'center'); A.text(ctx, 'S', mx + mw / 4, my + 5, C.white, '700 16px ui-monospace, monospace', 'center');
    arrow(ctx, mx, my - mh / 2 - 16, mx + 42, my - mh / 2 - 16, C.mint, 2.4); A.text(ctx, 'v=' + fmt(v, 2) + ' m/s', mx + 46, my - mh / 2 - 20, C.mint, '11px ui-monospace, monospace');
    var gx2 = w * 0.84, gy = h * 0.76, gr = 30; A.circle(ctx, gx2, gy, gr, 'rgba(200,225,235,0.7)', 'rgba(15,25,32,0.8)', 2);
    var nAng = -Math.PI / 2 + clamp(emf * 5, 0, 1.1) * (v >= 0 ? 1 : -1); A.line(ctx, gx2, gy, gx2 + Math.cos(nAng) * (gr - 6), gy + Math.sin(nAng) * (gr - 6), C.coral, 2.4); A.dot(ctx, gx2, gy, 3.5, C.gold); A.text(ctx, 'G', gx2, gy + gr + 18, C.muted, '12px ui-monospace, monospace', 'center');
    A.pill(ctx, '法拉第电磁感应：E = n·ΔΦ/Δt', 12, 10, C.gold);
    return { phen: '磁铁靠近/远离线圈时穿过线圈的磁通量变化，产生感应电动势与感应电流；磁铁静止（v=0）时 E=0；感应电流方向由楞次定律“来拒去留”决定', num: 'n=' + N + ' 匝，B=' + fmt(B, 2) + ' T，v=' + fmt(v, 2) + ' m/s，有效长度 l=' + fmt(L, 2) + ' m；E=nBlv=' + fmt(emf, 3) + ' V，I≈' + fmt(I, 3) + ' A（R=5 Ω）；方向：' + (Math.abs(v) < 0.01 ? 'v=0，无感应电流' : (v > 0 ? '磁通增加 → 感应电流磁场反向阻碍（来拒）' : '磁通减少 → 感应电流磁场同向补充（去留）')) + '；能量：机械能转化为电能' };
  }

  function drawAc(ctx, env, task, s, t) {
    var w = env.w, h = env.h, mode = task.mode || 'generator';
    if (mode === 'transformer') {
      var U1 = s.U1 != null ? s.U1 : 220, n1 = Math.round(s.n1 != null ? s.n1 : 1100), n2 = Math.round(s.n2 != null ? s.n2 : 110), R = s.R != null ? s.R : 22, U2 = U1 * n2 / n1, I2 = U2 / R, I1 = U2 * I2 / U1;
      ctx.save(); ctx.strokeStyle = 'rgba(155,178,189,0.8)'; ctx.lineWidth = 18; ctx.strokeRect(w * 0.3, h * 0.2, w * 0.4, h * 0.58); ctx.restore();
      ctx.save(); ctx.strokeStyle = C.gold; ctx.lineWidth = 4; for (var i = 0; i < 7; i++) { ctx.beginPath(); ctx.ellipse(w * 0.32, h * 0.48, 18, 13 + i * 0.6, 0, 0, Math.PI * 2); ctx.stroke(); } ctx.restore();
      ctx.save(); ctx.strokeStyle = C.mint; ctx.lineWidth = 4; for (var j = 0; j < 5; j++) { ctx.beginPath(); ctx.ellipse(w * 0.68, h * 0.48, 18, 12 + j * 0.6, 0, 0, Math.PI * 2); ctx.stroke(); } ctx.restore();
      A.text(ctx, '原线圈 n₁=' + n1 + ' 匝', w * 0.2, h * 0.14, C.gold, '600 12px ui-monospace, monospace'); A.text(ctx, '副线圈 n₂=' + n2 + ' 匝', w * 0.68, h * 0.14, C.mint, '600 12px ui-monospace, monospace');
      A.text(ctx, 'U₁=' + fmt(U1, 0) + ' V', w * 0.14, h * 0.85, C.gold, '700 13px ui-monospace, monospace'); A.text(ctx, 'U₂=' + fmt(U2, 1) + ' V · I₂=' + fmt(I2, 2) + ' A · R=' + fmt(R, 1) + ' Ω', w * 0.6, h * 0.85, C.mint, '600 12px ui-monospace, monospace');
      A.pill(ctx, '理想变压器：U₁/U₂=n₁/n₂，P入=P出', 12, 10, C.gold);
      return { phen: '原线圈通以交变电流，在铁芯中产生交变磁通，副线圈因磁通变化产生感应电动势；理想变压器无漏磁、无电阻损耗，输入功率等于输出功率', num: 'U₁=' + fmt(U1, 0) + ' V，n₁=' + n1 + ' 匝，n₂=' + n2 + ' 匝 → U₂=U₁·n₂/n₁=' + fmt(U2, 2) + ' V；R=' + fmt(R, 1) + ' Ω → I₂=U₂/R=' + fmt(I2, 3) + ' A，P出=U₂I₂=' + fmt(U2 * I2, 2) + ' W，I₁=P出/U₁=' + fmt(I1, 3) + ' A；' + (n2 > n1 ? '升压变压器' : n2 < n1 ? '降压变压器' : '等压（n₂=n₁）') + '；只能变交流，不能变直流' };
    }
    if (mode === 'transmission') {
      var P = (s.P != null ? s.P : 100) * 1000, U = (s.U != null ? s.U : 10) * 1000, Rl = s.Rl != null ? s.Rl : 10, I = P / U, Ploss = I * I * Rl, eff = (1 - Ploss / P) * 100, Uloss = I * Rl, U2 = U - Uloss, x0 = 70, y0 = h * 0.34;
      ctx.save(); ctx.fillStyle = 'rgba(255,209,102,0.3)'; A.rc(ctx, x0, y0 - 26, 74, 56, 5); ctx.fill(); ctx.restore(); A.text(ctx, '发电站', x0 + 37, y0 + 6, C.gold, '600 12px ui-sans-serif, system-ui, sans-serif', 'center'); A.text(ctx, 'P=' + fmt(P / 1000, 0) + ' kW', x0 + 37, y0 + 48, C.gold, '11px ui-monospace, monospace', 'center');
      ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x0 + 84, y0 - 16); ctx.lineTo(w - 120, y0 - 16); ctx.stroke(); ctx.moveTo(x0 + 84, y0 + 14); ctx.lineTo(w - 120, y0 + 14); ctx.stroke(); ctx.restore();
      for (var k = 0; k < 6; k++) { var tx = x0 + 130 + k * (w - 300) / 5; A.line(ctx, tx, y0 - 34, tx, y0 + 36, 'rgba(200,225,235,0.55)', 2.5); A.line(ctx, tx - 16, y0 - 22, tx + 16, y0 - 22, 'rgba(200,225,235,0.55)', 2); A.line(ctx, tx - 12, y0 - 8, tx + 12, y0 - 8, 'rgba(200,225,235,0.55)', 1.6); }
      ctx.save(); ctx.fillStyle = 'rgba(126,240,178,0.25)'; A.rc(ctx, w - 114, y0 - 26, 72, 56, 5); ctx.fill(); ctx.restore(); A.text(ctx, '用户', w - 78, y0 + 6, C.mint, '600 12px ui-sans-serif, system-ui, sans-serif', 'center');
      A.text(ctx, '线路电流 I=P/U=' + fmt(I, 2) + ' A', (x0 + 90 + w - 130) / 2, y0 - 40, C.cyan, '600 12px ui-monospace, monospace', 'center');
      [['线路损耗 P损=I²R线=' + fmt(Ploss / 1000, 2) + ' kW（' + fmt(Ploss / P * 100, 1) + '%）；ΔU=IR线=' + fmt(Uloss, 0) + ' V'], ['用户端电压 U用=U−ΔU=' + fmt(U2, 0) + ' V；输电效率 η=' + fmt(eff, 1) + '%'], ['高压输电：P 一定时提高 U 可减小 I，把 P损 降到 1/U² 量级']].forEach(function (row, i) { A.text(ctx, row[0], 18, h - 70 + i * 17, C.muted, '11px ui-sans-serif, system-ui, sans-serif'); });
      A.pill(ctx, '远距离输电：P损=I²R线=(P/U)²R线', 12, 10, C.gold);
      return { phen: '远距离输电中导线电阻导致功率与电压损失；在输送功率一定时，提高输电电压可显著减小线路电流，从而降低 I²R 损耗', num: 'P=' + fmt(P / 1000, 0) + ' kW，U=' + fmt(U / 1000, 1) + ' kV，R线=' + fmt(Rl, 1) + ' Ω；I=P/U=' + fmt(I, 2) + ' A，P损=I²R线=' + fmt(Ploss / 1000, 2) + ' kW，ΔU=' + fmt(Uloss, 0) + ' V，η=' + fmt(eff, 2) + '%' };
    }
    var N = Math.round(s.N != null ? s.N : 100), B = s.B != null ? s.B : 0.5, Sa = s.S != null ? s.S : 0.02, om = s.om != null ? s.om : 6.28, Em = N * B * Sa * om, Erms = Em / Math.SQRT2, f = om / (2 * Math.PI), cx = w * 0.3, cy = h * 0.5, R = Math.min(w * 0.22, h * 0.28), ang = t * 2.2;
    A.circle(ctx, cx, cy, R * 1.05, 'rgba(200,225,235,0.25)', null, 1.5); A.circle(ctx, cx, cy, R, 'rgba(155,178,189,0.2)', 'rgba(79,220,247,0.05)', 1.2);
    ctx.save(); ctx.fillStyle = 'rgba(255,122,92,0.35)'; A.rc(ctx, cx - R * 1.3, cy - R * 0.5, 26, R, 4); ctx.fill(); ctx.fillStyle = 'rgba(79,220,247,0.35)'; A.rc(ctx, cx + R * 1.3 - 26, cy - R * 0.5, 26, R, 4); ctx.fill(); ctx.restore();
    A.text(ctx, 'N', cx - R * 1.3 + 8, cy + 4, C.coral, '700 13px ui-monospace, monospace'); A.text(ctx, 'S', cx + R * 1.3 - 18, cy + 4, C.cyan, '700 13px ui-monospace, monospace');
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang); ctx.strokeStyle = C.gold; ctx.lineWidth = 3; ctx.strokeRect(-R * 0.62, -R * 0.36, R * 1.24, R * 0.72); ctx.restore(); A.dot(ctx, cx, cy, 4, C.gold);
    var mx = w * 0.56, my = 46, mw = w * 0.38, mh = h - 118, m2 = A.mapBox(mx, my, mw, mh, 0, 2 * Math.PI, -Em * 1.15, Em * 1.15); A.drawAxes(ctx, m2, { labels: false }); A.plotFn(ctx, m2, function (x) { return Em * Math.sin(x); }, {}, C.cyan, 2.3);
    var ph = ang % (2 * Math.PI); A.dot(ctx, m2.X(ph), m2.Y(Em * Math.sin(ph)), 4.5, C.gold); A.text(ctx, 'e=Eₘsin(ωt)，从中性面开始计时', mx, 24, C.muted, '11px ui-monospace, monospace');
    A.pill(ctx, '线圈在匀强磁场中匀速转动 → 正弦交变电流', 12, 10, C.gold);
    return { phen: '矩形线圈在匀强磁场中绕垂直于磁场的轴匀速转动：线圈平面与磁感线垂直时（中性面）磁通最大、感应电动势为 0；线圈平面与磁感线平行时电动势最大', num: 'N=' + N + ' 匝，B=' + fmt(B, 2) + ' T，S=' + fmt(Sa, 3) + ' m²，ω=' + fmt(om, 2) + ' rad/s；Em=NBSω=' + fmt(Em, 2) + ' V，有效值 E=Em/√2=' + fmt(Erms, 2) + ' V，f=ω/2π=' + fmt(f, 2) + ' Hz，T=' + fmt(1 / f, 3) + ' s；瞬时值 e=Em sinωt；有效值用于计算电功电热，最大值用于判断电容器耐压' };
  }

  function drawOscillate(ctx, env, task, s, t) {
    var w = env.w, h = env.h, L = s.L != null ? s.L : 200, Cc = s.C != null ? s.C : 100, Lh = L * 1e-6, Cp = Cc * 1e-12, T = 2 * Math.PI * Math.sqrt(Lh * Cp), f = 1 / T, om = 2 * Math.PI / T, cx = w * 0.28, cy = h * 0.46, R = Math.min(w * 0.2, h * 0.24), ph = t % T, q = Math.cos(om * ph), i = -Math.sin(om * ph) * Math.sqrt(Cp / Lh) * 1000;
    ctx.save(); ctx.strokeStyle = 'rgba(200,225,235,0.8)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(cx - 60, cy - 64); ctx.lineTo(cx + 70, cy - 64); ctx.lineTo(cx + 70, cy + 64); ctx.lineTo(cx - 60, cy + 64); ctx.lineTo(cx - 60, cy + 24); ctx.moveTo(cx - 60, cy - 24); ctx.lineTo(cx - 60, cy - 64); ctx.stroke(); ctx.restore();
    A.line(ctx, cx - 78, cy - 22, cx - 42, cy - 22, C.coral, 4); A.line(ctx, cx - 78, cy + 22, cx - 42, cy + 22, C.cyan, 4);
    for (var i2 = 0; i2 < 5; i2++) { ctx.save(); ctx.strokeStyle = C.gold; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(cx + 70, cy - 34 + i2 * 17, 10, 0, Math.PI); ctx.stroke(); ctx.restore(); }
    for (var q1 = 0; q1 < 5; q1++) A.text(ctx, q >= 0 ? '+' : '−', cx - 72 + q1 * 8, cy - 28, q >= 0 ? C.coral : C.cyan, '700 11px ui-monospace, monospace', 'center');
    for (var q2 = 0; q2 < 5; q2++) A.text(ctx, q >= 0 ? '−' : '+', cx - 72 + q2 * 8, cy + 40, q >= 0 ? C.cyan : C.coral, '700 11px ui-monospace, monospace', 'center');
    var iy = cy - 64, ix = cx + 10; arrow(ctx, ix - 18, iy, ix + 18 * (i >= 0 ? 1 : -1), iy, C.mint, 2.4); A.text(ctx, 'i=' + fmt(i, 2) + ' mA', ix - 24, iy - 12, C.mint, '600 11px ui-monospace, monospace');
    var mx = w * 0.56, my = 48, mw = w * 0.38, mh = h - 124, m2 = A.mapBox(mx, my, mw, mh, 0, 2 * T * 1e6, -1.2, 1.2); A.drawAxes(ctx, m2, { labels: false });
    A.plotFn(ctx, m2, function (x) { return Math.cos(om * x * 1e-6); }, s, C.cyan, 2.2); A.plotFn(ctx, m2, function (x) { return -Math.sin(om * x * 1e-6); }, s, C.gold, 2, [5, 4]);
    A.dot(ctx, m2.X(ph * 1e6), m2.Y(q), 4.5, C.cyan); A.dot(ctx, m2.X(ph * 1e6), m2.Y(-Math.sin(om * ph)), 4.5, C.gold);
    A.text(ctx, 'q（青，余弦）与 i（金虚，负正弦）相位差 T/4', mx, 26, C.muted, '11px ui-monospace, monospace'); A.pill(ctx, 'LC 振荡：电场能 ⇌ 磁场能，T=2π√(LC)', 12, 10, C.gold);
    return { phen: 'LC 振荡电路中，电容器放电时电场能转化为电感线圈的磁场能，充电时反向转化；电荷 q 与电流 i 都按正弦规律变化，相位差 T/4；q 最大时 i=0，i 最大时 q=0', num: 'L=' + fmt(L, 0) + ' μH，C=' + fmt(Cc, 0) + ' pF；T=2π√(LC)=' + fmt(T * 1e6, 3) + ' μs，f=1/T=' + fmt(f / 1e6, 3) + ' MHz，ω=' + fmt(om / 1e6, 3) + ' Mrad/s；当前 q/q₀=' + fmt(q, 3) + '，i=' + fmt(i, 3) + ' mA；发射电磁波要用开放电路（天线）；电磁波是横波，c=λf' };
  }

  function drawShield(ctx, env, task, s, t) {
    var w = env.w, h = env.h, E = s.E != null ? s.E : 2, gnd = s.ground != null ? s.ground : 0, cx = w / 2, cy = h * 0.5, bw = Math.min(w * 0.34, 220), bh = Math.min(h * 0.36, 150);
    // 外电场：从左向右
    if (E > 0.05) for (var r = 0; r < 4; r++) { var yy = 54 + r * (h - 110) / 3; if (Math.abs(yy - cy) > bh / 2 + 8) A.arrow(ctx, 24, yy, w - 24, yy, 'rgba(255,209,102,0.32)', 1.6); else { A.arrow(ctx, 24, yy, cx - bw / 2 - 8, yy, 'rgba(255,209,102,0.32)', 1.6); A.arrow(ctx, cx + bw / 2 + 8, yy, w - 24, yy, 'rgba(255,209,102,0.32)', 1.6); } }
    ctx.save(); ctx.fillStyle = 'rgba(155,178,189,0.22)'; A.rc(ctx, cx - bw / 2, cy - bh / 2, bw, bh, 10); ctx.fill(); ctx.strokeStyle = 'rgba(200,225,235,0.8)'; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
    // 感应电荷
    var n = 7; for (var i = 0; i < n; i++) { var yy2 = cy - bh / 2 + 18 + i * (bh - 36) / (n - 1); A.text(ctx, '−', cx - bw / 2 + 12, yy2 + 4, C.cyan, '700 15px ui-monospace, monospace', 'center'); A.text(ctx, '+', cx + bw / 2 - 12, yy2 + 4, C.coral, '700 15px ui-monospace, monospace', 'center'); }
    A.text(ctx, 'E内 = 0', cx, cy + 5, C.gold, '700 14px ui-monospace, monospace', 'center');
    if (gnd > 0.5) { A.line(ctx, cx, cy + bh / 2, cx, cy + bh / 2 + 42, C.mint, 2.5); A.line(ctx, cx - 24, cy + bh / 2 + 42, cx + 24, cy + bh / 2 + 42, C.mint, 2.5); A.line(ctx, cx - 16, cy + bh / 2 + 50, cx + 16, cy + bh / 2 + 50, C.mint, 2.5); A.line(ctx, cx - 8, cy + bh / 2 + 58, cx + 8, cy + bh / 2 + 58, C.mint, 2.5); A.text(ctx, '接地', cx + 28, cy + bh / 2 + 48, C.mint, '11px ui-sans-serif, system-ui, sans-serif'); }
    A.pill(ctx, '导体的静电平衡：内部场强处处为 0，净电荷分布在外表面', 12, 10, C.gold);
    return { phen: '外电场中的导体内部自由电子逆着电场方向移动，在导体两侧表面形成等量异种感应电荷；感应电荷产生的电场与外电场在导体内抵消，内部场强处处为 0，整个导体是等势体', num: '外电场 E₀=' + fmt(E, 2) + '（相对值），' + (gnd > 0.5 ? '导体接地：右端感应正电荷被大地来的电子中和，导体带负电，内部仍有 E内=0；接地导体对外部电场有屏蔽作用' : '导体不接地：左端感应负电荷、右端感应正电荷，等量异种，净电荷为 0；内部 E内=0，表面处场强垂直于表面') + '；静电屏蔽：金属壳内部不受外电场影响（或壳内电荷不影响壳外）；尖端放电：导体尖端电荷密度大、场强强，易电离空气放电；避雷针利用尖端放电' };
  }

  A.register('field.charges', { draw: drawCharges });
  A.register('field.capacitor', { draw: drawCapacitor });
  A.register('field.magnetic', { draw: drawMagnetic });
  A.register('field.induction', { draw: drawInduction });
  A.register('field.ac', { draw: drawAc });
  A.register('field.oscillate', { draw: drawOscillate });
  A.register('field.shield', { draw: drawShield });
})();
