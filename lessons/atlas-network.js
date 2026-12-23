/* 格物视界 · 流程网络 / 反馈调节 / 种群 / 遗传棋盘 / 细胞分裂 / 周期表 / 显微镜引擎 */
(function () {
  'use strict';
  var A = Atlas, C = LessonShell.COL, clamp = A.clamp, fmt = A.fmt;

  // ================= 通用流程 / 网络 =================
  function drawFlow(ctx, env, task, s, t) {
    var w = env.w, h = env.h, x0 = 30, y0 = 56, bw = w - 60, bh = h - 112;
    var nodes = task.nodes || [], edges = task.edges || [], speed = s.speed != null ? s.speed : 1, focus = s.focus || null;
    var map = {}, box = {}, i;
    nodes.forEach(function (nd) { var x = x0 + nd[2] * bw, y = y0 + nd[3] * bh; box[nd[0]] = { x: x, y: y, label: nd[1], col: nd[4] || C.cyan }; });
    var nw = env.compact ? 76 : 104, nh = 40;
    // 节点先算布局尺寸，节点位置按中心
    var font = (env.compact ? '10px' : '11px') + ' ui-sans-serif, system-ui, sans-serif';
    // 连线（在节点下层）
    edges.forEach(function (e, ei) {
      var a = box[e[0]], b = box[e[1]]; if (!a || !b) return; var dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len;
      var sx = a.x + ux * (nw * 0.42), sy = a.y + uy * (nh * 0.62), ex = b.x - ux * (nw * 0.46), ey = b.y - uy * (nh * 0.65);
      A.arrow(ctx, sx, sy, ex, ey, 'rgba(155,178,189,0.6)', 1.7);
      // 标签
      if (e[2]) A.text(ctx, e[2], (sx + ex) / 2, (sy + ey) / 2 - 5, C.gold, '10px ui-monospace, monospace', 'center');
      // 流动粒子
      var dots = task.dots == null ? 2 : task.dots;
      for (var d = 0; d < dots; d++) { var p = ((t * 0.22 * speed + ei * 0.17 + d / dots) % 1 + 1) % 1; A.circle(ctx, sx + (ex - sx) * p, sy + (ey - sy) * p, 3, null, focus && (e[0] === focus || e[1] === focus) ? C.gold : C.mint, 1.2); }
    });
    // 节点
    nodes.forEach(function (nd) {
      var b = box[nd[0]], active = focus === nd[0];
      ctx.save(); ctx.fillStyle = active ? 'rgba(255,209,102,0.22)' : 'rgba(15,25,32,0.82)'; A.rc(ctx, b.x - nw / 2, b.y - nh / 2, nw, nh, 6); ctx.fill(); ctx.strokeStyle = active ? C.gold : b.col; ctx.lineWidth = active ? 2.6 : 1.6; ctx.stroke(); ctx.restore();
      ctx.save(); ctx.fillStyle = active ? C.gold : C.white; ctx.font = (active ? '700 ' : '600 ') + font; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      var lines = String(b.label).split('\n'); lines.forEach(function (ln, idx) { ctx.fillText(ln, b.x, b.y + (idx - (lines.length - 1) / 2) * 13 + 1); }); ctx.restore();
    });
    A.pill(ctx, task.pill || '流程网络：节点表示物质/结构/阶段，箭头表示转化或传递方向', 12, 10, C.gold);
    return { phen: task.phenomenon || '沿箭头追踪物质、能量或信息的流向：节点依次转化，流动粒子表示当前过程持续进行', num: '节点 ' + nodes.length + ' 个，连线 ' + edges.length + ' 条，相对流速=' + fmt(speed, 2) + (task.note ? '；' + task.note : '') };
  }

  // ================= 反馈调节网络 =================
  function drawFeedback(ctx, env, task, s, t) {
    var w = env.w, h = env.h, nodes = task.nodes || [], edges = task.edges || [], stim = s.stim != null ? s.stim : 0.8, gain = s.gain != null ? s.gain : 1;
    var levels = {}, hist = [], key = task.output || (nodes[0] && nodes[0][0]);
    nodes.forEach(function (nd) { levels[nd[0]] = 0; });
    var inp = task.input || (nodes[0] && nodes[0][0]);
    for (var step = 0; step < 80; step++) {
      var next = {};
      nodes.forEach(function (nd) {
        var id = nd[0];
        if (id === inp) { next[id] = stim; return; }
        var sum = 0, nb = 0;
        edges.forEach(function (e) { if (e[1] === id) { sum += (e[2] === '-' ? -1 : 1) * (levels[e[0]] || 0); nb++; } });
        var target = clamp(sum * (task.edgeGain || 0.85) * gain + (task.bias && task.bias[id] || 0), -1.5, 1.5);
        next[id] = (levels[id] || 0) + (target - (levels[id] || 0)) * 0.22;
      });
      levels = next; if (step % 2 === 0) hist.push(levels[key] || 0);
    }
    s._levels = levels; s._hist = hist;
    var compact = env.compact, nx0 = compact ? 18 : 24, ny0 = 54, nwAll = compact ? w - 36 : w * 0.58, nhAll = h - 110;
    var pos = {};
    nodes.forEach(function (nd) { pos[nd[0]] = { x: nx0 + nd[2] * nwAll, y: ny0 + nd[3] * nhAll }; });
    // 边
    edges.forEach(function (e) {
      var a = pos[e[0]], b = pos[e[1]]; if (!a || !b) return; var dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len, r1 = 25, r2 = 25;
      var col = e[2] === '-' ? C.coral : C.mint, sx = a.x + ux * r1, sy = a.y + uy * r1, ex = b.x - ux * r2, ey = b.y - uy * r2;
      A.arrow(ctx, sx, sy, ex, ey, col, 2.2, e[2] === '-' ? [5, 3] : null);
      A.text(ctx, e[2] === '-' ? '−' : '+', (sx + ex) / 2, (sy + ey) / 2 - 4, col, '700 14px ui-monospace, monospace', 'center');
    });
    // 节点
    nodes.forEach(function (nd) {
      var p = pos[nd[0]], v = levels[nd[0]] || 0, col = v > 0.08 ? C.gold : v < -0.08 ? C.cyan : C.muted, rr = compact ? 21 : 26;
      ctx.save(); ctx.beginPath(); ctx.arc(p.x, p.y, rr, 0, Math.PI * 2); ctx.fillStyle = 'rgba(15,25,32,0.9)'; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2.6; ctx.stroke(); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.arc(p.x, p.y, rr - 5, -Math.PI / 2, -Math.PI / 2 + Math.abs(clamp(v, -1, 1)) * Math.PI * 2); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
      A.text(ctx, nd[1], p.x, p.y + 4, C.white, (compact ? 10 : 11) + 'px ui-sans-serif, system-ui, sans-serif', 'center');
      A.text(ctx, (v >= 0 ? '+' : '') + fmt(v, 2), p.x, p.y + rr + 14, col, '600 10px ui-monospace, monospace', 'center');
    });
    // 右侧曲线或底部
    if (!compact) {
      var gx = w * 0.67, gy = 60, gw = w * 0.29, gh = h - 130, m = A.mapBox(gx, gy, gw, gh, 0, 40, -1.5, 1.5);
      A.drawAxes(ctx, m, { labels: false }); A.line(ctx, m.x, m.Y(0), m.x + m.w, m.Y(0), 'rgba(200,225,235,0.4)', 1.2);
      ctx.save(); ctx.strokeStyle = C.gold; ctx.lineWidth = 2.2; ctx.beginPath(); hist.forEach(function (v, i) { if (i === 0) ctx.moveTo(m.X(i), m.Y(v)); else ctx.lineTo(m.X(i), m.Y(v)); }); ctx.stroke(); ctx.restore();
      A.text(ctx, '输出节点响应曲线（相对值）', gx, gy + 14, C.muted, '11px ui-monospace, monospace'); A.text(ctx, (nodes.filter(function (n) { return n[0] === key; })[0] || ['', key])[1], gx + gw - 40, gy + 32, C.gold, '600 12px ui-sans-serif, system-ui, sans-serif');
    } else {
      var bx = 16, by2 = h - 44, bw2 = w - 32, m2 = A.mapBox(bx, by2, bw2, 24, 0, 40, -1.5, 1.5); A.line(ctx, m2.x, m2.Y(0), m2.x + m2.w, m2.Y(0), 'rgba(200,225,235,0.35)', 1); ctx.save(); ctx.strokeStyle = C.gold; ctx.lineWidth = 2; ctx.beginPath(); hist.forEach(function (v, i) { if (i === 0) ctx.moveTo(m2.X(i), m2.Y(v)); else ctx.lineTo(m2.X(i), m2.Y(v)); }); ctx.stroke(); ctx.restore();
    }
    A.pill(ctx, task.pill || '反馈调节：+ 促进，− 抑制，负反馈维持稳态', 12, 10, C.gold);
    var lines = nodes.map(function (nd) { return nd[1] + '=' + fmt(levels[nd[0]] || 0, 2); }).join('，');
    return { phen: task.phenomenon || '刺激改变输入节点后，信号沿“促进/抑制”箭头传递，输出节点升高或降低；负反馈回路使偏离的指标被拉回设定点', num: '刺激强度（+兴奋/−抑制）=' + fmt(stim, 2) + '，增益=' + fmt(gain, 2) + '；稳态相对水平：' + lines + (task.note ? '；' + task.note : '') };
  }

  // ================= 种群与生态 =================
  function drawPopulation(ctx, env, task, s, t) {
    var w = env.w, h = env.h, mode = task.mode || 'logistic';
    if (mode === 'logistic') {
      var r = s.r != null ? s.r : 0.6, K = s.K != null ? s.K : 500, N0 = s.N0 != null ? s.N0 : 40, tm = s.time != null ? s.time : 8;
      var N = K / (1 + (K / N0 - 1) * Math.exp(-r * tm)), dN = r * N * (1 - N / K);
      var m = A.mapBox(56, 48, w - 92, h - 124, 0, 20, 0, K * 1.22); A.drawAxes(ctx, m, { labels: false });
      A.line(ctx, m.x, m.Y(K), m.x + m.w, m.Y(K), 'rgba(255,209,102,0.55)', 1.4, [6, 4]); A.text(ctx, '环境容纳量 K=' + fmt(K, 0), m.x + 6, m.Y(K) - 7, C.gold, '11px ui-monospace, monospace');
      A.plotFn(ctx, m, function (x) { return K / (1 + (K / N0 - 1) * Math.exp(-r * x)); }, s, C.cyan, 2.5);
      var mN = A.mapBox(56, 48, w - 92, h - 124, 0, 20, 0, K * 1.22); A.dot(ctx, mN.X(tm), mN.Y(N), 5.5, C.gold);
      A.text(ctx, 'K/2 时增长速率最大', m.X(3.2), m.Y(K / 2) - 8, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
      A.pill(ctx, 'S 型增长：dN/dt = rN(1−N/K)', 12, 10, C.gold);
      return { phen: '种群在有限环境中呈 S 型（逻辑斯谛）增长：初期近似指数增长，随密度增大种内竞争加剧、增长率下降，最终稳定在环境容纳量 K 附近', num: 'r=' + fmt(r, 2) + '，K=' + fmt(K, 0) + '，N₀=' + fmt(N0, 0) + '；t=' + fmt(tm, 1) + ' 时 N=' + fmt(N, 1) + '，增长速率 dN/dt=' + fmt(dN, 2) + ' 个/单位时间；K/2=' + fmt(K / 2, 0) + ' 时增长最快；J 型增长无环境阻力：Nt=N₀λᵗ；K 值会随环境改变，不是固定不变' };
    }
    if (mode === 'selection' || mode === 'drift') {
      var p0 = s.p0 != null ? s.p0 : 0.5, sel = mode === 'drift' ? 0 : (s.s != null ? s.s : 0.15), Np = s.N != null ? s.N : 100, p = p0, hist = [p], total = 40;
      for (var g = 1; g <= total; g++) {
        if (mode !== 'drift') p = p * (1 + sel) / (1 + sel * p);
        if (Np < 200) { var noise = (Math.sin(g * 12.9898 + Np * 0.37) + Math.sin(g * 78.233 + Np * 0.11)) / 2; p = clamp(p + noise * Math.sqrt(Math.max(1e-6, p * (1 - p)) / Np) * 0.9, 0.001, 0.999); }
        hist.push(p);
      }
      var m2 = A.mapBox(54, 48, w - 90, h - 124, 0, total, 0, 1); A.drawAxes(ctx, m2, { labels: false });
      A.line(ctx, m2.x, m2.Y(p0), m2.x + m2.w, m2.Y(p0), 'rgba(255,209,102,0.45)', 1.3, [5, 4]);
      ctx.save(); ctx.strokeStyle = mode === 'drift' ? C.gold : C.cyan; ctx.lineWidth = 2.4; ctx.beginPath(); hist.forEach(function (v, i) { if (i === 0) ctx.moveTo(m2.X(i), m2.Y(v)); else ctx.lineTo(m2.X(i), m2.Y(v)); }); ctx.stroke(); ctx.restore();
      A.dot(ctx, m2.X(total), m2.Y(hist[total]), 5, C.gold);
      A.text(ctx, '初始 p₀=' + fmt(p0, 2), m2.x + 6, m2.Y(p0) - 8, C.gold, '11px ui-monospace, monospace');
      var dp = hist[total] - hist[total - 1];
      A.pill(ctx, mode === 'drift' ? '遗传漂变：小种群中基因频率随机波动' : (sel > 0 ? '自然选择：有利基因频率定向升高' : sel < 0 ? '自然选择：有害基因频率定向降低' : '无选择时：基因频率基本不变'), 12, 10, C.gold);
      return { phen: mode === 'drift' ? '在无选择的小种群中，配子随机抽样误差使基因频率每代随机波动，甚至可能固定或消失；种群越大漂变越弱' : (sel > 0 ? '具有有利性状的个体留下更多后代，A 基因频率逐代定向升高；自然选择定向改变基因频率，导致生物适应环境' : sel < 0 ? '不利基因被淘汰，A 频率逐代下降；选择只作用于表型，通过繁殖改变基因频率' : '无选择、无突变、无迁移且种群足够大时，基因频率和基因型频率保持不变（哈代—温伯格平衡）'), num: '初始基因频率 p₀=' + fmt(p0, 3) + '，选择系数 s=' + fmt(sel, 3) + '，种群大小 N=' + fmt(Np, 0) + '；经 ' + total + ' 代后 p≈' + fmt(hist[total], 3) + '，末代变化 Δp=' + fmt(dp, 4) + '；基因型频率 AA=' + fmt(hist[total] * hist[total], 3) + '，Aa=' + fmt(2 * hist[total] * (1 - hist[total]), 3) + '，aa=' + fmt((1 - hist[total]) * (1 - hist[total]), 3) + '；' + (Np < 60 ? '小种群漂变明显，基因频率可随机固定，遗传多样性下降' : '大种群漂变弱，选择作用更清晰') + '；基因频率改变是生物进化的实质' };
    }
    if (mode === 'hw') {
      var p2 = s.p != null ? s.p : 0.6, q2 = 1 - p2, aa = p2 * p2, ab = 2 * p2 * q2, bb = q2 * q2;
      var bx = w * 0.16, by = 90, bw = w * 0.68, bh = 26, rows = [['AA', aa, C.cyan], ['Aa', ab, C.gold], ['aa', bb, C.coral]];
      rows.forEach(function (row, i) { var y = by + i * 74; A.text(ctx, row[0] + '：' + row[1].toFixed(3), bx, y - 8, row[2], '700 12px ui-monospace, monospace'); A.band(ctx, bx, y, bw, bh, row[1], row[2]); A.text(ctx, (row[1] * 100).toFixed(1) + '%', bx + bw + 6, y + 19, C.white, '600 11px ui-monospace, monospace'); });
      A.pill(ctx, '哈代—温伯格平衡：p² + 2pq + q² = 1', 12, 10, C.gold);
      return { phen: '满足哈代—温伯格条件的理想种群中，基因频率 p、q 不变，基因型频率按 (p+q)² 展开：AA=p²、Aa=2pq、aa=q²；随机交配后各代基因型频率不变', num: 'p(A)=' + fmt(p2, 2) + '，q(a)=' + fmt(q2, 2) + '；AA=p²=' + fmt(aa, 3) + '，Aa=2pq=' + fmt(ab, 3) + '，aa=q²=' + fmt(bb, 3) + '；显性表型比例=' + fmt(aa + ab, 3) + '；条件：种群足够大、随机交配、无突变、无迁入迁出、无选择；若 q=0.5，杂合子比例最大 0.5' };
    }
    if (mode === 'mark') {
      var M = s.M != null ? s.M : 60, Cc = s.C != null ? s.C : 50, Rr = Math.max(1, Math.round(s.R != null ? s.R : 8)), Nest = M * Cc / Rr, trueN = task.trueN || 400;
      // 池塘鱼群示意
      var cx = w * 0.42, cy = h * 0.52, rx = Math.min(w * 0.32, 250), ry = Math.min(h * 0.3, 150);
      ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(79,220,247,0.08)'; ctx.fill(); ctx.strokeStyle = 'rgba(79,220,247,0.55)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      for (var i = 0; i < 70; i++) { var ang = i * 2.4, rr = Math.sqrt((i + 0.5) / 70) * 0.86, fx = cx + Math.cos(ang * 1.7) * rx * rr, fy = cy + Math.sin(ang) * ry * rr; var marked = i < Math.round(70 * M / Math.max(Nest, M)); ctx.save(); ctx.strokeStyle = marked ? C.gold : C.muted; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(fx, fy, 5, 2.6, 0.4, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
      A.text(ctx, '金鱼 = 带标记个体（示意）', cx, cy + ry + 22, C.muted, '11px ui-sans-serif, system-ui, sans-serif', 'center');
      A.pill(ctx, '标记重捕法：N ≈ M×C/R', 12, 10, C.gold);
      return { phen: '在被调查种群中先捕获并标记 M 个个体放回，一段时间后重捕 C 个，其中带标记 R 个；种群中标记个体比例约等于重捕样本中标记比例', num: '标记数 M=' + M + '，重捕数 C=' + Cc + '，其中标记 R=' + Rr + ' → 估计 N≈M·C/R=' + fmt(Nest, 1) + '（若真实值 ' + trueN + '，相对误差 ' + fmt((Nest - trueN) / trueN * 100, 1) + '%）；成立条件：标记不影响生存与活动、标记不脱落、种群充分混合、重捕间隔短；标记个体更难捕会使估计偏大，更易捕会使估计偏小' };
    }
    if (mode === 'interact') {
      var r1 = s.r1 != null ? s.r1 : 0.8, a12 = s.a12 != null ? s.a12 : 0.5, r2 = s.r2 != null ? s.r2 : 0.4, a21 = s.a21 != null ? s.a21 : 0.3, N1 = 20, N2 = 15, h1 = [N1], h2 = [N2], dt = 0.12;
      for (var k = 0; k < 200; k++) { var d1 = r1 * N1 * (1 - N1 / 100 - a12 * N2 / 100), d2 = r2 * N2 * (1 - N2 / 80 - a21 * N1 / 100); N1 = Math.max(0.01, N1 + d1 * dt); N2 = Math.max(0.01, N2 + d2 * dt); if (k % 4 === 0) { h1.push(N1); h2.push(N2); } }
      var mx = A.mapBox(54, 48, w - 90, h - 124, 0, h1.length - 1, 0, 110); A.drawAxes(ctx, mx, { labels: false });
      A.plotFn(ctx, mx, function (x) { return h1[Math.round(clamp(x, 0, h1.length - 1))]; }, s, C.cyan, 2.4); A.plotFn(ctx, mx, function (x) { return h2[Math.round(clamp(x, 0, h2.length - 1))]; }, s, C.gold, 2.4);
      A.text(ctx, '物种1（青）与物种2（金）数量随时间', mx.x + 6, mx.y + 14, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
      A.pill(ctx, '种间关系：竞争、捕食、寄生、互利共生', 12, 10, C.gold);
      return { phen: task.phenomenon || '两个种群相互影响：竞争时一方占优或此消彼长，捕食时呈现周期性波动；不同种间关系的数量曲线不同', num: '物种1内禀增长率 r₁=' + fmt(r1, 2) + '、受物种2影响系数=' + fmt(a12, 2) + '；物种2 r₂=' + fmt(r2, 2) + '、受物种1影响=' + fmt(a21, 2) + '；100 步后 N₁=' + fmt(N1, 1) + '，N₂=' + fmt(N2, 1) + '；' + (a12 * a21 < 1 ? '两物种可共存（生态位分化）' : '竞争排斥，一物种可能被淘汰') + '；群落物种丰富度与生态位重叠：重叠越大竞争越激烈' };
    }
    if (mode === 'age') {
      var r0 = s.r != null ? s.r : 0.02, young = 0.3 * (1 + r0 * 6), mid = 0.55, old2 = 0.15 * (1 - r0 * 4), tot = young + mid + old2;
      young /= tot; mid /= tot; old2 /= tot;
      var groups = [['幼年（0–14）', young, C.mint], ['成年（15–64）', mid, C.cyan], ['老年（65+）', old2, C.gold]], maxW = w * 0.48, cx2 = w * 0.5;
      groups.forEach(function (g, i) { var y = 100 + i * 82, hw = g[1] * maxW; ctx.save(); ctx.fillStyle = g[2] + '55'; A.rc(ctx, cx2 - hw, y, hw * 2, 38, 5); ctx.fill(); ctx.strokeStyle = g[2]; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); A.text(ctx, g[0] + '  ' + fmt(g[1] * 100, 1) + '%', cx2, y + 24, C.white, '600 12px ui-sans-serif, system-ui, sans-serif', 'center'); A.line(ctx, cx2, y - 8, cx2, y + 46, 'rgba(200,225,235,0.40)', 1.2, [4, 3]); });
      var grow = r0 > 0.005 ? '增长型' : r0 < -0.005 ? '衰退型' : '稳定型', dep = (old2) / Math.max(0.01, young + mid);
      A.pill(ctx, '年龄结构：' + grow + '（幼年比例 ' + fmt(young * 100, 0) + '%）', 12, 10, C.gold);
      return { phen: '种群年龄结构金字塔：幼年个体多、老年个体少为增长型；各年龄比例适中为稳定型；幼年少、老年多为衰退型', num: '增长率参数 r=' + fmt(r0, 3) + '；幼年=' + fmt(young * 100, 1) + '%，成年=' + fmt(mid * 100, 1) + '%，老年=' + fmt(old2 * 100, 1) + '% → ' + grow + '；老年抚养比≈' + fmt(dep * 100, 1) + '%；预测未来种群数量：增长型增加、稳定型基本稳定、衰退型下降' };
    }
    // fallback logistic
    return drawPopulation(ctx, env, Object.assign({}, task, { mode: 'logistic' }), s, t);
  }

  // ================= 遗传棋盘 =================
  function gametes(genotype) {
    var t = String(genotype).trim().split(/\s+/);
    if (t.length <= 1) return [t];
    if (t.length === 2) return [[t[0]], [t[1]]];
    if (t.length === 4) return [[t[0], t[2]], [t[0], t[3]], [t[1], t[2]], [t[1], t[3]]];
    return [t];
  }
  function phenotype(tokens, letters, traits) {
    var out = [], sex = '';
    if (tokens.some(function (x) { return x.indexOf('Y') >= 0; })) sex = '男'; else if (tokens.some(function (x) { return x.indexOf('X') >= 0; })) sex = '女';
    letters.forEach(function (L) {
      var dom = tokens.some(function (tk) { return tk.indexOf(L) >= 0; });
      out.push(dom ? (traits[L] || (L + '_显')) : (traits[L.toLowerCase()] || (L + '_隐')));
    });
    return (out.join(' · ') + (sex ? ' · ' + sex : ''));
  }
  function drawGenetics(ctx, env, task, s, t) {
    var w = env.w, h = env.h, p1 = task.parents[0], p2 = task.parents[1], g1 = gametes(p1), g2 = gametes(p2), letters = task.letters || ['A'];
    var rows = g2.length, cols = g1.length, cell = Math.min(env.compact ? 58 : 72, (w - 150) / Math.max(cols, 1), (h - 190) / Math.max(rows + 2, 1) * 1.3);
    var ox = 96, oy = 86, counts = {}, order = [], cells = [];
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
      var tokens = g1[c].concat(g2[r]); // 每基因两个等位：顺序按字母
      var geno = [], pheno;
      if (tokens.length === 2) geno = tokens; else if (tokens.length === 4) { // 两基因：g1 tokens [A,B], g2 [A,B]
        var pairs = {};
        [g1[c], g2[r]].forEach(function (gt) { if (gt.length === 1) { var L = gt[0].toUpperCase().replace(/[^A-Z]/g, '') || gt[0]; var key = letters[0]; (pairs[key] = pairs[key] || []).push(gt); } });
        geno = [g1[c][0], g2[r][0], g1[c][1], g2[r][1]];
      } else geno = tokens;
      // 标准化基因型写法：每基因把显性排前
      function normalize(g) { var out = []; for (var i = 0; i + 1 < g.length; i += 2) { var a = g[i], b = g[i + 1]; var upA = a === a.toUpperCase(), upB = b === b.toUpperCase(); out.push(upA && !upB ? [a, b] : (!upA && upB ? [b, a] : [a, b])); } return out.map(function (p) { return p.join(''); }); }
      var norm = normalize(geno), pheno = phenotype(tokens, letters, task.traits || {});
      var key = pheno;
      counts[key] = (counts[key] || 0) + 1; if (order.indexOf(key) < 0) order.push(key);
      cells.push({ r: r, c: c, label: norm.join(' '), pheno: pheno });
      // 存入 grid
    }
    // 网格
    var gridX = ox, gridY = oy + 34, gw = cols * cell, gh = rows * cell;
    // 列标签（配子1）
    for (var c2 = 0; c2 < cols; c2++) { A.text(ctx, g1[c2].join(''), gridX + c2 * cell + cell / 2, gridY - 12, C.gold, '600 11px ui-monospace, monospace', 'center'); }
    for (var r2 = 0; r2 < rows; r2++) { A.text(ctx, g2[r2].join(''), gridX - 14, gridY + r2 * cell + cell / 2 + 4, C.magenta, '600 11px ui-monospace, monospace', 'right'); }
    A.text(ctx, task.parents[0], gridX - 28, gridY - 12, C.gold, '11px ui-sans-serif, system-ui, sans-serif'); A.text(ctx, '♂ ' + task.parents[1], gridX - 36, gridY + 14, C.magenta, '11px ui-sans-serif, system-ui, sans-serif');
    cells.forEach(function (cl) {
      var x = gridX + cl.c * cell, y = gridY + cl.r * cell, ph = cl.pheno.indexOf('显') >= 0 || cl.pheno.indexOf(task.traits[letters[0]] || '显性') >= 0;
      ctx.save(); ctx.fillStyle = ph ? 'rgba(79,220,247,0.14)' : 'rgba(255,122,92,0.14)'; ctx.fillRect(x + 1, y + 1, cell - 4, cell - 4); ctx.strokeStyle = 'rgba(155,178,189,0.4)'; ctx.lineWidth = 1; ctx.strokeRect(x + 1, y + 1, cell - 4, cell - 4); ctx.restore();
      A.text(ctx, cl.label, x + cell / 2 - 2, y + cell / 2 - 4 + (cl.pheno ? 0 : 0), C.white, '700 ' + (cell > 64 ? 12 : 10) + 'px ui-monospace, monospace', 'center');
      if (cell >= 54) A.text(ctx, cl.pheno.replace(/ · 男| · 女/, '').replace(/ · /g, '/'), x + cell / 2 - 2, y + cell / 2 + 13, ph ? C.cyan : C.coral, '9px ui-sans-serif, system-ui, sans-serif', 'center');
    });
    // 右侧比例条
    var rx = gridX + gw + 22, ry = gridY, rw = Math.max(80, w - rx - 24);
    if (rx + 80 < w) {
      order.forEach(function (k, i) { var p = counts[k] / (rows * cols), yy = ry + i * 34; A.text(ctx, k.slice(0, 12), rx, yy + 8, i === 0 ? C.cyan : i === 1 ? C.gold : C.coral, '10px ui-sans-serif, system-ui, sans-serif'); A.band(ctx, rx, yy + 13, rw, 12, p, i === 0 ? C.cyan : i === 1 ? C.gold : C.coral); A.text(ctx, counts[k] + '/' + (rows * cols) + '=' + fmt(p * 100, 1) + '%', rx, yy + 38, C.white, '10px ui-monospace, monospace'); });
    }
    A.pill(ctx, task.pill || '配子棋盘：行×列组合出子代基因型与表型', 12, 10, C.gold);
    A.text(ctx, '♀ ' + task.parents[0] + '  ×  ♂ ' + task.parents[1], 14, h - 22, C.muted, '12px ui-monospace, monospace');
    var ratioTxt = order.map(function (k) { return k + ' ' + counts[k]; }).join('，');
    return { phen: task.phenomenon || '雌雄配子随机结合形成棋盘：每格是一种受精卵组合，统计各表型出现次数得到性状分离比', num: '亲本 ' + task.parents[0] + ' × ' + task.parents[1] + '；配子种类 ' + g1.length + '×' + g2.length + '，子代组合 ' + (rows * cols) + ' 种；表型统计：' + ratioTxt + '；' + (task.note || '') };
  }

  // ================= 细胞分裂与染色体 =================
  function drawCycle(ctx, env, task, s, t) {
    var w = env.w, h = env.h, mode = task.mode || 'mitosis', st = Math.round(s.stage != null ? s.stage : 0);
    var stagesM = ['间期 G1（DNA 复制前）', '间期 S/G2（DNA 已复制）', '前期（膜仁消失，染色体散乱）', '中期（着丝点排列赤道板）', '后期（着丝点分裂，移向两极）', '末期（形成两个子细胞）'];
    var stagesMI = ['间期（DNA 复制）', '减Ⅰ前期（同源联会，四分体）', '减Ⅰ中期（同源染色体成对排赤道板）', '减Ⅰ后期（同源分离，非同源自由组合）', '减Ⅱ中期（染色体排列赤道板）', '减Ⅱ后期（着丝点分裂，姐妹染色单体分开）', '减Ⅱ末期（形成 4 个配子）'];
    var names = mode === 'meiosis' ? stagesMI : stagesM; st = clamp(st, 0, names.length - 1);
    var chrN = mode === 'meiosis' ? [4, 4, 4, 2, 2, 4, 2][st] : [4, 4, 4, 4, 8, 4][st];
    var dnaN = mode === 'meiosis' ? [4, 8, 8, 4, 2, 4, 2][st] : [4, 8, 8, 8, 8, 4][st];
    if (mode === 'meiosis' && st === 6) { chrN = 2; dnaN = 2; } // per gamete
    var cx = w / 2, cy = h * 0.5, R = Math.min(w * 0.24, h * 0.3, 145);
    var nhi = mode === 'meiosis' && st >= 5 ? 2 : 1;
    if (nhi === 1) { A.circle(ctx, cx, cy, R, 'rgba(200,225,235,0.55)', 'rgba(79,220,247,0.06)', 2.2); A.text(ctx, '细胞', cx, cy + R + 18, C.muted, '11px ui-sans-serif, system-ui, sans-serif', 'center'); }
    else { A.circle(ctx, cx - R * 0.62, cy, R * 0.78, 'rgba(200,225,235,0.55)', 'rgba(79,220,247,0.06)', 2.2); A.circle(ctx, cx + R * 0.62, cy, R * 0.78, 'rgba(200,225,235,0.55)', 'rgba(255,209,102,0.06)', 2.2); }
    // 绘制染色体（用 X 形/棒状示意）
    var pairs = mode === 'meiosis' ? [[C.cyan, C.cyan], [C.coral, C.coral]] : [[C.cyan], [C.coral]];
    var idx = 0, total = mode === 'meiosis' ? (st === 6 ? 2 : chrN) : (st >= 4 ? 4 : 2);
    for (var i = 0; i < total; i++) {
      var col = i % 2 === 0 ? C.cyan : C.coral, col2 = i % 4 < 2 ? C.cyan : C.coral;
      var ox2 = cx + Math.cos(i * 2.1 + 0.6) * R * 0.42, oy2 = cy + Math.sin(i * 2.1 + 0.6) * R * 0.34;
      if (st === 3 && mode !== 'meiosis') { ox2 = cx + (i - 1.5) * 26; oy2 = cy; }
      if (st === 2) { ox2 = cx + Math.cos(i * 2.1 + 1.4) * R * 0.45; oy2 = cy + Math.sin(i * 2.1 + 1.4) * R * 0.4; }
      if (st >= 4 && st <= 5) { ox2 = cx + (i % 2 ? 1 : -1) * R * 0.5; oy2 = cy + ((i > 1) ? 1 : -1) * (st === 5 ? 12 : 28); }
      ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 4.2; ctx.lineCap = 'round';
      if (st === 2 || st === 3 || ((mode === 'meiosis') && (st === 4))) { ctx.beginPath(); ctx.moveTo(ox2 - 9, oy2 - 18); ctx.lineTo(ox2 + 9, oy2); ctx.lineTo(ox2 - 9, oy2 + 18); ctx.moveTo(ox2 + 9, oy2 - 18); ctx.lineTo(ox2 - 9, oy2); ctx.lineTo(ox2 + 9, oy2 + 18); ctx.stroke(); }
      else if (mode === 'mitosis' && st === 4) { ctx.beginPath(); ctx.moveTo(ox2, oy2 - 20); ctx.lineTo(ox2, oy2 + 20); ctx.stroke(); }
      else { ctx.beginPath(); ctx.moveTo(ox2 - 8, oy2); ctx.lineTo(ox2 + 8, oy2); ctx.stroke(); ctx.beginPath(); ctx.arc(ox2 - 8, oy2, 3.5, 0, Math.PI * 2); ctx.arc(ox2 + 8, oy2, 3.5, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill(); }
      ctx.restore(); idx++;
    }
    // 纺锤丝
    if (st >= 2 && st <= 5) { A.line(ctx, cx - R * 0.8, cy, cx + R * 0.8, cy, 'rgba(200,225,235,0.25)', 1.2, [4, 4]); }
    A.pill(ctx, (mode === 'meiosis' ? '减数分裂' : '有丝分裂') + ' · ' + names[st], 12, 10, C.gold);
    A.text(ctx, '染色体数=' + chrN + '，核 DNA 分子数=' + dnaN + (mode === 'meiosis' && st === 6 ? '（每个配子）' : '（每个细胞）'), w - 16, 28, C.white, '600 12px ui-monospace, monospace', 'right');
    return { phen: (mode === 'meiosis' ? '减数分裂：间期复制一次，减Ⅰ同源染色体分离（染色体数减半），减Ⅱ着丝点分裂、姐妹染色单体分开，最终形成 4 个染色体数减半的配子' : '有丝分裂：间期 DNA 复制、染色体数不变；前期染色体出现、中期着丝点排列赤道板、后期着丝点分裂姐妹染色单体移向两极、末期细胞一分为二，子细胞染色体数与亲代相同'), num: '当前时期：' + names[st] + '；染色体数 ' + chrN + ' 条，核 DNA ' + dnaN + ' 个，染色单体数 ' + (mode === 'mitosis' ? ([0, 8, 8, 8, 0, 0][st]) : ([0, 8, 8, 4, 4, 0, 0][st])) + '；' + (mode === 'meiosis' ? '同源染色体联会形成四分体（1 个四分体=1 对同源染色体=4 条染色单体=2 个 DNA）；非同源染色体自由组合与交叉互换增加配子多样性；受精后染色体数恢复 2n' : '有丝分裂保证亲子代细胞遗传性状稳定；细胞周期：分裂间期占大部分时间（G1、S、G2）；后期染色体数暂时加倍，末期恢复到 2n；细胞分化是基因选择性表达，遗传物质不变') };
  }

  // ================= 元素周期表 =================
  var ELEMENTS = [
    [1, 'H', 1, 1], [2, 'He', 18, 1], [3, 'Li', 1, 2], [4, 'Be', 2, 2], [5, 'B', 13, 2], [6, 'C', 14, 2], [7, 'N', 15, 2], [8, 'O', 16, 2], [9, 'F', 17, 2], [10, 'Ne', 18, 2],
    [11, 'Na', 1, 3], [12, 'Mg', 2, 3], [13, 'Al', 13, 3], [14, 'Si', 14, 3], [15, 'P', 15, 3], [16, 'S', 16, 3], [17, 'Cl', 17, 3], [18, 'Ar', 18, 3],
    [19, 'K', 1, 4], [20, 'Ca', 2, 4], [21, 'Sc', 3, 4], [22, 'Ti', 4, 4], [23, 'V', 5, 4], [24, 'Cr', 6, 4], [25, 'Mn', 7, 4], [26, 'Fe', 8, 4], [27, 'Co', 9, 4], [28, 'Ni', 10, 4], [29, 'Cu', 11, 4], [30, 'Zn', 12, 4], [31, 'Ga', 13, 4], [32, 'Ge', 14, 4], [33, 'As', 15, 4], [34, 'Se', 16, 4], [35, 'Br', 17, 4], [36, 'Kr', 18, 4]
  ];
  function drawPeriodic(ctx, env, task, s, t) {
    var w = env.w, h = env.h, Z = clamp(Math.round(s.Z != null ? s.Z : 11), 1, 36), el = ELEMENTS.filter(function (e) { return e[0] === Z; })[0] || ELEMENTS[10];
    var cw = (w - 36) / 18, ch = env.compact ? 24 : Math.min(30, (h - 180) / 4.4), ox = 18, oy = 52;
    ELEMENTS.forEach(function (e) { var x = ox + (e[2] - 1) * cw, y = oy + (e[3] - 1) * ch, sel = e[0] === Z; ctx.save(); ctx.fillStyle = sel ? 'rgba(255,209,102,0.85)' : (e[3] <= 3 ? 'rgba(79,220,247,0.10)' : 'rgba(126,240,178,0.08)'); ctx.fillRect(x + 1, y + 1, cw - 2, ch - 2); ctx.strokeStyle = sel ? C.gold : 'rgba(155,178,189,0.3)'; ctx.lineWidth = sel ? 2 : 1; ctx.strokeRect(x + 1, y + 1, cw - 2, ch - 2); ctx.restore(); A.text(ctx, e[1], x + cw / 2, y + ch / 2 + 4, sel ? C.stage : C.white, (sel ? '700 ' : '600 ') + (env.compact ? 8 : 10) + 'px ui-monospace, monospace', 'center'); });
    // 电子排布
    var s2 = 0, left = Z, caps = [2, 8, 18, 32], counts = []; for (var i = 0; i < caps.length; i++) { var c = Math.min(caps[i], left); if (c > 0) counts.push(c); left -= c; }
    var infoY = oy + 4 * ch + 38;
    A.text(ctx, Z + '  ' + el[1] + ' · 第 ' + el[3] + ' 周期 第 ' + el[2] + ' 族（' + (el[2] <= 2 ? 's 区' : el[2] >= 13 ? 'p 区' : 'd 区') + '）', w / 2, infoY, C.gold, '700 14px ui-monospace, monospace', 'center');
    A.text(ctx, '电子层排布：' + counts.map(function (c, idx) { return 'KL MN'[idx] + ' ' + c; }).join(' · ') + '；最外层电子 ' + counts[counts.length - 1] + ' 个', w / 2, infoY + 24, C.white, '600 12px ui-sans-serif, system-ui, sans-serif', 'center');
    // 递变趋势箭头
    A.arrow(ctx, ox, infoY + 48, ox + (w - 36) * 0.48, infoY + 48, C.cyan, 2); A.text(ctx, '同周期从左→右：原子半径减小，非金属性增强，第一电离能总体增大（ⅡA、ⅤA 反常）', ox, infoY + 68, C.cyan, '11px ui-sans-serif, system-ui, sans-serif');
    A.arrow(ctx, w - ox, infoY + 88, w - ox, infoY + 56, C.gold, 2); A.text(ctx, '同主族从上→下：电子层增多，原子半径增大，金属性增强', ox, infoY + 88, C.gold, '11px ui-sans-serif, system-ui, sans-serif');
    A.pill(ctx, '位—构—性：周期数=电子层数，主族序数=最外层电子数=最高正价', 12, 10, C.gold);
    return { phen: '元素周期表中位置反映原子结构：周期数=能层数，主族序数=最外层电子数；同周期/同主族性质呈周期性递变，最高正价与最低负价差值常为 8', num: 'Z=' + Z + '，' + el[1] + '：第 ' + el[3] + ' 周期，第 ' + el[2] + ' 族（' + (el[2] <= 2 ? 's 区' : el[2] >= 13 ? 'p 区' : 'd 区') + '）；各层电子数 ' + counts.join('-') + '，最外层=' + counts[counts.length - 1] + '；金属性/非金属性判断依据：单质与水/酸反应难易、最高价氧化物对应水化物酸碱性、置换反应、电负性；同周期半径减小（核电荷数增大、电子层数不变），同主族半径增大（电子层数增多）；第一电离能 ⅡA>ⅢA、ⅤA>ⅥA' };
  }

  // ================= 显微镜视野 =================
  function drawScope(ctx, env, task, s, t) {
    var w = env.w, h = env.h, obj = s.obj != null ? s.obj : 10, eye = s.eye != null ? s.eye : 10, mag = obj * eye, cells = Math.max(1, Math.round(16 * Math.pow(10 / obj, 2) * 10 / Math.max(eye, 5)));
    var n = clamp(Math.round(60 * 1000 / mag), 1, 40), cols = Math.ceil(Math.sqrt(n * (w / h))), rows = Math.ceil(n / cols), cx = w / 2, cy = h * 0.52, R = Math.min(w * 0.3, h * 0.36, 170);
    A.circle(ctx, cx, cy, R, 'rgba(200,225,235,0.75)', 'rgba(79,220,247,0.05)', 2.5);
    for (var i = 0; i < n; i++) { var c = i % cols, r = Math.floor(i / cols), cw = 2 * R / cols, ch = 2 * R / rows, x = cx - R + (c + 0.5) * cw, y = cy - R + (r + 0.5) * ch; if (Math.hypot(x - cx, y - cy) > R - 6) continue; ctx.save(); ctx.strokeStyle = i === 0 ? C.gold : 'rgba(126,240,178,0.7)'; ctx.fillStyle = i === 0 ? 'rgba(255,209,102,0.22)' : 'rgba(126,240,178,0.10)'; ctx.lineWidth = i === 0 ? 2 : 1.2; A.rc(ctx, x - cw * 0.42, y - ch * 0.42, cw * 0.84, ch * 0.84, 4); ctx.fill(); ctx.stroke(); ctx.restore(); }
    A.text(ctx, '目镜 ' + eye + '×  ·  物镜 ' + obj + '×  →  总放大倍数 ' + fmt(mag, 0) + '×', w / 2, 28, C.gold, '700 13px ui-monospace, monospace', 'center');
    A.text(ctx, '视野中一行约 ' + cols + ' 个细胞（金色为原细胞放大示意）', cx, cy + R + 28, C.muted, '11px ui-sans-serif, system-ui, sans-serif', 'center');
    A.pill(ctx, '放大倍数 = 目镜×物镜；放大的是长度或宽度，不是面积', 12, 10, C.gold);
    return { phen: '显微镜放大倍数越大，视野越小、看到的细胞数目越少、每个细胞越大越暗；低倍镜换高倍镜时先移动装片把目标移到视野中央，再转转换器换高倍物镜，只调细准焦螺旋', num: '目镜 ' + eye + '×，物镜 ' + obj + '× → 总放大 ' + fmt(mag, 0) + '×；视野直径缩小为原来的 1/' + fmt(mag / 100, 1) + '（相对低倍 100×）；一行细胞数与放大倍数成反比，充满视野的细胞数与放大倍数平方成反比；原核细胞无核膜包被细胞核，只有核糖体一种细胞器；真核细胞有核膜与多种细胞器；细胞学说：细胞是动植物结构和功能的基本单位，新细胞由老细胞分裂产生' };
  }

  A.register('network.flow', { draw: drawFlow });
  A.register('network.feedback', { draw: drawFeedback });
  A.register('network.population', { draw: drawPopulation });
  A.register('network.genetics', { draw: drawGenetics });
  A.register('network.cycle', { draw: drawCycle });
  A.register('network.periodic', { draw: drawPeriodic });
  A.register('network.scope', { draw: drawScope });
})();
