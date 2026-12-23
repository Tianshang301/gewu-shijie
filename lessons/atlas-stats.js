/* 格物视界 · 统计、概率与计数引擎 */
(function () {
  'use strict';
  var A = Atlas, C = LessonShell.COL, clamp = A.clamp, fmt = A.fmt;

  function mulberry(seed) { var a = seed >>> 0; return function () { a += 0x6D2B79F5; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function gauss(r) { var u = Math.max(1e-9, r()), v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function stats(arr) {
    var n = arr.length, s = arr.slice().sort(function (a, b) { return a - b; });
    var mean = arr.reduce(function (a, b) { return a + b; }, 0) / n, variance = arr.reduce(function (a, b) { return a + (b - mean) * (b - mean); }, 0) / n;
    function pct(p) { var idx = (n - 1) * p, lo = Math.floor(idx), hi = Math.ceil(idx); return s[lo] + (s[hi] - s[lo]) * (idx - lo); }
    return { mean: mean, sd: Math.sqrt(variance), median: pct(0.5), p25: pct(0.25), p75: pct(0.75), p90: pct(0.9), min: s[0], max: s[n - 1], sorted: s };
  }
  function comb(n, k) { if (k < 0 || k > n) return 0; k = Math.min(k, n - k); var r = 1; for (var i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); }

  // ===== 频率分布直方图 / 抽样分布 =====
  function drawHist(ctx, env, task, s) {
    var w = env.w, h = env.h, mode = task.mode || 'hist';
    var n = Math.round(s.n != null ? s.n : (mode === 'sampling' ? 25 : 80)), bins = Math.round(s.bins != null ? s.bins : 8);
    var seed = 202600 + n * 7;
    if (mode === 'sampling') {
      var r0 = mulberry(1234), pop = [], mean0 = task.mean != null ? task.mean : 60, sd0 = task.sd != null ? task.sd : 10;
      for (var i = 0; i < 3000; i++) pop.push(mean0 + sd0 * gauss(r0));
      var r = mulberry(seed), means = [], R = 90;
      for (var j = 0; j < R; j++) { var sum = 0; for (var q = 0; q < n; q++) sum += mean0 + sd0 * gauss(r); means.push(sum / n); }
      var lo = mean0 - sd0 * 0.85, hi = mean0 + sd0 * 0.85, bw = (hi - lo) / bins, counts = new Array(bins).fill(0);
      means.forEach(function (v) { var k = clamp(Math.floor((v - lo) / bw), 0, bins - 1); counts[k]++; });
      var maxC = Math.max.apply(null, counts), m = A.mapBox(52, 42, w - 80, h - 92, lo, hi, 0, maxC * 1.15 || 1);
      A.drawAxes(ctx, m, { labels: false });
      for (var b = 0; b < bins; b++) {
        var x0 = lo + b * bw, x1 = x0 + bw;
        ctx.fillStyle = 'rgba(79,220,247,0.5)'; ctx.fillRect(m.X(x0) + 1, m.Y(counts[b]), m.X(x1) - m.X(x0) - 2, m.Y(0) - m.Y(counts[b]));
      }
      A.line(ctx, m.X(mean0), m.y, m.X(mean0), m.y + m.h, C.gold, 1.8, [6, 4]);
      A.text(ctx, '总体均值 μ=' + fmt(mean0, 1), m.X(mean0) + 6, m.y + 15, C.gold, '11px ui-monospace, monospace');
      for (var t = 0; t <= 5; t++) { var xv = lo + (hi - lo) * t / 5; A.text(ctx, fmt(xv, 1), m.X(xv), m.y + m.h + 18, C.muted, '10px ui-monospace, monospace', 'center'); }
      var ms = stats(means);
      A.pill(ctx, '重复抽样 90 次，每次 n=' + n, 12, 10, C.cyan);
      return { phen: '从同一总体反复抽样，样本均值形成以 μ 为中心的钟形分布；n 越大越集中', num: '样本均值的均值=' + fmt(ms.mean, 3) + '，标准差=' + fmt(ms.sd, 3) + '；理论 σ/√n=' + fmt(sd0 / Math.sqrt(n), 3) + '；单次样本范围 ' + fmt(ms.min, 1) + '~' + fmt(ms.max, 1) };
    }
    // 原始数据直方图
    var rr = mulberry(424242 + (task.seed || 0)), data = [], mean = task.mean != null ? task.mean : 60, sd = task.sd != null ? task.sd : 10;
    for (var d = 0; d < Math.max(8, n); d++) {
      var val = mean + sd * gauss(rr);
      if (task.outlier && d === 0) val = mean + sd * 3.5;
      data.push(val);
    }
    var st = stats(data), lo2 = Math.floor((st.min - 2) / 5) * 5, hi2 = Math.ceil((st.max + 2) / 5) * 5, bw2 = (hi2 - lo2) / bins;
    var cnt = new Array(bins).fill(0);
    data.forEach(function (v) { var k = clamp(Math.floor((v - lo2) / bw2), 0, bins - 1); cnt[k]++; });
    var mx = Math.max.apply(null, cnt), m2 = A.mapBox(50, 44, w - 80, h - 94, lo2, hi2, 0, mx * 1.18 || 1);
    A.drawAxes(ctx, m2, { labels: false });
    for (var b2 = 0; b2 < bins; b2++) {
      var a0 = lo2 + b2 * bw2, a1 = a0 + bw2, freq = cnt[b2] / data.length;
      ctx.fillStyle = 'rgba(79,220,247,0.42)'; ctx.fillRect(m2.X(a0) + 1, m2.Y(cnt[b2]), m2.X(a1) - m2.X(a0) - 2, m2.Y(0) - m2.Y(cnt[b2]));
      ctx.strokeStyle = 'rgba(79,220,247,0.85)'; ctx.lineWidth = 1.2; ctx.strokeRect(m2.X(a0) + 1, m2.Y(cnt[b2]), m2.X(a1) - m2.X(a0) - 2, m2.Y(0) - m2.Y(cnt[b2]));
      if (cnt[b2] > 0 && bw2 * m2.w / (hi2 - lo2) > 26) A.text(ctx, String(cnt[b2]), (m2.X(a0) + m2.X(a1)) / 2, m2.Y(cnt[b2]) - 5, C.cyan, '10px ui-monospace, monospace', 'center');
    }
    A.line(ctx, m2.X(st.mean), m2.y, m2.X(st.mean), m2.y + m2.h, C.gold, 2, [6, 4]);
    A.line(ctx, m2.X(st.median), m2.y, m2.X(st.median), m2.y + m2.h, C.coral, 2, [3, 3]);
    A.text(ctx, '均值 ' + fmt(st.mean, 2), clamp(m2.X(st.mean) + 6, m2.x + 4, w - 150), m2.y + 16, C.gold, '11px ui-monospace, monospace');
    A.text(ctx, '中位数 ' + fmt(st.median, 2), clamp(m2.X(st.median) + 6, m2.x + 4, w - 150), m2.y + 33, C.coral, '11px ui-monospace, monospace');
    var modeBin = cnt.indexOf(mx), modeVal = lo2 + (modeBin + 0.5) * bw2;
    for (var t2 = 0; t2 <= 5; t2++) { var xv2 = lo2 + (hi2 - lo2) * t2 / 5; A.text(ctx, fmt(xv2, 0), m2.X(xv2), m2.y + m2.h + 18, C.muted, '10px ui-monospace, monospace', 'center'); }
    A.pill(ctx, 'n=' + data.length + '，组距=' + fmt(bw2, 1), 12, 10, C.cyan);
    return { phen: '直方图柱高表示频数，组距×矩形面积反映频率；均值与中位数用竖线标出', num: 'n=' + data.length + '，均值=' + fmt(st.mean, 2) + '，中位数=' + fmt(st.median, 2) + '，众数≈' + fmt(modeVal, 1) + '，标准差≈' + fmt(st.sd, 2) + '，P90=' + fmt(st.p90, 1) };
  }

  // ===== 散点图 / 回归 / 残差 =====
  function drawScatter(ctx, env, task, s, t) {
    var w = env.w, h = env.h, n = Math.round(s.n != null ? s.n : 18), slope = s.slope != null ? s.slope : 0.8, noise = s.noise != null ? s.noise : 1.2;
    var r = mulberry(9090 + n * 13), pts = [];
    for (var i = 0; i < n; i++) { var x = 1 + r() * 9; var trend = (task.curve ? task.curve(x) : (task.intercept != null ? task.intercept : 2) + slope * x); pts.push([x, trend + noise * gauss(r)]); }
    var sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0;
    pts.forEach(function (p) { sx += p[0]; sy += p[1]; });
    var mx = sx / n, my = sy / n;
    pts.forEach(function (p) { sxx += (p[0] - mx) * (p[0] - mx); syy += (p[1] - my) * (p[1] - my); sxy += (p[0] - mx) * (p[1] - my); });
    var b1 = sxx > 0 ? sxy / sxx : 0, b0 = my - b1 * mx, rho = (sxx > 0 && syy > 0) ? sxy / Math.sqrt(sxx * syy) : 0;
    var ymin = Math.min.apply(null, pts.map(function (p) { return p[1]; })) - 1, ymax = Math.max.apply(null, pts.map(function (p) { return p[1]; })) + 1;
    var residual = task.mode === 'residual';
    var mainH = residual ? h * 0.56 : h - 86;
    var m = A.mapBox(50, 42, w - 74, mainH - 42, 0, 10, ymin, ymax);
    A.drawAxes(ctx, m, { labels: false });
    A.line(ctx, m.X(0), m.Y(b0), m.X(10), m.Y(b0 + b1 * 10), C.gold, 2.2);
    pts.forEach(function (p) {
      if (residual) A.line(ctx, m.X(p[0]), m.Y(p[1]), m.X(p[0]), m.Y(b0 + b1 * p[0]), 'rgba(255,122,92,0.55)', 1.2);
      A.dot(ctx, m.X(p[0]), m.Y(p[1]), 4, C.cyan);
    });
    A.text(ctx, 'r = ' + fmt(rho, 3), w - 130, 24, Math.abs(rho) > 0.7 ? C.mint : Math.abs(rho) > 0.4 ? C.gold : C.coral, '700 14px ui-monospace, monospace');
    A.text(ctx, 'ŷ = ' + fmt(b1, 2) + 'x + ' + fmt(b0, 2), 56, 24, C.gold, '12px ui-monospace, monospace');
    if (residual) {
      var ry = h - 76, rh = 64, maxR = Math.max.apply(null, pts.map(function (p) { return Math.abs(p[1] - (b0 + b1 * p[0])); })) || 1;
      A.line(ctx, m.x, ry, m.x + m.w, ry, 'rgba(200,225,235,0.6)', 1.4);
      pts.forEach(function (p) { var res = p[1] - (b0 + b1 * p[0]); var px = m.X(p[0]), py = ry - res / maxR * rh * 0.85; A.line(ctx, px, ry, px, py, C.coral, 1.6); A.dot(ctx, px, py, 3.2, C.coral); });
      A.text(ctx, '残差图：纵轴 e = y − ŷ，随机散布在 0 线两侧说明线性模型合适', m.x + 4, h - 12, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
    }
    return { phen: '散点图叠加最小二乘回归线；' + (residual ? '下方残差图检查模型是否遗漏结构' : '点的线性趋势越强，|r| 越接近 1'), num: 'n=' + n + '，r=' + fmt(rho, 3) + '，斜率 b=' + fmt(b1, 3) + '，截距 a=' + fmt(b0, 3) + '，样本中心(' + fmt(mx, 2) + ', ' + fmt(my, 2) + ')' };
  }

  // ===== 2×2 列联表 =====
  function drawTable(ctx, env, task, s) {
    var w = env.w, h = env.h, a = Math.round(s.n11 != null ? s.n11 : 30), b = Math.round(s.n12 != null ? s.n12 : 20), c = Math.round(s.n21 != null ? s.n21 : 15), d = Math.round(s.n22 != null ? s.n22 : 35);
    var n = a + b + c + d, chi = n * Math.pow(a * d - b * c, 2) / Math.max(1, (a + b) * (c + d) * (a + c) * (b + d));
    var x = 22, y = 54, tw = Math.min(w - 44, 430), cw = tw / 3, rh = 48;
    var rows = [['', '结果 +', '结果 −', '合计'], ['暴露 / 组1', a, b, a + b], ['对照 / 组2', c, d, c + d], ['合计', a + c, b + d, n]];
    for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) {
      var hl = (i === 0 || j === 0);
      ctx.fillStyle = hl ? 'rgba(79,220,247,0.12)' : (j === 3 || i === 3 ? 'rgba(255,209,102,0.1)' : 'rgba(255,255,255,0.03)');
      ctx.fillRect(x + j * cw, y + i * rh, cw - 2, rh - 2);
      ctx.strokeStyle = 'rgba(155,178,189,0.35)'; ctx.lineWidth = 1; ctx.strokeRect(x + j * cw, y + i * rh, cw - 2, rh - 2);
      A.text(ctx, String(rows[i][j]), x + j * cw + cw / 2 - 1, y + i * rh + rh / 2 + 1, hl ? C.muted : C.white, (hl ? '11px' : '600 15px') + ' ui-monospace, monospace', 'center', 'middle');
    }
    var thY = y + 4 * rh + 40, crit = 3.841;
    A.band(ctx, x, thY, tw, 16, chi / (chi + crit), chi > crit ? C.mint : C.muted);
    A.text(ctx, 'χ² = ' + fmt(chi, 3) + (chi > crit ? ' > 3.841（有 95% 把握认为两分类有关联）' : ' ≤ 3.841（样本不足以拒绝独立假设）'), x, thY - 10, chi > crit ? C.mint : C.gold, '600 12px ui-sans-serif, system-ui, sans-serif');
    A.text(ctx, 'ad−bc = ' + (a * d - b * c) + '；理论频数 E = 行合计×列合计 / n', x, thY + 34, C.muted, '11px ui-monospace, monospace');
    return { phen: '2×2 列联表中 ad 与 bc 差距越大，χ² 越大，两个分类变量的关联证据越强', num: 'n=' + n + '，ad−bc=' + (a * d - b * c) + '，χ²=' + fmt(chi, 3) + '（α=0.05 临界值 3.841）→ ' + (chi > crit ? '有关联' : '证据不足') };
  }

  // ===== 概率模拟：伯努利频率 / 几何概型 / 样本空间树 =====
  function drawProb(ctx, env, task, s, t) {
    var w = env.w, h = env.h, mode = task.mode || 'sim';
    if (mode === 'area') {
      var n = Math.round(s.n != null ? s.n : 600), r = mulberry(314159), hits = 0, pts = [];
      for (var i = 0; i < n; i++) { var x = r(), y = r(), hit = x * x + y * y <= 1; if (hit) hits++; pts.push([x, y, hit]); }
      var size = Math.min(w - 90, h - 100), bx = (w - size) / 2, by = 48;
      ctx.strokeStyle = 'rgba(200,225,235,0.8)'; ctx.lineWidth = 1.8; ctx.strokeRect(bx, by, size, size);
      ctx.strokeStyle = C.gold; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(bx, by + size, size, -Math.PI / 2, 0); ctx.stroke();
      pts.forEach(function (p) {
        var px = bx + p[0] * size, py = by + (1 - p[1]) * size;
        ctx.fillStyle = p[2] ? 'rgba(126,240,178,0.8)' : 'rgba(255,122,92,0.7)'; ctx.fillRect(px - 1.7, py - 1.7, 3.4, 3.4);
      });
      A.text(ctx, '单位正方形内随机撒点，落入四分之一圆（绿色）的比例估计面积 π/4', 14, 20, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
      return { phen: '几何概型：落在区域内的点数比例逼近面积比（四分之一圆 / 正方形 = π/4）', num: 'N=' + n + '，命中=' + hits + '，命中率=' + fmt(hits / n, 4) + '，π 估计值=' + fmt(4 * hits / n, 4) + '（真值 3.1416）' };
    }
    if (mode === 'tree') {
      var depth = Math.round(s.depth != null ? s.depth : 2), p = s.p != null ? s.p : 0.5;
      var labels = task.labels || ['正', '反'], levels = [], cx = w / 2, top = 54, lh = (h - 98) / Math.max(1, depth);
      (function build(arr) { levels.push(arr); if (arr.length && arr[0].path.length < depth) { var nxt = []; arr.forEach(function (nd) { nxt.push({ path: nd.path + 'A', prob: nd.prob * p }); nxt.push({ path: nd.path + 'B', prob: nd.prob * (1 - p) }); }); build(nxt); } })([{ path: '', prob: 1 }]);
      levels.forEach(function (arr, li) {
        var yy = top + li * lh;
        arr.forEach(function (nd, idx) {
          var xx = w * (idx + 0.5) / arr.length;
          A.circle(ctx, xx, yy, 12, li === depth ? C.gold : C.cyan, 'rgba(15,25,32,0.9)', 1.5);
          ctx.fillStyle = li === depth ? C.gold : C.cyan; ctx.font = '700 12px ui-monospace, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(li === depth ? (labels[nd.path[nd.path.length - 1] === 'A' ? 0 : 1] || (nd.path.slice(-1) === 'A' ? 'A' : 'B')) : String(idx + 1), xx, yy + 1);
          if (li > 0) { var pi = Math.floor((idx - (idx % 2)) / 2), pxx = w * (pi + 0.5) / levels[li - 1].length; A.line(ctx, pxx, yy - lh + 12, xx, yy - 13, 'rgba(155,178,189,0.55)', 1.3); }
          if (li === depth) A.text(ctx, fmt(nd.prob, 3), xx, yy + 27, C.muted, '10px ui-monospace, monospace', 'center');
        });
      });
      var sec = levels[depth].slice(0, 2).map(function (nd) { return (nd.path[0] === 'A' ? labels[0] : labels[1]) + '...'; });
      return { phen: '树状图逐层展开：每一层分叉数相乘得到样本点总数', num: '层数=' + depth + '，样本点总数=' + Math.pow(2, depth) + '，每个样本点概率=' + fmt(Math.pow(p, depth), 4) + '（p=' + fmt(p, 2) + '），示例路径 ' + (sec.join(' / ') || '—') };
    }
    // 伯努利试验频率稳定
    var n2 = Math.round(s.n != null ? s.n : 400), pp = s.p != null ? s.p : 0.5, r2 = mulberry(777 + (task.seed || 0));
    var hits2 = 0, curve = [], kLimit = Math.min(n2, 400);
    for (var k = 1; k <= kLimit; k++) { if (r2() < pp) hits2++; curve.push(hits2 / k); }
    var m = A.mapBox(52, 52, w - 84, h - 112, 0, kLimit, 0, 1);
    A.drawAxes(ctx, m, { labels: false, gx: Math.max(1, Math.round(kLimit / 5)), gy: 0.2 });
    A.line(ctx, m.x, m.Y(pp), m.x + m.w, m.Y(pp), C.gold, 1.8, [7, 5]);
    A.text(ctx, '理论概率 ' + fmt(pp, 3), m.x + m.w - 116, m.Y(pp) - 8, C.gold, '11px ui-monospace, monospace');
    ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 2; ctx.beginPath(); curve.forEach(function (v, i) { var sx = m.X(i + 1), sy = m.Y(v); if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy); }); ctx.stroke(); ctx.restore();
    var cur = curve[curve.length - 1];
    A.dot(ctx, m.X(kLimit), m.Y(cur), 4.5, C.cyan);
    for (var tk = 0; tk <= 4; tk++) A.text(ctx, fmt(tk / 4, 1), m.x - 10, m.Y(tk / 4) + 3, C.muted, '10px ui-monospace, monospace', 'right');
    A.text(ctx, '试验次数 k', m.x + m.w - 60, m.y + m.h + 26, C.muted, '11px ui-monospace, monospace');
    // 底部事件格
    var by2 = h - 34, gw = Math.min(w - 60, 560), shown = Math.min(kLimit, 50), cell = Math.min(9, gw / shown);
    for (var e = 0; e < shown; e++) { var hitE = (e + 1) <= kLimit; var val = curve[Math.min(e, curve.length - 1)]; ctx.fillStyle = e < shown ? (r2 && false ? C.cyan : (hitE && (e === 0 ? curve[0] : (curve[e] - curve[e - 1]) > 1e-12) ? C.mint : C.muted)) : C.muted; ctx.globalAlpha = 0.65; ctx.fillRect(20 + e * cell, by2, cell - 2, 8); ctx.globalAlpha = 1; }
    A.text(ctx, '频率最终稳定在理论概率附近，试验次数越大波动越小', 14, 20, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
    return { phen: '频率折线随试验次数增加逐渐围绕理论概率水平线波动收敛', num: 'n=' + kLimit + '，事件发生 ' + hits2 + ' 次，频率=' + fmt(cur, 4) + '，理论概率=' + fmt(pp, 4) + '，偏差=' + fmt(Math.abs(cur - pp), 4) };
  }

  // ===== 事件关系 =====
  function drawEvents(ctx, env, task, s) {
    var w = env.w, h = env.h, pa = s.pa != null ? s.pa : 0.5, pb = s.pb != null ? s.pb : 0.4, pab = s.pab != null ? s.pab : 0.2;
    pab = clamp(pab, Math.max(0, pa + pb - 1), Math.min(pa, pb));
    var union = pa + pb - pab, paOnly = pa - pab, pbOnly = pb - pab, neither = 1 - union;
    // 以面积比例近似画 Venn（视觉示意）
    var cx = w * 0.5, cy = h * 0.56, R = Math.min(w, h) * 0.23, sep = R * 0.75;
    function circleA(x, y, rr, col, alpha) { ctx.save(); ctx.beginPath(); ctx.arc(x, y, rr, 0, Math.PI * 2); ctx.fillStyle = col; ctx.globalAlpha = alpha; ctx.fill(); ctx.restore(); }
    circleA(cx - sep, cy, R, C.cyan, 0.2); circleA(cx + sep, cy, R, C.magenta, 0.2);
    ctx.save(); ctx.beginPath(); ctx.arc(cx - sep, cy, R, 0, Math.PI * 2); ctx.clip(); ctx.beginPath(); ctx.arc(cx + sep, cy, R, 0, Math.PI * 2); ctx.clip(); ctx.fillStyle = 'rgba(255,209,102,0.5)'; ctx.fillRect(0, 0, w, h); ctx.restore();
    ctx.strokeStyle = C.cyan; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx - sep, cy, R, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = C.magenta; ctx.beginPath(); ctx.arc(cx + sep, cy, R, 0, Math.PI * 2); ctx.stroke();
    A.text(ctx, 'A', cx - sep - R * 0.6, cy - R * 0.82, C.cyan, '700 15px ui-monospace, monospace'); A.text(ctx, 'B', cx + sep + R * 0.42, cy - R * 0.82, C.magenta, '700 15px ui-monospace, monospace');
    A.text(ctx, fmt(paOnly, 2), cx - sep - R * 0.42, cy + 4, C.white, '12px ui-monospace, monospace', 'center'); A.text(ctx, fmt(pab, 2), cx, cy + 4, C.gold, '700 13px ui-monospace, monospace', 'center'); A.text(ctx, fmt(pbOnly, 2), cx + sep + R * 0.42, cy + 4, C.white, '12px ui-monospace, monospace', 'center');
    A.pill(ctx, 'P(A∪B)=' + fmt(union, 3), 14, 14, C.gold);
    var indep = Math.abs(pab - pa * pb) < 0.008, mutex = pab < 1e-6;
    A.pillR(ctx, mutex ? '互斥事件' : indep ? '相互独立' : '一般事件', w - 14, 14, mutex ? C.coral : indep ? C.mint : C.cyan);
    A.text(ctx, 'P(A|B)=' + fmt(pab / Math.max(pb, 1e-9), 3) + '，P(A)P(B)=' + fmt(pa * pb, 3) + (indep ? '（相等 → 独立）' : '（不等 → 不独立）'), 16, h - 18, indep ? C.mint : C.muted, '11px ui-monospace, monospace');
    return { phen: 'Venn 图中三块区域面积对应只 A、同时发生、只 B；' + (mutex ? '互斥事件交集为空，加法公式直接相加' : '一般事件用容斥原理减去重复的交集'), num: 'P(A)=' + fmt(pa, 3) + '，P(B)=' + fmt(pb, 3) + '，P(A∩B)=' + fmt(pab, 3) + '，P(A∪B)=' + fmt(union, 3) + '，P(都不发生)=' + fmt(neither, 3) + '，P(A|B)=' + fmt(pab / Math.max(pb, 1e-9), 3) };
  }

  // ===== 杨辉三角 / 二项式 =====
  function drawPascal(ctx, env, task, s) {
    var w = env.w, h = env.h, n = Math.round(s.n != null ? s.n : 5), k = clamp(Math.round(s.k != null ? s.k : 2), 0, n);
    n = clamp(n, 1, 9);
    var rows = []; for (var i = 0; i <= n; i++) { rows.push([]); for (var j = 0; j <= i; j++) rows[i].push(comb(i, j)); }
    var top = 44, rowH = Math.min(38, (h - 100) / (n + 1)), cellW = Math.min(54, (w - 24) / (n + 1));
    rows.forEach(function (row, ri) {
      var y = top + ri * rowH, startX = w / 2 - row.length * cellW / 2;
      row.forEach(function (v, ci) {
        var x = startX + ci * cellW, hl = ri === n && ci === k, hrow = ri === n;
        ctx.fillStyle = hl ? C.gold : hrow ? 'rgba(79,220,247,0.16)' : 'rgba(255,255,255,0.03)';
        A.rc(ctx, x + 2, y, cellW - 4, rowH - 4, 3); ctx.fill();
        ctx.fillStyle = hl ? C.stage : hrow ? C.white : C.muted; ctx.font = (hl ? '700 14px' : '12px') + ' ui-monospace, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(String(v), x + cellW / 2, y + (rowH - 4) / 2 + 1);
      });
    });
    var cval = comb(n, k);
    A.text(ctx, 'C(' + n + ',' + k + ') = ' + cval, 14, 20, C.gold, '700 13px ui-monospace, monospace');
    A.text(ctx, '第 ' + n + ' 行第 ' + (k + 1) + ' 个数（从 0 开始编号）', w - 14, 20, C.muted, '11px ui-sans-serif, system-ui, sans-serif', 'right');
    A.text(ctx, '递推：C(n,k)=C(n−1,k−1)+C(n−1,k)；对称性：C(n,k)=C(n,n−k)', 14, h - 14, C.muted, '11px ui-monospace, monospace');
    return { phen: '杨辉三角每行两端为 1，内部数等于肩上两数之和；高亮项即二项展开系数', num: 'n=' + n + '，k=' + k + '，C(' + n + ',' + k + ')=' + cval + '，对称项 C(' + n + ',' + (n - k) + ')=' + comb(n, n - k) + '；展开式共 ' + (n + 1) + ' 项' };
  }

  // ===== 最短路径计数（加法与乘法原理） =====
  function drawPaths(ctx, env, task, s) {
    var w = env.w, h = env.h, m = clamp(Math.round(s.m != null ? s.m : 4), 1, 7), n = clamp(Math.round(s.n != null ? s.n : 3), 1, 6);
    var grid = [], total = comb(m + n, m);
    for (var i = 0; i <= m; i++) { grid.push([]); for (var j = 0; j <= n; j++) grid[i].push(i === 0 || j === 0 ? 1 : 0); }
    for (var i2 = 1; i2 <= m; i2++) for (var j2 = 1; j2 <= n; j2++) grid[i2][j2] = grid[i2 - 1][j2] + grid[i2][j2 - 1];
    var cell = Math.min((w - 110) / m, (h - 140) / n), ox = (w - cell * m) / 2, oy = 68;
    for (var i3 = 0; i3 <= m; i3++) for (var j3 = 0; j3 <= n; j3++) {
      var px = ox + i3 * cell, py = oy + (n - j3) * cell;
      if (i3 < m) A.line(ctx, px, py, px + cell, py, 'rgba(155,178,189,0.55)', 1.4);
      if (j3 < n) A.line(ctx, px, py, px, py - cell, 'rgba(155,178,189,0.55)', 1.4);
    }
    for (var i4 = 0; i4 <= m; i4++) for (var j4 = 0; j4 <= n; j4++) {
      var px2 = ox + i4 * cell, py2 = oy + (n - j4) * cell, isEnd = (i4 === 0 && j4 === 0) || (i4 === m && j4 === n);
      A.circle(ctx, px2, py2, isEnd ? 16 : 13, isEnd ? C.gold : C.cyan, 'rgba(15,25,32,0.95)', 1.6);
      ctx.fillStyle = isEnd ? C.gold : C.white; ctx.font = (isEnd ? '700 13px' : '11px') + ' ui-monospace, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(String(grid[i4][j4]), px2, py2 + 1);
    }
    A.text(ctx, '从 A 到 B 只能向右或向上，每格只能走一步', 14, 20, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
    A.pill(ctx, '最短路径总数 = ' + total, 14, 40, C.gold);
    A.text(ctx, '每个节点的数 = 左邻 + 下邻（分类加法）；总步数固定 m+n，选 m 步向右（组合数）', 14, h - 16, C.muted, '11px ui-monospace, monospace');
    return { phen: '网格节点上的数表示从起点到该点的最短路径条数，终点数为总路径数', num: 'm=' + m + '（向右步数），n=' + n + '（向上步数），路径总数 C(' + (m + n) + ',' + m + ')=' + total + '，节点数=' + (m + 1) * (n + 1) };
  }

  // ===== 二项分布 / 正态分布 =====
  function drawDist(ctx, env, task, s) {
    var w = env.w, h = env.h, mode = task.mode || 'binomial';
    if (mode === 'binomial') {
      var n = clamp(Math.round(s.n != null ? s.n : 10), 1, 30), p = clamp(s.p != null ? s.p : 0.5, 0.02, 0.98);
      var probs = [], cs = [];
      for (var k = 0; k <= n; k++) { var c = comb(n, k); cs.push(c); probs.push(c * Math.pow(p, k) * Math.pow(1 - p, n - k)); }
      var mx = Math.max.apply(null, probs), m = A.mapBox(46, 48, w - 72, h - 98, -0.6, n + 0.6, 0, Math.max(0.08, mx * 1.18));
      A.drawAxes(ctx, m, { labels: false });
      var mean = n * p, sd = Math.sqrt(n * p * (1 - p));
      for (var i = 0; i <= n; i++) {
        var bw = Math.max(2, (m.w / (n + 1)) * 0.68), cx = m.X(i);
        ctx.fillStyle = Math.abs(i - mean) <= sd ? 'rgba(255,209,102,0.75)' : 'rgba(79,220,247,0.62)';
        ctx.fillRect(cx - bw / 2, m.Y(probs[i]), bw, m.Y(0) - m.Y(probs[i]));
        if (n <= 16) A.text(ctx, fmt(probs[i], 3), cx, m.Y(probs[i]) - 5, C.muted, '9px ui-monospace, monospace', 'center');
        if (n <= 20 || i % Math.ceil(n / 10) === 0) A.text(ctx, String(i), cx, m.y + m.h + 16, C.muted, '10px ui-monospace, monospace', 'center');
      }
      A.line(ctx, m.X(mean), m.y, m.X(mean), m.y + m.h, C.gold, 1.6, [5, 4]);
      A.text(ctx, '金色柱：μ±σ 范围', 14, 18, C.gold, '11px ui-monospace, monospace');
      A.text(ctx, 'k（成功次数）', m.x + m.w - 80, m.y + m.h + 30, C.muted, '11px ui-monospace, monospace');
      return { phen: 'n 次独立重复试验中成功次数 k 的分布列，柱高为概率 P(X=k)', num: 'n=' + n + '，p=' + fmt(p, 2) + '，E(X)=np=' + fmt(mean, 3) + '，D(X)=np(1−p)=' + fmt(sd * sd, 3) + '，σ=' + fmt(sd, 3) + '，最大概率点 k=' + probs.indexOf(mx) };
    }
    var mu = s.mu != null ? s.mu : 60, sigma = Math.max(0.2, s.sigma != null ? s.sigma : 8), lo = mu - 4 * sigma, hi = mu + 4 * sigma;
    var mp = A.mapBox(44, 50, w - 72, h - 100, lo, hi, 0, 0.45 / sigma);
    A.drawAxes(ctx, mp, { labels: false, gx: sigma * 2, gy: 0.02 / sigma });
    function pdf(x) { return Math.exp(-0.5 * Math.pow((x - mu) / sigma, 2)) / (sigma * Math.sqrt(2 * Math.PI)); }
    // 1σ / 2σ 阴影
    [[2, 0.12, C.cyan], [1, 0.22, C.gold]].forEach(function (it) {
      ctx.save(); ctx.beginPath(); ctx.moveTo(mp.X(mu - it[0] * sigma), mp.Y(0));
      for (var i = 0; i <= 80; i++) { var x = mu - it[0] * sigma + 2 * it[0] * sigma * i / 80; ctx.lineTo(mp.X(x), mp.Y(pdf(x))); }
      ctx.lineTo(mp.X(mu + it[0] * sigma), mp.Y(0)); ctx.closePath(); ctx.fillStyle = it[2] === C.gold ? 'rgba(255,209,102,0.32)' : 'rgba(79,220,247,0.25)'; ctx.fill(); ctx.restore();
    });
    ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 2.4; ctx.beginPath();
    for (var j = 0; j <= 220; j++) { var xv = lo + (hi - lo) * j / 220, yy = pdf(xv); if (j === 0) ctx.moveTo(mp.X(xv), mp.Y(yy)); else ctx.lineTo(mp.X(xv), mp.Y(yy)); }
    ctx.stroke(); ctx.restore();
    A.line(ctx, mp.X(mu), mp.y, mp.X(mu), mp.y + mp.h, C.gold, 1.8, [6, 4]);
    A.text(ctx, 'μ=' + fmt(mu, 1), mp.X(mu) + 6, mp.y + 16, C.gold, '600 11px ui-monospace, monospace');
    for (var tick = -3; tick <= 3; tick++) { if (!tick) continue; A.text(ctx, (tick > 0 ? '+' : '') + tick + 'σ', mp.X(mu + tick * sigma), mp.y + mp.h + 18, C.muted, '10px ui-monospace, monospace', 'center'); A.line(ctx, mp.X(mu + tick * sigma), mp.y + mp.h, mp.X(mu + tick * sigma), mp.y + mp.h + 5, C.muted, 1); }
    A.text(ctx, '68.27%', mp.X(mu), mp.Y(pdf(mu) * 0.6), C.stage, '700 11px ui-monospace, monospace', 'center');
    A.text(ctx, '95.45%', mp.X(mu), mp.Y(pdf(mu) * 0.28), C.stage, '700 11px ui-monospace, monospace', 'center');
    A.pill(ctx, 'X ~ N(μ, σ²)', 14, 16, C.gold);
    return { phen: '正态密度曲线关于 x=μ 对称，σ 越小曲线越“瘦高”；3σ 之外概率仅约 0.27%', num: 'μ=' + fmt(mu, 2) + '，σ=' + fmt(sigma, 2) + '；P(|X−μ|<σ)≈68.27%，P(|X−μ|<2σ)≈95.45%，P(|X−μ|<3σ)≈99.73%；峰值密度=' + fmt(pdf(mu), 4) };
  }

  // ===== 期望与风险决策 =====
  function drawDecision(ctx, env, task, s) {
    var w = env.w, h = env.h, acts = task.actions || [{ name: '方案 A', win: 100, lose: -20 }, { name: '方案 B', win: 60, lose: 10 }];
    var p1 = s.p1 != null ? s.p1 : 0.5, p2 = s.p2 != null ? s.p2 : 0.5;
    var ps = [p1, p2], vals = acts.map(function (a, i) { var p = ps[i]; return { name: a.name, e: p * a.win + (1 - p) * a.lose, win: a.win, lose: a.lose, p: p, v: p * a.win * a.win + (1 - p) * a.lose * a.lose - Math.pow(p * a.win + (1 - p) * a.lose, 2) }; });
    var maxE = Math.max.apply(null, vals.map(function (v) { return Math.abs(v.e); })) || 1, bx = 110, bw = w - 180, y0 = 100, rowH = 110;
    A.text(ctx, '期望收益 E = p·高收益 + (1−p)·低收益；风险用方差/标准差衡量', 16, 24, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
    vals.forEach(function (v, i) {
      var y = y0 + i * rowH;
      A.text(ctx, v.name, 16, y + 18, C.white, '700 13px ui-sans-serif, system-ui, sans-serif');
      A.text(ctx, 'p=' + fmt(v.p, 2), 16, y + 40, C.gold, '11px ui-monospace, monospace');
      A.band(ctx, bx, y, bw, 24, Math.max(0, v.e) / maxE, v.e >= 0 ? C.mint : C.coral);
      A.line(ctx, bx + bw / 2, y - 4, bx + bw / 2, y + 28, 'rgba(240,247,249,0.6)', 1);
      A.text(ctx, 'E=' + fmt(v.e, 2), bx + bw + 8, y + 17, v.e >= 0 ? C.mint : C.coral, '700 12px ui-monospace, monospace');
      A.text(ctx, 'σ=' + fmt(Math.sqrt(v.v), 2), bx + bw + 8, y + 36, C.muted, '11px ui-monospace, monospace');
    });
    var best = vals[0].e >= vals[1].e ? 0 : 1, risky = Math.abs(vals[0].v - vals[1].v) > 1e-6;
    A.pill(ctx, '期望更高：' + vals[best].name + '；风险对比 σ：' + vals.map(function (v) { return fmt(Math.sqrt(v.v), 1); }).join(' vs '), 14, h - 38, C.gold);
    return { phen: '条形表示期望收益（以中轴为零点），同时列出各方案标准差比较风险', num: vals.map(function (v) { return v.name + '：E=' + fmt(v.e, 2) + '，D=' + fmt(v.v, 2) + '，σ=' + fmt(Math.sqrt(v.v), 2); }).join('；') + ' → 期望较大的是 ' + vals[best].name + (risky ? '（高收益常伴随高风险，需按风险偏好权衡）' : '') };
  }

  A.register('stats.hist', { draw: drawHist });
  A.register('stats.scatter', { draw: drawScatter });
  A.register('stats.table', { draw: drawTable });
  A.register('stats.prob', { draw: drawProb });
  A.register('stats.events', { draw: drawEvents });
  A.register('stats.pascal', { draw: drawPascal });
  A.register('stats.paths', { draw: drawPaths });
  A.register('stats.dist', { draw: drawDist });
  A.register('stats.decision', { draw: drawDecision });
})();
