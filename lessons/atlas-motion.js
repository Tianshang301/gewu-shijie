/* 格物视界 · 动力学 / 运动学 / 振动与波 / 带电粒子 / 光学引擎 */
(function () {
  'use strict';
  var A = Atlas, C = LessonShell.COL, clamp = A.clamp, fmt = A.fmt;
  function arrow(ctx, x1, y1, x2, y2, col, lw, dash) { A.arrow(ctx, x1, y1, x2, y2, col, lw, dash); }
  function labels(ctx, x, y, arr, col, lh) { arr.forEach(function (s, i) { A.text(ctx, s, x, y + i * (lh || 17), col || C.muted, '11px ui-sans-serif, system-ui, sans-serif'); }); }

  // ===== 匀变速直线 / 追及 =====
  function drawLinear(ctx, env, task, s, t) {
    var w = env.w, h = env.h, x0 = s.x0 != null ? s.x0 : 0, v0 = s.v0 != null ? s.v0 : 4, acc = s.a != null ? s.a : -1;
    var T = task.Tmax || 6, tc = t % T, x = x0 + v0 * tc + 0.5 * acc * tc * tc, v = v0 + acc * tc;
    var two = task.two, x2 = s.x2 != null ? s.x2 : 10, v2 = s.v2 != null ? s.v2 : 2, a2 = s.a2 != null ? s.a2 : 0;
    var xEnd = (two ? Math.max(x, x2, x0, s.x2) : Math.max(Math.abs(x), Math.abs(x0), Math.abs(v0) * T * 0.5, 6)) + 4;
    var minX = Math.min(0, x0, two ? s.x2 : 0) - 2, maxX = xEnd, lineY = h * 0.54;
    var m = A.mapBox(42, 0, w - 78, 1, minX, maxX, 0, 1);
    A.line(ctx, m.X(minX), lineY, m.X(maxX), lineY, 'rgba(200,225,235,0.5)', 2);
    var step = Math.max(1, Math.round((maxX - minX) / 10));
    for (var i = Math.ceil(minX); i <= maxX; i += step) { A.line(ctx, m.X(i), lineY - 5, m.X(i), lineY + 5, 'rgba(200,225,235,0.4)', 1); A.text(ctx, String(i), m.X(i), lineY + 22, C.muted, '10px ui-monospace, monospace', 'center'); }
    var bx = m.X(x), by = lineY - 30;
    ctx.save(); ctx.fillStyle = 'rgba(79,220,247,0.85)'; A.rc(ctx, bx - 17, by - 14, 34, 28, 5); ctx.fill(); ctx.restore();
    A.text(ctx, task.obj || '物块', bx, by + 4, C.stage, '700 11px ui-sans-serif, system-ui, sans-serif', 'center');
    if (Math.abs(v) > 0.05) arrow(ctx, bx, by - 22, bx + clamp(v * 7, -80, 80), by - 22, C.cyan, 2.4);
    A.text(ctx, 'v=' + fmt(v, 2), bx, by - 42, C.cyan, '600 11px ui-monospace, monospace', 'center');
    if (two) {
      var bx2 = m.X(x2 + v2 * tc + 0.5 * a2 * tc * tc), by2 = lineY - 30;
      ctx.save(); ctx.fillStyle = 'rgba(255,209,102,0.9)'; A.rc(ctx, bx2 - 15, by2 - 12, 30, 24, 5); ctx.fill(); ctx.restore();
      A.text(ctx, task.obj2 || '乙', bx2, by2 + 4, C.stage, '700 11px ui-sans-serif, system-ui, sans-serif', 'center');
    }
    var vmax = Math.max(Math.abs(v0), Math.abs(v), 1) * 1.25 + 1, vmin = Math.min(0, v, v0) - 1;
    var mp = A.mapBox(50, h * 0.68, w - 96, h * 0.23, 0, T, vmin, vmax);
    A.line(ctx, mp.x, mp.Y(0), mp.x + mp.w, mp.Y(0), 'rgba(200,225,235,0.45)', 1.2); A.line(ctx, mp.x, mp.y, mp.x, mp.y + mp.h, 'rgba(200,225,235,0.45)', 1.2);
    A.line(ctx, mp.X(0), mp.Y(v0), mp.X(T), mp.Y(v0 + acc * T), C.gold, 2); A.dot(ctx, mp.X(tc), mp.Y(v), 4.5, C.gold);
    A.text(ctx, 'v-t 图：斜率 = 加速度 a', mp.x + 6, mp.y + 14, C.muted, '11px ui-monospace, monospace');
    var info = 't=' + fmt(tc, 2) + ' s，x=' + fmt(x, 2) + ' m，v=' + fmt(v, 2) + ' m/s，a=' + fmt(acc, 2) + ' m/s²';
    if (task.paper) info += '；纸带逐差 Δx=aT²=' + fmt(acc * (s.dt || 0.5) * (s.dt || 0.5), 3) + ' m（T=' + fmt(s.dt || 0.5, 2) + ' s）';
    if (two) {
      var gx = (x2 + v2 * tc + 0.5 * a2 * tc * tc) - x, d0 = s.x2 - s.x0, dv = v2 - v0, da = 0.5 * (a2 - acc), meet = null;
      if (Math.abs(da) > 1e-9) { var D = dv * dv - 4 * da * d0; if (D >= 0) { var rs = [(-dv + Math.sqrt(D)) / (2 * da), (-dv - Math.sqrt(D)) / (2 * da)].filter(function (r) { return r >= 0; }).sort(function (a, b) { return a - b; }); if (rs.length) meet = rs[0]; } }
      else if (Math.abs(dv) > 1e-9 && -d0 / dv >= 0) meet = -d0 / dv;
      info = 't=' + fmt(tc, 2) + ' s，甲 x=' + fmt(x, 2) + ' m，乙 x=' + fmt(x2 + v2 * tc + 0.5 * a2 * tc * tc, 2) + ' m，间距=' + fmt(gx, 2) + ' m；' + (meet != null ? '相遇时刻≈' + fmt(meet, 2) + ' s' : '非负时间内不相遇（注意速度相等临界）');
    }
    return { phen: task.two ? '两物体在同一直线上运动：速度相等常是距离最大/最小的临界条件' : (acc < 0 && v * v0 < 0 ? '物块先减速到 0 再反向加速，v-t 图穿过时间轴' : '物块沿直线运动，上方箭头表示瞬时速度，下方 v-t 图斜率等于加速度'), num: info };
  }

  // ===== 抛体运动 =====
  function drawProjectile(ctx, env, task, s, t) {
    var w = env.w, h = env.h, v0 = s.v0 != null ? s.v0 : 20, ang = (s.angle != null ? s.angle : 45) * Math.PI / 180, g = s.g != null ? s.g : 9.8, h0 = s.h0 != null ? s.h0 : 0;
    var vx = v0 * Math.cos(ang), vy = v0 * Math.sin(ang), T = (vy + Math.sqrt(vy * vy + 2 * g * h0)) / g, R = vx * T, H = h0 + vy * vy / (2 * g);
    var tc = t % (T * 1.25 + 0.4); tc = Math.min(tc, T);
    var m = A.mapBox(48, 38, w - 78, h - 98, 0, Math.max(R, 1) * 1.12, 0, Math.max(H, h0, 1) * 1.28 + 1);
    A.drawAxes(ctx, m, { labels: false, gx: A.niceStep(Math.max(R, 1) * 1.12, 5), gy: A.niceStep(Math.max(H, 1) * 1.28 + 1, 4) });
    var pts = []; for (var i = 0; i <= 80; i++) { var tt = T * i / 80; pts.push([vx * tt, h0 + vy * tt - 0.5 * g * tt * tt]); }
    ctx.save(); ctx.strokeStyle = 'rgba(255,209,102,0.38)'; ctx.lineWidth = 1.6; ctx.setLineDash([5, 4]); ctx.beginPath(); pts.forEach(function (p, i) { if (i === 0) ctx.moveTo(m.X(p[0]), m.Y(p[1])); else ctx.lineTo(m.X(p[0]), m.Y(p[1])); }); ctx.stroke(); ctx.restore();
    var cx = vx * tc, cy = h0 + vy * tc - 0.5 * g * tc * tc, vx2 = vx, vy2 = vy - g * tc, nseg = Math.max(1, Math.round(80 * tc / T));
    ctx.save(); ctx.strokeStyle = 'rgba(79,220,247,0.7)'; ctx.lineWidth = 2; ctx.beginPath(); for (var j = 0; j <= nseg; j++) { var t3 = tc * j / nseg, xx = vx * t3, yy = h0 + vy * t3 - 0.5 * g * t3 * t3; if (j === 0) ctx.moveTo(m.X(xx), m.Y(yy)); else ctx.lineTo(m.X(xx), m.Y(yy)); } ctx.stroke(); ctx.restore();
    A.dot(ctx, m.X(cx), m.Y(cy), 5.5, C.gold);
    var sc = 26 / Math.max(v0, 1);
    arrow(ctx, m.X(cx), m.Y(cy), m.X(cx) + vx2 * sc, m.Y(cy), C.mint, 2); arrow(ctx, m.X(cx), m.Y(cy), m.X(cx), m.Y(cy) - vy2 * sc, C.coral, 2); arrow(ctx, m.X(cx), m.Y(cy), m.X(cx) + vx2 * sc, m.Y(cy) - vy2 * sc, C.cyan, 2.3);
    A.text(ctx, 'vₓ', m.X(cx) + vx2 * sc * 0.55, m.Y(cy) + 15, C.mint, '11px ui-monospace, monospace'); A.text(ctx, 'v_y', m.X(cx) - 32, m.Y(cy) - vy2 * sc * 0.55, C.coral, '11px ui-monospace, monospace');
    var ta = vy / g; if (ta > 0) A.text(ctx, '最高点 H=' + fmt(H, 2) + ' m', m.X(vx * ta), m.Y(H) - 12, C.gold, '11px ui-monospace, monospace', 'center');
    A.line(ctx, m.X(R), m.Y(0), m.X(R), m.Y(0) - 20, C.muted, 1.2, [3, 3]); A.text(ctx, 'R=' + fmt(R, 2) + ' m', m.X(R), m.Y(0) + 22, C.cyan, '600 11px ui-monospace, monospace', 'center');
    A.pill(ctx, 't=' + fmt(tc, 2) + ' s · 速度方向 ' + fmt(Math.atan2(Math.abs(vy2), Math.max(1e-9, Math.abs(vx2))) * 180 / Math.PI, 1) + '°', 12, 10, C.gold, null, '600 11px ui-monospace, monospace');
    return { phen: task.phenomenon || '平抛/斜抛分解为水平匀速与竖直匀变速：虚线为完整轨迹，实线为已走过的路径', num: '当前 t=' + fmt(tc, 2) + ' s：x=' + fmt(cx, 2) + ' m，y=' + fmt(cy, 2) + ' m，vₓ=' + fmt(vx2, 2) + ' m/s，v_y=' + fmt(vy2, 2) + ' m/s；飞行时间=' + fmt(T, 2) + ' s，射高 H=' + fmt(H, 2) + ' m，射程 R=' + fmt(R, 2) + ' m' };
  }

  // ===== 小船渡河 =====
  function drawBoat(ctx, env, task, s, t) {
    var w = env.w, h = env.h, v1 = s.v1 != null ? s.v1 : 4, v2 = s.v2 != null ? s.v2 : 3, d = s.d != null ? s.d : 60, th = (s.theta != null ? s.theta : 90) * Math.PI / 180;
    var vx = v1 * Math.cos(th) + v2, vy = v1 * Math.sin(th), T = d / Math.max(0.01, vy), drift = vx * T;
    var m = A.mapBox(76, 46, w - 120, h - 112, -10, Math.max(d + 20, 70), -10, Math.max(Math.abs(drift) + 20, 70));
    ctx.save(); ctx.fillStyle = 'rgba(79,220,247,0.07)'; ctx.fillRect(m.X(-10), m.Y(10), m.X(10) - m.X(-10), m.Y(-10) - m.Y(10)); ctx.restore();
    A.line(ctx, m.X(-10), m.Y(0), m.X(10), m.Y(0), 'rgba(200,225,235,0.65)', 1.6); A.line(ctx, m.X(-10), m.Y(d), m.X(10), m.Y(d), 'rgba(200,225,235,0.65)', 1.6);
    A.text(ctx, '出发点', m.x + 4, m.Y(0) + 16, C.muted, '11px ui-sans-serif, system-ui, sans-serif'); A.text(ctx, '河宽 d=' + fmt(d, 0) + ' m', m.x + 4, m.Y(d) - 8, C.cyan, '11px ui-monospace, monospace');
    var ox = m.X(0), oy = m.Y(0), sc = 15;
    arrow(ctx, ox, oy, ox + v1 * Math.cos(th) * sc, oy - v1 * Math.sin(th) * sc, C.gold, 2.3); A.text(ctx, 'v船', ox + v1 * Math.cos(th) * sc + 4, oy - v1 * Math.sin(th) * sc, C.gold, '600 11px ui-monospace, monospace');
    arrow(ctx, ox, oy, ox + vx * sc, oy - vy * sc, C.mint, 2.5); A.text(ctx, '合速度', ox + vx * sc + 4, oy - vy * sc + 10, C.mint, '11px ui-monospace, monospace');
    var pct = Math.min(1, ((t % 4) / 4) * 1.15);
    A.line(ctx, ox, oy, m.X(drift * pct), m.Y(d * pct), 'rgba(255,209,102,0.75)', 2.2, [6, 4]);
    ctx.save(); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.ellipse(m.X(drift * pct), m.Y(d * pct), 12, 5, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    var tmin = d / v1, driftMin = v2 * tmin, canShortest = v1 > v2;
    A.pill(ctx, '渡河时间 t=' + fmt(T, 2) + ' s' + (vy <= 0.01 ? '（无法渡河）' : ''), 12, 10, C.gold);
    A.text(ctx, '漂移 x=' + fmt(drift, 2) + ' m', clamp(m.X(drift), 60, w - 80), m.Y(d) - 20, C.coral, '600 11px ui-monospace, monospace');
    return { phen: '船的实际速度是船速与水流速度的矢量和；垂直河岸的分速度决定渡河时间，水流速度只造成沿河漂移', num: 'v船=' + fmt(v1, 2) + ' m/s，v水=' + fmt(v2, 2) + ' m/s，θ=' + fmt(th * 180 / Math.PI, 0) + '°；渡河时间=' + fmt(T, 2) + ' s，漂移=' + fmt(drift, 2) + ' m；最短时间 tmin=d/v船=' + fmt(tmin, 2) + ' s（船头垂直河岸，漂移 ' + fmt(driftMin, 2) + ' m）；' + (canShortest ? 'v船>v水，可合速度垂直河岸，最短位移为河宽 d（合速度需斜向上游，cosθ=−v水/v船）' : 'v船<v水，不能垂直渡河；最短位移时合速度与船速垂直，位移=d·v水/v船') };
  }

  // ===== 圆周运动 =====
  function drawCircular(ctx, env, task, s, t) {
    var w = env.w, h = env.h, mode = task.mode || 'basic', cx = w / 2, cy = h / 2 + 6, R = Math.min(w, h) * 0.27, th = t * 1.6;
    if (mode === 'belt') {
      var R1 = s.R1 != null ? s.R1 : 2, R2 = s.R2 != null ? s.R2 : 1, w1 = s.w1 != null ? s.w1 : 4, unit = Math.min((w - 120) / (R1 * 2 + R2 * 2 + 1), (h - 120) / (Math.max(R1, R2) * 2 + 0.6));
      var c1 = [70 + R1 * unit, 76 + R1 * unit], c2 = [c1[0] + R1 * unit + 50 + R2 * unit, c1[1]];
      A.circle(ctx, c1[0], c1[1], R1 * unit, C.cyan, 'rgba(79,220,247,0.06)', 2.4); A.circle(ctx, c2[0], c2[1], R2 * unit, C.gold, 'rgba(255,209,102,0.08)', 2.4);
      A.dot(ctx, c1[0], c1[1], 3.5, C.cyan); A.dot(ctx, c2[0], c2[1], 3.5, C.gold);
      A.line(ctx, c1[0], c1[1] - R1 * unit, c2[0], c2[1] - R2 * unit, 'rgba(240,247,249,0.65)', 2); A.line(ctx, c1[0], c1[1] + R1 * unit, c2[0], c2[1] + R2 * unit, 'rgba(240,247,249,0.65)', 2);
      A.text(ctx, '主动轮 R₁=' + fmt(R1, 2) + '，ω₁=' + fmt(w1, 2), c1[0] - 44, c1[1] - R1 * unit - 16, C.cyan, '11px ui-monospace, monospace'); A.text(ctx, '从动轮 R₂=' + fmt(R2, 2), c2[0] - 30, c2[1] - R2 * unit - 16, C.gold, '11px ui-monospace, monospace');
      var v = w1 * R1, w2 = v / R2;
      A.text(ctx, '皮带不打滑：边缘线速度相等 v=ω₁R₁=ω₂R₂', 16, h - 30, C.muted, '12px ui-sans-serif, system-ui, sans-serif');
      A.pill(ctx, '同轴 ω 相同 · 皮带 v 相同', 12, 10, C.gold);
      return { phen: '皮带传动时两轮边缘各点线速度大小相等；同轴转动的点角速度相等', num: 'v=ω₁R₁=' + fmt(v, 3) + ' m/s；从动轮 ω₂=' + fmt(w2, 3) + ' rad/s；T₁=' + fmt(2 * Math.PI / w1, 3) + ' s，T₂=' + fmt(2 * Math.PI / w2, 3) + ' s；ω₁:ω₂=R₂:R₁=' + fmt(R2 / R1, 2) + ':1；n₁:n₂=ω₁:ω₂' };
    }
    if (mode === 'conical') {
      var L = s.L != null ? s.L : 2, ang = (s.theta != null ? s.theta : 30) * Math.PI / 180, g = s.g != null ? s.g : 9.8, rr = L * Math.sin(ang), vv = Math.sqrt(g * rr * Math.tan(ang)), omg = vv / rr, Ts = 2 * Math.PI / omg;
      var px = cx + R * Math.sin(ang) * Math.cos(th), py = cy + R * 0.34 + R * Math.sin(ang) * 0.3 * Math.sin(th);
      A.line(ctx, cx, 34, cx, cy + R * 0.34, 'rgba(200,225,235,0.5)', 1.4, [4, 4]);
      ctx.save(); ctx.strokeStyle = 'rgba(255,209,102,0.35)'; ctx.beginPath(); ctx.ellipse(cx, cy + R * 0.34, R * Math.sin(ang), R * Math.sin(ang) * 0.3, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      A.line(ctx, cx, 34, px, py, C.cyan, 2.2); A.dot(ctx, px, py, 5.5, C.gold);
      arrow(ctx, px, py, cx, py, C.coral, 2); arrow(ctx, px, py, px, py + 28, C.mint, 2);
      A.text(ctx, 'F向', (px + cx) / 2, py - 8, C.coral, '11px ui-monospace, monospace', 'center'); A.text(ctx, 'mg', px + 8, py + 24, C.mint, '11px ui-monospace, monospace');
      A.pill(ctx, '圆锥摆：F向 = mg·tanθ', 12, 10, C.gold);
      return { phen: '小球在水平面内做匀速圆周运动：重力与拉力的合力水平指向圆心，轨迹是水平圆', num: '摆线长 L=' + fmt(L, 2) + ' m，与竖直夹角 θ=' + fmt(ang * 180 / Math.PI, 0) + '°，半径 r=L sinθ=' + fmt(rr, 3) + ' m；v=√(g r tanθ)=' + fmt(vv, 3) + ' m/s，ω=' + fmt(omg, 3) + ' rad/s，T=' + fmt(Ts, 3) + ' s' };
    }
    if (mode === 'vertical') {
      var r2 = s.r != null ? s.r : 0.6, g2 = s.g != null ? s.g : 9.8, vb = s.vb != null ? s.vb : 5, m2 = s.m != null ? s.m : 0.5, vc = Math.sqrt(5 * g2 * r2), vt = Math.sqrt(Math.max(0, vb * vb - 4 * g2 * r2));
      var phase = t * 1.4, px2 = cx + R * Math.sin(phase), py2 = cy + R * Math.cos(phase);
      A.circle(ctx, cx, cy, R, 'rgba(200,225,235,0.55)', null, 1.8); A.dot(ctx, cx, cy, 3, C.muted); A.line(ctx, cx, cy, px2, py2, 'rgba(255,209,102,0.65)', 1.8); A.dot(ctx, px2, py2, 5.5, C.gold);
      var Ftop = m2 * vt * vt / r2 - m2 * g2, Fbot = m2 * vb * vb / r2 + m2 * g2;
      A.pill(ctx, '轻绳模型最高点临界：v顶 ≥ √(gr)', 12, 10, C.gold);
      labels(ctx, 16, h - 56, ['最高点临界速度 √(gr)=' + fmt(Math.sqrt(g2 * r2), 2) + ' m/s', '本组 v顶=' + fmt(vt, 2) + ' m/s；绳张力 T顶=' + fmt(Ftop, 1) + ' N，T底=' + fmt(Fbot, 1) + ' N', '若为轻杆，最高点速度可降到 0，杆可提供支持力'], C.muted, 16);
      return { phen: '竖直面圆周运动：最低点绳张力最大，最高点绳张力最小；轻绳在最高点必须 v≥√(gr) 才不脱离轨道', num: 'r=' + fmt(r2, 2) + ' m，最低点速度 v底=' + fmt(vb, 2) + ' m/s；v顶=√(v底²−4gr)=' + fmt(vt, 3) + ' m/s；T底=m(v底²/r+g)=' + fmt(Fbot, 2) + ' N，T顶=m(v顶²/r−g)=' + fmt(Ftop, 2) + ' N' + (vt * vt < g2 * r2 ? '（v顶<√(gr)，轻绳会松弛，不能通过最高点）' : '（能通过最高点）') };
    }
    var rr2 = s.r != null ? s.r : 2, om = s.omega != null ? s.omega : 2, mm = s.m != null ? s.m : 1, v2 = om * rr2, T2 = 2 * Math.PI / om, an = om * om * rr2, Fn = mm * an;
    var px3 = cx + R * Math.cos(th), py3 = cy + R * Math.sin(th);
    A.circle(ctx, cx, cy, R, 'rgba(200,225,235,0.5)', null, 1.6); A.dot(ctx, cx, cy, 3, C.muted); A.line(ctx, cx, cy, px3, py3, 'rgba(255,209,102,0.7)', 2);
    arrow(ctx, px3, py3, px3 - Math.cos(th) * 46, py3 - Math.sin(th) * 46, C.coral, 2.3); A.text(ctx, 'F向', px3 - Math.cos(th) * 58, py3 - Math.sin(th) * 58 + 4, C.coral, '600 11px ui-monospace, monospace');
    arrow(ctx, px3, py3, px3 - Math.sin(th) * 40, py3 + Math.cos(th) * 40, C.cyan, 2.2); A.text(ctx, 'v', px3 - Math.sin(th) * 48, py3 + Math.cos(th) * 48, C.cyan, '600 12px ui-monospace, monospace'); A.dot(ctx, px3, py3, 5.5, C.gold);
    A.pill(ctx, 'ω=' + fmt(om, 2) + ' rad/s · r=' + fmt(rr2, 2) + ' m', 12, 10, C.gold);
    return { phen: '做匀速圆周运动的小球速度始终沿切线，向心加速度/向心力始终指向圆心，只改变速度方向不改变大小', num: '半径 r=' + fmt(rr2, 2) + ' m，ω=' + fmt(om, 2) + ' rad/s；v=ωr=' + fmt(v2, 3) + ' m/s，T=2π/ω=' + fmt(T2, 3) + ' s，a=ω²r=' + fmt(an, 2) + ' m/s²，F=mω²r=' + fmt(Fn, 2) + ' N；转速 n=1/T=' + fmt(1 / T2, 3) + ' r/s' };
  }

  // ===== 天体运动 =====
  function drawOrbit(ctx, env, task, s, t) {
    var w = env.w, h = env.h, mode = task.mode || 'satellite', cx = w / 2, cy = h / 2 + 8;
    if (mode === 'binary') {
      var m1 = s.m1 != null ? s.m1 : 2, m2 = s.m2 != null ? s.m2 : 1, L = s.L != null ? s.L : 4, r1 = L * m2 / (m1 + m2), r2 = L * m1 / (m1 + m2), R = Math.min(w, h) * 0.24, sc = R / Math.max(r1, r2, 1e-6), ph = t * 1.1;
      var x1 = cx - r1 * sc * Math.cos(ph), y1 = cy - r1 * sc * Math.sin(ph), x2 = cx + r2 * sc * Math.cos(ph), y2 = cy + r2 * sc * Math.sin(ph);
      A.circle(ctx, cx, cy, 4, C.muted, C.muted, 1); A.line(ctx, x1, y1, x2, y2, 'rgba(200,225,235,0.35)', 1.4, [4, 4]);
      A.circle(ctx, x1, y1, Math.max(8, Math.sqrt(m1) * 10), C.cyan, C.cyan, 1.2); A.circle(ctx, x2, y2, Math.max(7, Math.sqrt(m2) * 9), C.gold, C.gold, 1.2);
      A.text(ctx, 'm₁=' + fmt(m1, 2) + '（r₁=' + fmt(r1, 2) + '）', x1 - 28, y1 - 24, C.cyan, '11px ui-monospace, monospace'); A.text(ctx, 'm₂=' + fmt(m2, 2) + '（r₂=' + fmt(r2, 2) + '）', x2 + 4, y2 + 24, C.gold, '11px ui-monospace, monospace');
      var T = 2 * Math.PI * Math.sqrt(Math.pow(L, 3) / (m1 + m2));
      A.pill(ctx, '双星：同周期、同角速度，绕共同质心转动', 12, 10, C.gold);
      return { phen: '双星之间万有引力提供各自做圆周运动的向心力，两星始终在连心线两侧绕共同质心同周期转动', num: 'm₁=' + fmt(m1, 2) + '，m₂=' + fmt(m2, 2) + '，间距 L=' + fmt(L, 2) + '；r₁:r₂=m₂:m₁，r₁=' + fmt(r1, 2) + '，r₂=' + fmt(r2, 2) + '，r₁+r₂=L；Gm₁m₂/L²=m₁ω²r₁=m₂ω²r₂；周期（相对单位）T=2π√[L³/(G(m₁+m₂))]∝' + fmt(T, 3) };
    }
    if (mode === 'kepler') {
      var e = clamp(s.e != null ? s.e : 0.5, 0, 0.85), R2 = Math.min(w, h) * 0.3, ccx = w * 0.46, ccy = h * 0.52;
      ctx.save(); ctx.strokeStyle = 'rgba(79,220,247,0.85)'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.ellipse(ccx, ccy, R2, R2 * Math.sqrt(1 - e * e), 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      var sunX = ccx + R2 * e; A.circle(ctx, sunX, ccy, 7, C.gold, C.gold, 1.2); A.text(ctx, '恒星（焦点）', sunX + 10, ccy - 10, C.gold, '11px ui-sans-serif, system-ui, sans-serif');
      function posMA(MA) { var E = MA; for (var i = 0; i < 8; i++) E -= (E - e * Math.sin(E) - MA) / (1 - e * Math.cos(E)); return [ccx + R2 * (Math.cos(E) - e), ccy - R2 * Math.sqrt(1 - e * e) * Math.sin(E)]; }
      var p0 = posMA(0), p1 = posMA(1.1), p2 = posMA(2.2);
      function sector(p, col, alpha) { ctx.save(); ctx.beginPath(); ctx.moveTo(sunX, ccy); ctx.lineTo(p[0], p[1]); ctx.lineTo(p0[0], p0[1]); ctx.closePath(); ctx.fillStyle = col; ctx.globalAlpha = alpha; ctx.fill(); ctx.restore(); }
      sector(p1, C.cyan, 0.28); sector(p2, C.coral, 0.26);
      A.line(ctx, sunX, ccy, p1[0], p1[1], C.cyan, 1.8); A.dot(ctx, p1[0], p1[1], 5, C.cyan); A.line(ctx, sunX, ccy, p2[0], p2[1], C.coral, 1.8); A.dot(ctx, p2[0], p2[1], 5, C.coral);
      A.text(ctx, '相等时间扫过相等面积：近日点快、远日点慢', 16, h - 26, C.muted, '11px ui-sans-serif, system-ui, sans-serif'); A.pill(ctx, '开普勒第二定律', 12, 10, C.gold);
      return { phen: '行星沿椭圆轨道绕恒星运行，恒星在其中一个焦点上；相等时间内扫过的面积相等', num: '离心率 e=' + fmt(e, 2) + '，近日点 a(1−e)=' + fmt(1 - e, 3) + '，远日点 a(1+e)=' + fmt(1 + e, 3) + '；近日点速度/远日点速度=(1+e)/(1−e)=' + fmt((1 + e) / (1 - e), 2) + '；开普勒第三定律 a³/T²=k（由中心天体质量决定）' };
    }
    var r = s.r != null ? s.r : 4.2, GM = 3.986e14, rM = r * 1e7, v = Math.sqrt(GM / rM), T = 2 * Math.PI * rM / v, om = Math.sqrt(GM / Math.pow(rM, 3)), Rmax = Math.min(w, h) * 0.36, px = w / 2, py = h / 2 + 6;
    var rad = 26 + (Rmax - 26) * Math.log(clamp(r, 0.6, 42) / 0.6) / Math.log(42 / 0.6);
    var rTxt = r >= 10 ? fmt(r / 10, 2) + '×10⁸ m' : fmt(r, 2) + '×10⁷ m';
    var tLabel = T >= 48 * 3600 ? fmt(T / 86400, 2) + ' 天' : fmt(T / 3600, 2) + ' h';
    var tNum = T >= 48 * 3600 ? fmt(T / 86400, 2) + ' 天（' + fmt(T / 3600, 1) + ' h）' : fmt(T / 3600, 2) + ' h';
    A.circle(ctx, px, py, 26, C.cyan, 'rgba(79,220,247,0.15)', 2); A.text(ctx, '地球', px, py + 4, C.cyan, '11px ui-sans-serif, system-ui, sans-serif', 'center');
    A.circle(ctx, px, py, rad, 'rgba(200,225,235,0.5)', null, 1.3);
    var ph2 = t * 0.8, sx = px + rad * Math.cos(ph2), sy = py + rad * Math.sin(ph2);
    A.line(ctx, px, py, sx, sy, 'rgba(255,209,102,0.55)', 1.5, [4, 3]); A.dot(ctx, sx, sy, 5.5, C.gold); arrow(ctx, sx, sy, sx - Math.sin(ph2) * 40, sy + Math.cos(ph2) * 40, C.cyan, 2.2);
    A.pill(ctx, 'r=' + rTxt + ' 圆轨道', 12, 10, C.gold);
    labels(ctx, 16, h - 66, ['v=√(GM/r)=' + fmt(v / 1000, 2) + ' km/s；T=' + tLabel + '；ω=' + fmt(om, 5) + ' rad/s', '轨道越高：v 越小、T 越大；GM=gR²（黄金代换）', '变轨：加速→离心到高轨道；减速→向心到低轨道'], C.muted, 16);
    return { phen: '万有引力提供卫星做匀速圆周运动的向心力，轨道半径越大，线速度越小、周期越长', num: '轨道半径 r=' + rTxt + '；v=√(GM/r)=' + fmt(v / 1000, 2) + ' km/s，T=' + tNum + '；第一宇宙速度 v₁≈7.9 km/s；同步卫星周期 24 h、轨道半径约 4.2×10⁷ m' };
  }

  // ===== 斜面 / 连接体 / 电梯 =====
  function drawIncline(ctx, env, task, s, t) {
    var w = env.w, h = env.h, th = (s.theta != null ? s.theta : 30) * Math.PI / 180, mu = s.mu != null ? s.mu : 0.2, m = s.m != null ? s.m : 2, F = s.F != null ? s.F : 0, g = 9.8;
    var ax = w * 0.16, ay = h * 0.7, baseLen = Math.min(w * 0.56, (h * 0.48) / Math.max(0.2, Math.tan(th))), bx2 = ax + baseLen, by2 = ay - baseLen * Math.tan(th);
    ctx.save(); ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx2, ay); ctx.lineTo(bx2, by2); ctx.closePath(); ctx.fillStyle = 'rgba(155,178,189,0.12)'; ctx.fill(); ctx.strokeStyle = 'rgba(200,225,235,0.7)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    function pt(along, perp) { return [ax + along * Math.cos(th) - perp * Math.sin(th), ay - along * Math.sin(th) - perp * Math.cos(th)]; }
    A.line(ctx, ax, ay, bx2, by2, 'rgba(255,209,102,0.7)', 2);
    var blk = pt(baseLen * 0.55, 0), bs = 17;
    ctx.save(); ctx.translate(blk[0], blk[1]); ctx.rotate(-th); ctx.fillStyle = 'rgba(79,220,247,0.35)'; A.rc(ctx, -bs, -bs, bs * 2, bs * 2, 4); ctx.fill(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    var origin = [blk[0], blk[1] - 4], W = m * g, N = W * Math.cos(th) - F * Math.sin(th), fmax = mu * Math.abs(N), motion = F - W * Math.sin(th), f, state;
    if (Math.abs(motion) <= fmax + 1e-9) { f = -motion; state = '静止（静摩擦平衡）'; } else { f = -Math.sign(motion) * fmax; state = motion > 0 ? '沿斜面向上滑动' : '沿斜面向下滑动'; }
    var a = (F - W * Math.sin(th) + f) / m;
    arrow(ctx, origin[0], origin[1], origin[0], origin[1] + 62, C.coral, 2.2); A.text(ctx, 'mg', origin[0] - 26, Math.min(h - 12, origin[1] + 72), C.coral, '600 11px ui-monospace, monospace');
    var nEnd = [origin[0] - Math.sin(th) * 54, origin[1] - Math.cos(th) * 52]; arrow(ctx, origin[0], origin[1], nEnd[0], nEnd[1], C.mint, 2.2); A.text(ctx, 'N', nEnd[0] - 14, nEnd[1] - 4, C.mint, '600 11px ui-monospace, monospace');
    if (Math.abs(f) > 0.05) { var fEnd = [origin[0] + Math.cos(th) * f * 5, origin[1] - Math.sin(th) * f * 5]; arrow(ctx, origin[0], origin[1], fEnd[0], fEnd[1], C.gold, 2.2); A.text(ctx, 'f', fEnd[0] + 4, fEnd[1] - 4, C.gold, '600 11px ui-monospace, monospace'); }
    if (Math.abs(F) > 0.05) { var Fe = [origin[0] + Math.cos(th) * F * 3.5, origin[1] - Math.sin(th) * F * 3.5]; arrow(ctx, origin[0], origin[1], Fe[0], Fe[1], C.magenta, 2.2); A.text(ctx, 'F', Fe[0] - 8, Fe[1] - 6, C.magenta, '600 11px ui-monospace, monospace'); }
    A.text(ctx, 'θ=' + fmt(th * 180 / Math.PI, 0) + '°', ax + 26, ay - 8, C.gold, '11px ui-monospace, monospace'); A.pill(ctx, state, 12, 10, Math.abs(motion) <= fmax + 1e-9 ? C.mint : C.gold);
    return { phen: '对物块受力分析：重力沿斜面、垂直斜面分解；支持力 N=mg cosθ（有沿斜面外力 F 时再分解 F）；摩擦力方向由相对运动趋势决定', num: 'm=' + fmt(m, 2) + ' kg，θ=' + fmt(th * 180 / Math.PI, 0) + '°，μ=' + fmt(mu, 2) + '，F=' + fmt(F, 2) + ' N；mg sinθ=' + fmt(W * Math.sin(th), 2) + ' N，mg cosθ=' + fmt(W * Math.cos(th), 2) + ' N；N=' + fmt(N, 2) + ' N，最大静摩擦≈' + fmt(fmax, 2) + ' N，实际 f=' + fmt(f, 2) + ' N；a=' + fmt(Math.abs(a), 3) + ' m/s²（' + (Math.abs(a) < 1e-6 ? '平衡' : (a > 0 ? '沿斜面向上加速' : '沿斜面向下加速')) + '）' };
  }
  function drawConnected(ctx, env, task, s, t) {
    var w = env.w, h = env.h, m1 = s.m1 != null ? s.m1 : 2, m2 = s.m2 != null ? s.m2 : 1, mu = s.mu != null ? s.mu : 0.2, g = 9.8, a = (m2 * g - mu * m1 * g) / (m1 + m2), T, f = mu * m1 * g;
    if (a < 0) { a = 0; T = m2 * g; } else T = m1 * (a + mu * g);
    var ty = h * 0.34, left = w * 0.16, right = w * 0.62, move = (Math.sin(t * 1.2) * 0.5 + 0.5) * 0.2, x1 = left + 40 + move * 50;
    A.line(ctx, left, ty, right, ty, 'rgba(200,225,235,0.7)', 3); A.circle(ctx, right, ty + 4, 13, 'rgba(200,225,235,0.8)', null, 2);
    ctx.save(); ctx.fillStyle = 'rgba(79,220,247,0.4)'; A.rc(ctx, x1, ty - 42, 62, 40, 5); ctx.fill(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    A.text(ctx, 'm₁=' + fmt(m1, 1) + ' kg', x1 + 31, ty - 18, C.white, '11px ui-monospace, monospace', 'center');
    A.line(ctx, x1 + 62, ty - 22, right, ty - 12, C.gold, 2); A.line(ctx, right + 13, ty + 4, right + 13, h * 0.76, C.gold, 2);
    ctx.save(); ctx.fillStyle = 'rgba(255,209,102,0.4)'; A.rc(ctx, right - 2, h * 0.76, 32, 36, 4); ctx.fill(); ctx.strokeStyle = C.gold; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    A.text(ctx, 'm₂=' + fmt(m2, 1) + ' kg', right + 15, h * 0.76 + 57, C.gold, '11px ui-monospace, monospace', 'center');
    arrow(ctx, x1 + 30, ty - 58, x1 + 80, ty - 58, C.coral, 2.2); A.text(ctx, 'a 共同加速度', x1 + 80, ty - 64, C.coral, '11px ui-monospace, monospace');
    A.text(ctx, '绳张力 T=' + fmt(T, 2) + ' N', left, ty + 28, C.gold, '600 12px ui-monospace, monospace');
    A.text(ctx, '整体法：a=(m₂g−μm₁g)/(m₁+m₂)；隔离 m₁：T−μm₁g=m₁a', 14, h - 28, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
    A.pill(ctx, '连接体：先整体求 a，再隔离求内力', 12, 10, C.gold);
    return { phen: '绳或轻杆连接的物体沿同一方向运动时加速度大小相同；求内力必须隔离其中一个物体列牛顿第二定律', num: 'm₁=' + fmt(m1, 2) + ' kg（桌面 μ=' + fmt(mu, 2) + '），m₂=' + fmt(m2, 2) + ' kg；整体 a=(m₂g−μm₁g)/(m₁+m₂)=' + fmt(a, 3) + ' m/s²' + (a < 0.01 ? '（μ 太大，系统静止，摩擦力为静摩擦，不等于 μN）' : '') + '；绳张力 T=m₂(g−a)=' + fmt(T, 2) + ' N' };
  }
  function drawElevator(ctx, env, task, s, t) {
    var w = env.w, h = env.h, m = s.m != null ? s.m : 60, a = s.a != null ? s.a : 0, g = 9.8, N = m * (g + a), G = m * g, cx = w * 0.5, ey = h * 0.14, eh = h * 0.58, ew = Math.min(w * 0.3, 240), py = ey + eh - 86;
    ctx.save(); ctx.strokeStyle = 'rgba(200,225,235,0.65)'; ctx.lineWidth = 2.5; A.rc(ctx, cx - ew / 2, ey, ew, eh, 4); ctx.stroke(); ctx.restore();
    A.line(ctx, cx, 12, cx, ey, C.muted, 1.5);
    A.rc(ctx, cx - 44, ey + eh - 22, 88, 12, 4); ctx.fillStyle = 'rgba(255,209,102,0.35)'; ctx.fill(); ctx.strokeStyle = C.gold; ctx.lineWidth = 2; ctx.stroke();
    A.circle(ctx, cx, py - 12, 13, C.cyan, C.cyan, 1); A.line(ctx, cx, py + 1, cx, py + 42, C.cyan, 4); A.line(ctx, cx, py + 12, cx - 20, py + 28, C.cyan, 3); A.line(ctx, cx, py + 12, cx + 20, py + 28, C.cyan, 3); A.line(ctx, cx, py + 42, cx - 16, py + 68, C.cyan, 3); A.line(ctx, cx, py + 42, cx + 16, py + 68, C.cyan, 3);
    arrow(ctx, cx + 38, py + 10, cx + 38, py + 10 + Math.min(64, Math.abs(N) / 10), C.mint, 2.2); A.text(ctx, 'N=' + fmt(N, 1) + ' N', cx + 46, py + 40, C.mint, '600 11px ui-monospace, monospace');
    arrow(ctx, cx - 38, py + 10, cx - 38, py + 10 + G / 10, C.coral, 2.2); A.text(ctx, 'G=' + fmt(G, 1) + ' N', cx - 104, py + 44, C.coral, '600 11px ui-monospace, monospace');
    var st = a > 0.05 ? '超重：视重 N>G，加速度向上' : a < -0.05 ? '失重：视重 N<G，加速度向下' : '平衡：视重 N=G';
    A.pill(ctx, (a > 0.05 ? '超重' : a < -0.05 ? '失重' : '平衡') + ' · a=' + fmt(a, 2) + ' m/s²', 12, 10, a > 0.05 ? C.gold : a < -0.05 ? C.coral : C.mint);
    A.text(ctx, '视重 = 体重计示数 = 支持力 N = m(g+a)', 16, h - 24, C.muted, '12px ui-sans-serif, system-ui, sans-serif');
    return { phen: '人站在电梯里的体重计上：体重计示数是支持力（视重），不是重力本身；加速度向上超重、向下失重', num: 'm=' + fmt(m, 1) + ' kg，a=' + fmt(a, 2) + ' m/s²（向上为正）；G=mg=' + fmt(G, 1) + ' N，N=m(g+a)=' + fmt(N, 1) + ' N；' + st + (Math.abs(a + 9.8) < 0.05 ? '；a=−g 时完全失重 N=0' : '') };
  }

  // ===== 机械能 / 机车 =====
  function drawEnergy(ctx, env, task, s, t) {
    var w = env.w, h = env.h, m = s.m != null ? s.m : 1, hh = s.h != null ? s.h : 2, mu = s.mu != null ? s.mu : 0.2, L = s.L != null ? s.L : 3, g = 9.8;
    var v0 = Math.sqrt(2 * g * hh), dStop = v0 * v0 / (2 * mu * g), d = Math.min(L, dStop), Wf = mu * m * g * d, vEnd = Math.sqrt(Math.max(0, v0 * v0 - 2 * mu * g * L));
    var rampH = Math.min(h * 0.3, 140), x0 = w * 0.12, groundY = h * 0.64, rampW = Math.max(70, w * 0.15), rampX = x0 + rampW, trackEnd = w * 0.84, topY = groundY - rampH;
    ctx.save(); ctx.beginPath(); ctx.moveTo(x0, groundY); ctx.lineTo(x0, topY); ctx.lineTo(rampX, groundY); ctx.closePath(); ctx.fillStyle = 'rgba(155,178,189,0.14)'; ctx.fill(); ctx.strokeStyle = 'rgba(200,225,235,0.6)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    A.line(ctx, rampX, groundY, trackEnd, groundY, 'rgba(200,225,235,0.7)', 2.5);
    ctx.save(); ctx.strokeStyle = 'rgba(255,122,92,0.55)'; ctx.lineWidth = 6; ctx.setLineDash([3, 5]); ctx.beginPath(); ctx.moveTo(rampX, groundY + 6); ctx.lineTo(trackEnd, groundY + 6); ctx.stroke(); ctx.restore();
    var T1 = 0.3, T2 = 0.38, cyc = (t % 2.6) / 2.6, bx, by, phase;
    if (cyc < 0.12) { phase = '准备下滑'; bx = x0 + 10; by = topY - 12; }
    else if (cyc < 0.42) { phase = '光滑斜面下滑（机械能守恒）'; var u = (cyc - 0.12) / 0.3; bx = x0 + 10 + (rampX - x0 - 18) * u; by = topY - 12 + (groundY - topY) * u; }
    else if (cyc < 0.9) { phase = '粗糙水平面减速（摩擦生热）'; var u2 = (cyc - 0.42) / 0.48, dd = u2 * Math.min(dStop, (trackEnd - rampX) / 90); bx = rampX + 14 + (trackEnd - rampX - 30) * clamp(dd / Math.max(L, dStop, 0.2), 0, 1); by = groundY - 15; }
    else { phase = '复位'; bx = x0 + 10; by = topY - 12; }
    ctx.save(); ctx.fillStyle = 'rgba(79,220,247,0.65)'; A.rc(ctx, bx - 15, by - 10, 30, 24, 4); ctx.fill(); ctx.restore();
    A.line(ctx, x0 - 10, topY, x0 - 10, groundY, C.gold, 1.6); A.text(ctx, 'h=' + fmt(hh, 2) + ' m', x0 - 14, (topY + groundY) / 2, C.gold, '600 11px ui-monospace, monospace', 'right');
    A.text(ctx, 'μ=' + fmt(mu, 2) + ' 粗糙段', rampX + 2, groundY + 28, C.coral, '11px ui-monospace, monospace'); A.text(ctx, '光滑', x0 + 4, topY - 24, C.cyan, '11px ui-monospace, monospace');
    A.pill(ctx, phase, 12, 10, C.gold);
    var bars = [['起点重力势能 mgh', m * g * hh, C.cyan], ['底端动能 ½mv²', 0.5 * m * v0 * v0, C.mint], ['摩擦生热 Q=μmgL', mu * m * g * L, C.coral], ['剩余动能 Ek(L)', 0.5 * m * vEnd * vEnd, C.gold]], bx0 = w - 175, by0 = h - 96, bw = 88, mxE = Math.max(m * g * hh, 1);
    bars.forEach(function (b, i) { A.text(ctx, b[0], bx0 - 6, by0 + i * 20, C.muted, '10px ui-sans-serif, system-ui, sans-serif', 'right'); A.band(ctx, bx0, by0 + i * 20 - 10, bw, 9, b[1] / mxE, b[2]); });
    return { phen: '物块从光滑斜面滑下（机械能守恒），进入粗糙水平面后摩擦力做负功，动能转化为内能', num: 'm=' + fmt(m, 2) + ' kg，h=' + fmt(hh, 2) + ' m，μ=' + fmt(mu, 2) + '，粗糙段长 L=' + fmt(L, 2) + ' m；底端速度 v=√(2gh)=' + fmt(v0, 3) + ' m/s；摩擦生热 Q=μmgL=' + fmt(mu * m * g * L, 3) + ' J；滑行距离 d=v²/(2μg)=' + fmt(dStop, 3) + ' m；滑过 L 后 v=' + fmt(vEnd, 3) + ' m/s（剩余动能 ' + fmt(0.5 * m * vEnd * vEnd, 3) + ' J）' };
  }
  function drawCar(ctx, env, task, s, t) {
    var w = env.w, h = env.h, P = (s.P != null ? s.P : 60) * 1000, f = s.f != null ? s.f : 2000, m = s.m != null ? s.m : 1000, v = Math.max(0.2, s.v != null ? s.v : 10), vmax = P / f, F = P / v, a = (F - f) / m;
    var m1 = A.mapBox(48, 44, w - 86, h * 0.44, 0, vmax * 1.3, 0, P * 1.05); A.drawAxes(ctx, m1, { labels: false });
    A.plotFn(ctx, m1, function () { return P; }, s, C.gold, 2.2); A.plotFn(ctx, m1, function (x) { return Math.min(P, f * x); }, s, C.cyan, 2, [5, 4]); A.dot(ctx, m1.X(v), m1.Y(P), 5, C.coral);
    A.text(ctx, 'P-t 关系：实际输出 Fv=min(P额, f·v)（青虚线），达到 vmax=P/f 后曲线与 P额 相交', m1.x + 6, m1.y + 14, C.muted, '11px ui-monospace, monospace');
    var cy = h * 0.8, cx = w * 0.44;
    ctx.save(); ctx.fillStyle = 'rgba(79,220,247,0.35)'; A.rc(ctx, cx - 48, cy - 24, 96, 30, 6); ctx.fill(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    A.circle(ctx, cx - 26, cy + 8, 9, C.muted, C.stage, 2); A.circle(ctx, cx + 26, cy + 8, 9, C.muted, C.stage, 2);
    arrow(ctx, cx + 50, cy - 9, cx + 50 + clamp(F / 500, 12, 120), cy - 9, C.cyan, 2.4); A.text(ctx, 'F=' + fmt(F, 0) + ' N', cx + 54, cy - 26, C.cyan, '11px ui-monospace, monospace');
    arrow(ctx, cx - 50, cy - 9, cx - 50 - clamp(f / 500, 12, 100), cy - 9, C.coral, 2); A.text(ctx, 'f=' + fmt(f, 0) + ' N', cx - 150, cy - 26, C.coral, '11px ui-monospace, monospace');
    A.pill(ctx, 'P=' + fmt(P / 1000, 0) + ' kW · v=' + fmt(v, 2) + ' m/s', 12, 10, C.gold);
    return { phen: '机车以恒定功率启动：F=P/v 随 v 增大而减小，牵引力逐渐接近阻力 f，加速度减小到 0，速度达到最大 vmax=P/f', num: 'P=' + fmt(P / 1000, 0) + ' kW，阻力 f=' + fmt(f, 0) + ' N，m=' + fmt(m, 0) + ' kg；当前 v=' + fmt(v, 2) + ' m/s：F=P/v=' + fmt(F, 1) + ' N，a=(F−f)/m=' + fmt(a, 3) + ' m/s²；vmax=P/f=' + fmt(vmax, 2) + ' m/s' + (Math.abs(a) < 0.02 ? '（已达最大速度，之后匀速）' : '') };
  }

  // ===== 碰撞 =====
  function drawCollision(ctx, env, task, s, t) {
    var w = env.w, h = env.h, m1 = s.m1 != null ? s.m1 : 2, v1 = s.v1 != null ? s.v1 : 4, m2 = s.m2 != null ? s.m2 : 1, v2 = s.v2 != null ? s.v2 : -1, e = s.e != null ? s.e : 1;
    var v1p = ((m1 - e * m2) * v1 + (1 + e) * m2 * v2) / (m1 + m2), v2p = ((m2 - e * m1) * v2 + (1 + e) * m1 * v1) / (m1 + m2);
    var p0 = m1 * v1 + m2 * v2, p1 = m1 * v1p + m2 * v2p, K0 = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2, K1 = 0.5 * m1 * v1p * v1p + 0.5 * m2 * v2p * v2p;
    var T = 4, tc = t % T, hit = 1.2, trackY = h * 0.42, left = 60, right = w - 70, mid = w / 2, before = tc < hit;
    A.line(ctx, 30, trackY, w - 30, trackY, 'rgba(200,225,235,0.55)', 2.5);
    var x1, x2;
    if (before) { x1 = clamp(mid - 45 + v1 * tc * 13, left + 20, right - 20); x2 = clamp(mid + 45 + v2 * tc * 13, left + 20, right - 20); }
    else { x1 = clamp(mid - 45 + v1 * hit * 13 + v1p * (tc - hit) * 13, 30, w - 30); x2 = clamp(mid + 45 + v2 * hit * 13 + v2p * (tc - hit) * 13, 30, w - 30); }
    function cart(x, m, v, col, lab) { var sz = 22 + m * 6; ctx.save(); ctx.fillStyle = col + '55'; A.rc(ctx, x - sz / 2, trackY - sz, sz, sz, 5); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); A.text(ctx, lab, x, trackY - sz / 2 + 4, C.white, '700 11px ui-monospace, monospace', 'center'); if (Math.abs(v) > 0.05) { arrow(ctx, x + Math.sign(v) * (sz / 2 + 2), trackY - sz - 14, x + Math.sign(v) * (sz / 2 + 34), trackY - sz - 14, col, 2.2); A.text(ctx, fmt(v, 1), x + Math.sign(v) * (sz / 2 + 36), trackY - sz - 20, col, '11px ui-monospace, monospace'); } }
    cart(x1, m1, before ? v1 : v1p, C.cyan, 'm₁'); cart(x2, m2, before ? v2 : v2p, C.gold, 'm₂');
    A.pill(ctx, before ? '碰撞前：动量 p 与动能 Ek' : '碰撞后：恢复系数 e=' + fmt(e, 2) + (e > 0.98 ? '（弹性）' : e < 0.02 ? '（完全非弹性）' : '（非弹性）'), 12, 10, before ? C.cyan : C.gold);
    labels(ctx, 16, h - 68, ['碰前：p=' + fmt(p0, 2) + ' kg·m/s，Ek=' + fmt(K0, 2) + ' J', '碰后：p′=' + fmt(p1, 2) + ' kg·m/s，Ek′=' + fmt(K1, 2) + ' J', '动量守恒；动能损失 ΔEk=' + fmt(K0 - K1, 2) + ' J（' + fmt(K0 > 0 ? (1 - K1 / K0) * 100 : 0, 1) + '%），完全非弹性碰撞损失最大'], C.muted, 15);
    return { phen: before ? '两小车在光滑水平面上相向/同向运动，碰撞前标出各自速度' : '碰撞后两车速度按动量守恒与恢复系数重新分配；弹性碰撞动能守恒，完全非弹性碰撞共速且动能损失最大', num: 'm₁=' + fmt(m1, 2) + '，v₁=' + fmt(v1, 2) + '；m₂=' + fmt(m2, 2) + '，v₂=' + fmt(v2, 2) + '；e=' + fmt(e, 2) + ' → v₁′=' + fmt(v1p, 2) + ' m/s，v₂′=' + fmt(v2p, 2) + ' m/s；p=' + fmt(p0, 2) + '→' + fmt(p1, 2) + ' kg·m/s；Ek=' + fmt(K0, 2) + '→' + fmt(K1, 2) + ' J，ΔEk=' + fmt(K0 - K1, 2) + ' J' };
  }

  // ===== 机械振动 =====
  function drawShm(ctx, env, task, s, t) {
    var w = env.w, h = env.h, mode = task.mode || 'spring';
    if (mode === 'pendulum') {
      var L = s.L != null ? s.L : 1, g = s.g != null ? s.g : 9.8, Aa = (s.A != null ? s.A : 15) * Math.PI / 180, T0 = 2 * Math.PI * Math.sqrt(L / g), om = 2 * Math.PI / T0, ph = t % T0, th = Aa * Math.cos(om * ph), px = w * 0.3, py = h * 0.16, len = Math.min(h * 0.54, w * 0.36), bx = px + len * Math.sin(th), by = py + len * Math.cos(th);
      A.line(ctx, px - 40, py, px + 40, py, 'rgba(200,225,235,0.6)', 3); A.line(ctx, px, py, bx, by, C.cyan, 2.2); A.dot(ctx, bx, by, 9, C.gold); A.line(ctx, px, py, px, py + len, 'rgba(200,225,235,0.3)', 1.3, [4, 4]);
      A.text(ctx, 'θ=' + fmt(th * 180 / Math.PI, 1) + '°', px + 8, py + 22, C.gold, '11px ui-monospace, monospace');
      var gx = w * 0.54, gw = w * 0.4, gy = 54, gh = h - 140, ms = A.mapBox(gx, gy, gw, gh, 0, T0 * 1.2, -20, 20); A.drawAxes(ctx, ms, { labels: false });
      A.plotFn(ctx, ms, function (xx) { return 20 * Math.cos(om * xx); }, s, C.cyan, 2.2); A.dot(ctx, ms.X(ph), ms.Y(20 * Math.cos(om * ph)), 4.5, C.gold);
      A.pill(ctx, '单摆 T=2π√(L/g)', 12, 10, C.gold);
      return { phen: '单摆在小角度近似下做简谐运动，回复力由重力沿切线分量提供；本演示角度放大仅作示意', num: '摆长 L=' + fmt(L, 2) + ' m，g=' + fmt(g, 2) + ' m/s²；T=2π√(L/g)=' + fmt(T0, 3) + ' s；当前摆角 θ=' + fmt(th * 180 / Math.PI, 1) + '°；小角度下 T 与振幅、摆球质量无关；等效摆长用悬点到重心距离' };
    }
    if (mode === 'resonance') {
      var f = s.f != null ? s.f : 1.2, f0 = s.f0 != null ? s.f0 : 1, dmp = s.damp != null ? s.damp : 0.25, amp = 1 / Math.sqrt(Math.pow(1 - Math.pow(f / f0, 2), 2) + Math.pow(2 * dmp * f / f0, 2));
      var m2 = A.mapBox(50, 48, w - 86, h - 112, 0, 3, 0, 5.5); A.drawAxes(ctx, m2, { labels: false });
      A.plotFn(ctx, m2, function (x) { return 1 / Math.sqrt(Math.pow(1 - Math.pow(x / f0, 2), 2) + Math.pow(2 * dmp * x / f0, 2)); }, s, C.cyan, 2.4);
      A.line(ctx, m2.X(f0), m2.y, m2.X(f0), m2.y + m2.h, 'rgba(255,209,102,0.55)', 1.4, [5, 4]); A.dot(ctx, m2.X(f), m2.Y(amp), 5.5, C.gold);
      A.pill(ctx, '共振曲线：f驱=f固 时振幅最大', 12, 10, C.gold);
      return { phen: '受迫振动的稳定振幅由驱动力频率 f 与系统固有频率 f₀ 的接近程度决定；阻尼越小，共振峰越高越尖', num: '固有频率 f₀=' + fmt(f0, 2) + '，驱动力频率 f=' + fmt(f, 2) + '，阻尼=' + fmt(dmp, 2) + '；相对振幅≈' + fmt(amp, 3) + (Math.abs(f - f0) < 0.06 ? '（接近共振）' : '') + '；f=f₀ 时振幅最大，f 远离 f₀ 时振幅较小' };
    }
    var Aa2 = s.A != null ? s.A : 0.4, om2 = s.omega != null ? s.omega : 2, phi = (s.phi != null ? s.phi : 0) * Math.PI / 180, T0 = 2 * Math.PI / om2, tc = t % T0, x = Aa2 * Math.sin(om2 * tc + phi), v = Aa2 * om2 * Math.cos(om2 * tc + phi), acc = -om2 * om2 * x;
    var eqX = w * 0.36, sy = h * 0.28, ampPx = Math.min(w * 0.15, 140), bx2 = eqX + x * ampPx / Aa2;
    A.line(ctx, 40, sy, eqX - ampPx - 24, sy, 'rgba(200,225,235,0.6)', 3);
    ctx.save(); ctx.strokeStyle = C.gold; ctx.lineWidth = 2; ctx.beginPath(); for (var i = 0; i < 9; i++) ctx.lineTo(40 + i * 8, sy + (i % 2 ? 12 : -12)); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.strokeStyle = 'rgba(255,209,102,0.8)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(112, sy); var len = Math.max(20, bx2 - 16 - 112); for (var j = 0; j <= 12; j++) ctx.lineTo(112 + len * j / 12, sy + (j === 0 || j === 12 ? 0 : (j % 2 ? -13 : 13))); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.fillStyle = 'rgba(79,220,247,0.45)'; A.rc(ctx, bx2 - 18, sy - 20, 36, 40, 5); ctx.fill(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    A.line(ctx, eqX, sy + 34, eqX, sy + 46, C.muted, 1.2); A.text(ctx, 'O', eqX, sy + 60, C.muted, '11px ui-monospace, monospace', 'center'); A.text(ctx, 'A', eqX + ampPx, sy + 60, C.gold, '11px ui-monospace, monospace', 'center'); A.text(ctx, '−A', eqX - ampPx, sy + 60, C.gold, '11px ui-monospace, monospace', 'center');
    A.line(ctx, eqX - ampPx, sy + 42, eqX + ampPx, sy + 42, 'rgba(255,209,102,0.35)', 1.4, [4, 4]);
    var m3 = A.mapBox(52, h * 0.56, w - 94, h * 0.28, 0, T0 * 2, -Aa2 * 1.2, Aa2 * 1.2); A.drawAxes(ctx, m3, { labels: false });
    A.plotFn(ctx, m3, function (xx) { return Aa2 * Math.sin(om2 * xx + phi); }, s, C.cyan, 2.2); var xcur = tc % (T0 * 2); A.dot(ctx, m3.X(xcur), m3.Y(Aa2 * Math.sin(om2 * xcur + phi)), 4.5, C.gold);
    A.text(ctx, 'x-t 图：斜率是速度，曲率对应加速度反向', m3.x + 6, m3.y + 14, C.muted, '11px ui-monospace, monospace'); A.pill(ctx, '简谐运动：F=−kx，a=−ω²x', 12, 10, C.gold);
    return { phen: '弹簧振子在平衡位置附近往复运动：位移最大处速度为零、加速度最大，平衡位置速度最大、加速度为零；x-t 图是正弦曲线', num: '振幅 A=' + fmt(Aa2, 2) + ' m，ω=' + fmt(om2, 2) + ' rad/s，初相 φ=' + fmt(phi * 180 / Math.PI, 0) + '°；T=2π/ω=' + fmt(T0, 3) + ' s，f=' + fmt(1 / T0, 3) + ' Hz；当前 x=' + fmt(x, 3) + ' m，v=' + fmt(v, 3) + ' m/s，a=' + fmt(acc, 3) + ' m/s²；x 与 a 始终反向，指向平衡位置' };
  }

  // ===== 机械波 =====
  function drawWave(ctx, env, task, s, t) {
    var w = env.w, h = env.h, Aa = s.A != null ? s.A : 0.5, lam = s.lambda != null ? s.lambda : 2, f = s.f != null ? s.f : 1, v = lam * f, om = 2 * Math.PI * f, k = 2 * Math.PI / lam, standing = !!task.standing;
    var x0 = 44, x1 = w - 30, axisY = h * 0.42, mx = x1 - x0, mm = Aa * 1.35 + 0.1, ampH = h * 0.3 * (standing ? 0.5 : 1);
    function yAt(xx, tt) { var xm = (xx - x0) / mx * 8; return standing ? 2 * Aa * Math.sin(k * xm) * Math.cos(om * tt) : Aa * Math.sin(k * xm - om * tt); }
    A.line(ctx, x0, axisY, x1, axisY, 'rgba(200,225,235,0.45)', 1.4);
    ctx.save(); ctx.strokeStyle = 'rgba(79,220,247,0.9)'; ctx.lineWidth = 2.6; ctx.beginPath();
    for (var i = 0; i <= 260; i++) { var xx = x0 + mx * i / 260, yy = axisY - yAt(xx, t) / mm * ampH; if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); } ctx.stroke(); ctx.restore();
    for (var q = 0; q <= 16; q++) {
      var px = x0 + mx * q / 16, py = axisY - yAt(px, t) / mm * ampH, py2 = axisY - yAt(px, t + 0.03) / mm * ampH, dy = py2 - py;
      A.dot(ctx, px, py, 3.5, C.gold); if (Math.abs(dy) > 1.0) arrow(ctx, px, py, px, py + dy * 5, 'rgba(255,122,92,0.8)', 1.6);
    }
    var wx = x0 + mx * 0.2, wx2 = x0 + mx * (0.2 + lam / 8);
    if (wx2 <= x1) { arrow(ctx, wx, axisY + 64, wx2, axisY + 64, C.mint, 1.8); A.text(ctx, 'λ=' + fmt(lam, 2) + ' m', (wx + wx2) / 2, axisY + 56, C.mint, '600 11px ui-monospace, monospace', 'center'); }
    A.text(ctx, '质点只在竖直方向振动，不随波迁移 →', x0, axisY + ampH + 46, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
    if (standing) A.text(ctx, '波节（始终静止）与波腹（振幅最大）位置固定', x0 + 10, axisY + ampH + 66, C.gold, '11px ui-sans-serif, system-ui, sans-serif');
    A.pill(ctx, (standing ? '驻波：两列相同波相向叠加' : '行波：波形随时间向前平移') + ' · v=λf', 12, 10, C.gold);
    return { phen: standing ? '两列振幅、频率相同、传播方向相反的波叠加形成驻波：波节处始终静止，波腹处振幅最大' : '横波沿绳向前传播：每个质点只在平衡位置附近上下振动，质点振动方向与波传播方向垂直，质点不随波迁移', num: '振幅 A=' + fmt(Aa, 2) + ' m，波长 λ=' + fmt(lam, 2) + ' m，频率 f=' + fmt(f, 2) + ' Hz，波速 v=λf=' + fmt(v, 3) + ' m/s，周期 T=1/f=' + fmt(1 / f, 3) + ' s；波速由介质决定，频率由波源决定；各质点起振方向与波源相同' };
  }

  // ===== 带电粒子在电磁场中 =====
  function drawCharged(ctx, env, task, s, t) {
    var w = env.w, h = env.h, Ee = s.E != null ? s.E : 2, B = s.B != null ? s.B : 1, v0 = s.v0 != null ? s.v0 : 3, q = s.charge != null ? s.charge : 1;
    var path = [], x = 0, y = 0, vx = v0, vy = 0, dt = 0.004;
    for (var i = 0; i < 1500; i++) { path.push([x, y]); var axv = q * vy * B, ayv = -q * Ee - q * vx * B; vx += axv * dt; vy += ayv * dt; x += vx * dt; y += vy * dt; if (Math.abs(x) > 30 || Math.abs(y) > 18) break; }
    var minX = Math.min(-2, x), maxX = Math.max(4, x), minY = Math.min(-4, y), maxY = Math.max(4, y), pad = 1.2;
    var m = A.mapBox(46, 44, w - 84, h - 100, minX - pad, maxX + pad, minY - pad, maxY + pad); A.drawAxes(ctx, m, { labels: false });
    if (Math.abs(B) > 0.05) for (var gx = 0; gx < 12; gx++) for (var gy = 0; gy < 8; gy++) { var px = m.x + m.w * (gx + 0.5) / 12, py = m.y + m.h * (gy + 0.5) / 8; A.circle(ctx, px, py, 2.2, null, B > 0 ? C.cyan : C.coral, 1); if (B < 0) { A.line(ctx, px - 3, py - 3, px + 3, py + 3, C.coral, 1); A.line(ctx, px - 3, py + 3, px + 3, py - 3, C.coral, 1); } }
    if (Math.abs(Ee) > 0.05) for (var ex = 0; ex < 5; ex++) { var px2 = m.x + m.w * (ex + 0.5) / 5; arrow(ctx, px2, Ee > 0 ? m.y + 12 : m.y + m.h - 12, px2, Ee > 0 ? m.y + m.h - 12 : m.y + 12, 'rgba(255,209,102,0.25)', 1.4); }
    var upto = Math.min(path.length, Math.floor(1 + (t * 300) % Math.max(1, path.length)));
    ctx.save(); ctx.strokeStyle = C.gold; ctx.lineWidth = 2.4; ctx.beginPath(); for (var j = 0; j < upto; j++) { var sx = m.X(path[j][0]), sy = m.Y(path[j][1]); if (j === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy); } ctx.stroke(); ctx.restore();
    if (upto > 1) A.dot(ctx, m.X(path[upto - 1][0]), m.Y(path[upto - 1][1]), 5.5, C.white);
    var cyc = Math.abs(B) > 0.05 && Math.abs(Ee) < 0.05, r = Math.abs(v0 / (q * B || 1e-9)), Tc = Math.abs(2 * Math.PI / (q * B || 1e-9));
    A.pill(ctx, 'q=' + (q > 0 ? '+' : '−') + ' · E' + (Ee >= 0 ? '↓' : '↑') + ' · B' + (B >= 0 ? '⊙出页' : '⊗入页'), 12, 10, C.gold);
    return { phen: task.phenomenon || (cyc ? '只有洛伦兹力时，粒子做匀速圆周运动：F洛⊥v，只改变速度方向、不做功' : (Math.abs(B) < 0.05 ? '只有静电力时，粒子做类平抛/匀变速曲线运动：沿电场方向匀变速，垂直方向匀速' : '洛伦兹力与静电力共同决定轨迹；速度选择器中 qE=qvB 时粒子做匀速直线运动')), num: 'q=' + (q > 0 ? '+1' : '−1') + '，E=' + fmt(Ee, 2) + '，B=' + fmt(B, 2) + '，v₀=' + fmt(v0, 2) + (cyc ? '；r=mv/(qB)=' + fmt(r, 3) + '，T=2πm/(qB)=' + fmt(Tc, 3) + '（T 与 v 无关）' : '') + (Math.abs(B) > 0.05 ? '；速度选择器条件 v=E/B=' + fmt(Ee / B, 3) + (Math.abs(v0 - Ee / B) < 0.08 ? '（当前 v₀≈E/B，轨迹近似直线）' : '（当前 v₀≠E/B，轨迹弯曲）') : '') };
  }

  // ===== 光学 =====
  function drawOptics(ctx, env, task, s, t) {
    var w = env.w, h = env.h, mode = task.mode || 'refract';
    if (mode === 'slit') {
      var lam = s.lambda != null ? s.lambda : 550, d = s.d != null ? s.d : 0.2, L = s.L != null ? s.L : 1.0, dxmm = lam * 1e-9 * L / (d * 1e-3) * 1000, px0 = 70, px1 = w - 50, cy = (52 + h - 58) / 2, maxOff = Math.min((h - 110) / 2, 170);
      A.line(ctx, px0, 54, px0, h - 56, 'rgba(200,225,235,0.5)', 3); A.line(ctx, px1 - 10, 52, px1 - 10, h - 56, 'rgba(200,225,235,0.6)', 6);
      A.text(ctx, task.single ? '单缝' : '双缝 d=' + fmt(d, 2) + ' mm', px0 - 20, h - 34, C.muted, '11px ui-sans-serif, system-ui, sans-serif'); A.text(ctx, '光屏 L=' + fmt(L, 2) + ' m', px1 - 64, h - 34, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
      var spacing = Math.max(8, dxmm * Math.min(260, (h - 120) / 7));
      for (var yy = -maxOff; yy <= maxOff; yy += 1.2) { var idx = yy / spacing, inten = task.single ? Math.pow(Math.sin(Math.PI * yy / (spacing * 3 + 1e-9)) / (Math.PI * yy / (spacing * 3 + 1e-9) || 1e-9), 2) : Math.pow(Math.cos(Math.PI * idx), 2); ctx.fillStyle = 'rgba(255,80,80,' + clamp(inten, 0, 1) * 0.92 + ')'; ctx.fillRect(px1 - 24, cy + yy, 14, 1.6); }
      arrow(ctx, 26, cy - 30, px0, cy - 30, C.gold, 2); A.line(ctx, px0, cy - 30, px1 - 26, 86, 'rgba(255,209,102,0.35)', 1.2); A.line(ctx, px0, cy - 30, px1 - 26, h - 92, 'rgba(255,209,102,0.35)', 1.2);
      A.pill(ctx, task.single ? '单缝衍射：中央亮纹最宽最亮' : '双缝干涉：等间距、等亮度条纹', 12, 10, C.gold);
      return { phen: task.single ? '单缝衍射条纹：中央亮纹又宽又亮，两侧亮纹变窄变暗，条纹不等间距' : '双缝干涉：两列相干光在光屏上叠加，出现等间距、等亮度的明暗相间条纹；紫光条纹比红光密', num: '波长 λ=' + fmt(lam, 0) + ' nm，双缝间距 d=' + fmt(d, 3) + ' mm，屏距 L=' + fmt(L, 2) + ' m；Δx=λL/d=' + fmt(dxmm, 3) + ' mm' + (task.single ? '（单缝模式为衍射示意：中央亮纹宽度约 2λL/a，条纹不等间距）' : '；Δx 与 λ、L 成正比，与 d 成反比') };
    }
    var n1 = s.n1 != null ? s.n1 : 1.0, n2 = s.n2 != null ? s.n2 : 1.5, th = (s.theta != null ? s.theta : 40) * Math.PI / 180, crit = n1 > n2 ? Math.asin(n2 / n1) : NaN, ox = w * 0.5, oy = h * 0.5, rayLen = Math.min(w * 0.36, h * 0.38);
    A.line(ctx, 24, oy, w - 24, oy, 'rgba(200,225,235,0.8)', 3); A.line(ctx, ox, 30, ox, h - 34, 'rgba(200,225,235,0.35)', 1.2, [5, 4]);
    A.text(ctx, '介质 1：n₁=' + fmt(n1, 2), 30, oy - 14, C.cyan, '600 12px ui-monospace, monospace'); A.text(ctx, '介质 2：n₂=' + fmt(n2, 2), 30, oy + 24, C.magenta, '600 12px ui-monospace, monospace');
    var sinT2 = n1 * Math.sin(th) / n2, tir = sinT2 > 1, ix = ox - Math.sin(th) * rayLen, iy = oy - Math.cos(th) * rayLen;
    arrow(ctx, ix, iy, ox, oy, C.gold, 2.6); A.text(ctx, '入射光', ix - 46, iy - 6, C.gold, '11px ui-monospace, monospace');
    arrow(ctx, ox, oy, ox + Math.sin(th) * rayLen * 0.8, oy - Math.cos(th) * rayLen * 0.8, 'rgba(126,240,178,0.85)', 2, [5, 4]);
    if (!tir) { var t2 = Math.asin(sinT2); arrow(ctx, ox, oy, ox + Math.sin(t2) * rayLen, oy + Math.cos(t2) * rayLen, C.magenta, 2.6); A.text(ctx, '折射光 θ₂=' + fmt(t2 * 180 / Math.PI, 1) + '°', ox + Math.sin(t2) * rayLen + 6, oy + Math.cos(t2) * rayLen, C.magenta, '600 11px ui-monospace, monospace'); }
    else A.pill(ctx, '发生全反射！θ₁=' + fmt(th * 180 / Math.PI, 1) + '° ≥ 临界角 C=' + fmt(crit * 180 / Math.PI, 1) + '°', 12, 10, C.coral);
    A.text(ctx, 'θ₁=' + fmt(th * 180 / Math.PI, 1) + '°', ox - 62, oy - 30, C.gold, '11px ui-monospace, monospace');
    if (!tir) A.text(ctx, 'θ₂=' + fmt(Math.asin(sinT2) * 180 / Math.PI, 1) + '°', ox + 12, oy + 36, C.magenta, '11px ui-monospace, monospace');
    if (isFinite(crit)) A.text(ctx, '临界角 C=arcsin(n₂/n₁)=' + fmt(crit * 180 / Math.PI, 1) + '°', w - 224, 20, C.coral, '600 11px ui-monospace, monospace'); else A.text(ctx, '光从光疏介质射入光密介质：不会发生全反射', w - 280, 20, C.muted, '11px ui-monospace, monospace');
    if (!tir) A.pill(ctx, 'n₁sinθ₁ = n₂sinθ₂', 12, 10, C.gold);
    return { phen: tir ? '光从光密介质射向光疏介质，入射角大于等于临界角时，折射光消失，全部光返回原介质（全反射）' : '光从介质 1 射入介质 2：折射光与入射光分居法线两侧；n₁sinθ₁=n₂sinθ₂；光路可逆', num: 'n₁=' + fmt(n1, 2) + '，n₂=' + fmt(n2, 2) + '，入射角 θ₁=' + fmt(th * 180 / Math.PI, 1) + '°；' + (tir ? 'n₁sinθ₁=' + fmt(n1 * Math.sin(th), 3) + '>n₂，发生全反射；临界角 C=' + fmt(crit * 180 / Math.PI, 1) + '°' : 'sinθ₂=n₁sinθ₁/n₂=' + fmt(sinT2, 3) + '，θ₂=' + fmt(Math.asin(sinT2) * 180 / Math.PI, 1) + '°；v=c/n，频率不变、波长变短') };
  }

  A.register('motion.linear', { draw: drawLinear });
  A.register('motion.projectile', { draw: drawProjectile });
  A.register('motion.boat', { draw: drawBoat });
  A.register('motion.circular', { draw: drawCircular });
  A.register('motion.orbit', { draw: drawOrbit });
  A.register('motion.incline', { draw: drawIncline });
  A.register('motion.connected', { draw: drawConnected });
  A.register('motion.elevator', { draw: drawElevator });
  A.register('motion.energy', { draw: drawEnergy });
  A.register('motion.car', { draw: drawCar });
  A.register('motion.collision', { draw: drawCollision });
  A.register('motion.shm', { draw: drawShm });
  A.register('motion.wave', { draw: drawWave });
  A.register('motion.charged', { draw: drawCharged });
  A.register('motion.optics', { draw: drawOptics });
})();
