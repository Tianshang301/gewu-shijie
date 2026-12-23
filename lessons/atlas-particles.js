/* 格物视界 · 微观粒子 / 气体与热力学 / 化学平衡与溶液 / 细胞代谢 / 神经 / 量子与核物理引擎 */
(function () {
  'use strict';
  var A = Atlas, C = LessonShell.COL, clamp = A.clamp, fmt = A.fmt, R = 8.314;
  function beaker(ctx, x, y, w, h, pct, col) {
    ctx.save(); ctx.fillStyle = 'rgba(79,220,247,0.07)'; A.rc(ctx, x, y, w, h, 10); ctx.fill(); ctx.strokeStyle = 'rgba(200,225,235,0.65)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    ctx.save(); ctx.fillStyle = (col || 'rgba(79,220,247,0.18)'); ctx.globalAlpha = 0.9; ctx.fillRect(x + 4, y + h * (1 - clamp(pct, 0, 1)), w - 8, h * clamp(pct, 0, 1) - 4); ctx.restore();
  }
  function part(ctx, x, y, r, col, label) { A.circle(ctx, x, y, r || 5, col || C.cyan, (col || C.cyan) + '55', 1.4); if (label) A.text(ctx, label, x, y + 3, C.white, '700 9px ui-monospace, monospace', 'center'); }
  function curveBox(ctx, env, box, xmin, xmax, ymin, ymax) { var m = A.mapBox(box[0], box[1], box[2], box[3], xmin, xmax, ymin, ymax); A.drawAxes(ctx, m, { labels: false }); return m; }

  // ================= 气体 / 布朗运动 / 表面张力 =================
  function drawGas(ctx, env, task, s, t) {
    var w = env.w, h = env.h, mode = task.mode || 'gas';
    if (mode === 'brownian') {
      var T = s.T != null ? s.T : 300, sz = s.size != null ? s.size : 1, r = 1234, parts = [];
      var rr = function () { r = (r * 16807) % 2147483647; return r / 2147483647; };
      for (var i = 0; i < 70; i++) parts.push({ x: 40 + rr() * (w - 80), y: 30 + rr() * (h - 70), vx: (rr() - 0.5) * 2, vy: (rr() - 0.5) * 2, c: rr() > 0.5 ? C.cyan : C.muted });
      // 花粉颗粒轨迹（确定性伪随机）
      var cx = w * 0.5 + Math.sin(t * 1.3) * (8 + T / 60) + Math.sin(t * 3.1 + 1) * (3 + T / 150), cy = h * 0.5 + Math.cos(t * 1.07) * (8 + T / 60) + Math.cos(t * 2.7) * (4 + T / 150);
      parts.forEach(function (p, idx) { p.x += p.vx * (2 + T / 180) * 2.2; p.y += p.vy * (2 + T / 180) * 2.2; if (p.x < 16 || p.x > w - 16) p.vx *= -1; if (p.y < 16 || p.y > h - 16) p.vy *= -1; p.x = clamp(p.x, 16, w - 16); p.y = clamp(p.y, 16, h - 16); part(ctx, p.x, p.y, 2.5, p.c); });
      for (var k = 0; k < 26; k++) { var ak = k * 0.55, rr2 = (6 + T / 40) * (0.4 + 0.6 * Math.abs(Math.sin(k * 1.3 + t))); A.dot(ctx, clamp(cx + Math.cos(ak) * rr2 * 3, 20, w - 20), clamp(cy + Math.sin(ak * 1.7) * rr2 * 2.4, 20, h - 20), 1.6, 'rgba(255,209,102,0.35)'); }
      part(ctx, cx, cy, 12 + sz * 3, C.gold, task.tracer || '花粉');
      A.pill(ctx, '布朗运动：微小颗粒的无规则运动（不是分子本身的运动轨迹）', 12, 10, C.gold);
      return { phen: '悬浮小颗粒受到液体分子从各个方向不平衡的撞击，做无规则运动；颗粒越小、温度越高，运动越剧烈', num: '温度 T=' + fmt(T, 0) + ' K，颗粒相对大小=' + fmt(sz, 1) + '；温度越高分子平均动能越大（E_k∝T），撞击越剧烈；布朗运动本身是宏观颗粒的运动，间接说明分子在做无规则热运动' };
    }
    if (mode === 'surface') {
      var T2 = s.T != null ? s.T : 300, sig = 72.8 * (1 - 0.0022 * (T2 - 293));
      var y0 = h * 0.56, cx2 = w * 0.5, Rw = Math.min(w * 0.22, 150);
      ctx.save(); ctx.beginPath(); ctx.arc(cx2, h * 0.64, Rw, Math.PI, 0, false); ctx.closePath(); ctx.fillStyle = 'rgba(79,220,247,0.12)'; ctx.fill(); ctx.strokeStyle = 'rgba(79,220,247,0.65)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      for (var a = 0; a <= 10; a++) { var th = Math.PI + a / 10 * Math.PI; part(ctx, cx2 + Math.cos(th) * Rw, h * 0.64 + Math.sin(th) * Rw, 6, C.cyan); }
      for (var b = 0; b < 8; b++) { var th2 = Math.PI + (b + 0.5) / 8 * Math.PI, px = cx2 + Math.cos(th2) * (Rw - 4), py = h * 0.64 + Math.sin(th2) * (Rw - 4); A.arrow(ctx, px, py, px - Math.cos(th2) * 26, py - Math.sin(th2) * 26, C.coral, 2); }
      A.text(ctx, '表面层分子：上方接触气体分子少，合力指向液体内部', 16, h - 28, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
      A.pill(ctx, '表面张力使液面收缩：小液滴呈球形，σ≈' + fmt(sig, 1) + ' mN/m', 12, 10, C.gold);
      return { phen: '液体表面层分子分布比内部稀疏，分子间作用力表现为引力；宏观上使液面收缩，像一层绷紧的膜', num: '温度 T=' + fmt(T2, 0) + ' K；σ≈' + fmt(sig, 1) + ' mN/m（随温度升高而减小，即表面张力系数减小）；表面张力方向沿液面切线、与分界线垂直；晶体具有各向异性（单晶体），非晶体各向同性' };
    }
    // gas box
    var N = Math.round(s.N != null ? s.N : 28), T3 = s.T != null ? s.T : 300, V = s.V != null ? s.V : 0.7;
    var bw = w * 0.62 * V + 80, bx = w * 0.14, by = 50, bh = h - 116, right = bx + bw;
    ctx.save(); ctx.strokeStyle = 'rgba(200,225,235,0.75)'; ctx.lineWidth = 2.5; ctx.strokeRect(bx, by, bw, bh); ctx.restore();
    // 活塞
    A.line(ctx, right, by, right, by + bh, C.gold, 8); A.line(ctx, right + 10, by + bh / 2, right + 44, by + bh / 2, C.gold, 3); A.arrow(ctx, right + 30, by + bh / 2 + 14, right + 30 + 38, by + bh / 2 + 14, C.coral, 2.2); A.text(ctx, 'F外', right + 34, by + bh / 2 + 34, C.coral, '11px ui-monospace, monospace');
    var sp = Math.sqrt(T3 / 300);
    for (var j = 0; j < N; j++) {
      var seed = j * 97.13, px2 = bx + 12 + ((Math.sin(seed) * 0.5 + 0.5) * (bw - 24) + t * (26 + (j % 5) * 11) * sp * (j % 2 ? 1 : -1)) % (bw - 24);
      if (px2 < bx + 8) px2 += bw - 24; px2 = bx + 10 + ((px2 - bx - 10 + (bw - 20)) % (bw - 20));
      var py2 = by + 12 + ((Math.cos(seed * 1.7) * 0.5 + 0.5) * (bh - 24) + t * (18 + (j % 4) * 9) * sp * (j % 3 ? 1 : -1) + bh * 20) % (bh - 20);
      part(ctx, px2, by + 10 + ((py2 - by - 10 + (bh - 20)) % (bh - 20)), 4.5, j % 7 === 0 ? C.gold : C.cyan);
    }
    var P = N * T3 / (V * 100); // 相对压强
    A.pill(ctx, 'N=' + N + ' · T=' + fmt(T3, 0) + ' K · V∝' + fmt(V, 2), 12, 10, C.gold);
    // 右侧 p-T 关系小图略；标出器壁碰撞
    A.text(ctx, '分子频繁碰撞器壁产生压强；温度升高分子平均动能增大、碰撞更剧烈', 16, h - 28, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
    return { phen: '气体分子在容器内做无规则热运动，频繁与器壁发生碰撞；每次碰撞给器壁冲量，大量碰撞的统计效果表现为压强', num: '分子数 N=' + N + '，温度 T=' + fmt(T3, 0) + ' K（平均动能∝T），体积相对值 V=' + fmt(V, 2) + '；压强 p∝NT/V（相对值 ' + fmt(P, 2) + '）；p 的微观决定因素：分子平均动能（温度）和分子数密度（N/V）；温度是分子平均动能的标志，不是所有分子速率都相同' };
  }

  // ================= 热力学 =================
  function drawThermo(ctx, env, task, s, t) {
    var w = env.w, h = env.h, mode = task.mode || 'pv';
    if (mode === 'first') {
      var Q = s.Q != null ? s.Q : 300, W = s.W != null ? s.W : 120, dU = Q - W;
      // 气缸
      var cx = w * 0.46, cy = h * 0.5, cw = Math.min(w * 0.36, 260), chh = Math.min(h * 0.5, 220), x0 = cx - cw / 2, y0 = cy - chh / 2;
      ctx.save(); ctx.strokeStyle = 'rgba(200,225,235,0.75)'; ctx.lineWidth = 3; ctx.strokeRect(x0, y0, cw, chh); ctx.restore();
      var pist = x0 + cw * (0.45 + 0.25 * clamp(W / 300, 0, 1)); A.line(ctx, pist, y0, pist, y0 + chh, C.gold, 8);
      for (var i = 0; i < 16; i++) part(ctx, x0 + 12 + (i % 4) * (cw * 0.085) + Math.sin(t + i) * 2, y0 + 20 + Math.floor(i / 4) * (chh * 0.2), 4, C.cyan);
      // 热与功箭头
      A.arrow(ctx, x0 - 64, cy + 30, x0 - 6, cy + 30, C.coral, 3); A.text(ctx, '吸热 Q=' + fmt(Q, 0) + ' J', x0 - 62, cy + 14, C.coral, '600 11px ui-monospace, monospace');
      A.arrow(ctx, pist + 2, y0 - 24, pist + 2 + Math.max(10, W / 6), y0 - 24, C.mint, 3); A.text(ctx, '对外做功 W=' + fmt(W, 0) + ' J', pist, y0 - 38, C.mint, '600 11px ui-monospace, monospace');
      A.pill(ctx, '热力学第一定律：ΔU = Q − W（W 为气体对外做功）', 12, 10, C.gold);
      A.band(ctx, 16, h - 49, Math.min(w - 60, 260), 13, Math.abs(dU) / 500, dU >= 0 ? C.gold : C.cyan); A.text(ctx, 'ΔU=' + fmt(dU, 1) + ' J（' + (dU > 0 ? '内能增加' : dU < 0 ? '内能减少' : '内能不变') + '）', 20, h - 54, C.white, '600 12px ui-monospace, monospace');
      return { phen: '气缸中的气体从外界吸热 Q，同时推动活塞对外做功 W；内能变化等于吸热与对外做功之差（ΔU=Q−W）', num: 'Q=' + fmt(Q, 0) + ' J，W=' + fmt(W, 0) + ' J → ΔU=Q−W=' + fmt(dU, 1) + ' J；' + (dU > 0 ? '内能增加、温度升高' : dU < 0 ? '内能减少、温度降低' : '内能不变（等温过程，理想气体）') + '；做功 W=F·L=pΔV（p-V 图线下面积）；热传递改变内能是传递能量，不是传递温度' };
    }
    if (mode === 'entropy') {
      // 两种气体自由扩散混合：混合理想为不可逆
      var mix = clamp(s.mix != null ? s.mix : 0.4, 0, 1), boxW = Math.min(w * 0.62, 480), bx = (w - boxW) / 2, by = 60, bh = h - 130, midx = bx + boxW / 2;
      ctx.save(); ctx.strokeStyle = 'rgba(200,225,235,0.75)'; ctx.lineWidth = 2.5; ctx.strokeRect(bx, by, boxW, bh); if (mix < 0.02) A.line(ctx, midx, by, midx, by + bh, C.gold, 4); ctx.restore();
      for (var j = 0; j < 40; j++) { var st = j * 13.7 + j * j * 0.3; var sx = bx + 12 + ((Math.sin(st) * 0.5 + 0.5) * (boxW - 24) + t * (16 + j % 5 * 6) + boxW * 30) % (boxW - 24); var left = sx < midx; var target = left ? C.cyan : C.coral; if (mix > 0.02) { var seedR = (j * 37) % 100 / 100; if (seedR < mix && ((j % 2 === 0) !== left)) target = j % 2 === 0 ? C.cyan : C.coral; } part(ctx, sx, by + 14 + ((j * 41) % (bh - 28)), 4.5, j % 2 === 0 ? C.cyan : C.coral); }
      A.pill(ctx, '气体向真空自由膨胀：不吸热、不做功，但分子更无序', 12, 10, C.gold);
      return { phen: '隔板抽去后，气体分子自发扩散到整个容器，最终达到均匀分布；过程不可逆，不会自发退回一侧', num: '气体自由膨胀到真空：Q=0、W=0 → ΔU=0、温度不变；但体积增大、分子位置更无序，熵增加；热力学第二定律：热量不能自发从低温物体传到高温物体而不引起其他变化，一切自发过程总向熵增方向进行' };
    }
    // p-V 过程
    var p1 = s.p1 != null ? s.p1 : 2, V1 = s.V1 != null ? s.V1 : 2, ratio = s.ratio != null ? s.ratio : 2, proc = s.proc || 0, names = ['等温', '等压', '等容', '绝热'], V2 = proc === 2 ? V1 : V1 * ratio, gamma = 1.5;
    var p2 = proc === 0 ? p1 * V1 / V2 : proc === 1 ? p1 : proc === 2 ? p1 * (ratio) : p1 * Math.pow(V1 / V2, gamma);
    if (proc === 2) V2 = V1; // 等容：用 p 滑杆? 简化：等容时 p2=p1*ratio，V2=V1
    if (proc === 2) p2 = p1 * ratio;
    var T1 = p1 * 101.3 * V1 / R, T2 = p2 * 101.3 * V2 / R, Wv = 0, dU = 1.5 * R * (T2 - T1);
    if (proc === 0) Wv = p1 * 101.3 * V1 * Math.log(V2 / V1);
    else if (proc === 1) Wv = p1 * 101.3 * (V2 - V1);
    else if (proc === 3) Wv = (p1 * 101.3 * V1 - p2 * 101.3 * V2) / (gamma - 1);
    var Qh = dU + Wv;
    var m = curveBox(ctx, env, [58, 50, w - 110, h - 136], 0, Math.max(6, V1, V2) * 1.25, 0, Math.max(6, p1, p2) * 1.3);
    // 路径采样
    var pts = []; for (var q = 0; q <= 60; q++) { var vv = V1 + (V2 - V1) * q / 60, pp; if (proc === 0) pp = p1 * V1 / vv; else if (proc === 1) pp = p1; else if (proc === 2) pp = p1 + (p2 - p1) * q / 60; else pp = p1 * Math.pow(V1 / vv, gamma); pts.push([vv, pp]); }
    if (Math.abs(V2 - V1) > 1e-6) { ctx.save(); ctx.beginPath(); ctx.moveTo(m.X(pts[0][0]), m.Y(0)); pts.forEach(function (p) { ctx.lineTo(m.X(p[0]), m.Y(p[1])); }); ctx.lineTo(m.X(V2), m.Y(0)); ctx.closePath(); ctx.fillStyle = 'rgba(255,209,102,0.18)'; ctx.fill(); ctx.restore(); }
    ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 2.6; ctx.beginPath(); pts.forEach(function (p, i) { if (i === 0) ctx.moveTo(m.X(p[0]), m.Y(p[1])); else ctx.lineTo(m.X(p[0]), m.Y(p[1])); }); ctx.stroke(); ctx.restore();
    A.dot(ctx, m.X(V1), m.Y(p1), 5, C.gold); A.text(ctx, '1(' + fmt(V1, 1) + ',' + fmt(p1, 1) + ')', m.X(V1) + 6, m.Y(p1) - 8, C.gold, '11px ui-monospace, monospace');
    A.dot(ctx, m.X(V2), m.Y(p2), 5, C.coral); A.text(ctx, '2(' + fmt(V2, 1) + ',' + fmt(p2, 1) + ')', m.X(V2) + 6, m.Y(p2) - 8, C.coral, '11px ui-monospace, monospace');
    A.text(ctx, 'p / atm', m.x + 4, m.y + 14, C.muted, '11px ui-monospace, monospace'); A.text(ctx, 'V / L', m.x + m.w - 24, m.y + m.h + 18, C.muted, '11px ui-monospace, monospace');
    A.pill(ctx, '过程：' + names[proc] + ' · 阴影面积 = 气体对外做功 W', 12, 10, C.gold);
    return { phen: 'p-V 图上过程曲线下方的面积等于气体对外做的功；等温线是双曲线，等容线竖直不做功', num: names[proc] + '过程：状态1(' + fmt(p1, 1) + ' atm, ' + fmt(V1, 1) + ' L) → 状态2(' + fmt(p2, 2) + ' atm, ' + fmt(V2, 2) + ' L)；T₁=' + fmt(T1, 0) + ' K，T₂=' + fmt(T2, 0) + ' K；W=' + fmt(Wv, 1) + ' J，ΔU=' + fmt(dU, 1) + ' J，Q=ΔU+W=' + fmt(Qh, 1) + ' J（' + (Qh > 0 ? '吸热' : '放热') + '）；等温 ΔU=0、Q=W；等容 W=0、Q=ΔU；绝热 Q=0、ΔU=−W' };
  }

  // ================= 反应热 =================
  function drawEnergy(ctx, env, task, s, t) {
    var w = env.w, h = env.h, mode = task.mode || 'profile';
    if (mode === 'hess') {
      var h1 = s.h1 != null ? s.h1 : -283, h2 = s.h2 != null ? s.h2 : -286, total = h1 + h2;
      // 能级图
      var x0 = 70, x1 = w - 70, yA = 110, yC = 230, yB = 150, scale = 0.35;
      function lv(y, xa, xb, col, lab) { A.line(ctx, xa, y, xb, y, col, 4); A.text(ctx, lab, xa, y - 12, col, '600 12px ui-monospace, monospace'); }
      lv(yA, x0, x0 + 100, C.cyan, 'A：C(s)+O₂(g)'); lv(yB, w / 2 - 50, w / 2 + 50, C.gold, 'B：CO(g)+½O₂(g)'); lv(yC, x1 - 100, x1, C.mint, 'C：CO₂(g)');
      A.arrow(ctx, x0 + 100, yA - 18, w / 2 - 50, yB - 18, C.coral, 2.4); A.text(ctx, 'ΔH₁=' + fmt(h1, 0) + ' kJ/mol', (x0 + 100 + w / 2 - 50) / 2, yA - 30, C.coral, '600 11px ui-monospace, monospace', 'center');
      A.arrow(ctx, w / 2 + 50, yB - 18, x1 - 100, yC - 18, C.coral, 2.4); A.text(ctx, 'ΔH₂=' + fmt(h2, 0) + ' kJ/mol', (w / 2 + 50 + x1 - 100) / 2, yB - 30, C.coral, '600 11px ui-monospace, monospace', 'center');
      A.arrow(ctx, x0 + 110, yA + 72, x1 - 110, yA + 72, C.gold, 3); A.text(ctx, 'ΔH = ΔH₁+ΔH₂ = ' + fmt(total, 0) + ' kJ/mol', w / 2, yA + 90, C.gold, '700 12px ui-monospace, monospace', 'center');
      A.pill(ctx, '盖斯定律：反应热只与始态、终态有关，与途径无关', 12, 10, C.gold);
      return { phen: '由 A 经中间态 B 到 C 的两步路径与 A 直接到 C 的总焓变相同；无论分几步，总 ΔH 等于各步 ΔH 代数和', num: 'ΔH₁=' + fmt(h1, 0) + ' kJ/mol，ΔH₂=' + fmt(h2, 0) + ' kJ/mol → ΔH总=' + fmt(total, 0) + ' kJ/mol；C+O₂→CO₂ 可看作先 C+½O₂→CO（ΔH₁）再 CO+½O₂→CO₂（ΔH₂）；焓变是状态函数，与路径无关；放热 ΔH<0' };
    }
    if (mode === 'calorimeter') {
      var m = s.m != null ? s.m : 100, dT = s.dT != null ? s.dT : 5, cc = 4.18, q = cc * m * dT / 1000, cx = w * 0.42, cy = h * 0.48;
      // 简易量热计
      ctx.save(); ctx.strokeStyle = 'rgba(200,225,235,0.75)'; ctx.lineWidth = 2.5; A.rc(ctx, cx - 74, cy - 70, 148, 150, 12); ctx.stroke(); ctx.fillStyle = 'rgba(79,220,247,0.18)'; A.rc(ctx, cx - 66, cy - 10, 132, 82, 8); ctx.fill(); ctx.restore();
      A.line(ctx, cx, cy - 112, cx, cy + 34, C.gold, 4); A.circle(ctx, cx, cy + 40, 9, C.coral, C.coral, 1.4); A.line(ctx, cx - 24, cy - 88, cx + 24, cy - 88, 'rgba(200,225,235,0.7)', 3);
      A.text(ctx, '温度计示数升高 ΔT=' + fmt(dT, 1) + ' °C', cx - 80, cy + 104, C.gold, '600 12px ui-monospace, monospace');
      A.text(ctx, '环形玻璃搅拌棒上下搅拌，使反应充分、减少热量散失', 16, h - 28, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
      A.pill(ctx, '中和热测定：Q = cmΔT', 12, 10, C.gold);
      return { phen: '酸碱中和反应放热，量热计中温度升高；用 Q=cmΔT 计算放出的热量，再换算成每摩尔水的生成热', num: '溶液质量 m=' + fmt(m, 0) + ' g，比热容 c=4.18 J/(g·°C)，ΔT=' + fmt(dT, 1) + ' °C → Q=cmΔT=' + fmt(q, 3) + ' kJ；若用 0.05 mol 酸与 0.05 mol 碱中和生成 0.05 mol H₂O，则中和热约 ' + fmt(q / 0.05, 1) + ' kJ/mol（与 57.3 kJ/mol 比较）；误差来源：量热计散热、未搅拌、温度计读数、用弱酸/弱碱（电离吸热）' };
    }
    var Ea = s.Ea != null ? s.Ea : 80, dH = s.dH != null ? s.dH : -60, cat = s.cat != null ? s.cat : 0, Ea2 = Math.max(8, Ea - cat * 38);
    var m2 = curveBox(ctx, env, [50, 48, w - 86, h - 118], 0, 1, Math.min(dH, 0) - 40, Ea2 + 50);
    function reactantY() { return dH < 0 ? -dH * 0 + 0 : 0; }
    var yR = 0, yP = dH, yMax = Ea2, yMax2 = Ea;
    // 能量曲线：x 0→0.35 反应物平台，0.35→0.65 过渡，0.65→1 产物
    function curve(x) { if (x < 0.28) return yR; if (x > 0.72) return yP; var u = (x - 0.28) / 0.44; return yR + (yP - yR) * (u * u * (3 - 2 * u)) + (yMax - Math.max(yR, yP) * 0) * Math.pow(Math.sin(Math.PI * u), 2); }
    ctx.save(); ctx.beginPath(); for (var i = 0; i <= 100; i++) { var xx = i / 100, yy = curve(xx); if (i === 0) ctx.moveTo(m2.X(xx), m2.Y(yy)); else ctx.lineTo(m2.X(xx), m2.Y(yy)); } ctx.strokeStyle = C.cyan; ctx.lineWidth = 2.8; ctx.stroke(); ctx.restore();
    if (cat > 0.5) { ctx.save(); ctx.beginPath(); for (var j = 0; j <= 100; j++) { var x2 = j / 100, u2 = clamp((x2 - 0.28) / 0.44, 0, 1), y2 = yR + (yP - yR) * (u2 * u2 * (3 - 2 * u2)) + (Ea - 38 - Math.max(0, Math.max(yR, yP))) * Math.pow(Math.sin(Math.PI * u2), 2); if (j === 0) ctx.moveTo(m2.X(x2), m2.Y(y2)); else ctx.lineTo(m2.X(x2), m2.Y(y2)); } ctx.setLineDash([6, 4]); ctx.strokeStyle = C.mint; ctx.lineWidth = 2.2; ctx.stroke(); ctx.restore(); }
    A.line(ctx, m2.X(0.28), m2.Y(yMax2), m2.X(0.28), m2.Y(yR), 'rgba(255,209,102,0.55)', 1.4, [4, 3]); A.text(ctx, '正反应活化能 Ea=' + fmt(Ea, 0) + ' kJ/mol' + (cat > 0.5 ? '（催化剂后 ' + fmt(Ea2, 0) + '）' : ''), m2.x + 6, m2.y + 14, C.gold, '600 11px ui-monospace, monospace');
    A.arrow(ctx, m2.X(0.9), m2.Y(yR), m2.X(0.9), m2.Y(yP), dH < 0 ? C.mint : C.coral, 2.2); A.text(ctx, 'ΔH=' + fmt(dH, 0) + ' kJ/mol（' + (dH < 0 ? '放热' : '吸热') + '）', m2.X(0.9) - 10, m2.Y((yR + yP) / 2), dH < 0 ? C.mint : C.coral, '600 11px ui-monospace, monospace', 'right');
    A.text(ctx, '反应物', m2.X(0.05), m2.Y(0) + 22, C.cyan, '600 12px ui-sans-serif, system-ui, sans-serif'); A.text(ctx, '生成物', m2.X(0.92), m2.Y(dH) + 22, C.white, '600 12px ui-sans-serif, system-ui, sans-serif'); A.text(ctx, '反应进程 →', m2.x + m2.w - 80, m2.y + m2.h - 6, C.muted, '11px ui-monospace, monospace');
    A.pill(ctx, cat > 0.5 ? '催化剂：降低活化能，不改变 ΔH' : '能量图：活化能垒与焓变', 12, 10, C.gold);
    return { phen: '反应物吸收能量越过活化能垒转变为生成物；催化剂提供新路径降低活化能，但不改变反应物与生成物的能量差 ΔH', num: 'Ea(正)=' + fmt(Ea, 0) + ' kJ/mol，Ea(逆)=Ea−ΔH=' + fmt(Ea - dH, 0) + ' kJ/mol，ΔH=' + fmt(dH, 0) + ' kJ/mol（' + (dH < 0 ? '放热，ΔH<0' : '吸热，ΔH>0') + '）' + (cat > 0.5 ? '；加入催化剂后 Ea 降为 ' + fmt(Ea2, 0) + ' kJ/mol，ΔH 不变' : '') + '；键能视角：ΔH=Σ反应物键能−Σ生成物键能（断键吸热、成键放热）' };
  }

  // ================= 反应速率与平衡 =================
  function drawEquilibrium(ctx, env, task, s, t) {
    var w = env.w, h = env.h, mode = task.mode || 'equilibrium';
    if (mode === 'rate') {
      var T = s.T != null ? s.T : 400, cc = s.c != null ? s.c : 1, cat = s.cat != null ? s.cat : 0, Ea = 50;
      var k = 1e6 * Math.exp(-Ea * 1000 / (R * T)), rate = k * cc * (1 + cat * 1.5), rel = rate / 1e6;
      var m = curveBox(ctx, env, [52, 50, w - 86, h - 124], 280, 700, 0, 6);
      A.plotFn(ctx, m, function (x) { return 1e6 * Math.exp(-Ea * 1000 / (R * x)) * cc * (1 + cat * 1.5) / 1e6; }, s, C.cyan, 2.5);
      A.line(ctx, m.X(T), m.y, m.X(T), m.y + m.h, 'rgba(255,209,102,0.5)', 1.4, [4, 3]); A.dot(ctx, m.X(T), m.Y(rel), 5, C.gold);
      // 碰撞微粒示意（上方）
      for (var i = 0; i < 20; i++) { var px = 40 + ((Math.sin(i * 13.1) * 0.5 + 0.5) * (w - 80) + t * (18 + (i % 5) * 9) * Math.sqrt(T / 400)) % (w - 80), py = 28 + (i % 3) * 14; part(ctx, px, py, 3.6, i % 4 === 0 ? C.gold : C.cyan); }
      A.text(ctx, '有效碰撞：活化分子 + 合适取向', 16, h - 24, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
      A.pill(ctx, '反应速率：v = k·c，k 随 T 升高按指数增大；催化剂降低 Ea', 12, 10, C.gold);
      return { phen: '单位时间内有效碰撞次数越多，反应速率越快；升高温度使活化分子百分数增大、碰撞频率增大，速率显著加快；催化剂降低活化能，使更多普通分子变为活化分子', num: 'T=' + fmt(T, 0) + ' K，c=' + fmt(cc, 2) + ' mol/L，催化剂=' + (cat > 0.5 ? '有（Ea 降低，速率约×' + fmt(1 + cat * 1.5, 1) + '）' : '无') + '；相对速率 v/v₀=' + fmt(rel, 3) + '；反应速率比等于化学计量数比；速率曲线随时间下降（反应物浓度减小），各物质速率比不变' };
    }
    // A ⇌ 2B 的平衡与 Q/K
    var T2 = s.T != null ? s.T : 298, c0 = s.c0 != null ? s.c0 : 1.0, B0 = s.B0 != null ? s.B0 : 0, prog = s.prog != null ? s.prog : 0.8, T0 = 298, K0 = 0.15, dH = 57;
    var K = K0 * Math.exp(-dH * 1000 / R * (1 / T2 - 1 / T0));
    var bq = 4 * B0 + K, cq = B0 * B0 - K * c0, disc = Math.max(0, bq * bq - 16 * cq), xeq = (-bq + Math.sqrt(disc)) / 8;
    var x = xeq * prog, cA = Math.max(1e-6, c0 - x), cB = B0 + 2 * x, Q = cB * cB / cA;
    // 柱状图与 Q/K 对比
    var bx = w * 0.14, bw = Math.min(w * 0.28, 150), maxC = Math.max(c0, B0 + 2 * Math.abs(xeq), 1.2), baseY = h * 0.58;
    A.band(ctx, bx, baseY - 28, bw, 28, cA / maxC, C.cyan); A.text(ctx, 'c(A)=' + fmt(cA, 2), bx, baseY - 36, C.cyan, '600 11px ui-monospace, monospace');
    A.band(ctx, bx + bw + 24, baseY - 28, bw, 28, cB / maxC, C.gold); A.text(ctx, 'c(B)=' + fmt(cB, 2), bx + bw + 24, baseY - 36, C.gold, '600 11px ui-monospace, monospace');
    A.text(ctx, 'A', bx + bw / 2, baseY + 20, C.cyan, '700 14px ui-monospace, monospace', 'center'); A.text(ctx, 'B', bx + bw * 1.5 + 24, baseY + 20, C.gold, '700 14px ui-monospace, monospace', 'center');
    // Q vs K 条
    var qx = w * 0.58, qw = w * 0.3, mxv = Math.max(K, Q, 1) * 1.05, y1 = 100, y2 = 160;
    A.text(ctx, 'Q 与 K 比较', qx, y1 - 14, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
    A.band(ctx, qx, y1, qw, 16, Q / mxv, Q === K ? C.mint : Q < K ? C.mint : C.coral); A.text(ctx, 'Q=' + fmt(Q, 3), qx + qw + 6, y1 + 13, C.white, '600 11px ui-monospace, monospace');
    A.band(ctx, qx, y2, qw, 16, K / mxv, C.gold); A.text(ctx, 'K=' + fmt(K, 3), qx + qw + 6, y2 + 13, C.gold, '600 11px ui-monospace, monospace');
    var dir = Q < K - 1e-4 ? '正向移动 →' : Q > K + 1e-4 ? '逆向移动 ←' : '已达平衡（v正=v逆）';
    A.pill(ctx, '方向：' + dir, qx, y2 + 34, Q < K ? C.mint : Q > K ? C.coral : C.gold);
    A.text(ctx, 'T=' + fmt(T2, 0) + ' K · K=' + fmt(K, 3) + ' · Q=' + fmt(Q, 3), 16, h - 30, C.muted, '12px ui-monospace, monospace');
    // 平衡小图 q 进度
    var m = A.mapBox(52, 50, w - 86, 0.001, 0, 1, 0, 1); // placeholder not drawn
    return { phen: 'Q<K 时正反应速率大于逆反应速率，平衡正向移动；Q>K 时逆向移动；Q=K 时达平衡，正逆速率相等、各组分浓度不再改变（动态平衡）', num: 'T=' + fmt(T2, 0) + ' K，c₀(A)=' + fmt(c0, 2) + ' mol/L，初始 c(B)=' + fmt(B0, 2) + '，反应进度 ' + fmt(prog, 0) + '%；当前 c(A)=' + fmt(cA, 3) + '，c(B)=' + fmt(cB, 3) + '；Q=c²(B)/c(A)=' + fmt(Q, 3) + '，K=' + fmt(K, 3) + ' → ' + dir + '；平衡时 c(A)=' + fmt(Math.max(0, c0 - xeq), 3) + '，c(B)=' + fmt(B0 + 2 * xeq, 3) + '；' + (T2 > 298 ? '升温 K 增大（ΔH>0 吸热），平衡正向移动；K 只随温度改变' : 'K 只随温度改变；压缩体积后 Q 与 K 需重新比较，催化剂不改变 K 和平衡转化率') + '；勒夏特列原理：平衡向减弱这种改变的方向移动，但不能完全抵消' };
  }

  // ================= 水溶液离子平衡 =================
  function drawAcid(ctx, env, task, s, t) {
    var w = env.w, h = env.h, kind = task.kind || 'weak', Kw = 1e-14;
    if (kind === 'kw') {
      var T = s.T != null ? s.T : 25, table = [[0, 14.94], [25, 14.0], [50, 13.26], [75, 12.7], [100, 12.26]], pKw = table[0][1];
      for (var i = 0; i < table.length - 1; i++) if (T >= table[i][0] && T <= table[i + 1][0]) { var u = (T - table[i][0]) / (table[i + 1][0] - table[i][0]); pKw = table[i][1] + (table[i + 1][1] - table[i][1]) * u; }
      var Kw2 = Math.pow(10, -pKw), H = Math.sqrt(Kw2), pHn = 0.5 * pKw;
      var m = curveBox(ctx, env, [56, 50, w - 96, h - 130], 0, 100, 11.5, 15.2); A.plotFn(ctx, m, function (x) { var t0 = [[0, 14.94], [25, 14.0], [50, 13.26], [75, 12.7], [100, 12.26]]; for (var j = 0; j < t0.length - 1; j++) if (x >= t0[j][0] && x <= t0[j + 1][0]) return t0[j][1] + (t0[j + 1][1] - t0[j][1]) * (x - t0[j][0]) / (t0[j + 1][0] - t0[j][0]); return 12.26; }, s, C.cyan, 2.5);
      A.line(ctx, m.X(T), m.y, m.X(T), m.y + m.h, 'rgba(255,209,102,0.55)', 1.4, [4, 3]); A.dot(ctx, m.X(T), m.Y(pKw), 5.5, C.gold);
      A.text(ctx, 'pKw 随温度升高而减小', m.x + 6, m.y + 14, C.muted, '11px ui-monospace, monospace');
      A.pill(ctx, '水的离子积：Kw=[H⁺][OH⁻]，只随温度变化', 12, 10, C.gold);
      return { phen: '水的电离 H₂O ⇌ H⁺ + OH⁻ 是吸热过程；升高温度促进电离，Kw 增大，中性溶液的 pH 变小但仍呈中性（[H⁺]=[OH⁻]）', num: 'T=' + fmt(T, 0) + ' °C → pKw≈' + fmt(pKw, 2) + '，Kw=' + (Kw2).toExponential(2) + '；纯水中 [H⁺]=[OH⁻]=√Kw=' + H.toExponential(2) + ' mol/L，中性 pH=' + fmt(pHn, 2) + '；25 °C 时 Kw=1.0×10⁻¹⁴，pH=7 为中性；任何水溶液中 [H⁺][OH⁻]=Kw（同温），pH 只衡量 H⁺ 浓度，判断酸碱性要比较 H⁺ 与 OH⁻ 浓度' };
    }
    if (kind === 'hydrolysis') {
      var c = s.c != null ? s.c : 0.1, pKa = s.pKa != null ? s.pKa : 4.75, Ka = Math.pow(10, -pKa), Kb = 1e-14 / Ka, OH = Math.sqrt(Kb * c), pOH = -Math.log10(Math.max(OH, 1e-14)), pH = 14 - pOH, h = OH / c;
      var bx0 = w * 0.12, by0 = 70, bw0 = Math.min(w * 0.34, 190), bh0 = h - 150;
      beaker(ctx, bx0, by0, bw0, bh0, 0.62, 'rgba(232,121,249,0.12)');
      for (var j = 0; j < 12; j++) part(ctx, bx0 + 26 + (j % 4) * 34, by0 + 50 + Math.floor(j / 4) * 44 + Math.sin(t + j) * 2, 5, j % 3 === 0 ? C.gold : C.cyan, j % 3 === 0 ? 'A⁻' : 'H₂O');
      var mx = w * 0.56, mw = w * 0.34, my = 90;
      A.band(ctx, mx, my, mw, 16, 14 / 14, 'rgba(255,255,255,0.1)', 'rgba(255,255,255,0.08)'); A.band(ctx, mx, my, mw, 16, clamp(pH / 14, 0, 1), pH < 7 ? C.coral : C.cyan); A.text(ctx, 'pH=' + fmt(pH, 2), mx + mw + 4, my + 13, C.white, '600 11px ui-monospace, monospace');
      A.text(ctx, '中性', mx + mw * 0.5, my + 34, C.muted, '10px ui-monospace, monospace');
      A.text(ctx, '水解：A⁻ + H₂O ⇌ HA + OH⁻（越弱越水解）', 16, h - 56, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
      A.text(ctx, '盐类水解程度通常很小，不生成气体/沉淀；升温、稀释促进水解', 16, h - 34, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
      A.pill(ctx, '强碱弱酸盐（如 CH₃COONa）溶液显碱性', 12, 10, C.gold);
      return { phen: '弱酸根离子结合水电离出的 H⁺ 生成弱酸，留下 OH⁻，使溶液显碱性；水解程度一般很小，为可逆反应', num: '盐浓度 c=' + fmt(c, 2) + ' mol/L，弱酸 pKa=' + fmt(pKa, 2) + '，Ka=' + Ka.toExponential(2) + '，Kh=Kw/Ka=' + Kb.toExponential(2) + '；[OH⁻]=√(Kh·c)=' + OH.toExponential(2) + ' mol/L，pOH=' + fmt(pOH, 2) + '，pH≈' + fmt(pH, 2) + '，水解度 h=[OH⁻]/c=' + fmt(h * 100, 3) + '%；规律：越弱越水解、越稀越水解、升温促进水解；电荷守恒 c(Na⁺)+c(H⁺)=c(A⁻)+c(OH⁻)，物料守恒 c(Na⁺)=c(A⁻)+c(HA)' };
    }
    if (kind === 'ksp') {
      var cAg = (s.cAg != null ? s.cAg : 10) * 1e-5, cCl = (s.cCl != null ? s.cCl : 2) * 1e-3, Ksp = 1.8e-10, Q = cAg * cCl, precip = Q > Ksp, rem = Ksp / cCl, frac = Math.max(0, 1 - rem / cAg);
      var bx1 = w * 0.1, by1 = 62, bw1 = Math.min(w * 0.4, 230), bh1 = h - 140;
      beaker(ctx, bx1, by1, bw1, bh1, 0.64, 'rgba(79,220,247,0.12)');
      for (var p = 0; p < 14; p++) part(ctx, bx1 + 24 + (p % 5) * 34, by1 + bh1 * 0.45 + Math.floor(p / 5) * 30 + Math.sin(t + p) * 2, 4.5, p % 2 ? C.cyan : C.gold, p % 2 ? 'Ag⁺' : 'Cl⁻');
      if (precip) for (var q2 = 0; q2 < 18; q2++) part(ctx, bx1 + 26 + (q2 % 9) * 22, by1 + bh1 - 28 - Math.floor(q2 / 9) * 13, 4.5, C.coral, '');
      var rx = w * 0.57, rw = w * 0.33, ry = 110;
      A.text(ctx, 'Q = c(Ag⁺)·c(Cl⁻)', rx, ry - 16, C.muted, '11px ui-monospace, monospace');
      A.band(ctx, rx, ry, rw, 18, clamp(Q / (Ksp * (Q > Ksp ? 2.2 : 1.2)), 0, 1), precip ? C.coral : C.mint); A.text(ctx, 'Q=' + Q.toExponential(2), rx, ry + 36, precip ? C.coral : C.mint, '600 11px ui-monospace, monospace');
      A.band(ctx, rx, ry + 58, rw, 18, clamp(Ksp / (Ksp * (Q > Ksp ? 2.2 : 1.2)), 0, 1), C.gold); A.text(ctx, 'Ksp=' + Ksp.toExponential(2), rx, ry + 94, C.gold, '600 11px ui-monospace, monospace');
      A.pill(ctx, precip ? 'Q > Ksp：生成沉淀，直到 Q=Ksp' : 'Q ≤ Ksp：不生成沉淀（或沉淀恰好溶解）', 12, 10, precip ? C.coral : C.mint);
      return { phen: '向含 Cl⁻ 的溶液中加入 Ag⁺：离子积 Q=c(Ag⁺)c(Cl⁻) 与溶度积 Ksp 比较；Q>Ksp 时析出 AgCl 沉淀，直到溶液中 Q=Ksp', num: 'c(Ag⁺)投加量=' + (cAg).toExponential(2) + ' mol/L，c(Cl⁻)=' + (cCl).toExponential(2) + ' mol/L，Ksp(AgCl)=1.8×10⁻¹⁰；Q=' + Q.toExponential(2) + (precip ? ' > Ksp → 析出沉淀，残余 c(Ag⁺)=Ksp/c(Cl⁻)=' + rem.toExponential(2) + ' mol/L，沉淀分数≈' + fmt(frac * 100, 1) + '%' : ' ≤ Ksp → 无沉淀') + '；同离子效应：增大 Cl⁻ 浓度使 Ag⁺ 沉淀更完全，但 Ksp 不变（只随温度变）；沉淀转化：Ksp 大的转化为 Ksp 小的' };
    }
    if (kind === 'distribution') {
      var pKa1 = s.pKa1 != null ? s.pKa1 : 6.35, pKa2 = s.pKa2 != null ? s.pKa2 : 10.33, pH = s.pH != null ? s.pH : 8.3, K1 = Math.pow(10, -pKa1), K2 = Math.pow(10, -pKa2), H = Math.pow(10, -pH), den = H * H + K1 * H + K1 * K2, a0 = H * H / den, a1 = K1 * H / den, a2 = K1 * K2 / den;
      var m2 = curveBox(ctx, env, [52, 50, w - 86, h - 134], 0, 14, 0, 1);
      function frac(x, idx) { var hh = Math.pow(10, -x), dd = hh * hh + K1 * hh + K1 * K2; return idx === 0 ? hh * hh / dd : idx === 1 ? K1 * hh / dd : K1 * K2 / dd; }
      A.plotFn(ctx, m2, function (x) { return frac(x, 0); }, s, C.coral, 2.2); A.plotFn(ctx, m2, function (x) { return frac(x, 1); }, s, C.gold, 2.2); A.plotFn(ctx, m2, function (x) { return frac(x, 2); }, s, C.cyan, 2.2);
      A.line(ctx, m2.X(pH), m2.y, m2.X(pH), m2.y + m2.h, 'rgba(240,247,249,0.55)', 1.4, [4, 3]);
      A.text(ctx, 'H₂A', m2.X(pKa1 - 2), m2.y + 16, C.coral, '600 11px ui-monospace, monospace'); A.text(ctx, 'HA⁻', m2.X((pKa1 + pKa2) / 2), m2.Y(1) - 8, C.gold, '600 11px ui-monospace, monospace', 'center'); A.text(ctx, 'A²⁻', m2.X(pKa2 + 1.6), m2.y + 16, C.cyan, '600 11px ui-monospace, monospace');
      A.pill(ctx, 'pH=' + fmt(pH, 1) + '：α(H₂A)=' + fmt(a0, 3) + '  α(HA⁻)=' + fmt(a1, 3) + '  α(A²⁻)=' + fmt(a2, 3), 12, 10, C.gold);
      var dom = a0 >= a1 && a0 >= a2 ? 'H₂A' : a1 >= a2 ? 'HA⁻' : 'A²⁻', lesser = a0 + a1 >= a2 ? (a0 + a1 >= a2 ? 'H₂A + HA⁻' : '') : '';
      return { phen: '多元弱酸溶液中各种型体随 pH 分布：pKa₁、pKa₂ 处相邻型体浓度相等，pH 增大时 H₂A→HA⁻→A²⁻ 逐级转化；不同 pH 下主导离子不同', num: 'pKa₁=' + fmt(pKa1, 2) + '，pKa₂=' + fmt(pKa2, 2) + '，pH=' + fmt(pH, 2) + '；分布分数 α(H₂A)=' + fmt(a0, 3) + '，α(HA⁻)=' + fmt(a1, 3) + '，α(A²⁻)=' + fmt(a2, 3) + '，主导型体：' + dom + '；三大守恒：电荷守恒 c(H⁺)=c(OH⁻)+c(HA⁻)+2c(A²⁻)（加对应金属离子后计入）；物料守恒 c总=c(H₂A)+c(HA⁻)+c(A²⁻)；质子守恒 c(H⁺)+c(H₂A)=c(OH⁻)+c(A²⁻)（以 H₂A 为参考）' };
    }
    // weak acid
    var c2 = s.c != null ? s.c : 0.1, pKa2 = s.pKa != null ? s.pKa : 4.75, Ka2 = Math.pow(10, -pKa2), H2 = (-Ka2 + Math.sqrt(Ka2 * Ka2 + 4 * Ka2 * c2)) / 2, pH2 = -Math.log10(Math.max(H2, 1e-14)), alpha = H2 / c2;
    var bx2 = w * 0.1, by2 = 62, bw2 = Math.min(w * 0.4, 230), bh2 = h - 150;
    beaker(ctx, bx2, by2, bw2, bh2, 0.64, 'rgba(79,220,247,0.12)');
    var nTot = 24, ionN = Math.max(1, Math.round(nTot * clamp(alpha * 1.8, 0.08, 0.85)));
    for (var i2 = 0; i2 < nTot; i2++) { var ix = bx2 + 20 + (i2 % 6) * 36, iy = by2 + 60 + Math.floor(i2 / 6) * 60 + Math.sin(t * 1.2 + i2) * 3; var ionized = i2 < ionN; if (ionized) { part(ctx, ix - 8, iy, 5, C.cyan, 'H⁺'); part(ctx, ix + 8, iy, 7, C.gold, 'A⁻'); } else part(ctx, ix, iy, 8, C.muted, 'HA'); }
    var m3 = curveBox(ctx, env, [w * 0.56, 86, w * 0.34, h * 0.38], 0, 0.5, 0, 0.022); // α vs c 示意
    A.plotFn(ctx, m3, function (c) { var kk = Math.pow(10, -pKa2), hh = (-kk + Math.sqrt(kk * kk + 4 * kk * c)) / 2; return hh / c; }, s, C.cyan, 2.4);
    A.dot(ctx, m3.X(c2), m3.Y(clamp(alpha, 0, 0.022)), 4.5, C.gold); A.text(ctx, '稀释（c↓）：电离度 α↑，但 c(H⁺) 减小', m3.x + 2, m3.y + 14, C.muted, '10px ui-sans-serif, system-ui, sans-serif');
    A.pill(ctx, '弱电解质部分电离：c(H⁺)≈√(Ka·c)，α≈√(Ka/c)', 12, 10, C.gold);
    return { phen: '弱酸 HA 在水中部分电离，存在电离平衡 HA ⇌ H⁺ + A⁻；越稀越电离（电离度增大），但溶液中 H⁺ 浓度减小、pH 增大', num: 'c=' + fmt(c2, 3) + ' mol/L，pKa=' + fmt(pKa2, 2) + '，Ka=' + Ka2.toExponential(2) + '；[H⁺]≈' + H2.toExponential(2) + ' mol/L，pH=' + fmt(pH2, 2) + '，电离度 α=' + fmt(alpha * 100, 2) + '%；稀释时 α 增大（粒子数增多），但 c(H⁺) 减小；温度升高促进电离；同离子效应（加 NaA）抑制电离' };
  }

  // ================= 离子反应 / 氧化还原 / 溶液配制 =================
  function drawIon(ctx, env, task, s, t) {
    var w = env.w, h = env.h, mode = task.mode || 'electrolyte';
    if (mode === 'redox') {
      var e = Math.round(s.e != null ? s.e : 2), red = task.red || 'Na', ox = task.ox || 'Cl₂', prod = task.prod || 'NaCl';
      var cx1 = w * 0.26, cx2 = w * 0.74, cy = h * 0.5, R1 = 34;
      part(ctx, cx1, cy, R1, C.cyan, red); part(ctx, cx2, cy, R1, C.coral, ox);
      for (var i = 0; i < e; i++) { var off = (i - (e - 1) / 2) * 18; A.arrow(ctx, cx1 + R1 + 6, cy - 36 + off, cx2 - R1 - 6, cy - 36 + off, C.gold, 2); }
      A.text(ctx, e + 'e⁻ 转移：' + red + ' → ' + ox, w / 2, cy - 58, C.gold, '700 12px ui-monospace, monospace', 'center');
      A.text(ctx, (task.redState || '0') + ' → ' + (task.redAfter || '+1'), cx1, cy + 64, C.cyan, '600 12px ui-monospace, monospace', 'center'); A.text(ctx, '失电子 · 被氧化 · 还原剂', cx1, cy + 84, C.cyan, '11px ui-sans-serif, system-ui, sans-serif', 'center');
      A.text(ctx, (task.oxState || '0') + ' → ' + (task.oxAfter || '−1'), cx2, cy + 64, C.coral, '600 12px ui-monospace, monospace', 'center'); A.text(ctx, '得电子 · 被还原 · 氧化剂', cx2, cy + 84, C.coral, '11px ui-sans-serif, system-ui, sans-serif', 'center');
      A.pill(ctx, '氧化还原：升失氧、降得还；得失电子总数守恒', 12, 10, C.gold);
      return { phen: '还原剂失去电子、化合价升高、被氧化；氧化剂得到电子、化合价降低、被还原；电子从还原剂转移到氧化剂，总数守恒', num: (task.eq || (red + ' + ' + ox + ' → ' + prod)) + '；转移电子 e⁻=' + e + '，' + red + ' 化合价 ' + (task.redState || '0') + '→' + (task.redAfter || '+1') + '（失 ' + e + 'e⁻），' + ox + ' 化合价 ' + (task.oxState || '0') + '→' + (task.oxAfter || '−1') + '（得 ' + e + 'e⁻）；化合价升高总数=降低总数，配平后电荷与原子均守恒' };
    }
    if (mode === 'solution') {
      var cc = s.c != null ? s.c : 0.5, V = s.V != null ? s.V : 0.4, Vd = s.Vdil != null ? s.Vdil : 0.8, n = cc * V, c2 = n / Vd;
      var bx = w * 0.14, by = 58, bw = Math.min(w * 0.34, 190), bh = h - 140;
      var fill = clamp(Vd / 1.0, 0.15, 1); beaker(ctx, bx, by, bw, bh, fill * 0.85, 'rgba(79,220,247,0.15)');
      var dots = Math.max(4, Math.min(40, Math.round(n * 30)));
      for (var j = 0; j < dots; j++) part(ctx, bx + 18 + (j % 7) * ((bw - 36) / 6), by + bh * 0.35 + Math.floor(j / 7) * 26 + Math.sin(t + j) * 2, 4.2, j % 3 ? C.cyan : C.gold);
      A.text(ctx, '溶质粒子数∝n=cV，与稀释后体积无关', 16, h - 28, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
      var rx = w * 0.58;
      A.text(ctx, 'n = c·V = ' + fmt(n, 3) + ' mol', rx, 110, C.gold, '700 15px ui-monospace, monospace');
      A.text(ctx, '稀释前：c₁=' + fmt(cc, 2) + ' mol/L，V₁=' + fmt(V, 2) + ' L', rx, 146, C.cyan, '12px ui-monospace, monospace');
      A.text(ctx, '稀释后：V₂=' + fmt(Vd, 2) + ' L → c₂=' + fmt(c2, 3) + ' mol/L', rx, 174, C.mint, '12px ui-monospace, monospace');
      A.text(ctx, 'c₁V₁ = c₂V₂（稀释前后溶质物质的量守恒）', rx, 204, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
      A.pill(ctx, '物质的量是溶液计量的桥梁：n=cV=m/M=N/N_A', 12, 10, C.gold);
      return { phen: '溶液体积改变时溶质物质的量 n=cV 不变（稀释定律），但浓度改变；配制一定浓度溶液需计算、称量/量取、溶解、冷却、转移、洗涤、定容、摇匀', num: 'c=' + fmt(cc, 2) + ' mol/L，V=' + fmt(V, 2) + ' L → n=cV=' + fmt(n, 3) + ' mol；稀释到 V₂=' + fmt(Vd, 2) + ' L 后 c₂=n/V₂=' + fmt(c2, 3) + ' mol/L（c₁V₁=c₂V₂）；误差分析：未洗涤烧杯/玻璃棒→n偏小→c偏低；定容俯视刻度线→V偏小→c偏高；仰视→c偏低；摇匀后液面低于刻度线不必再加水' };
    }
    if (mode === 'ionic') {
      var mix = clamp(s.mix != null ? s.mix : 0.6, 0, 1), bx2 = w * 0.12, by2 = 58, bw2 = Math.min(w * 0.42, 240), bh2 = h - 140;
      beaker(ctx, bx2, by2, bw2, bh2, 0.64, 'rgba(232,121,249,0.1)');
      for (var p = 0; p < 26; p++) { var x0 = bx2 + 22 + (p % 7) * ((bw2 - 44) / 6), y0 = by2 + 55 + Math.floor(p / 7) * 42; var joined = mix > (p / 26); if (joined && p % 2 === 0) part(ctx, x0, by2 + bh2 - 36 - (p % 3) * 14, 9, C.gold, ''); else part(ctx, x0, y0 + Math.sin(t + p) * 2, 5, p % 3 === 0 ? C.cyan : p % 3 === 1 ? C.coral : C.magenta, p % 3 === 0 ? 'Na⁺' : p % 3 === 1 ? 'Cl⁻' : ''); }
      A.text(ctx, task.ionicNote || '离子反应的实质：溶液中某些离子结合成沉淀、气体或弱电解质，使离子浓度减小', w * 0.58, 110, C.white, '12px ui-sans-serif, system-ui, sans-serif');
      A.text(ctx, task.netIonic || 'Ag⁺ + Cl⁻ = AgCl↓', w * 0.58, 148, C.gold, '700 16px ui-monospace, monospace');
      A.text(ctx, 'H⁺、NO₃⁻、Na⁺ 等不参与反应的离子为旁观离子，离子方程式中删去', 16, h - 28, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
      A.pill(ctx, '离子方程式书写：写→拆→删→查（原子、电荷守恒）', 12, 10, C.gold);
      return { phen: '两种电解质溶液混合时，实际参加反应的离子结合生成沉淀、气体或弱电解质；旁观离子未参加反应，不出现在离子方程式中', num: task.netIonic || 'Ag⁺ + Cl⁻ = AgCl↓' + '；' + (task.ionicNote || '拆分规则：强酸、强碱、可溶性盐拆成离子，气体、沉淀、弱电解质、氧化物保留化学式；检查原子守恒与电荷守恒；反应程度由离子浓度与平衡常数共同决定' ) };
    }
    // electrolyte ionization
    var alpha = s.alpha != null ? s.alpha : 0.4, n = Math.round(s.n != null ? s.n : 14), bx3 = w * 0.12, by3 = 58, bw3 = Math.min(w * 0.46, 280), bh3 = h - 140;
    beaker(ctx, bx3, by3, bw3, bh3, 0.66, 'rgba(79,220,247,0.1)');
    for (var i3 = 0; i3 < n; i3++) { var col = i3 % 4, row = Math.floor(i3 / 4); var xx = bx3 + 30 + col * ((bw3 - 60) / 3), yy = by3 + 55 + row * 48 + Math.sin(t * 1.1 + i3) * 3; var ionized = (i3 / n) < alpha; if (ionized) { part(ctx, xx - 9, yy, 6, C.cyan, 'Na⁺'); part(ctx, xx + 9, yy, 7, C.gold, 'Cl⁻'); } else part(ctx, xx, yy, 10, C.muted, 'NaCl'); }
    var strong = alpha > 0.85, none = alpha < 0.05;
    A.pill(ctx, none ? '非电解质：不电离，溶液不导电' : strong ? '强电解质：完全电离（α=1）' : '弱电解质：部分电离（α≪1，可逆）', 12, 10, C.gold);
    return { phen: none ? '蔗糖、酒精等非电解质在水溶液中不电离，以分子形式存在' : strong ? '强电解质（强酸、强碱、大多数盐）在水溶液中完全电离成自由移动的离子' : '弱电解质（弱酸、弱碱、水）在水溶液中只有部分分子电离，离子与分子共存，存在电离平衡', num: '溶质分子/单元数=' + n + '，电离度 α=' + fmt(alpha, 2) + ' → 已电离单元 ' + Math.round(n * alpha) + ' 个' + (none ? '；非电解质不电离' : strong ? '；强电解质 α=1（实际受浓度影响很小）' : '；弱电解质 α≪1，离子浓度远小于溶质浓度') + '；溶液导电能力取决于自由移动离子的浓度与电荷，不能只看是否为电解质；电离方程式：强电解质用“=”，弱电解质用“⇌”' };
  }

  // ================= 物质跨膜运输 =================
  function drawTransport(ctx, env, task, s, t) {
    var w = env.w, h = env.h, mode = task.mode || 'osmosis';
    if (mode === 'plasmolysis') {
      var loss = clamp(s.loss != null ? s.loss : 0.4, 0, 1), cx = w / 2, cy = h * 0.48, rx = Math.min(w * 0.3, 260), ry = Math.min(h * 0.32, 170);
      ctx.save(); ctx.strokeStyle = 'rgba(255,209,102,0.8)'; ctx.lineWidth = 5; A.rc(ctx, cx - rx - 12, cy - ry - 10, rx * 2 + 24, ry * 2 + 20, 18); ctx.stroke(); ctx.restore();
      var innerRx = rx * (1 - loss * 0.34), innerRy = ry * (1 - loss * 0.42);
      ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(cx, cy, innerRx, innerRy, 0, 0, Math.PI * 2); ctx.stroke(); ctx.fillStyle = 'rgba(79,220,247,0.08)'; ctx.fill(); ctx.restore();
      ctx.save(); ctx.fillStyle = 'rgba(126,240,178,0.22)'; ctx.beginPath(); ctx.ellipse(cx, cy, innerRx * 0.72, innerRy * 0.74, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = C.mint; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      A.text(ctx, '细胞壁', cx, cy - ry - 24, C.gold, '11px ui-sans-serif, system-ui, sans-serif', 'center'); A.text(ctx, '细胞膜/原生质层', cx, cy + innerRy + 22, C.cyan, '11px ui-sans-serif, system-ui, sans-serif', 'center'); A.text(ctx, '液泡', cx, cy + 4, C.mint, '11px ui-sans-serif, system-ui, sans-serif', 'center');
      // 外界溶液颗粒
      for (var i = 0; i < 16; i++) part(ctx, 20 + (i % 8) * 14, 24 + Math.floor(i / 8) * 16, 3, C.gold);
      A.pill(ctx, loss < 0.08 ? '正常状态：原生质层紧贴细胞壁' : loss < 0.55 ? '质壁分离：外界溶液浓度高，细胞失水' : '充分质壁分离：液泡缩小变深', 12, 10, C.gold);
      return { phen: '外界溶液浓度大于细胞液浓度时，植物细胞渗透失水，液泡缩小、原生质层收缩并与细胞壁分离（质壁分离）；反之吸水复原；细胞壁伸缩性小于原生质层', num: '失水程度（相对）=' + fmt(loss, 2) + '；外界溶液浓度' + (loss > 0.05 ? '高于' : '约等于') + '细胞液浓度，水分子净向外移动；质壁分离及复原实验用紫色洋葱鳞片叶外表皮（有紫色液泡便于观察）；活细胞才能发生，死细胞原生质层失去选择透过性' };
    }
    if (mode === 'compare') {
      var Cc = s.C != null ? s.C : 4, carriers = s.carriers != null ? s.carriers : 4, atp = s.atp != null ? s.atp : 1, dRate = Cc * 1.1, fRate = (carriers * 0.9 * Cc / (2 + Cc)) * 1.1, aRate = atp > 0.5 ? Math.min(carriers * 0.8, 1.3 * Cc / (1.5 + Cc) * carriers * 0.45) : 0;
      var rows = [['自由扩散', dRate, C.cyan, '顺浓度梯度，不需载体和能量；速率∝浓度差'], ['协助扩散', fRate, C.gold, '顺浓度梯度，需转运蛋白；有饱和现象'], ['主动运输', aRate, C.mint, '逆浓度梯度，需载体蛋白和 ATP 供能']];
      rows.forEach(function (row, i) {
        var y = 74 + i * 92; A.text(ctx, row[0], 18, y + 12, row[2], '700 13px ui-sans-serif, system-ui, sans-serif');
        A.band(ctx, 118, y - 8, w - 250, 20, row[1] / 6, row[2]); A.text(ctx, fmt(row[1], 2), w - 122, y + 8, row[2], '600 12px ui-monospace, monospace');
        A.text(ctx, row[3], 118, y + 28, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
      });
      A.pill(ctx, '浓度差 C=' + fmt(Cc, 1) + ' · 载体数=' + carriers + ' · ATP ' + (atp > 0.5 ? '充足' : '缺乏'), 12, 10, C.gold);
      return { phen: '三种跨膜运输方式对比：自由扩散与协助扩散顺浓度梯度、不耗能；主动运输逆浓度梯度、需载体和 ATP。协助扩散与主动运输因载体数量有限而出现饱和', num: '浓度差相对值=' + fmt(Cc, 1) + '，载体数量=' + carriers + '，ATP=' + (atp > 0.5 ? '有' : '无') + '；速率（相对值）：自由扩散=' + fmt(dRate, 2) + '（随浓度差线性增大，无饱和），协助扩散=' + fmt(fRate, 2) + '（先增大后受载体数限制饱和），主动运输=' + fmt(aRate, 2) + (atp > 0.5 ? '（受载体与能量限制，逆浓度梯度）' : '（无 ATP 供能则停止）') + '；自由扩散：O₂、CO₂、水、甘油、乙醇；协助扩散：葡萄糖进入红细胞；主动运输：K⁺、Na⁺、氨基酸等' };
    }
    // osmosis / diffusion generic
    var concL = s.cL != null ? s.cL : 0.2, concR = s.cR != null ? s.cR : 0.8, cx2 = w / 2, top = 58, bot = h - 96, half = Math.min(w * 0.32, 250), waterFlow = (concR - concL) * 2; // 水从低浓度侧流向高浓度侧
    ctx.save(); ctx.strokeStyle = 'rgba(200,225,235,0.7)'; ctx.lineWidth = 2.5; ctx.strokeRect(cx2 - half, top, half * 2, bot - top); ctx.restore();
    A.line(ctx, cx2, top, cx2, bot, 'rgba(255,209,102,0.7)', 3);
    for (var k = 0; k < 8; k++) { var yy2 = top + 20 + k * (bot - top - 40) / 7; A.circle(ctx, cx2, yy2, 3, null, 'rgba(255,209,102,0.7)', 1.2); }
    // 左室溶质（少），右室溶质（多）
    var nL = Math.round(3 + concL * 14), nR = Math.round(3 + concR * 14);
    for (var a = 0; a < nL; a++) part(ctx, cx2 - half + 22 + (a % 5) * ((half - 44) / 4), top + 45 + Math.floor(a / 5) * 34 + Math.sin(t + a) * 2, 5, C.cyan);
    for (var b = 0; b < nR; b++) part(ctx, cx2 + 22 + (b % 5) * ((half - 44) / 4), top + 45 + Math.floor(b / 5) * 34 + Math.cos(t + b) * 2, 5, C.coral);
    // 水分子跨膜箭头（动画）
    var dir = concR > concL + 0.02 ? -1 : concR < concL - 0.02 ? 1 : 0;
    for (var m = 0; m < 5; m++) { var yy3 = top + 46 + m * (bot - top - 80) / 4; var off = ((t * 40 + m * 20) % 36); if (dir === 1) A.arrow(ctx, cx2 - 24 + off, yy3, cx2 - 8 + off, yy3, C.mint, 2); else if (dir === -1) A.arrow(ctx, cx2 + 24 - off, yy3, cx2 + 8 - off, yy3, C.mint, 2); }
    A.pill(ctx, '半透膜：水分子可自由通过，溶质离子/大分子不能通过', 12, 10, C.gold);
    A.text(ctx, '左室浓度 ' + fmt(concL, 2) + ' mol/L · 右室浓度 ' + fmt(concR, 2) + ' mol/L', 16, h - 28, C.muted, '11px ui-monospace, monospace');
    return { phen: '半透膜两侧存在浓度差时，水分子从低浓度（水势高）一侧向高浓度（水势低）一侧净移动，使左侧液面下降/右侧上升，直到渗透压平衡或液柱压强抵消', num: '左室浓度 c₁=' + fmt(concL, 2) + '，右室浓度 c₂=' + fmt(concR, 2) + ' mol/L；水分子净移动方向：' + (dir === -1 ? '左→右（右室浓度高）' : dir === 1 ? '右→左（左室浓度高）' : '无净移动（等渗）') + '；渗透作用条件：半透膜 + 膜两侧浓度差；动物细胞在低渗溶液吸水涨破、高渗溶液失水皱缩；植物细胞因细胞壁保护通常不涨破' };
  }

  // ================= 酶 / 光合 / 发酵 =================
  function drawBio(ctx, env, task, s, t) {
    var w = env.w, h = env.h, mode = task.mode || 'enzyme';
    if (mode === 'enzyme') {
      var T = s.T != null ? s.T : 37, pH = s.pH != null ? s.pH : 7, sub = s.sub != null ? s.sub : 6, tf = Math.exp(-Math.pow((T - 37) / 14, 2)), pf = Math.exp(-Math.pow((pH - 7) / 2.1, 2)), sf = sub / (2 + sub), rate = 100 * tf * pf * sf;
      // 反应速率 vs 温度曲线（当前 pH、底物浓度固定）
      var m = curveBox(ctx, env, [54, 50, w - 90, h - 128], 0, 70, 0, 105);
      A.plotFn(ctx, m, function (x) { return 100 * Math.exp(-Math.pow((x - 37) / 14, 2)) * pf * sf; }, s, C.cyan, 2.5);
      A.line(ctx, m.X(T), m.y, m.X(T), m.y + m.h, 'rgba(255,209,102,0.55)', 1.4, [4, 3]); A.dot(ctx, m.X(T), m.Y(rate), 5.5, C.gold);
      var den = T > 55, low = T < 15;
      A.pill(ctx, den ? '高温：酶空间结构被破坏（变性失活），不可逆' : low ? '低温：酶活性降低但空间结构稳定，可恢复' : '温度接近最适温度：酶促反应速率最大', 12, 10, C.gold);
      A.text(ctx, '酶降低活化能，具有高效性、专一性和作用条件较温和；曲线最适温度约 37 °C，pH≈7', 16, h - 26, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
      return { phen: '酶通过降低化学反应的活化能显著加快反应速率；温度过高使酶空间结构破坏而永久失活，低温只抑制活性；过酸过碱也会使酶变性失活', num: 'T=' + fmt(T, 0) + ' °C，pH=' + fmt(pH, 1) + '，底物浓度相对值=' + fmt(sub, 1) + '；温度因子=' + fmt(tf, 3) + '，pH 因子=' + fmt(pf, 3) + '，底物饱和因子=' + fmt(sf, 3) + ' → 相对反应速率≈' + fmt(rate, 1) + '%；底物充足时速率受酶浓度限制；底物浓度增大先升后饱和（酶数量有限）；酶本质绝大多数是蛋白质，少数是 RNA' };
    }
    if (mode === 'ferment') {
      var glu = s.glu != null ? s.glu : 1.0, O2 = s.O2 != null ? s.O2 : 20, Tm = s.T != null ? s.T : 30, tf2 = Math.exp(-Math.pow((Tm - 30) / 16, 2)), aer = O2 / (O2 + 10), yeast = glu * tf2 * (1.2 - 0.5 * aer), alco = yeast * (1 - aer) * 1.1, co2 = yeast * aer * 1.4 + alco;
      // 发酵装置
      var fx = w * 0.28, fy = h * 0.54, fr = Math.min(w * 0.15, h * 0.24);
      ctx.save(); ctx.beginPath(); ctx.ellipse(fx, fy, fr, fr * 0.92, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(79,220,247,0.12)'; ctx.fill(); ctx.strokeStyle = 'rgba(200,225,235,0.7)'; ctx.lineWidth = 2.5; ctx.stroke(); A.rc(ctx, fx - fr * 0.3, fy - fr * 1.15, fr * 0.6, fr * 0.3, 4); ctx.stroke(); ctx.restore();
      for (var i = 0; i < Math.round(8 + yeast * 10); i++) { var px = fx - fr * 0.7 + (i % 5) * fr * 0.34, py = fy + fr * 0.35 + Math.floor(i / 5) * 14; A.circle(ctx, px, py + Math.sin(t * 2 + i) * 3, 4, C.gold, null, 1.2); }
      for (var j = 0; j < Math.round(3 + co2 * 6); j++) { A.circle(ctx, fx + Math.sin(t * 2 + j) * 14 + (j - 3) * 5, fy - fr * 0.55 - ((t * 20 + j * 13) % (fr * 1.4)), 3.5, null, C.mint, 1.5); }
      A.text(ctx, '酵母菌（兼性厌氧）', fx, fy + fr + 26, C.muted, '11px ui-sans-serif, system-ui, sans-serif', 'center');
      var rx2 = w * 0.56;
      A.text(ctx, '有氧呼吸：C₆H₁₂O₆ + 6O₂ + 6H₂O → 6CO₂ + 12H₂O + 能量', rx2, 102, C.cyan, '600 11px ui-sans-serif, system-ui, sans-serif');
      A.text(ctx, '无氧发酵：C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ + 少量能量', rx2, 132, C.gold, '600 11px ui-sans-serif, system-ui, sans-serif');
      A.band(ctx, rx2, 170, w - rx2 - 42, 16, clamp(yeast * 0.4, 0, 1), C.cyan); A.text(ctx, '有氧呼吸强度 ' + fmt(yeast * aer * 1.1, 2), rx2, 202, C.cyan, '11px ui-sans-serif, system-ui, sans-serif');
      A.band(ctx, rx2, 224, w - rx2 - 42, 16, clamp(alco * 0.6, 0, 1), C.gold); A.text(ctx, '酒精产量 ' + fmt(alco, 2), rx2, 256, C.gold, '11px ui-sans-serif, system-ui, sans-serif');
      A.pill(ctx, 'O₂=' + fmt(O2, 0) + '% · 葡萄糖=' + fmt(glu, 1) + ' · T=' + fmt(Tm, 0) + ' °C', 12, 10, C.gold);
      return { phen: '酵母菌兼性厌氧：有氧时进行有氧呼吸大量增殖，无氧时进行酒精发酵产生酒精和 CO₂；发酵工程中先通气让菌体增殖，再密闭发酵产酒精', num: '葡萄糖相对量=' + fmt(glu, 1) + '，O₂=' + fmt(O2, 0) + '%，温度=' + fmt(Tm, 0) + ' °C；有氧比例=' + fmt(aer * 100, 0) + '%，有氧呼吸强度（相对）=' + fmt(yeast * aer * 1.1, 2) + '，酒精产量（相对）=' + fmt(alco, 2) + '，CO₂（相对）=' + fmt(co2, 2) + '；温度通过影响酶活性影响发酵；无氧发酵每摩尔葡萄糖释放能量少，大部分能量储存在酒精中；培养基需灭菌、接种、控制 pH 与温度，产物蒸馏提纯' };
    }
    // photosyn
    var L = s.L != null ? s.L : 800, CO2 = s.CO2 != null ? s.CO2 : 600, T2 = s.T != null ? s.T : 25;
    var lf = L / (L + 300), cf = CO2 / (CO2 + 300), tf3 = Math.exp(-Math.pow((T2 - 25) / 11, 2)), rate = 100 * Math.min(lf, cf) * tf3;
    var ph = lf < cf ? '光照强度' : cf < lf ? 'CO₂ 浓度' : '光照与 CO₂ 共同';
    var m2 = curveBox(ctx, env, [52, 50, w - 86, h - 132], 0, 2000, 0, 110);
    A.plotFn(ctx, m2, function (x) { return 100 * Math.min(x / (x + 300), cf) * tf3; }, s, C.cyan, 2.5);
    A.line(ctx, m2.X(L), m2.y, m2.X(L), m2.y + m2.h, 'rgba(255,209,102,0.55)', 1.4, [4, 3]); A.dot(ctx, m2.X(L), m2.Y(rate), 5.5, C.gold);
    // 叶绿体两级反应流
    A.text(ctx, '光反应（类囊体薄膜）：H₂O光解→O₂ + NADPH + ATP', 16, 44, C.mint, '600 11px ui-sans-serif, system-ui, sans-serif');
    A.text(ctx, '暗反应（叶绿体基质）：CO₂固定→C₃→(CH₂O) + C₅，消耗 ATP/NADPH', 16, h - 48, C.gold, '600 11px ui-sans-serif, system-ui, sans-serif');
    A.pill(ctx, '光合速率受光照、CO₂、温度等共同限制：当前主要限制因素：' + ph, 12, 10, C.gold);
    return { phen: '光反应在类囊体薄膜上把光能转化为 ATP 和 NADPH 中活跃化学能并释放 O₂；暗反应在基质中固定 CO₂ 合成糖类，把活跃化学能转为稳定化学能；两者相互依存', num: '光照强度=' + fmt(L, 0) + ' lx，CO₂=' + fmt(CO2, 0) + '（相对），温度=' + fmt(T2, 0) + ' °C；光反应因子=' + fmt(lf, 2) + '，CO₂ 因子=' + fmt(cf, 2) + '，温度因子=' + fmt(tf3, 2) + ' → 相对光合速率=' + fmt(rate, 1) + '；当前主要限制因素：' + ph + '；光补偿点/饱和点；O₂ 全部来自水光解，C 来自 CO₂；有氧呼吸消耗 O₂，净光合=总光合−呼吸' };
  }

  // ================= 神经元与突触 =================
  function drawNeuron(ctx, env, task, s, t) {
    var w = env.w, h = env.h, mode = task.mode || 'potential';
    if (mode === 'synapse') {
      var rel = s.rel != null ? s.rel : 0.7, cx = w * 0.42, cy = h * 0.46;
      // 突触小体
      ctx.save(); ctx.strokeStyle = 'rgba(200,225,235,0.75)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(20, cy - 52); ctx.lineTo(cx - 30, cy - 52); ctx.arc(cx, cy, 58, -Math.PI / 2, Math.PI / 2); ctx.lineTo(20, cy + 52); ctx.stroke(); ctx.restore();
      A.text(ctx, '突触小体（轴突末梢）', 24, cy - 68, C.cyan, '600 11px ui-sans-serif, system-ui, sans-serif');
      // 突触小泡
      for (var i = 0; i < 9; i++) { var a = i * 0.7, vx = cx - 10 + Math.sin(a) * 28, vy = cy - 28 + (i % 3) * 26; ctx.save(); ctx.strokeStyle = C.gold; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(vx, vy, 8, 0, Math.PI * 2); ctx.stroke(); ctx.fillStyle = 'rgba(255,209,102,0.3)'; ctx.fill(); ctx.restore(); }
      // 突触间隙 + 突触后膜
      A.line(ctx, cx + 84, cy - 90, cx + 84, cy + 94, 'rgba(200,225,235,0.75)', 5); A.text(ctx, '突触后膜', cx + 94, cy - 100, C.magenta, '600 11px ui-sans-serif, system-ui, sans-serif');
      A.text(ctx, '突触间隙', cx + 50, cy + 112, C.muted, '11px ui-sans-serif, system-ui, sans-serif', 'center');
      // 神经递质
      for (var j = 0; j < Math.round(rel * 12); j++) { var tt = (t * 0.6 + j * 0.31) % 1; A.circle(ctx, cx + 28 + tt * 54, cy - 40 + (j % 4) * 22 + Math.sin(t * 3 + j) * 4, 4, C.gold, C.gold, 1); }
      // 后膜受体与电位
      for (var k = 0; k < 4; k++) { A.rc(ctx, cx + 78, cy - 54 + k * 34, 14, 22, 3); ctx.fillStyle = rel > 0.3 ? 'rgba(126,240,178,0.7)' : 'rgba(155,178,189,0.4)'; ctx.fill(); }
      A.arrow(ctx, cx + 104, cy + 74, cx + 160, cy + 74, C.mint, 2.4); A.text(ctx, '兴奋/抑制信号 →', cx + 108, cy + 96, C.mint, '600 11px ui-sans-serif, system-ui, sans-serif');
      A.pill(ctx, '突触传递：电信号→化学信号→电信号，单向传递', 12, 10, C.gold);
      return { phen: '兴奋传到突触小体，促使突触小泡与突触前膜融合释放神经递质；递质经突触间隙扩散到突触后膜，与特异性受体结合，引发突触后膜电位变化；递质只能由突触前膜释放作用于后膜，所以传递是单向的', num: '递质释放量（相对）=' + fmt(rel, 2) + '；突触传递经历“电信号→化学信号→电信号”的转换，速度比神经纤维上慢（突触延搁）；神经递质作用后被回收或降解，否则后膜持续兴奋或抑制；常见递质：乙酰胆碱、多巴胺、去甲肾上腺素、5-羟色胺等；兴奋性递质使 Na⁺ 内流，抑制性递质使 Cl⁻ 内流' };
    }
    // potential
    var stim = s.stim != null ? s.stim : 40, K = s.K != null ? s.K : 5, Na = s.Na != null ? s.Na : 5, thresh = 20, fired = stim >= thresh;
    var Ttot = 5, tc = t % Ttot, stimT = 0.6, pot;
    if (!fired) pot = -70 + (stim / thresh) * 12 * (tc > stimT && tc < stimT + 0.6 ? Math.sin((tc - stimT) / 0.6 * Math.PI) : 0);
    else { var dt2 = tc - stimT; if (dt2 < 0) pot = -70; else if (dt2 < 0.15) pot = -70 + 100 * (dt2 / 0.15); else if (dt2 < 0.5) pot = 30 - 100 * Math.pow((dt2 - 0.15) / 0.35, 0.8); else if (dt2 < 1.1) pot = -70 - 15 * Math.sin((dt2 - 0.5) / 0.6 * Math.PI); else pot = -70; }
    var m = curveBox(ctx, env, [56, 46, w - 92, h - 128], 0, Ttot, -95, 45);
    A.line(ctx, m.x, m.Y(-55), m.x + m.w, m.Y(-55), 'rgba(255,209,102,0.45)', 1.3, [5, 4]); A.text(ctx, '阈电位 −55 mV', m.x + m.w - 98, m.Y(-55) - 6, C.gold, '10px ui-monospace, monospace');
    ctx.save(); ctx.strokeStyle = fired ? C.coral : C.cyan; ctx.lineWidth = 2.5; ctx.beginPath();
    for (var q = 0; q <= 240; q++) { var tt2 = Ttot * q / 240, d = tt2 - stimT, pv; if (!fired) pv = -70 + (stim / thresh) * 12 * (d > 0 && d < 0.6 ? Math.sin(d / 0.6 * Math.PI) : 0); else if (d < 0) pv = -70; else if (d < 0.15) pv = -70 + 100 * d / 0.15; else if (d < 0.5) pv = 30 - 100 * Math.pow((d - 0.15) / 0.35, 0.8); else if (d < 1.1) pv = -70 - 15 * Math.sin((d - 0.5) / 0.6 * Math.PI); else pv = -70; if (q === 0) ctx.moveTo(m.X(tt2), m.Y(pv)); else ctx.lineTo(m.X(tt2), m.Y(pv)); } ctx.stroke(); ctx.restore();
    A.dot(ctx, m.X(tc), m.Y(pot), 5, C.gold);
    // 膜上离子通道示意
    var my2 = 24; A.arrow(ctx, 24, my2 + 14, 64, my2 + 14, C.coral, 2); A.text(ctx, '刺激强度 ' + fmt(stim, 0), 24, my2 + 2, C.coral, '600 11px ui-monospace, monospace');
    A.text(ctx, '静息：K⁺外流（保持 −70 mV）；受阈上刺激：Na⁺内流→动作电位；随后 K⁺外流复极化', 16, h - 44, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
    A.pill(ctx, fired ? '阈上刺激：产生动作电位（全或无，幅度约 100 mV）' : '阈下刺激：只产生局部电位，不能总和为动作电位', 12, 10, fired ? C.coral : C.cyan);
    return { phen: fired ? '刺激达到阈值（−55 mV）后触发动作电位：Na⁺ 通道开放 Na⁺ 大量内流，膜电位迅速去极化到 +30 mV，随后 K⁺ 外流复极化并出现超极化；动作电位幅度不随刺激增强而增大（全或无）' : '刺激太弱未达阈值，仅少数 Na⁺ 通道开放，产生小幅局部电位并很快衰减，不能传播；局部电位可叠加，但未达阈值不产生动作电位', num: '刺激强度=' + fmt(stim, 0) + '（阈值 20），静息电位 −70 mV；Na⁺ 内流/ K⁺ 外流相对通透性：Na⁺ ' + fmt(Na, 1) + '，K⁺ ' + fmt(K, 1) + '；当前膜电位 ' + fmt(pot, 1) + ' mV；' + (fired ? '动作电位幅度约 100 mV，全或无；传导时膜外局部电流由未兴奋部位→兴奋部位' : '未达阈值，只有局部电位；静息电位由 K⁺ 外流维持，需 Na⁺-K⁺ 泵（耗 ATP）维持膜内外浓度差') };
  }

  // ================= 光电效应与能级 =================
  function drawQuantum(ctx, env, task, s, t) {
    var w = env.w, h = env.h, mode = task.mode || 'photoelectric';
    if (mode === 'levels') {
      var ni = Math.round(s.ni != null ? s.ni : 3), nf = Math.round(s.nf != null ? s.nf : 2); ni = clamp(ni, 1, 4); nf = clamp(nf, 1, 6); if (nf === ni) nf = ni + 1; var absorb = nf > ni;
      var levels = [1, 2, 3, 4, 5, 6].map(function (nn) { return { n: nn, E: -13.6 / (nn * nn) }; });
      var topY = 54, botY = h - 86, mE = [-13.6, 0];
      function yOf(E) { return botY - (E - mE[0]) / (mE[1] - mE[0]) * (botY - topY); }
      levels.forEach(function (lv) { var y = yOf(lv.E); A.line(ctx, 70 + (lv.n - 1) * 22, y, w - 80, y, 'rgba(155,178,189,0.55)', 1.6); A.text(ctx, 'n=' + lv.n + '  ' + fmt(lv.E, 2) + ' eV', 68 + (lv.n - 1) * 22, y - 7, C.muted, '11px ui-monospace, monospace'); });
      var E1 = levels[ni - 1].E, E2 = levels[nf - 1].E, dE = Math.abs(E2 - E1), lam = 1240 / dE; // nm
      var xa = 140, xb = w - 140, yA = yOf(E1), yB = yOf(E2), col = absorb ? C.cyan : C.coral;
      A.arrow(ctx, xa, yA, xa + 60, yB, col, 2.6); A.dot(ctx, xa, yA, 5, C.gold); A.dot(ctx, xa + 60, yB, 5, col);
      // 光子波
      ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); for (var i = 0; i <= 40; i++) { var xx = w * 0.5 + (i - 20) * 4, yy = (yA + yB) / 2 + Math.sin(i * 0.7 + t * 4) * 9; if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); } ctx.stroke(); ctx.restore();
      A.pill(ctx, (absorb ? '吸收光子：n=' + ni + ' → n=' + nf : '发射光子：n=' + ni + ' → n=' + nf) + ' · ΔE=' + fmt(dE, 2) + ' eV', 12, 10, col);
      var series = (nf === 1 || ni === 1) ? '赖曼系（紫外）' : (nf === 2 || ni === 2) ? '巴尔末系（可见光）' : (nf === 3 || ni === 3) ? '帕邢系（红外）' : '其他线系';
      return { phen: '氢原子能级不连续：电子只能处于特定能级 Eₙ=−13.6/n² eV。电子从高能级跃迁到低能级时以光子形式放出能量，反之吸收特定频率光子；光子能量必须等于两能级差', num: '初态 n=' + ni + '（E=' + fmt(E1, 2) + ' eV）→ 末态 n=' + nf + '（E=' + fmt(E2, 2) + ' eV）；ΔE=' + fmt(dE, 3) + ' eV，光子频率 ν=ΔE/h=' + fmt(dE * 2.418e14 / 1e0 / 1e0, 2) + '×10¹⁴ Hz，波长 λ=hc/ΔE≈' + fmt(lam, 1) + ' nm（' + series + '）；13.6 eV 为基态电离能；一群处于 n 能级的氢原子可辐射 C(n,2) 种频率的光' };
    }
    // photoelectric
    var f = s.f != null ? s.f : 6, inten = s.inten != null ? s.inten : 60, W0 = task.W0 != null ? task.W0 : 2.29, hf = 4.136 * f / 10, Ek = hf - W0, emit = Ek > 0, Us = emit ? Ek : 0;
    var cx = w * 0.36, cy = h * 0.5, pw = 18, phh = Math.min(h * 0.5, 180), px0 = cx + 60;
    // 金属板
    ctx.save(); ctx.fillStyle = 'rgba(155,178,189,0.65)'; A.rc(ctx, px0, cy - phh / 2, pw, phh, 3); ctx.fill(); ctx.restore(); A.text(ctx, '金属（逸出功 W₀=' + fmt(W0, 2) + ' eV）', px0 - 14, cy + phh / 2 + 24, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
    // 入射光
    for (var j = 0; j < 7; j++) { var yy2 = cy - 70 + j * 22; ctx.save(); ctx.strokeStyle = 'rgba(255,209,102,' + (0.25 + inten / 140) + ')'; ctx.lineWidth = 2; ctx.beginPath(); for (var k = 0; k <= 30; k++) { var xx2 = 30 + k * 4.2, yv = yy2 + Math.sin(k * 0.8 + t * 6 + j) * 5; if (k === 0) ctx.moveTo(xx2, yv); else ctx.lineTo(xx2, yv); } ctx.stroke(); ctx.restore(); }
    A.text(ctx, '入射光 f=' + fmt(f, 1) + '×10¹⁴ Hz，光强 ' + fmt(inten, 0) + '%', 26, 34, C.gold, '600 12px ui-monospace, monospace');
    // 电子发射
    if (emit) for (var e = 0; e < Math.round(2 + inten * 0.06); e++) { var ex = px0 + 26 + ((t * 60 + e * 33) % (w * 0.42)), ey = cy - 40 + (e % 5) * 22 - ((t * 30 + e * 17) % 40); A.circle(ctx, ex, ey, 4.5, C.cyan, C.cyan, 1.2); A.text(ctx, 'e⁻', ex + 8, ey - 6, C.cyan, '10px ui-monospace, monospace'); }
    else A.pill(ctx, 'f < f₀（极限频率）：不发射电子', 12, 56, C.coral);
    A.pill(ctx, emit ? 'f > f₀：发射光电子，光强只影响电子数' : 'f < f₀：无论光多强都不发生光电效应', 12, 10, emit ? C.gold : C.coral);
    return { phen: '光照射金属，只有光子频率大于极限频率（hν>W₀）时才有光电子逸出；光电子最大初动能随入射光频率增大而增大，与光强无关；光强只影响单位时间逸出的光电子数（饱和光电流）', num: '入射光频率 f=' + fmt(f, 1) + '×10¹⁴ Hz，逸出功 W₀=' + fmt(W0, 2) + ' eV；极限频率 f₀=W₀/h=' + fmt(W0 / 4.136 * 10, 2) + '×10¹⁴ Hz；hν=' + fmt(hf, 2) + ' eV，' + (emit ? 'Ekmax=hν−W₀=' + fmt(Ek, 2) + ' eV，遏止电压 Uc=Ekmax/e=' + fmt(Us, 2) + ' V' : 'hν<W₀，无光电子逸出；增大光强也不能改变单个光子能量') + '；光电效应方程 Ekmax=hν−W₀，爱因斯坦光子说解释；I-U 图像中遏止电压只由频率决定，饱和电流由光强决定' };
  }

  // ================= 放射性与核能 =================
  function drawDecay(ctx, env, task, s, t) {
    var w = env.w, h = env.h, mode = task.mode || 'decay';
    if (mode === 'rays') {
      var field = s.field != null ? s.field : 1, y0 = h * 0.4, sx = w * 0.12;
      ctx.save(); ctx.fillStyle = 'rgba(155,178,189,0.6)'; A.rc(ctx, sx - 18, y0 - 28, 36, 56, 5); ctx.fill(); ctx.restore();
      // 三个射线束
      var rays = [{ name: 'α', col: C.coral, dy: field ? -26 : 0, thick: 4, stop: 0.22 }, { name: 'β', col: C.cyan, dy: field ? 46 : 0, thick: 2.5, stop: 0.5 }, { name: 'γ', col: C.gold, dy: 0, thick: 2, stop: 0.9 }];
      rays.forEach(function (r, i) { var ey = y0 - 22 + i * 22 + r.dy * 0.4, ex = sx + 18 + (w - sx - 100) * r.stop; ctx.save(); ctx.strokeStyle = r.col; ctx.lineWidth = r.thick; ctx.beginPath(); if (field && r.name === 'α') ctx.quadraticCurveTo((sx + ex) / 2, ey - 28, ex, ey - 14); else if (field && r.name === 'β') ctx.quadraticCurveTo((sx + ex) / 2, ey + 30, ex, ey + 28); else ctx.moveTo(sx + 18, ey); if (!(field && r.name !== 'γ')) ctx.lineTo(ex, ey); ctx.stroke(); ctx.restore(); A.text(ctx, r.name, ex + 8, ey + 2, r.col, '700 13px ui-monospace, monospace'); });
      // 阻挡层
      [[0.34, '纸', 0], [0.56, '铝板', 0], [0.78, '铅板', 0]].forEach(function (b) { var bx = sx + 40 + (w - sx - 140) * (b[0] - 0.1); A.line(ctx, bx, y0 - 60, bx, y0 + 90, 'rgba(200,225,235,0.6)', 5); A.text(ctx, b[1], bx, y0 + 108, C.muted, '11px ui-sans-serif, system-ui, sans-serif', 'center'); });
      A.pill(ctx, 'α：氦核 ⁴₂He（+2e），电离最强、穿透最弱（一张纸挡住）', 12, 10, C.gold);
      A.text(ctx, 'β：高速电子（−e），电离较弱、可穿透几毫米铝板；γ：高频电磁波，电离最弱、穿透最强（需铅板屏蔽）', 16, h - 28, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
      return { phen: '天然放射现象中三种射线在电场/磁场中偏转不同：α 带正电偏转较弱，β 带负电偏转较强，γ 不带电不偏转；α 电离能力最强、穿透最弱，γ 穿透最强', num: 'α 射线：⁴₂He 核流，速度约 0.1c，电离强、贯穿弱（纸可挡）；β 射线：高速电子流，速度接近 c，电离较弱、穿透较强（几 mm 铝）；γ 射线：波长极短的高能光子，电离弱、穿透极强（需 cm 级铅）；α 衰变质量数减 4、电荷数减 2；β 衰变质量数不变、电荷数加 1；半衰期由核自身决定，与温度、压强、化学状态无关' };
    }
    if (mode === 'nuclear') {
      var dm = s.dm != null ? s.dm : 0.2, EMeV = dm * 931.5, EJ = EMeV * 1.602e-13;
      var cx = w / 2, cy = h * 0.44;
      // 反应物核 → 生成物 + 能量
      var nBefore = task.kind === 'fission' ? 1 : 4, nAfter = task.kind === 'fission' ? 2 : 1;
      for (var i = 0; i < nBefore; i++) { A.circle(ctx, w * 0.2 + i * 18, cy, 20, C.cyan, 'rgba(79,220,247,0.25)', 2); A.text(ctx, task.kind === 'fission' ? 'U' : 'H', w * 0.2 + i * 18, cy + 4, C.white, '700 10px ui-monospace, monospace', 'center'); }
      A.arrow(ctx, w * 0.36, cy, w * 0.52, cy, C.gold, 3);
      for (var j = 0; j < nAfter; j++) { A.circle(ctx, w * 0.6 + j * 44, cy + (j ? 14 : -8), 20, C.gold, 'rgba(255,209,102,0.25)', 2); A.text(ctx, task.kind === 'fission' ? 'Ba/Kr' : 'He', w * 0.6 + j * 44, cy + (j ? 18 : -4), C.white, '700 9px ui-monospace, monospace', 'center'); }
      for (var k = 0; k < 5; k++) { var ax = w * 0.86 + Math.cos(k * 0.9 + t) * 38, ay = cy + Math.sin(k * 1.1 + t) * 30; A.circle(ctx, ax, ay, 5 + (k % 2) * 2, C.coral, C.coral, 1); }
      A.text(ctx, '质量亏损 Δm=' + fmt(dm, 3) + ' u → 释放能量 ΔE=Δm·c²=' + fmt(EMeV, 1) + ' MeV', w / 2, cy + 108, C.gold, '600 12px ui-monospace, monospace', 'center');
      A.pill(ctx, (task.kind === 'fission' ? '重核裂变：链式反应需达到临界体积' : '轻核聚变：需超高温使核具有足够动能克服库仑斥力') + ' · E=Δmc²', 12, 10, C.gold);
      return { phen: task.phenomenon || '重核裂变或轻核聚变时，反应后总质量小于反应前总质量（质量亏损），减少的质量按 E=Δmc² 转化为核能释放', num: (task.reaction || '核反应方程') + '；质量亏损 Δm=' + fmt(dm, 3) + ' u → 释放核能 ΔE=Δm·c²=' + fmt(EMeV, 1) + ' MeV=' + EMeV.toExponential(2) + ' MeV≈' + fmt(EJ * 1e12, 2) + '×10⁻¹² J（1 u 对应 931.5 MeV）；比结合能越大原子核越稳定，中等质量核比结合能最大；核反应遵循质量数守恒、电荷数守恒，质量不守恒但能量-质量总量守恒' };
    }
    // decay
    var tHalf = s.t != null ? s.t : 2, N0 = 240, remain = Math.round(N0 * Math.pow(0.5, tHalf)), cols = 20, rows = 12, gx0 = (w - cols * 22) / 2, gy0 = 64;
    for (var p = 0; p < N0; p++) { var col = p % cols, row = Math.floor(p / cols), xx = gx0 + col * 22, yy = gy0 + row * 24; var alive = (p * 7919 % 1000) / 1000 < Math.pow(0.5, tHalf); A.circle(ctx, xx, yy, 6.5, alive ? C.gold : 'rgba(155,178,189,0.35)', alive ? 'rgba(255,209,102,0.85)' : 'rgba(155,178,189,0.25)', 1.2); }
    var px = w * 0.82, py = gy0 + 40; A.legend;
    A.rect && 0;
    ctx.save(); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = C.muted; ctx.font = '11px ui-monospace, monospace'; ctx.fillText('未衰变', px + 12, py + 4); ctx.fillStyle = 'rgba(155,178,189,0.4)'; ctx.beginPath(); ctx.arc(px, py + 26, 6, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = C.muted; ctx.fillText('已衰变', px + 12, py + 30); ctx.restore();
    A.pill(ctx, 't = ' + fmt(tHalf, 2) + ' 个半衰期 · 剩余 ' + fmt(remain / N0 * 100, 1) + '%', 12, 10, C.gold);
    A.text(ctx, '半衰期是大量原子核的统计规律：每经过一个半衰期，未衰变的核数减半', 16, h - 26, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
    return { phen: '放射性元素的原子核有半数发生衰变所需的时间叫半衰期；经过 n 个半衰期，未衰变核数为 N₀(1/2)ⁿ。单个核何时衰变不可预测，半衰期是大量核的统计规律', num: '初始核数 N₀=240（示意），经过 t=' + fmt(tHalf, 2) + ' 个半衰期 → 剩余 N=N₀·(1/2)^t≈' + remain + ' 个（' + fmt(remain / N0 * 100, 1) + '%），已衰变 ' + (N0 - remain) + ' 个（' + fmt((1 - remain / N0) * 100, 1) + '%）；剩余质量 m=m₀(1/2)^(t/T)；半衰期由原子核内部因素决定，不随温度、压强、化学状态改变；α 衰变：A→A−4，Z→Z−2；β 衰变：A 不变，Z→Z+1' };
  }

  A.register('particles.gas', { draw: drawGas });
  A.register('particles.thermo', { draw: drawThermo });
  A.register('particles.energy', { draw: drawEnergy });
  A.register('particles.equilibrium', { draw: drawEquilibrium });
  A.register('particles.acidbase', { draw: drawAcid });
  A.register('particles.ion', { draw: drawIon });
  A.register('particles.transport', { draw: drawTransport });
  A.register('particles.bio', { draw: drawBio });
  A.register('particles.neuron', { draw: drawNeuron });
  A.register('particles.quantum', { draw: drawQuantum });
  A.register('particles.decay', { draw: drawDecay });
})();
