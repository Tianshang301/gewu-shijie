/* 格物视界 · 几何构造 / 集合逻辑 / 三角与圆锥曲线引擎 */
(function () {
  'use strict';
  var A = Atlas, C = LessonShell.COL, clamp = A.clamp, fmt = A.fmt;

  function fitBox(env, xmin, xmax, ymin, ymax, pad) {
    pad = pad || 34;
    var w = env.w, h = env.h, availW = w - pad * 2, availH = h - pad * 2 - 8;
    var scale = Math.min(availW / (xmax - xmin), availH / (ymax - ymin));
    var bw = (xmax - xmin) * scale, bh = (ymax - ymin) * scale;
    var x0 = (w - bw) / 2, y0 = pad + (availH - bh) / 2;
    return A.mapBox(x0, y0, bw, bh, xmin, xmax, ymin, ymax);
  }
  function angleArc(ctx, cx, cy, r, a1, a2, color) {
    ctx.save(); ctx.strokeStyle = color || C.gold; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(cx, cy, r, a1, a2); ctx.stroke(); ctx.restore();
  }

  // ===== 集合、条件、数轴、量词 =====
  function drawSet(ctx, env, task, s) {
    var w = env.w, h = env.h, mode = task.mode || 'venn';
    if (mode === 'venn') {
      var total = task.total || 10, cA = s.cA != null ? s.cA : 5, cB = s.cB != null ? s.cB : 4, both = s.both != null ? s.both : 2;
      both = Math.min(cA, cB, both); var onlyA = cA - both, onlyB = cB - both, neither = Math.max(0, total - cA - cB + both);
      var U = { x: w * 0.09, y: 58, w: w * 0.82, h: h - 120 }, R = Math.min(U.w * 0.26, U.h * 0.4);
      var SA = { x: U.x + U.w * 0.36, y: U.y + U.h * 0.52 }, SB = { x: U.x + U.w * 0.64, y: U.y + U.h * 0.52 };
      ctx.save();
      ctx.strokeStyle = 'rgba(200,225,235,0.55)'; ctx.lineWidth = 1.6; ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fillRect(U.x, U.y, U.w, U.h); ctx.strokeRect(U.x, U.y, U.w, U.h);
      ctx.fillStyle = C.muted; ctx.font = '12px ui-monospace, monospace'; ctx.fillText('U', U.x + 8, U.y + 18);
      var op = s.op || 0;
      function fillCircle(cl, color) { ctx.beginPath(); ctx.arc(cl.x, cl.y, R, 0, Math.PI * 2); ctx.fillStyle = color; ctx.fill(); }
      function clipIntersection(fn) { ctx.save(); ctx.beginPath(); ctx.arc(SA.x, SA.y, R, 0, Math.PI * 2); ctx.clip(); ctx.beginPath(); ctx.arc(SB.x, SB.y, R, 0, Math.PI * 2); ctx.clip(); fn(); ctx.restore(); }
      function fillSetAonly(color) { ctx.save(); ctx.beginPath(); ctx.arc(SA.x, SA.y, R, 0, Math.PI * 2); ctx.clip(); ctx.fillStyle = color; ctx.fillRect(SA.x - R, SA.y - R, R * 2, R * 2); ctx.beginPath(); ctx.arc(SB.x, SB.y, R, 0, Math.PI * 2); ctx.fillStyle = 'rgba(20,35,45,0.86)'; ctx.fill(); ctx.restore(); }
      if (op === 0) { clipIntersection(function () { ctx.fillStyle = 'rgba(255,209,102,0.55)'; ctx.fillRect(SA.x - R, SA.y - R, R * 2, R * 2); }); }
      else if (op === 1) { fillCircle(SA, 'rgba(79,220,247,0.34)'); fillCircle(SB, 'rgba(232,121,249,0.34)'); clipIntersection(function () { ctx.fillStyle = 'rgba(255,209,102,0.5)'; ctx.fillRect(SA.x - R, SA.y - R, R * 2, R * 2); }); }
      else if (op === 2) { ctx.fillStyle = 'rgba(255,209,102,0.32)'; ctx.fillRect(U.x, U.y, U.w, U.h); fillCircle(SA, 'rgba(20,35,45,0.88)'); }
      else if (op === 3) { fillSetAonly('rgba(255,209,102,0.5)'); }
      else { ctx.fillStyle = 'rgba(255,209,102,0.34)'; ctx.fillRect(U.x, U.y, U.w, U.h); fillCircle(SA, 'rgba(20,35,45,0.88)'); fillCircle(SB, 'rgba(20,35,45,0.88)'); }
      ctx.strokeStyle = C.cyan; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(SA.x, SA.y, R, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = C.magenta; ctx.beginPath(); ctx.arc(SB.x, SB.y, R, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
      A.text(ctx, 'A', SA.x - R + 10, SA.y - R + 20, C.cyan, '700 15px ui-monospace, monospace');
      A.text(ctx, 'B', SB.x + R - 20, SB.y - R + 20, C.magenta, '700 15px ui-monospace, monospace');
      A.text(ctx, String(onlyA), SA.x - R * 0.5, SA.y + 5, C.white, '700 16px ui-monospace, monospace', 'center');
      A.text(ctx, String(both), (SA.x + SB.x) / 2, SA.y + 5, C.gold, '700 16px ui-monospace, monospace', 'center');
      A.text(ctx, String(onlyB), SB.x + R * 0.5, SB.y + 5, C.white, '700 16px ui-monospace, monospace', 'center');
      A.text(ctx, String(neither), U.x + U.w - 28, U.y + 20, C.muted, '12px ui-monospace, monospace');
      var ops = ['A ∩ B', 'A ∪ B', '∁U A', 'A ∩ (∁U B)', '∁U(A ∪ B)'];
      var nums = [both, cA + cB - both, total - cA, onlyA, neither];
      A.pill(ctx, '高亮集合：' + ops[op], U.x, 16, C.gold);
      return { phen: 'Venn 图中高亮区域：' + ops[op], num: '高亮区域元素数 = ' + nums[op] + '；|A|=' + cA + '，|B|=' + cB + '，|A∩B|=' + both + '，|U|=' + total };
    }
    if (mode === 'condition') {
      var rel = s.rel || 0;
      var cy = h * 0.55, base = Math.min(w * 0.17, h * 0.28);
      var P = { x: w * 0.5, y: cy, r: base }, Q = { x: w * 0.5, y: cy, r: base };
      if (rel === 0) {
        Q.r = base * 1.55; P.r = base * 0.85;
        var gap0 = Q.r - P.r;
        P.x = Q.x - gap0 * 0.42; P.y = cy - gap0 * 0.22;
      } else if (rel === 1) {
        P.r = base * 1.55; Q.r = base * 0.85;
        var gap1 = P.r - Q.r;
        Q.x = P.x + gap1 * 0.42; Q.y = cy + gap1 * 0.22;
      } else if (rel === 2) {
        P.x = w * 0.5 - base * 0.52; Q.x = w * 0.5 + base * 0.52;
      } else if (rel === 3) {
        P.x = w * 0.5 - base * 1.75; Q.x = w * 0.5 + base * 1.75;
      }
      function paintSet(cl, fill, stroke) {
        ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(cl.x, cl.y, cl.r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke();
      }
      ctx.save();
      if (rel === 0) { paintSet(Q, 'rgba(232,121,249,0.12)', C.magenta); paintSet(P, 'rgba(79,220,247,0.16)', C.cyan); }
      else if (rel === 1) { paintSet(P, 'rgba(79,220,247,0.14)', C.cyan); paintSet(Q, 'rgba(232,121,249,0.16)', C.magenta); }
      else { paintSet(P, 'rgba(79,220,247,0.14)', C.cyan); paintSet(Q, 'rgba(232,121,249,0.12)', C.magenta); }
      ctx.restore();
      A.text(ctx, 'P', P.x - P.r * 0.55, P.y - P.r * 0.45, C.cyan, '700 16px ui-monospace, monospace');
      A.text(ctx, 'Q', Q.x + Q.r * 0.35, Q.y - Q.r * 0.45, C.magenta, '700 16px ui-monospace, monospace');
      var pq = rel === 0, qp = rel === 1, names = ['P ⊂ Q（p ⇒ q）', 'Q ⊂ P（q ⇒ p）', 'P、Q 相交（互不充分）', 'P、Q 相离（互不充分）'];
      A.pill(ctx, names[rel], w / 2 - 96, 16, rel === 0 ? C.mint : rel === 1 ? C.gold : C.coral);
      return { phen: names[rel], num: 'p⇒q：' + (pq ? '真' : '假') + '；q⇒p：' + (qp ? '真' : '假') + '；p 是 q 的' + (pq && qp ? '充要' : pq ? '充分不必要' : qp ? '必要不充分' : '既不充分也不必要') + '条件' };
    }
    if (mode === 'numberline') {
      var f = task.f, xmin = task.xmin || -4, xmax = task.xmax || 4, sense = s.sense || 1, probe = s.probe != null ? s.probe : 0;
      var yBase = h * 0.62, xL = 42, xR = w - 30, yTop = 50, yBot = yBase - 36;
      var vals = [], lo = Infinity, hi = -Infinity;
      for (var i = 0; i <= 200; i++) { var x = xmin + (xmax - xmin) * i / 200, y = f(x, s); vals.push(y); if (isFinite(y)) { lo = Math.min(lo, y); hi = Math.max(hi, y); } }
      if (!isFinite(lo)) { lo = -1; hi = 1; } if (hi - lo < 1e-6) { lo -= 1; hi += 1; }
      var mp = A.mapBox(xL, yTop, xR - xL, yBot - yTop, xmin, xmax, lo, hi);
      A.drawAxes(ctx, mp, { labels: false }); A.plotFn(ctx, mp, f, s, C.cyan, 2.2);
      ctx.save(); ctx.strokeStyle = 'rgba(240,247,249,0.65)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(xL - 10, yBase); ctx.lineTo(xR + 8, yBase); ctx.stroke();
      for (var xv = Math.ceil(xmin); xv <= xmax; xv++) { ctx.beginPath(); ctx.moveTo(mp.X(xv), yBase - 5); ctx.lineTo(mp.X(xv), yBase + 5); ctx.stroke(); A.text(ctx, String(xv), mp.X(xv) - 4, yBase + 22, C.muted, '11px ui-monospace, monospace'); }
      ctx.strokeStyle = C.gold; ctx.lineWidth = 7; ctx.lineCap = 'round';
      var inSeg = false;
      for (var k = 0; k <= 400; k++) {
        var xa = xmin + (xmax - xmin) * k / 400, ok = sense * f(xa, s) >= -1e-9;
        if (ok && !inSeg) { ctx.beginPath(); ctx.moveTo(mp.X(xa), yBase); inSeg = true; }
        if (ok) ctx.lineTo(mp.X(xa), yBase);
        if (!ok && inSeg) { ctx.stroke(); inSeg = false; }
      }
      if (inSeg) ctx.stroke();
      ctx.restore();
      var pv = f(probe, s);
      A.dot(ctx, mp.X(probe), yBase, 5, okColor(sense * pv >= 0), String(probe));
      A.text(ctx, 'f(' + fmt(probe, 2) + ') = ' + fmt(pv, 3), mp.X(probe), yBase + 40, C.gold, '600 12px ui-monospace, monospace', 'center');
      A.pill(ctx, '解集：' + (sense > 0 ? 'f(x) ≥ 0' : 'f(x) ≤ 0') + ' 的 x 区间', 42, 12, C.gold);
      // 文字解集
      var segs = [], inS = false, st = 0;
      for (var kk = 0; kk <= 400; kk++) {
        var xx = xmin + (xmax - xmin) * kk / 400, okk = sense * f(xx, s) >= 0;
        if (okk && !inS) { st = xx; inS = true; } if (!okk && inS) { segs.push([st, xx]); inS = false; }
      }
      if (inS) segs.push([st, xmax]);
      var segTxt = segs.map(function (sg) { return '[' + fmt(sg[0], 2) + ', ' + fmt(sg[1], 2) + ']'; }).join(' ∪ ');
      return { phen: '数轴上金色区间满足 ' + (sense > 0 ? 'f(x)≥0' : 'f(x)≤0') + '，上方是函数图像', num: '解集 ≈ ' + (segTxt || '∅') + '；探针 f(' + fmt(probe, 2) + ')=' + fmt(pv, 3) };
    }
    // quantifier
    var pred = task.pred, x0 = task.xmin || -3, x1 = task.xmax || 3, claim = s.claim || 0;
    var n = 41, truths = [], falseN = 0, trueN = 0, firstW = null, firstC = null;
    for (var q = 0; q < n; q++) {
      var xq = x0 + (x1 - x0) * q / (n - 1), tv = !!pred(xq, s); truths.push(tv);
      if (tv) { trueN++; if (firstW === null) firstW = xq; } else { falseN++; if (firstC === null) firstC = xq; }
    }
    var yLine = h * 0.57, xa = 48, xb = w - 36;
    A.line(ctx, xa - 8, yLine, xb + 8, yLine, 'rgba(240,247,249,0.7)', 2);
    truths.forEach(function (tv, i) {
      var xp = xa + (xb - xa) * i / (n - 1);
      A.circle(ctx, xp, yLine, 4.2, tv ? C.mint : C.coral, tv ? C.mint : C.coral, 1);
    });
    A.text(ctx, String(x0), xa, yLine + 24, C.muted, '11px ui-monospace, monospace'); A.text(ctx, String(x1), xb - 8, yLine + 24, C.muted, '11px ui-monospace, monospace');
    A.pill(ctx, claim === 0 ? '命题：∀x ∈ 定义域，P(x)' : '命题：∃x ∈ 定义域，P(x)', 42, 14, C.gold);
    var truth = claim === 0 ? falseN === 0 : trueN > 0;
    A.pill(ctx, truth ? '命题为真' : '命题为假', 42, 48, truth ? C.mint : C.coral);
    var detail = claim === 0
      ? (falseN === 0 ? '所有采样点都使 P(x) 成立，未找到反例。' : '存在反例：x = ' + fmt(firstC, 2) + ' 时 P(x) 不成立。')
      : (trueN === 0 ? '采样范围内没有找到成立的点。' : '找到例子：x = ' + fmt(firstW, 2) + ' 时 P(x) 成立。');
    A.text(ctx, detail, 44, yLine + 56, truth ? C.mint : C.coral, '12px ui-sans-serif, system-ui, sans-serif');
    return { phen: '逐点检验：绿点成立、红点不成立；' + (claim === 0 ? '全称命题看有没有反例' : '存在命题看有没有实例'), num: '成立点 ' + trueN + ' / ' + n + '；' + detail };
  }

  // ===== 单位圆与三角函数 =====
  function drawTrig(ctx, env, task, s) {
    var w = env.w, h = env.h, deg = s.deg != null ? s.deg : 45, Aa = s.A != null ? s.A : 1, om = s.om != null ? s.om : 1, ph = (s.phi || 0) * Math.PI / 180;
    var theta = deg * Math.PI / 180, phase = om * theta + ph;
    var compact = env.compact, leftW = compact ? w * 0.44 : Math.min(w * 0.42, h - 50);
    var cx = leftW / 2 + 4, cy = h / 2 + 2, R = Math.min(leftW * 0.34, h * 0.34);
    // 单位圆
    A.circle(ctx, cx, cy, R, 'rgba(200,225,235,0.6)', null, 1.6);
    A.line(ctx, cx - R - 12, cy, cx + R + 12, cy, 'rgba(200,225,235,0.4)', 1); A.line(ctx, cx, cy - R - 12, cx, cy + R + 12, 'rgba(200,225,235,0.4)', 1);
    var px = cx + R * Math.cos(phase), py = cy - R * Math.sin(phase);
    // 旋转角弧
    angleArc(ctx, cx, cy, R * 0.28, 0, -phase, C.gold);
    var sinV = Math.sin(phase), cosV = Math.cos(phase);
    A.line(ctx, px, py, px, cy, C.coral, 2.2); A.line(ctx, cx, py, px, py, C.mint, 2.2);
    A.line(ctx, cx, cy, px, py, C.cyan, 2.2); A.dot(ctx, px, py, 4.5, C.gold);
    A.text(ctx, 'sin', (cx + px) / 2 + 5, (py + cy) / 2, C.coral, '11px ui-monospace, monospace');
    A.text(ctx, 'cos', (cx + px) / 2, py - 7, C.mint, '11px ui-monospace, monospace', 'center');
    A.text(ctx, 'P', px + 7, py - 7, C.gold, '700 12px ui-monospace, monospace');
    A.pill(ctx, 'θ=' + fmt(deg, 0) + '°  phase=' + fmt((phase * 180 / Math.PI) % 360, 0) + '°', 8, 8, C.gold, null, '600 11px ui-monospace, monospace');
    // 曲线
    var gx = leftW + 6, gw = w - gx - 22, gy = 46, gh = h - 84;
    var xmax = Math.PI * 2, ymax = Math.max(1.6, Aa * 1.35);
    var m = A.mapBox(gx, gy, gw, gh, 0, xmax, -ymax, ymax);
    A.drawAxes(ctx, m, { labels: false });
    ctx.save(); ctx.strokeStyle = 'rgba(155,178,189,0.55)'; ctx.lineWidth = 1.3; ctx.setLineDash([5, 4]); ctx.beginPath();
    for (var i = 0; i <= 120; i++) { var xv = xmax * i / 120, yy = Math.sin(xv); if (i === 0) ctx.moveTo(m.X(xv), m.Y(yy)); else ctx.lineTo(m.X(xv), m.Y(yy)); } ctx.stroke(); ctx.restore();
    // 主曲线 y=A sin(ωx+φ)
    ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 2.3; ctx.beginPath();
    for (var j = 0; j <= 220; j++) { var xx = xmax * j / 220, yv = Aa * Math.sin(om * xx + ph); var sx = m.X(xx), sy = m.Y(yv); if (j === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy); }
    ctx.stroke(); ctx.restore();
    // 振幅虚线
    A.line(ctx, m.x, m.Y(Aa), m.x + m.w, m.Y(Aa), 'rgba(255,209,102,0.45)', 1.1, [5, 4]);
    A.line(ctx, m.x, m.Y(-Aa), m.x + m.w, m.Y(-Aa), 'rgba(255,209,102,0.45)', 1.1, [5, 4]);
    A.line(ctx, m.x, m.Y(Aa), m.x + 6, m.Y(Aa), C.gold, 1.2); A.text(ctx, 'A=' + fmt(Aa, 2), m.x + 8, m.Y(Aa) - 5, C.gold, '11px ui-monospace, monospace');
    var ticks = [[0, '0'], [Math.PI / 2, 'π/2'], [Math.PI, 'π'], [Math.PI * 1.5, '3π/2'], [Math.PI * 2, '2π']];
    ticks.forEach(function (tk) { A.line(ctx, m.X(tk[0]), m.y + m.h, m.X(tk[0]), m.y + m.h + 5, C.muted, 1); A.text(ctx, tk[1], m.X(tk[0]), m.y + m.h + 18, C.muted, '10px ui-monospace, monospace', 'center'); });
    // 当前 x 与标记
    var xcur = ((deg % 360 + 360) % 360) * Math.PI / 180, ycur = Aa * Math.sin(om * xcur + ph);
    A.line(ctx, m.X(xcur), m.y, m.X(xcur), m.y + m.h, 'rgba(255,209,102,0.55)', 1.2, [4, 4]);
    A.dot(ctx, m.X(xcur), m.Y(ycur), 5, C.gold);
    A.text(ctx, 'y=' + fmt(ycur, 3), clamp(m.X(xcur) + 8, gx, w - 90), clamp(m.Y(ycur) - 12, gy, h - 24), C.gold, '600 11px ui-monospace, monospace');
    A.text(ctx, 'y = A·sin(ωx + φ)', gx + 8, gy + 14, C.cyan, '12px ui-monospace, monospace');
    var T = 2 * Math.PI / om;
    return { phen: '单位圆上的旋转点投影出正弦线/余弦线；右侧曲线随 θ 同步描点', num: 'θ=' + fmt(deg, 0) + '°，sin=' + fmt(sinV, 3) + '，cos=' + fmt(cosV, 3) + '；A=' + fmt(Aa, 2) + '，ω=' + fmt(om, 2) + '，φ=' + fmt(s.phi || 0, 0) + '°，T=' + fmt(T, 2) };
  }

  // ===== 三角形（正弦 / 余弦定理） =====
  function drawTriangle(ctx, env, task, s) {
    var w = env.w, h = env.h, sas = task.mode === 'sas';
    var A0, B0, C0, a, b, c, angA, angB, angC;
    if (sas) {
      b = s.b != null ? s.b : 4; c = s.c != null ? s.c : 5; angA = (s.A != null ? s.A : 60) * Math.PI / 180;
      a = Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(angA)); angB = Math.acos(clamp((a * a + c * c - b * b) / (2 * a * c), -1, 1)); angC = Math.PI - angA - angB;
      A0 = [0, 0]; B0 = [c, 0]; C0 = [b * Math.cos(angA), b * Math.sin(angA)];
    } else {
      var Ad = s.A != null ? s.A : 60, Bd = Math.min(s.B != null ? s.B : 50, 178 - Ad); if (Bd < 2) Bd = 2;
      var Cd = 180 - Ad - Bd; angA = Ad * Math.PI / 180; angB = Bd * Math.PI / 180; angC = Cd * Math.PI / 180;
      var R0 = 1; a = 2 * R0 * Math.sin(angA); b = 2 * R0 * Math.sin(angB); c = 2 * R0 * Math.sin(angC);
      A0 = [0, 0]; B0 = [c, 0]; C0 = [b * Math.cos(angA), b * Math.sin(angA)];
    }
    var minX = Math.min(A0[0], B0[0], C0[0]), maxX = Math.max(A0[0], B0[0], C0[0]), minY = Math.min(0, C0[1]), maxY = Math.max(0, C0[1]);
    var m = fitBox(env, -0.25, maxX + 0.25, minY - 0.15, maxY + 0.35, 44);
    function pt(p) { return [m.X(p[0]), m.Y(p[1])]; }
    var pA = pt(A0), pB = pt(B0), pC = pt(C0);
    // 填充
    ctx.save(); ctx.beginPath(); ctx.moveTo(pA[0], pA[1]); ctx.lineTo(pB[0], pB[1]); ctx.lineTo(pC[0], pC[1]); ctx.closePath(); ctx.fillStyle = 'rgba(79,220,247,0.12)'; ctx.fill(); ctx.restore();
    // 高线与外接圆
    if (s.circ && s.circ > 0.5) {
      var perpX = C0[0];
      var ox = maxX / 2, oy = (C0[0] * C0[0] + C0[1] * C0[1] - c * C0[0]) / (2 * C0[1]);
      if (isFinite(oy) && isFinite(ox)) {
        var rad = Math.sqrt(ox * ox + oy * oy);
        ctx.save(); ctx.strokeStyle = 'rgba(232,121,249,0.7)'; ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.arc(m.X(ox), m.Y(oy), rad * (m.X(1) - m.X(0)), 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      }
    }
    if (task.altitude !== false) {
      var hx = C0[0]; A.line(ctx, pC[0], pC[1], m.X(hx), m.Y(0), 'rgba(255,209,102,0.7)', 1.5, [5, 4]);
      A.text(ctx, 'h', m.X(hx) + 6, (pC[1] + m.Y(0)) / 2, C.gold, '11px ui-monospace, monospace');
    }
    // 边
    ctx.save(); ctx.strokeStyle = C.white; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(pA[0], pA[1]); ctx.lineTo(pB[0], pB[1]); ctx.lineTo(pC[0], pC[1]); ctx.closePath(); ctx.stroke(); ctx.restore();
    // 顶点
    A.dot(ctx, pA[0], pA[1], 4.5, C.cyan); A.dot(ctx, pB[0], pB[1], 4.5, C.cyan); A.dot(ctx, pC[0], pC[1], 4.5, C.gold);
    A.text(ctx, 'A', pA[0] - 16, pA[1] + 15, C.white, '700 13px ui-monospace, monospace');
    A.text(ctx, 'B', pB[0] + 7, pB[1] + 15, C.white, '700 13px ui-monospace, monospace');
    A.text(ctx, 'C', pC[0] - 4, pC[1] - 10, C.gold, '700 13px ui-monospace, monospace');
    // 边标注
    A.text(ctx, 'c=' + fmt(c, 2), (pA[0] + pB[0]) / 2, pA[1] + 19, C.muted, '11px ui-monospace, monospace', 'center');
    A.text(ctx, 'b=' + fmt(b, 2), (pA[0] + pC[0]) / 2 - 8, (pA[1] + pC[1]) / 2, C.muted, '11px ui-monospace, monospace', 'right');
    A.text(ctx, 'a=' + fmt(a, 2), (pB[0] + pC[0]) / 2 + 8, (pB[1] + pC[1]) / 2, C.muted, '11px ui-monospace, monospace');
    // 角弧与度数
    angleArc(ctx, pA[0], pA[1], 24, 0, -angA, C.gold);
    A.text(ctx, fmt(angA * 180 / Math.PI, 1) + '°', pA[0] + 30, pA[1] - 10, C.gold, '600 11px ui-monospace, monospace');
    angleArc(ctx, pB[0], pB[1], 24, Math.PI - angB, Math.PI, C.gold);
    A.text(ctx, fmt(angB * 180 / Math.PI, 1) + '°', pB[0] - 38, pB[1] - 10, C.gold, '600 11px ui-monospace, monospace');
    angleArc(ctx, pC[0], pC[1], 20, Math.PI + Math.atan2(pA[1] - pC[1], pA[0] - pC[0]), Math.atan2(pB[1] - pC[1], pB[0] - pC[0]), C.gold);
    A.text(ctx, fmt(angC * 180 / Math.PI, 1) + '°', pC[0] - 14, pC[1] + 28, C.gold, '600 11px ui-monospace, monospace');
    var area = 0.5 * b * c * Math.sin(angA);
    return { phen: '拖动角或边长：三角形形状与三个角同步改变，高线把斜三角形拆成直角三角形', num: 'a=' + fmt(a, 3) + '，b=' + fmt(b, 3) + '，c=' + fmt(c, 3) + '；A=' + fmt(angA * 180 / Math.PI, 1) + '°，B=' + fmt(angB * 180 / Math.PI, 1) + '°，C=' + fmt(angC * 180 / Math.PI, 1) + '°；面积≈' + fmt(area, 3) };
  }

  // ===== 平面向量 =====
  function drawVector(ctx, env, task, s) {
    var w = env.w, h = env.h, ux = s.ux != null ? s.ux : 3, uy = s.uy != null ? s.uy : 1, vx = s.vx != null ? s.vx : 1, vy = s.vy != null ? s.vy : 3;
    var op = s.op || 0, wx = s.wx != null ? s.wx : 2, wy = s.wy != null ? s.wy : -1;
    var m = fitBox(env, -6, 6, -5, 5, 38);
    A.drawAxes(ctx, m, { gx: 1, gy: 1, labels: false });
    for (var i = -5; i <= 5; i++) { A.text(ctx, String(i), m.X(i), m.Y(0) + 15, 'rgba(155,178,189,0.65)', '10px ui-monospace, monospace', 'center'); }
    function vec(x1, y1, x2, y2, col, lw, dash) { A.arrow(ctx, m.X(x1), m.Y(y1), m.X(x2), m.Y(y2), col, lw || 2.3, dash); }
    vec(0, 0, ux, uy, C.cyan, 2.6); vec(0, 0, vx, vy, C.magenta, 2.6);
    A.text(ctx, 'u', m.X(ux) + 8, m.Y(uy) - 8, C.cyan, '700 13px ui-monospace, monospace');
    A.text(ctx, 'v', m.X(vx) + 8, m.Y(vy) - 8, C.magenta, '700 13px ui-monospace, monospace');
    var extra = '';
    var dot = ux * vx + uy * vy, nu = Math.hypot(ux, uy), nv = Math.hypot(vx, vy), ang = Math.acos(clamp(dot / (nu * nv || 1e-9), -1, 1));
    if (op === 0) {
      // 平行四边形
      A.line(ctx, m.X(ux), m.Y(uy), m.X(ux + vx), m.Y(uy + vy), 'rgba(255,209,102,0.55)', 1.5, [5, 4]);
      A.line(ctx, m.X(vx), m.Y(vy), m.X(ux + vx), m.Y(uy + vy), 'rgba(255,209,102,0.55)', 1.5, [5, 4]);
      vec(0, 0, ux + vx, uy + vy, C.gold, 2.8); A.text(ctx, 'u+v', m.X(ux + vx) + 8, m.Y(uy + vy) - 8, C.gold, '700 12px ui-monospace, monospace');
      vec(ux, uy, vx, vy, C.coral, 2.2, [5, 3]); A.text(ctx, 'u→v (v−u)', m.X(vx) + 8, m.Y(vy) + 16, C.coral, '11px ui-monospace, monospace');
      extra = 'u+v=(' + fmt(ux + vx, 2) + ', ' + fmt(uy + vy, 2) + ')，v−u=(' + fmt(vx - ux, 2) + ', ' + fmt(vy - uy, 2) + ')';
    } else if (op === 1) {
      var pu = (dot / (nu * nu || 1e-9)), projx = pu * ux, projy = pu * uy, projLen = Math.abs(dot) / (nu || 1e-9);
      vec(0, 0, projx, projy, C.gold, 5);
      A.line(ctx, m.X(projx), m.Y(projy), m.X(vx), m.Y(vy), 'rgba(255,122,92,0.75)', 1.5, [4, 4]);
      if (dot < 0) A.text(ctx, '投影在 u 的反向延长线上', m.X(projx) - 10, m.Y(projy) + 26, C.coral, '11px ui-monospace, monospace', 'right');
      angleArc(ctx, m.X(0), m.Y(0), 30, -Math.atan2(uy, ux), -Math.atan2(vy, vx), C.mint);
      extra = 'u·v=' + fmt(dot, 3) + '，|u|=' + fmt(nu, 3) + '，|v|=' + fmt(nv, 3) + '，夹角=' + fmt(ang * 180 / Math.PI, 2) + '°，投影长=' + fmt(projLen, 3) + '，投影向量=(' + fmt(projx, 2) + ', ' + fmt(projy, 2) + ')';
    } else {
      var det = ux * vy - uy * vx, alpha = NaN, beta = NaN;
      if (Math.abs(det) > 1e-6) { alpha = (wx * vy - wy * vx) / det; beta = (ux * wy - uy * wx) / det; }
      // 基底网格
      for (var a = -2; a <= 3; a++) for (var b = -2; b <= 3; b++) {
        var gx0 = a * ux + b * vx, gy0 = a * uy + b * vy;
        if (Math.abs(gx0) <= 6 && Math.abs(gy0) <= 5) A.circle(ctx, m.X(gx0), m.Y(gy0), 1.8, null, 'rgba(240,247,249,0.25)', 1);
      }
      vec(0, 0, wx, wy, C.gold, 2.6); A.text(ctx, 'w', m.X(wx) + 8, m.Y(wy) - 8, C.gold, '700 13px ui-monospace, monospace');
      if (isFinite(alpha)) {
        vec(0, 0, alpha * ux, alpha * uy, 'rgba(79,220,247,0.8)', 1.8, [4, 3]);
        A.line(ctx, m.X(alpha * ux), m.Y(alpha * uy), m.X(wx), m.Y(wy), 'rgba(232,121,249,0.7)', 1.5, [4, 4]);
        extra = 'w = ' + fmt(alpha, 3) + '·u + ' + fmt(beta, 3) + '·v；α=' + fmt(alpha, 3) + '，β=' + fmt(beta, 3);
      } else { A.pill(ctx, 'u、v 共线，不能作为基底', w / 2 - 100, 14, C.coral); extra = 'det = ' + fmt(det, 3) + '，u 与 v 共线，w 无法唯一分解'; }
    }
    return { phen: '平行四边形网格中观察向量合成、投影或基底分解', num: extra };
  }

  // ===== 复数 =====
  function drawComplex(ctx, env, task, s) {
    var w = env.w, h = env.h, a = s.a != null ? s.a : 2, b = s.b != null ? s.b : 1, c = s.c != null ? s.c : 1, d = s.d != null ? s.d : 1.5, op = s.op || 0;
    var power = task.mode === 'power';
    var N = power ? clamp(Math.round(s.n != null ? s.n : 2), 1, 5) : 0;
    var lim = 5, seq = [], prod = { re: a, im: b };
    if (power) {
      var maxAbs = Math.max(Math.abs(a), Math.abs(b), Math.abs(c), Math.abs(d), 1);
      for (var k = 1; k <= N; k++) {
        var nr = prod.re * c - prod.im * d, ni = prod.re * d + prod.im * c;
        prod = { re: nr, im: ni }; seq.push(prod);
        maxAbs = Math.max(maxAbs, Math.abs(nr), Math.abs(ni));
      }
      lim = Math.max(2.5, Math.ceil(maxAbs * 1.12));
    }
    var m = fitBox(env, -lim, lim, -lim, lim, 40);
    A.drawAxes(ctx, m, { gx: 1, gy: 1, labels: true });
    if (lim <= 6) A.circle(ctx, m.X(0), m.Y(0), m.X(1) - m.X(0), 'rgba(155,178,189,0.45)', null, 1.2);
    A.text(ctx, 'Re', m.X(lim) - 8, m.Y(0) - 8, C.muted, '11px ui-monospace, monospace'); A.text(ctx, 'Im', m.X(0) + 8, m.Y(lim) + 14, C.muted, '11px ui-monospace, monospace');
    function vec(x1, y1, x2, y2, col, lw, dash) { A.arrow(ctx, m.X(x1), m.Y(y1), m.X(x2), m.Y(y2), col, lw || 2.5, dash); }
    vec(0, 0, a, b, C.cyan, 2.7); A.dot(ctx, m.X(a), m.Y(b), 4, C.cyan); A.text(ctx, 'z', m.X(a) + 8, m.Y(b) - 8, C.cyan, '700 13px ui-monospace, monospace');
    vec(0, 0, c, d, C.magenta, 2.2); A.text(ctx, 'w', m.X(c) + 8, m.Y(d) - 8, C.magenta, '700 13px ui-monospace, monospace');
    var r1 = Math.hypot(a, b), r2 = Math.hypot(c, d), th1 = Math.atan2(b, a), extra = '';
    if (op === 0) {
      A.dot(ctx, m.X(a), m.Y(-b), 4.5, C.gold); A.text(ctx, 'z̄', m.X(a) + 8, m.Y(-b) + 14, C.gold, '12px ui-monospace, monospace');
      A.line(ctx, m.X(a), m.Y(b), m.X(a), m.Y(-b), 'rgba(255,209,102,0.55)', 1.3, [4, 4]);
      extra = '|z|=' + fmt(r1, 3) + '，arg z=' + fmt(th1 * 180 / Math.PI, 1) + '°；z̄=' + fmt(a, 2) + (b >= 0 ? '−' : '+') + fmt(Math.abs(b), 2) + 'i';
    } else if (op === 1) {
      vec(0, 0, a + c, b + d, C.gold, 2.7); A.dot(ctx, m.X(a + c), m.Y(b + d), 4, C.gold);
      A.line(ctx, m.X(a), m.Y(b), m.X(a + c), m.Y(b + d), 'rgba(255,209,102,0.5)', 1.3, [5, 4]);
      A.line(ctx, m.X(c), m.Y(d), m.X(a + c), m.Y(b + d), 'rgba(255,209,102,0.5)', 1.3, [5, 4]);
      A.text(ctx, 'z+w', m.X(a + c) + 8, m.Y(b + d) - 8, C.gold, '700 12px ui-monospace, monospace');
      extra = 'z+w = (' + fmt(a + c, 2) + ') + (' + fmt(b + d, 2) + ')i，对应向量加法';
    } else if (power) {
      var SUP = ['', '', '²', '³', '⁴', '⁵'], aw = Math.atan2(d, c);
      for (var q = 0; q < seq.length; q++) {
        var P = seq[q], last = q === seq.length - 1;
        var col = last ? C.gold : 'rgba(255,209,102,0.62)';
        var prev = q === 0 ? { re: a, im: b } : seq[q - 1];
        A.line(ctx, m.X(prev.re), m.Y(prev.im), m.X(P.re), m.Y(P.im), 'rgba(255,209,102,0.5)', 1.4, [5, 4]);
        vec(0, 0, P.re, P.im, col, last ? 2.8 : 1.8);
        A.dot(ctx, m.X(P.re), m.Y(P.im), last ? 5 : 3.2, col);
        A.text(ctx, 'z·w' + SUP[q + 1], clamp(m.X(P.re) + 8, 8, w - 76), clamp(m.Y(P.im) - 8, 20, h - 12), col, (last ? '700 12px ' : '11px ') + 'ui-monospace, monospace');
      }
      var lastP = seq[seq.length - 1];
      extra = 'w=' + fmt(c, 2) + (d >= 0 ? '+' : '−') + fmt(Math.abs(d), 2) + 'i；|w|=' + fmt(r2, 3) + '，arg w=' + fmt(aw * 180 / Math.PI, 1) + '°；连乘 ' + N + ' 次：模 |w|^' + N + '=' + fmt(Math.pow(r2, N), 3) + '，辐角 ' + fmt(aw * N * 180 / Math.PI, 1) + '°；z·w^' + N + '=' + fmt(lastP.re, 3) + (lastP.im >= 0 ? '+' : '−') + fmt(Math.abs(lastP.im), 3) + 'i';
    } else {
      var pr = a * c - b * d, pi = a * d + b * c, rp = Math.hypot(pr, pi), thp = Math.atan2(pi, pr);
      vec(0, 0, pr, pi, C.gold, 2.7); A.dot(ctx, m.X(pr), m.Y(pi), 4.5, C.gold);
      A.text(ctx, 'z·w', m.X(pr) + 8, m.Y(pi) - 8, C.gold, '700 12px ui-monospace, monospace');
      A.text(ctx, '模相乘、角相加：' + fmt(r1, 2) + '×' + fmt(r2, 2) + '=' + fmt(rp, 2), w / 2, 18, C.gold, '12px ui-monospace, monospace', 'center');
      extra = 'z·w = ' + fmt(pr, 3) + (pi >= 0 ? '+' : '−') + fmt(Math.abs(pi), 3) + 'i；|z·w|=' + fmt(rp, 3) + '，arg=' + fmt(thp * 180 / Math.PI, 1) + '°=' + fmt(th1 * 180 / Math.PI, 1) + '°+' + fmt(Math.atan2(d, c) * 180 / Math.PI, 1) + '°';
    }
    return { phen: power ? '复数连乘就是复平面上的连续伸缩旋转：每乘一次 w，模乘 |w|、辐角加 arg w' : '复平面上的点与向量一一对应；模是到原点距离，辐角是旋转角', num: 'z=' + fmt(a, 2) + (b >= 0 ? '+' : '−') + fmt(Math.abs(b), 2) + 'i；' + extra };
  }

  // ===== 直线与圆 =====
  function drawCircleLine(ctx, env, task, s) {
    var w = env.w, h = env.h, r = s.r != null ? s.r : 3, k = s.k != null ? s.k : 0.75, b = s.b != null ? s.b : 2.5, vert = !!s.vert;
    var lim = 6, m = fitBox(env, -lim, lim, -lim, lim, 34);
    A.drawAxes(ctx, m, { gx: 1, gy: 1 });
    A.circle(ctx, m.X(0), m.Y(0), r * (m.X(1) - m.X(0)), C.cyan, 'rgba(79,220,247,0.06)', 2.4);
    A.dot(ctx, m.X(0), m.Y(0), 3.5, C.cyan);
    var d, rootTxt, x1, y1, x2, y2, hasTwo = false, hasOne = false;
    if (vert) {
      d = Math.abs(b);
      A.line(ctx, m.X(b), m.y, m.X(b), m.y + m.h, C.gold, 2.2);
      var rr = r * r - b * b;
      if (rr > 1e-6) { hasTwo = true; x1 = b; x2 = b; y1 = Math.sqrt(rr); y2 = -Math.sqrt(rr); }
      else if (Math.abs(rr) <= 1e-6) { hasOne = true; x1 = b; y1 = 0; }
    } else {
      d = Math.abs(b) / Math.sqrt(k * k + 1);
      A.line(ctx, m.X(-lim), m.Y(-lim * k + b), m.X(lim), m.Y(lim * k + b), C.gold, 2.2);
      var Aq = 1 + k * k, Bq = 2 * k * b, Cq = b * b - r * r, D = Bq * Bq - 4 * Aq * Cq;
      if (D > 1e-6) { hasTwo = true; var sq = Math.sqrt(D); x1 = (-Bq - sq) / (2 * Aq); x2 = (-Bq + sq) / (2 * Aq); y1 = k * x1 + b; y2 = k * x2 + b; }
      else if (Math.abs(D) <= 1e-6) { hasOne = true; x1 = -Bq / (2 * Aq); y1 = k * x1 + b; }
    }
    // 垂足与 d
    var fx = vert ? b : -k * b / (k * k + 1), fy = vert ? 0 : b / (k * k + 1);
    A.line(ctx, m.X(0), m.Y(0), m.X(fx), m.Y(fy), C.coral, 1.8, [5, 4]); A.dot(ctx, m.X(fx), m.Y(fy), 3, C.coral);
    A.text(ctx, 'd=' + fmt(d, 3), (m.X(0) + m.X(fx)) / 2 + 6, (m.Y(0) + m.Y(fy)) / 2 - 6, C.coral, '600 11px ui-monospace, monospace');
    if (hasTwo || hasOne) {
      if (hasTwo) { A.line(ctx, m.X(x1), m.Y(y1), m.X(x2), m.Y(y2), 'rgba(255,209,102,0.85)', 5); A.dot(ctx, m.X(x1), m.Y(y1), 4.5, C.gold); A.dot(ctx, m.X(x2), m.Y(y2), 4.5, C.gold); }
      else A.dot(ctx, m.X(x1), m.Y(y1), 5.5, C.gold);
    } else A.pill(ctx, '没有公共点（相离）', 12, 12, C.coral);
    var rel = hasTwo ? Math.abs(d - r) < 1e-6 ? '相切' : '相交' : hasOne ? '相切' : '相离';
    var chord = hasTwo ? Math.hypot(x2 - x1, y2 - y1) : 0;
    var deltaTxt = vert ? ('Δ = 4(r²−b²) = ' + fmt(4 * (r * r - b * b), 2)) : ('Δ = ' + fmt(4 * (r * r * (1 + k * k) - b * b), 2));
    return { phen: '圆 x²+y²=' + fmt(r * r, 2) + ' 与直线' + (vert ? ' x=' + fmt(b, 2) : ' y=' + fmt(k, 2) + 'x+' + fmt(b, 2)) + '：' + rel + (hasTwo ? '，弦长 ' + fmt(chord, 3) : ''), num: 'd=' + fmt(d, 3) + '，r=' + fmt(r, 3) + '；' + deltaTxt + (hasTwo ? '；弦长=' + fmt(chord, 3) : '') + (hasOne ? '；切点(' + fmt(x1, 2) + ', ' + fmt(y1, 2) + ')' : '') };
  }

  function drawCircleCircle(ctx, env, task, s) {
    var w = env.w, h = env.h, R = s.R != null ? s.R : 3, r = s.r != null ? s.r : 1.5, d = s.d != null ? s.d : 3;
    var lim = Math.max(R + d / 2, r + d / 2) + 1, m = fitBox(env, -lim, lim, -lim * (h / w), lim * (h / w), 40);
    var c1x = -d / 2, c2x = d / 2;
    A.drawAxes(ctx, m, { gx: 1, gy: 1, labels: false });
    A.circle(ctx, m.X(c1x), m.Y(0), R * (m.X(1) - m.X(0)), C.cyan, 'rgba(79,220,247,0.05)', 2.4);
    A.circle(ctx, m.X(c2x), m.Y(0), r * (m.X(1) - m.X(0)), C.magenta, 'rgba(232,121,249,0.05)', 2.4);
    A.dot(ctx, m.X(c1x), m.Y(0), 3, C.cyan); A.dot(ctx, m.X(c2x), m.Y(0), 3, C.magenta);
    A.text(ctx, 'O₁', m.X(c1x) - 20, m.Y(0) + 16, C.cyan, '12px ui-monospace, monospace'); A.text(ctx, 'O₂', m.X(c2x) + 6, m.Y(0) + 16, C.magenta, '12px ui-monospace, monospace');
    A.line(ctx, m.X(c1x), m.Y(0), m.X(c2x), m.Y(0), 'rgba(240,247,249,0.55)', 1.2, [4, 4]);
    var rel, chord = 0, mid, qx, qy;
    if (d > R + r + 1e-6) rel = '外离'; else if (Math.abs(d - (R + r)) <= 1e-6) rel = '外切';
    else if (d < Math.abs(R - r) - 1e-6) rel = d < 1e-6 && Math.abs(R - r) < 1e-6 ? '重合' : '内含';
    else if (Math.abs(d - Math.abs(R - r)) <= 1e-6) rel = '内切';
    else {
      rel = '相交';
      var a = (R * R - r * r + d * d) / (2 * d), hh = Math.sqrt(Math.max(0, R * R - a * a)), mx = c1x + a;
      chord = 2 * hh; mid = [mx, 0]; qx = mx; qy = hh;
      A.line(ctx, m.X(mx), m.Y(hh), m.X(mx), m.Y(-hh), C.gold, 5);
      A.line(ctx, m.X(c1x), m.Y(0), m.X(mx), m.Y(hh), 'rgba(79,220,247,0.6)', 1.3, [4, 3]); A.dot(ctx, m.X(mx), m.Y(hh), 4, C.gold); A.dot(ctx, m.X(mx), m.Y(-hh), 4, C.gold);
      A.text(ctx, '公共弦 ' + fmt(chord, 2), m.X(mx) + 10, m.Y(0) - 8, C.gold, '11px ui-monospace, monospace');
    }
    if (rel === '外切' || rel === '内切') {
      var tx = rel === '外切' ? c1x + R : (R >= r ? c1x + R : c2x + r), ty = 0;
      A.dot(ctx, m.X(tx), m.Y(ty), 5, C.gold); A.text(ctx, '切点', m.X(tx) + 8, m.Y(0) - 10, C.gold, '11px ui-monospace, monospace');
    }
    if (rel === '外离' || rel === '相交' || rel === '外切') {
      var tl = Math.sqrt(Math.max(0, d * d - (R - r) * (R - r)));
      A.text(ctx, '外公切线长 ' + fmt(tl, 2), 14, h - 14, C.muted, '11px ui-monospace, monospace');
    }
    A.pill(ctx, '位置关系：' + rel, 12, 12, rel === '相交' ? C.gold : C.cyan);
    return { phen: '两圆半径与圆心距 d 决定位置关系；相交时公共弦垂直于连心线', num: 'R=' + fmt(R, 2) + '，r=' + fmt(r, 2) + '，d=' + fmt(d, 2) + '，R+r=' + fmt(R + r, 2) + '，|R−r|=' + fmt(Math.abs(R - r), 2) + ' → ' + rel + (mid ? '；公共弦长=' + fmt(chord, 3) + '，弦中点(' + fmt(mid[0], 2) + ', 0)' : '') };
  }

  // ===== 圆锥曲线 =====
  function drawConic(ctx, env, task, s) {
    var w = env.w, h = env.h, kind = task.kind || 'ellipse';
    function labelP(ctx, m, x, y, name, col) { A.dot(ctx, m.X(x), m.Y(y), 4.5, col || C.gold); A.text(ctx, name || 'P', m.X(x) + 8, m.Y(y) - 8, col || C.gold, '700 12px ui-monospace, monospace'); }
    if (kind === 'ellipse' && task.mode === 'chord') {
      var a0 = s.a != null ? s.a : 4, e0 = s.e != null ? s.e : 0.6, b0 = a0 * Math.sqrt(1 - e0 * e0), kq = s.k != null ? s.k : 0.5, mq = s.m != null ? s.m : 0.8;
      var lim = 6.2, m = fitBox(env, -lim, lim, -lim * 0.72, lim * 0.72, 36);
      A.drawAxes(ctx, m, { gx: 1, gy: 1 });
      ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.ellipse(m.X(0), m.Y(0), a0 * (m.X(1) - m.X(0)), b0 * (m.Y(0) - m.Y(1)), 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      var Aq = 1 / (a0 * a0) + kq * kq / (b0 * b0), Bq = 2 * kq * mq / (b0 * b0), Cq = mq * mq / (b0 * b0) - 1, D = Bq * Bq - 4 * Aq * Cq;
      A.line(ctx, m.X(-lim), m.Y(-lim * kq + mq), m.X(lim), m.Y(lim * kq + mq), 'rgba(255,209,102,0.7)', 1.8);
      var isTan = Math.abs(D) <= 1e-7;
      var info = 'Δ=' + fmt(isTan ? 0 : D, 3) + ' → ' + (D > 1e-7 ? '相交于两点' : isTan ? '相切（Δ≈0）' : '相离');
      if (D > 1e-7) {
        var sq = Math.sqrt(D), x1 = (-Bq - sq) / (2 * Aq), x2 = (-Bq + sq) / (2 * Aq), y1 = kq * x1 + mq, y2 = kq * x2 + mq;
        var chord = Math.abs(x2 - x1) * Math.sqrt(1 + kq * kq), mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
        A.line(ctx, m.X(x1), m.Y(y1), m.X(x2), m.Y(y2), C.gold, 5); labelP(ctx, m, x1, y1, 'A'); labelP(ctx, m, x2, y2, 'B'); A.dot(ctx, m.X(mx), m.Y(my), 4, C.coral);
        info += '；弦长=' + fmt(chord, 3) + '，中点 M(' + fmt(mx, 3) + ', ' + fmt(my, 3) + ')';
      } else if (isTan) {
        var xt = -Bq / (2 * Aq), yt = kq * xt + mq;
        A.dot(ctx, m.X(xt), m.Y(yt), 5, C.gold); labelP(ctx, m, xt, yt, 'T');
        info += '；切点 T(' + fmt(xt, 3) + ', ' + fmt(yt, 3) + ')，弦长=0';
      }
      return { phen: '直线 y=kx+m 与椭圆联立，判别式决定公共点个数，弦中点随参数移动', num: info };
    }
    if (kind === 'ellipse') {
      var a = s.a != null ? s.a : 4, e = clamp(s.e != null ? s.e : 0.6, 0, 0.95), b = a * Math.sqrt(1 - e * e), c = a * e, th = (s.theta != null ? s.theta : 55) * Math.PI / 180;
      var lim2 = a + 1.2, m2 = fitBox(env, -lim2, lim2, -lim2 * 0.72, lim2 * 0.72, 34);
      A.drawAxes(ctx, m2, { gx: 1, gy: 1, labels: false });
      ctx.save(); ctx.strokeStyle = 'rgba(79,220,247,0.25)'; ctx.lineWidth = 1; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(m2.X(-lim2), m2.Y(-lim2 * 0.72)); ctx.lineTo(m2.X(lim2), m2.Y(lim2 * 0.72)); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 2.3; ctx.beginPath(); ctx.ellipse(m2.X(0), m2.Y(0), a * (m2.X(1) - m2.X(0)), b * (m2.Y(0) - m2.Y(1)), 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      var F1 = [-c, 0], F2 = [c, 0], P = [a * Math.cos(th), b * Math.sin(th)];
      A.dot(ctx, m2.X(F1[0]), m2.Y(0), 4, C.coral); A.dot(ctx, m2.X(F2[0]), m2.Y(0), 4, C.coral);
      A.text(ctx, 'F₁', m2.X(F1[0]) - 8, m2.Y(0) + 18, C.coral, '11px ui-monospace, monospace', 'right'); A.text(ctx, 'F₂', m2.X(F2[0]) + 8, m2.Y(0) + 18, C.coral, '11px ui-monospace, monospace');
      A.line(ctx, m2.X(F1[0]), m2.Y(0), m2.X(P[0]), m2.Y(P[1]), C.gold, 2); A.line(ctx, m2.X(F2[0]), m2.Y(0), m2.X(P[0]), m2.Y(P[1]), C.gold, 2);
      labelP(ctx, m2, P[0], P[1], 'P');
      if (e > 0.08) {
        A.line(ctx, m2.X(a / e), m2.Y(-lim2 * 0.72), m2.X(a / e), m2.Y(lim2 * 0.72), 'rgba(232,121,249,0.6)', 1.3, [5, 4]);
        A.line(ctx, m2.X(-a / e), m2.Y(-lim2 * 0.72), m2.X(-a / e), m2.Y(lim2 * 0.72), 'rgba(232,121,249,0.6)', 1.3, [5, 4]);
        A.text(ctx, '准线 x=±a/e', m2.X(a / e) + 5, m2.Y(lim2 * 0.72) + 18, C.magenta, '10px ui-monospace, monospace');
      }
      var r1 = Math.hypot(P[0] + c, P[1]), r2 = Math.hypot(P[0] - c, P[1]);
      return { phen: '椭圆上动点 P 到两焦点距离之和恒定；离心率 e 越大椭圆越扁', num: 'a=' + fmt(a, 2) + '，b=' + fmt(b, 3) + '，c=' + fmt(c, 3) + '，e=c/a=' + fmt(e, 3) + '；|PF₁|=' + fmt(r1, 3) + '，|PF₂|=' + fmt(r2, 3) + '，和=' + fmt(r1 + r2, 3) + '=2a' };
    }
    if (kind === 'hyperbola') {
      var ah = s.a != null ? s.a : 2, bh = s.b != null ? s.b : 1.6, ch = Math.sqrt(ah * ah + bh * bh), eh = ch / ah, u = s.u != null ? s.u : 0.8;
      var limh = Math.max(ah * 2.8, 5), mh = fitBox(env, -limh, limh, -limh * 0.7, limh * 0.7, 34);
      A.drawAxes(ctx, mh, { gx: 1, gy: 1, labels: false });
      A.line(ctx, mh.X(-limh), mh.Y(-bh / ah * limh), mh.X(limh), mh.Y(bh / ah * limh), 'rgba(232,121,249,0.6)', 1.3, [5, 4]);
      A.line(ctx, mh.X(-limh), mh.Y(bh / ah * limh), mh.X(limh), mh.Y(-bh / ah * limh), 'rgba(232,121,249,0.6)', 1.3, [5, 4]);
      [-1, 1].forEach(function (sg) {
        ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 2.3; ctx.beginPath();
        for (var i = -60; i <= 60; i++) { var uu = i / 60 * 1.7, x = sg * ah * Math.cosh(uu), y = bh * Math.sinh(uu); if (i === -60) ctx.moveTo(mh.X(x), mh.Y(y)); else ctx.lineTo(mh.X(x), mh.Y(y)); }
        ctx.stroke(); ctx.restore();
      });
      A.dot(ctx, mh.X(-ch), mh.Y(0), 4, C.coral); A.dot(ctx, mh.X(ch), mh.Y(0), 4, C.coral);
      A.text(ctx, 'F₁', mh.X(-ch) - 6, mh.Y(0) + 17, C.coral, '11px ui-monospace, monospace', 'right'); A.text(ctx, 'F₂', mh.X(ch) + 6, mh.Y(0) + 17, C.coral, '11px ui-monospace, monospace');
      var Ph = [ah * Math.cosh(u), bh * Math.sinh(u)];
      A.line(ctx, mh.X(-ch), mh.Y(0), mh.X(Ph[0]), mh.Y(Ph[1]), C.gold, 2); A.line(ctx, mh.X(ch), mh.Y(0), mh.X(Ph[0]), mh.Y(Ph[1]), C.gold, 2);
      labelP(ctx, mh, Ph[0], Ph[1]);
      var d1 = Math.hypot(Ph[0] + ch, Ph[1]), d2 = Math.hypot(Ph[0] - ch, Ph[1]);
      return { phen: '双曲线两支关于 y 轴对称，渐近线给曲线提供“骨架”', num: 'a=' + fmt(ah, 2) + '，b=' + fmt(bh, 2) + '，c=' + fmt(ch, 3) + '，e=' + fmt(eh, 3) + '；|PF₁|−|PF₂|=' + fmt(d1 - d2, 3) + '=2a；渐近线 y=±' + fmt(bh / ah, 2) + 'x' };
    }
    // parabola
    var p = s.p != null ? s.p : 1.6, tp = s.theta != null ? s.theta : 1.4, limP = 5.5, mp = fitBox(env, -2.6, limP, -3.6, 3.6, 34);
    A.drawAxes(ctx, mp, { gx: 1, gy: 1, labels: false });
    ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 2.4; ctx.beginPath();
    for (var i2 = -140; i2 <= 140; i2++) { var yy = i2 / 140 * 3.4, xx = yy * yy / (2 * p); if (i2 === -140) ctx.moveTo(mp.X(xx), mp.Y(yy)); else ctx.lineTo(mp.X(xx), mp.Y(yy)); }
    ctx.stroke(); ctx.restore();
    var Fp = [p / 2, 0], Dx = -p / 2, Ppx = p * tp * tp / 2, Ppy = p * tp;
    A.line(ctx, mp.X(Dx), mp.Y(-3.4), mp.X(Dx), mp.Y(3.4), 'rgba(232,121,249,0.75)', 1.5, [5, 4]);
    A.dot(ctx, mp.X(Fp[0]), mp.Y(0), 4, C.coral); A.text(ctx, 'F', mp.X(Fp[0]) + 6, mp.Y(0) + 18, C.coral, '11px ui-monospace, monospace');
    A.text(ctx, '准线 x=−p/2', mp.X(Dx) + 5, mp.Y(-3.4) + 18, C.magenta, '10px ui-monospace, monospace');
    A.line(ctx, mp.X(Ppx), mp.Y(Ppy), mp.X(Fp[0]), mp.Y(0), C.gold, 2.2);
    A.line(ctx, mp.X(Ppx), mp.Y(Ppy), mp.X(Dx), mp.Y(Ppy), C.mint, 2.2, [5, 3]);
    labelP(ctx, mp, Ppx, Ppy);
    var pf = Math.hypot(Ppx - Fp[0], Ppy), pd = Ppx - Dx;
    return { phen: '抛物线上的点到焦点距离等于到准线距离（e=1）', num: 'p=' + fmt(p, 2) + '，F(' + fmt(p / 2, 2) + ',0)，准线 x=' + fmt(-p / 2, 2) + '；PF=' + fmt(pf, 3) + '，P 到准线=' + fmt(pd, 3) };
  }
  function okColor(ok) { return ok ? C.mint : C.coral; }

  function drawAmgm(ctx, env, task, s) {
    var a = s.a != null ? s.a : 2, b = s.b != null ? s.b : 6, w = env.w, h = env.h;
    var R = (a + b) / 2, hh = Math.sqrt(a * b);
    var m = fitBox(env, -0.5, a + b + 0.5, -0.5, R + 0.7, 42);
    // 半圆（直径 a+b 在 x 轴上，左端 0，右端 a+b）
    ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(m.X(R), m.Y(0), R * (m.X(1) - m.X(0)), Math.PI, 0); ctx.stroke(); ctx.restore();
    A.line(ctx, m.X(0), m.Y(0), m.X(a + b), m.Y(0), 'rgba(240,247,249,0.75)', 2);
    // 分点 D(a,0)
    A.dot(ctx, m.X(a), m.Y(0), 4, C.gold); A.text(ctx, 'D', m.X(a) - 4, m.Y(0) + 18, C.gold, '12px ui-monospace, monospace');
    A.line(ctx, m.X(a), m.Y(0), m.X(a), m.Y(hh), C.gold, 2.6); A.dot(ctx, m.X(a), m.Y(hh), 4.5, C.gold);
    A.text(ctx, 'CD=√(ab)=' + fmt(hh, 3), m.X(a) + 8, m.Y(hh) - 8, C.gold, '600 12px ui-monospace, monospace');
    A.line(ctx, m.X(R), m.Y(0), m.X(R), m.Y(R), C.mint, 1.8, [5, 4]); A.dot(ctx, m.X(R), m.Y(R), 4, C.mint);
    A.text(ctx, '半径 R=(a+b)/2=' + fmt(R, 3), m.X(R) + 8, m.Y(R) - 8, C.mint, '600 12px ui-monospace, monospace');
    A.dot(ctx, m.X(R), m.Y(0), 3, C.mint);
    A.text(ctx, 'A', 14, m.Y(0) + 18, C.muted, '11px ui-monospace, monospace'); A.text(ctx, 'B', m.X(a + b) - 10, m.Y(0) + 18, C.muted, '11px ui-monospace, monospace');
    var ok = Math.abs(a - b) < 1e-6;
    A.pill(ctx, ok ? 'a=b 时取等号：√(ab)=R' : '√(ab) ≤ R，当且仅当 a=b 取等', 12, 12, ok ? C.mint : C.gold);
    return { phen: '半圆中直角顶点到斜边的高 CD 与半径 R 同框比较', num: 'a=' + fmt(a, 2) + '，b=' + fmt(b, 2) + '，√(ab)=' + fmt(hh, 3) + '，R=' + fmt(R, 3) + '，差=' + fmt(R - hh, 3) };
  }

  // ===== 直线斜率与倾斜角 =====
  function drawLine(ctx, env, task, s) {
    var w = env.w, h = env.h, deg = s.deg != null ? s.deg : 50, b = s.b != null ? s.b : 1;
    var m = fitBox(env, -5, 5, -5, 5, 36); A.drawAxes(ctx, m, { gx: 1, gy: 1 });
    var th = deg * Math.PI / 180, vert = Math.abs(deg - 90) < 0.5 || Math.abs(deg + 90) < 0.5, k = vert ? null : Math.tan(th);
    var x1, y1, x2, y2;
    if (vert) { x1 = b; x2 = b; y1 = -5; y2 = 5; }
    else { x1 = -5; x2 = 5; y1 = k * x1 + b; y2 = k * x2 + b; }
    A.line(ctx, m.X(x1), m.Y(Math.max(-6, Math.min(6, y1))), m.X(x2), m.Y(Math.max(-6, Math.min(6, y2))), C.cyan, 2.6);
    A.dot(ctx, m.X(vert ? b : 0), m.Y(vert ? 0 : b), 4.5, C.gold);
    if (!vert) {
      // 斜率三角形（从截距点向右 1 个单位）
      var rx = Math.min(4, x2) - 0, px0 = vert ? 0 : 0;
      var dx = 1, dy = k;
      var xA = 0, yA = b, xB = xA + dx, yB = yA;
      var xC = xB, yC = yB + dy;
      if (yC > 5 || yC < -5) { dx = -1; dy = -k; xB = xA + dx; xC = xB; yC = yB + dy; }
      A.line(ctx, m.X(xA), m.Y(yA), m.X(xB), m.Y(yB), C.gold, 2);
      A.line(ctx, m.X(xB), m.Y(yB), m.X(xC), m.Y(yC), C.coral, 2);
      A.text(ctx, 'Δx=1', (m.X(xA) + m.X(xB)) / 2, m.Y(yB) + 18, C.gold, '11px ui-monospace, monospace', 'center');
      A.text(ctx, 'Δy=' + fmt(dy, 2), m.X(xB) + 6, (m.Y(yB) + m.Y(yC)) / 2, C.coral, '11px ui-monospace, monospace');
      // 倾斜角：在直线与 x 轴交点处画弧
      var xInt = (0 - b) / k;
      if (xInt > -4.6 && xInt < 4.6) { angleArc(ctx, m.X(xInt), m.Y(0), 30, 0, -th, C.mint); A.text(ctx, 'α=' + fmt(deg, 0) + '°', m.X(xInt) + 34, m.Y(0) - 10, C.mint, '600 11px ui-monospace, monospace'); }
      A.pill(ctx, 'k = tan α = ' + fmt(k, 3), 14, 12, C.gold);
      return { phen: '倾斜角 α 是直线与 x 轴正方向的夹角；α 从锐角增大到钝角时斜率由正变负', num: 'α=' + fmt(deg, 0) + '°，k=tanα=' + fmt(k, 3) + '，纵截距 b=' + fmt(b, 2) + '；与 x 轴交点 x=' + fmt(xInt, 2) };
    }
    A.pill(ctx, 'α = 90°：斜率不存在', 14, 12, C.coral);
    return { phen: '倾斜角为 90° 时直线垂直于 x 轴，斜率 tan90° 不存在，不能写成 y=kx+b', num: 'α=90°，直线方程 x=' + fmt(b, 2) + '，斜率 k 不存在（但仍是直线）' };
  }

  // ===== 空间向量（斜二测投影） =====
  function drawVec3(ctx, env, task, s) {
    var w = env.w, h = env.h, op = s.op || 0;
    var u = [s.ax != null ? s.ax : 2, s.ay != null ? s.ay : 1, s.az != null ? s.az : 0], v = [s.bx != null ? s.bx : 0, s.by != null ? s.by : 1, s.bz != null ? s.bz : 2];
    var P = [s.px != null ? s.px : 1, s.py != null ? s.py : 2, s.pz != null ? s.pz : 1];
    var m = fitBox(env, -4.2, 4.2, -4.0, 4.0, 38);
    function proj(p) { var X = (p[0] - p[2]) * 0.866, Y = p[1] - (p[0] + p[2]) * 0.34; return [m.X(X), m.Y(Y)]; }
    // 坐标轴
    [[[3.8, 0, 0], 'x', C.coral], [[0, 3.8, 0], 'y', C.mint], [[0, 0, 3.8], 'z', C.cyan]].forEach(function (ax) { var a = proj([0, 0, 0]), b2 = proj(ax[0]); A.arrow(ctx, a[0], a[1], b2[0], b2[1], 'rgba(200,225,235,0.6)', 1.4); A.text(ctx, ax[1], b2[0] + 5, b2[1] + 4, ax[2], '700 12px ui-monospace, monospace'); });
    var orig = proj([0, 0, 0]);
    var pu = proj(u), pv = proj(v);
    A.arrow(ctx, orig[0], orig[1], pu[0], pu[1], C.cyan, 2.6); A.text(ctx, 'u', pu[0] + 7, pu[1] - 7, C.cyan, '700 13px ui-monospace, monospace');
    A.arrow(ctx, orig[0], orig[1], pv[0], pv[1], C.magenta, 2.6); A.text(ctx, 'v', pv[0] + 7, pv[1] - 7, C.magenta, '700 13px ui-monospace, monospace');
    function vadd(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
    function vsub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
    function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
    function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
    function norm(a) { return Math.hypot(a[0], a[1], a[2]); }
    function fmt3(a) { return '(' + fmt(a[0], 2) + ', ' + fmt(a[1], 2) + ', ' + fmt(a[2], 2) + ')'; }
    if (op === 0) {
      var sum = vadd(u, v), dif = vsub(u, v), ps = proj(sum), pd = proj(dif);
      A.arrow(ctx, orig[0], orig[1], ps[0], ps[1], C.gold, 2.8); A.text(ctx, 'u+v', ps[0] + 7, ps[1] - 7, C.gold, '700 12px ui-monospace, monospace');
      A.arrow(ctx, pu[0], pu[1], pv[0], pv[1], C.coral, 2, [5, 3]);
      var tip = A.pill(ctx, 'u + v = ' + fmt3(sum), 14, 12, C.gold);
      return { phen: '空间向量可平移到同一起点，用平行四边形法则求和；坐标运算就是对应分量相加减', num: 'u=' + fmt3(u) + '，v=' + fmt3(v) + '；u+v=' + fmt3(sum) + '，u−v=' + fmt3(dif) + '，|u|=' + fmt(norm(u), 3) };
    }
    if (op === 1) {
      var du = dot(u, v), nu = norm(u), nv = norm(v), cosT = clamp(du / (nu * nv || 1e-9), -1, 1), ang = Math.acos(cosT) * 180 / Math.PI;
      var projS = [u[0] * du / (nu * nu || 1e-9), u[1] * du / (nu * nu || 1e-9), u[2] * du / (nu * nu || 1e-9)], pp = proj(projS);
      A.arrow(ctx, orig[0], orig[1], pp[0], pp[1], C.gold, 5); A.line(ctx, pp[0], pp[1], pv[0], pv[1], 'rgba(255,122,92,0.8)', 1.5, [4, 3]);
      A.pill(ctx, 'u·v = ' + fmt(du, 3), 14, 12, C.gold);
      return { phen: '数量积 u·v 是标量：正表示锐角、零表示垂直、负表示钝角；几何上等于一个向量的模乘另一个在它方向上的投影', num: 'u·v=' + fmt(du, 3) + '，|u|=' + fmt(nu, 3) + '，|v|=' + fmt(nv, 3) + '，cosθ=' + fmt(cosT, 3) + '，θ=' + fmt(ang, 1) + '°，投影长=' + fmt(Math.abs(du) / nu, 3) };
    }
    var n = cross(u, v), nn = norm(n);
    if (op === 2) {
      // 平面平行四边形与法向量
      var c1 = proj(u), c2 = proj(v), c3 = proj(vadd(u, v));
      ctx.save(); ctx.beginPath(); ctx.moveTo(orig[0], orig[1]); ctx.lineTo(c1[0], c1[1]); ctx.lineTo(c3[0], c3[1]); ctx.lineTo(c2[0], c2[1]); ctx.closePath(); ctx.fillStyle = 'rgba(79,220,247,0.12)'; ctx.fill(); ctx.strokeStyle = 'rgba(79,220,247,0.55)'; ctx.lineWidth = 1.4; ctx.stroke(); ctx.restore();
      var pn = nn > 1e-6 ? [n[0] / nn * 2.4, n[1] / nn * 2.4, n[2] / nn * 2.4] : [0, 0, 0], qn = proj(pn);
      A.arrow(ctx, orig[0], orig[1], qn[0], qn[1], C.gold, 2.8); A.text(ctx, 'n', qn[0] + 7, qn[1] - 7, C.gold, '700 13px ui-monospace, monospace');
      A.pill(ctx, '法向量 n = u × v', 14, 12, C.gold);
      return { phen: '平面由两个不共线方向向量 u、v 张成；法向量 n 同时垂直于 u 和 v（n·u=n·v=0）', num: nn > 1e-6 ? 'u=' + fmt3(u) + '，v=' + fmt3(v) + '，n=u×v=' + fmt3(n) + '；n·u=' + fmt(dot(n, u), 4) + '，n·v=' + fmt(dot(n, v), 4) : 'u 与 v 共线，叉积为零向量，不能确定唯一平面' };
    }
    // op === 3 距离：点 P 到平面（过原点、法向量 n）的距离
    var c1b = proj(u), c2b = proj(v), c3b = proj(vadd(u, v));
    ctx.save(); ctx.beginPath(); ctx.moveTo(orig[0], orig[1]); ctx.lineTo(c1b[0], c1b[1]); ctx.lineTo(c3b[0], c3b[1]); ctx.lineTo(c2b[0], c2b[1]); ctx.closePath(); ctx.fillStyle = 'rgba(79,220,247,0.10)'; ctx.fill(); ctx.strokeStyle = 'rgba(79,220,247,0.5)'; ctx.lineWidth = 1.4; ctx.stroke(); ctx.restore();
    var pp3 = proj(P); A.dot(ctx, pp3[0], pp3[1], 4.5, C.gold); A.text(ctx, 'P', pp3[0] + 7, pp3[1] - 7, C.gold, '700 12px ui-monospace, monospace');
    var dist = nn > 1e-6 ? Math.abs(dot(P, n)) / nn : NaN;
    var foot = nn > 1e-6 ? [P[0] - dot(P, n) / (nn * nn) * n[0], P[1] - dot(P, n) / (nn * nn) * n[1], P[2] - dot(P, n) / (nn * nn) * n[2]] : [0, 0, 0], pf = proj(foot);
    A.line(ctx, pp3[0], pp3[1], pf[0], pf[1], C.coral, 2, [5, 3]); A.dot(ctx, pf[0], pf[1], 3.5, C.coral);
    A.line(ctx, orig[0], orig[1], pp3[0], pp3[1], 'rgba(255,209,102,0.55)', 1.5, [4, 3]);
    A.pill(ctx, '点到平面距离 d = |AP·n| / |n|', 14, 12, C.gold);
    return { phen: '点到平面的距离等于斜线段在法向量方向上的投影长度，垂线段最短', num: isFinite(dist) ? 'n=' + fmt3(n) + '，P=' + fmt3(P) + '，AP·n=' + fmt(dot(P, n), 3) + '，|n|=' + fmt(nn, 3) + '，d=' + fmt(dist, 3) : 'u、v 共线，法向量为零，无法求平面方程' };
  }

  function drawFilm(ctx, env, task, s, t) {
    var w = env.w, h = env.h, V = s.V != null ? s.V : 6, S = s.S != null ? s.S : 300, dnm = V * 100 / S, dm = dnm * 1e-9;
    var side = Math.min(w * 0.46, h * 0.5) * Math.sqrt(S / 600), cx = w * 0.38, cy = h * 0.48;
    ctx.save(); ctx.fillStyle = 'rgba(79,220,247,0.10)'; ctx.fillRect(cx - side / 2, cy - side / 2, side, side); ctx.strokeStyle = 'rgba(79,220,247,0.8)'; ctx.lineWidth = 2; ctx.strokeRect(cx - side / 2, cy - side / 2, side, side); ctx.restore();
    // 单分子层圆点
    var cols = Math.max(4, Math.round(side / 15)), rows = cols, cw = side / cols;
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) A.circle(ctx, cx - side / 2 + (c + 0.5) * cw, cy - side / 2 + (r + 0.5) * cw, Math.min(cw * 0.3, 5), null, 'rgba(255,209,102,0.75)', 1.2);
    A.text(ctx, '单分子油膜面积 S=' + fmt(S, 0) + ' cm²', cx, cy + side / 2 + 26, C.cyan, '600 12px ui-monospace, monospace', 'center');
    var rx = w * 0.68;
    A.text(ctx, 'V=' + fmt(V, 1) + '×10⁻⁵ mL', rx, 140, C.gold, '600 12px ui-monospace, monospace'); A.text(ctx, 'd = V / S', rx, 172, C.white, '700 15px ui-monospace, monospace'); A.text(ctx, '≈ ' + fmt(dnm, 2) + ' nm', rx, 204, C.mint, '700 16px ui-monospace, monospace');
    A.text(ctx, '把油酸分子看成球形且紧密排列成单分子层，直径 d≈V/S', 16, h - 26, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
    A.pill(ctx, '油膜法估测分子大小：d = V/S（数量级 10⁻¹⁰ m）', 12, 10, C.gold);
    return { phen: '油酸在水面上散开成单分子层，测出油膜面积 S 和纯油酸体积 V，把分子视为紧密排列的小球，分子直径 d≈V/S', num: '纯油酸体积 V=' + fmt(V, 1) + '×10⁻⁵ mL=' + (V * 1e-11).toExponential(2) + ' m³，油膜面积 S=' + fmt(S, 0) + ' cm²=' + (S * 1e-4).toExponential(2) + ' m² → d=V/S≈' + fmt(dnm, 2) + ' nm=' + dm.toExponential(2) + ' m（数量级 10⁻¹⁰~10⁻⁹ m）；误差：油酸未完全散开（S 偏小 → d 偏大）、油膜轮廓测量不准、用了酒精溶液体积未换算纯油酸；分子间有间隙，此法是数量级估计' };
  }

  A.register('geom.set', { draw: drawSet });
  A.register('geom.line', { draw: drawLine });
  A.register('geom.film', { draw: drawFilm });
  A.register('geom.vec3', { draw: drawVec3 });
  A.register('geom.trig', { draw: drawTrig });
  A.register('geom.triangle', { draw: drawTriangle });
  A.register('geom.vector', { draw: drawVector });
  A.register('geom.complex', { draw: drawComplex });
  A.register('geom.circleline', { draw: drawCircleLine });
  A.register('geom.circlecircle', { draw: drawCircleCircle });
  A.register('geom.conic', { draw: drawConic });
  A.register('geom.amgm', { draw: drawAmgm });
})();
