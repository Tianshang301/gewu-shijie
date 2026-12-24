/* 格物视界 · 函数 / 曲线族引擎 */
(function () {
  'use strict';
  var A = Atlas, C = LessonShell.COL, clamp = A.clamp;

  function numRange(v, s, d) { return typeof v === 'function' ? v(s) : (v == null ? d : v); }
  function df(f, x, s) { var h = 1e-4; return (f(x + h, s) - f(x - h, s)) / (2 * h); }
  function integrate(f, a, b, s) {
    var n = 240, h = (b - a) / n, sum = 0;
    for (var i = 0; i < n; i++) { var x = a + (i + 0.5) * h, y = f(x, s); if (isFinite(y)) sum += y; }
    return sum * h;
  }
  function findRoots(f, xmin, xmax, s) {
    var out = [], n = 360, px = xmin, py = f(px, s);
    for (var i = 1; i <= n; i++) {
      var x = xmin + (xmax - xmin) * i / n, y = f(x, s);
      if (isFinite(py) && isFinite(y)) {
        if (Math.abs(y) < 1e-7) out.push(x);
        else if (py * y < 0) {
          var lo = px, hi = x;
          for (var k = 0; k < 28; k++) { var mid = (lo + hi) / 2, fm = f(mid, s); if (f(lo, s) * fm <= 0) hi = mid; else lo = mid; }
          var r = (lo + hi) / 2;
          if (!out.some(function (v) { return Math.abs(v - r) < 1e-3; })) out.push(r);
        }
      }
      px = x; py = y;
    }
    return out;
  }

  function draw(ctx, env, task, s, t) {
    var w = env.w, h = env.h, padL = 49, padR = 22, padT = 42, padB = 40;
    var xmin = numRange(task.xmin, s, -5), xmax = numRange(task.xmax, s, 5);
    var ymin = numRange(task.ymin, s, null), ymax = numRange(task.ymax, s, null);
    var f = task.f, g = task.g || null;
    var pts = task.points ? (typeof task.points === 'function' ? task.points(s) : task.points) : [];
    var extraPts = task.dots ? task.dots(s) || [] : [];
    var allPts = pts.concat(extraPts);
    if (ymin == null || ymax == null) {
      var lo = Infinity, hi = -Infinity, N = 180;
      for (var i = 0; i <= N; i++) {
        var x = xmin + (xmax - xmin) * i / N, y = f(x, s);
        if (isFinite(y) && Math.abs(y) < 1e6) { lo = Math.min(lo, y); hi = Math.max(hi, y); }
      }
      if (!isFinite(lo)) { lo = -3; hi = 3; }
      if (hi - lo < 1e-6) { lo -= 1; hi += 1; }
      var ypad = (hi - lo) * 0.14;
      if (ymin == null) ymin = lo - ypad; if (ymax == null) ymax = hi + ypad;
      if (ymin > 0 && task.forceZero !== false) ymin = 0;
      if (ymax < 0 && task.forceZero !== false) ymax = 0;
    }
    var m = A.mapBox(padL, padT, w - padL - padR, h - padT - padB, xmin, xmax, ymin, ymax);
    A.drawAxes(ctx, m, { gx: task.gx, gy: task.gy });

    // 阴影面积
    if (task.shade && s.a != null && s.b != null) {
      var a = Math.min(s.a, s.b), b = Math.max(s.a, s.b);
      ctx.save(); ctx.beginPath(); ctx.moveTo(m.X(a), m.Y(0));
      for (var j = 0; j <= 120; j++) { var xx = a + (b - a) * j / 120; ctx.lineTo(m.X(xx), m.Y(clamp(f(xx, s), ymin, ymax))); }
      ctx.lineTo(m.X(b), m.Y(0)); ctx.closePath(); ctx.fillStyle = 'rgba(255,209,102,0.24)'; ctx.fill(); ctx.restore();
      var area = integrate(f, a, b, s);
    }

    // 反函数镜像线 y=x
    if (task.inverse) {
      A.line(ctx, m.X(xmin), m.Y(xmin), m.X(xmax), m.Y(xmax), 'rgba(126,240,178,0.55)', 1.4, [6, 5]);
      for (var q = 0; q <= 100; q++) {
        var xv = xmin + (xmax - xmin) * q / 100, yv = f(xv, s);
        if (!isFinite(yv) || yv < ymin || yv > ymax) continue;
        if (q === 0) { ctx.beginPath(); ctx.strokeStyle = 'rgba(232,121,249,0.9)'; ctx.lineWidth = 1.8; ctx.setLineDash([4, 3]); ctx.moveTo(m.X(yv), m.Y(xv)); }
        else ctx.lineTo(m.X(yv), m.Y(xv));
        if (q === 100) { ctx.stroke(); ctx.setLineDash([]); }
      }
    }
    if (task.derivsign) {
      var steps = 160, prevSign = 0;
      for (var k = 0; k < steps; k++) {
        var xk = xmin + (xmax - xmin) / steps * (k + 0.5), yk = f(xk, s), dk = df(f, xk, s);
        if (!isFinite(dk) || Math.abs(dk) > 50) continue;
        var sg = dk > 0 ? 1 : -1;
        if (sg !== prevSign) {
          ctx.fillStyle = sg > 0 ? 'rgba(126,240,178,0.16)' : 'rgba(255,122,92,0.16)';
        }
        var x0 = xmin + (xmax - xmin) / steps * k, x1 = x0 + (xmax - xmin) / steps;
        ctx.fillRect(m.X(x0), m.Y(0) - 5, Math.max(1, m.X(x1) - m.X(x0) + 0.5), 10);
        prevSign = sg;
      }
    }
    // 曲线
    if (g) A.plotFn(ctx, m, g, s, task.gColor || C.mint, 2, task.gDash || [6, 4]);
    if (task.discrete) {
      var nmin = Math.round(xmin), nmax = Math.round(xmax), summ = 0;
      var curN = task.sum ? clamp(Math.round(s[task.termKey] || nmax), nmin, nmax) : nmax;
      for (var n = nmin; n <= nmax; n++) {
        var v = f(n, s); if (!isFinite(v)) continue; if (n <= curN) summ += v;
        var col = (task.termKey && n === Math.round(s[task.termKey])) ? C.gold : (task.sum && v > 0 ? C.cyan : C.cyan);
        A.line(ctx, m.X(n), m.Y(0), m.X(n), m.Y(clamp(v, ymin, ymax)), 'rgba(79,220,247,0.45)', 1.2);
        A.circle(ctx, m.X(n), m.Y(clamp(v, ymin, ymax)), (task.termKey && n === Math.round(s[task.termKey])) ? 5.5 : 3.6, col, col, 1.4);
        if (task.showValues) A.text(ctx, A.trimNum(v), m.X(n), m.Y(clamp(v, ymin, ymax)) - 10, col, '10px ui-monospace, monospace', 'center');
      }
    } else {
      A.plotFn(ctx, m, f, s, task.color || C.cyan, task.lw || 2.4);
    }

    // 零点
    var roots = [];
    if (task.roots && !task.discrete) {
      roots = findRoots(f, xmin, xmax, s);
      roots.slice(0, 6).forEach(function (r, i) {
        A.dot(ctx, m.X(r), m.Y(0), 4, C.gold);
        A.text(ctx, 'x' + (i + 1) + '=' + A.fmt(r, 2), m.X(r), m.Y(0) + 20, C.gold, '11px ui-monospace, monospace', 'center');
      });
    }

    // 切线与割线
    if (task.tangent && s.x0 != null) {
      var x0 = s.x0, y0 = f(x0, s), k0 = df(f, x0, s);
      if (isFinite(y0) && isFinite(k0)) {
        var xa = xmin, xb = xmax, ya = y0 + k0 * (xa - x0), yb = y0 + k0 * (xb - x0);
        ctx.save(); ctx.strokeStyle = C.gold; ctx.lineWidth = 2; ctx.setLineDash([8, 5]);
        ctx.beginPath(); ctx.moveTo(m.X(xa), m.Y(clamp(ya, ymin, ymax))); ctx.lineTo(m.X(xb), m.Y(clamp(yb, ymin, ymax))); ctx.stroke(); ctx.restore();
        A.dot(ctx, m.X(x0), m.Y(y0), 5, C.gold);
        A.pill(ctx, 'P(' + A.fmt(x0, 2) + ', ' + A.fmt(y0, 2) + ')', clamp(m.X(x0) + 10, padL, w - 150), clamp(m.Y(y0) - 44, padT, h - 90), C.gold);
        if (s.h != null && Math.abs(s.h) > 1e-6) {
          var xh = x0 + s.h, yh = f(xh, s), kh = (yh - y0) / s.h;
          A.dot(ctx, m.X(xh), m.Y(yh), 4.5, C.coral);
          ctx.save(); ctx.strokeStyle = C.coral; ctx.lineWidth = 1.8; ctx.setLineDash([5, 4]);
          ctx.beginPath(); ctx.moveTo(m.X(x0), m.Y(y0)); ctx.lineTo(m.X(xh), m.Y(yh)); ctx.stroke(); ctx.restore();
          A.text(ctx, '割线斜率 ' + A.fmt(kh, 3), clamp(m.X(xh) + 8, padL, w - 130), clamp(m.Y(yh) - 12, padT + 12, h - 58), C.coral, '11px ui-monospace, monospace');
        }
      }
    }

    // 自定义点
    allPts.forEach(function (p) {
      if (!p) return;
      var px = Array.isArray(p) ? p[0] : p.x, py = Array.isArray(p) ? p[1] : p.y;
      var col = (Array.isArray(p) ? p[2] : p.color) || C.gold;
      var lab = Array.isArray(p) ? p[3] : p.label;
      if (!isFinite(px) || !isFinite(py)) return;
      A.dot(ctx, m.X(px), m.Y(py), 4.5, col);
      if (lab) {
        var offX = (Array.isArray(p) ? p[4] : p.dx) || 8, offY = (Array.isArray(p) ? p[5] : p.dy) || -10;
        A.text(ctx, lab, m.X(px) + offX, m.Y(py) + offY, col, '600 11px ui-monospace, monospace');
      }
    });

    // 竖直辅助线
    (task.vlines || []).forEach(function (vl) {
      var vx = typeof vl === 'function' ? vl(s) : (Array.isArray(vl) ? vl[0] : vl.x);
      var lab = Array.isArray(vl) ? vl[1] : vl.label;
      if (!isFinite(vx) || vx < xmin || vx > xmax) return;
      A.line(ctx, m.X(vx), m.Y(ymin), m.X(vx), m.Y(ymax), 'rgba(232,121,249,0.65)', 1.3, [4, 4]);
      if (lab) A.text(ctx, lab, m.X(vx) + 5, m.Y(ymax) + 16, C.magenta, '10px ui-monospace, monospace');
    });
    A.text(ctx, 'x', m.X(xmax) - 4, m.Y(0) - 8, C.muted, '11px ui-monospace, monospace');
    A.text(ctx, 'y', m.X(0) + 7, m.Y(ymax) + 6, C.muted, '11px ui-monospace, monospace');

    // 基础表征
    var phen = task.phenomenon || '函数图像与参考线同步显示。', num = '';
    if (task.tangent && s.x0 != null) {
      var yv2 = f(s.x0, s), kv = df(f, s.x0, s);
      num = 'x₀=' + A.fmt(s.x0, 2) + '，f(x₀)=' + A.fmt(yv2, 3) + '，f′≈' + A.fmt(kv, 3);
      if (s.h != null && Math.abs(s.h) > 1e-6) num += '，割线斜率=' + A.fmt((f(s.x0 + s.h, s) - yv2) / s.h, 3);
      phen = '割线随 h→0 贴向切线，切线斜率即瞬时变化率。';
    } else if (task.discrete) {
      num = '当前项 aₙ = ' + A.fmt(f(Math.round(s[task.termKey] || 1), s), 2) + (task.sum ? '；累计和 ≈ ' + A.fmt(summ, 2) : '');
      phen = '离散点列随 n 变化，直观呈现数列的函数本质。';
    } else if (task.shade && s.a != null) {
      num = '积分区间 [' + A.fmt(a, 2) + ', ' + A.fmt(b, 2) + ']，有向面积 ≈ ' + A.fmt(area, 3);
      phen = '阴影表示曲线与 x 轴围成的有向面积。';
    } else if (task.roots) {
      num = roots.length ? '零点：' + roots.slice(0, 4).map(function (r) { return A.fmt(r, 3); }).join('、') : '当前区间未检出变号零点';
      phen = '曲线穿过 x 轴的位置就是方程 f(x)=0 的实根。';
    } else if (task.inverse) {
      num = '绿线 y=x 为对称轴；品红虚线为反函数图像。';
      phen = '原函数与反函数图像关于直线 y=x 对称。';
    } else {
      var xm = (xmin + xmax) / 2;
      num = 'x=' + A.fmt(xm, 2) + '，f(x)=' + A.fmt(f(xm, s), 3);
    }
    return { phen: phen, num: num, formula: task.formula || '', verbal: task.verbal || '' };
  }

  A.register('plot.curve', { draw: draw });
})();
