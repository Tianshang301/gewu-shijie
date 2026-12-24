/* 格物视界 · 全章课时运行时核心（教学外壳、任务切换、参数面板、动画循环） */
window.Atlas = (function () {
  'use strict';
  var C = LessonShell.COL;
  var engines = {};
  var engineNames = {};

  function register(name, obj) { engines[name] = obj; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(v, d) { return LessonShell.fmt(v, d == null ? 2 : d); }
  try { window.fmt = fmt; window.clamp = clamp; } catch (e) {}
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  // ---------- Canvas 助手 ----------
  function rc(ctx, x, y, w, h, r) {
    r = Math.min(r == null ? 6 : r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
  }
  function text(ctx, str, x, y, color, font, align, base) {
    ctx.save(); ctx.fillStyle = color || C.white; ctx.font = font || '12px ui-monospace, monospace';
    ctx.textAlign = align || 'left'; ctx.textBaseline = base || 'alphabetic'; ctx.fillText(str, x, y); ctx.restore();
  }
  function pill(ctx, str, x, y, color, bg, font) {
    ctx.save(); ctx.font = font || '600 12px ui-sans-serif, system-ui, sans-serif';
    var w = ctx.measureText(str).width + 16, h = 24;
    ctx.fillStyle = bg || 'rgba(15,25,32,0.86)'; rc(ctx, x, y, w, h, 4); ctx.fill();
    ctx.strokeStyle = color || C.cyan; ctx.lineWidth = 1; rc(ctx, x + 0.5, y + 0.5, w - 1, h - 1, 4); ctx.stroke();
    ctx.fillStyle = color || C.cyan; ctx.textBaseline = 'middle'; ctx.fillText(str, x + 8, y + h / 2 + 0.5); ctx.restore();
    return w;
  }
  function pillR(ctx, str, xRight, y, color, bg, font) {
    ctx.save(); ctx.font = font || '600 12px ui-sans-serif, system-ui, sans-serif';
    var w = ctx.measureText(str).width + 16; ctx.restore();
    pill(ctx, str, xRight - w, y, color, bg, font); return w;
  }
  function wrap(ctx, str, x, y, maxW, lineH, color, font, align) {
    ctx.save(); ctx.fillStyle = color || C.white; ctx.font = font || '12px ui-sans-serif, system-ui, sans-serif';
    ctx.textAlign = align || 'left'; ctx.textBaseline = 'top';
    var para = String(str).split('\n'), yy = y;
    for (var p = 0; p < para.length; p++) {
      var line = '', chars = para[p].split('');
      for (var i = 0; i < chars.length; i++) {
        if (ctx.measureText(line + chars[i]).width > maxW && line) { ctx.fillText(line, x, yy); yy += lineH; line = chars[i]; }
        else line += chars[i];
      }
      ctx.fillText(line, x, yy); yy += lineH;
    }
    ctx.restore(); return yy;
  }
  function line(ctx, x1, y1, x2, y2, color, lw, dash) {
    ctx.save(); ctx.strokeStyle = color || C.muted; ctx.lineWidth = lw || 1.2; if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
  }
  function circle(ctx, x, y, r, stroke, fill, lw) {
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1.5; ctx.stroke(); }
    ctx.restore();
  }
  function arrow(ctx, x1, y1, x2, y2, color, lw, dash) { LessonShell.arrow2D(ctx, x1, y1, x2, y2, color, lw, dash); }
  function mapBox(x, y, w, h, xmin, xmax, ymin, ymax) {
    return {
      x: x, y: y, w: w, h: h, xmin: xmin, xmax: xmax, ymin: ymin, ymax: ymax,
      X: function (v) { return x + (v - xmin) / (xmax - xmin) * w; },
      Y: function (v) { return y + h - (v - ymin) / (ymax - ymin) * h; },
      ix: function (px) { return xmin + (px - x) / w * (xmax - xmin); },
      iy: function (py) { return ymin + (y + h - py) / h * (ymax - ymin); }
    };
  }
  function drawAxes(ctx, m, opt) {
    opt = opt || {};
    ctx.save();
    ctx.strokeStyle = 'rgba(155,178,189,0.22)'; ctx.lineWidth = 1;
    if (opt.grid !== false) {
      var gx = opt.gx || niceStep(m.xmax - m.xmin, 8), gy = opt.gy || niceStep(m.ymax - m.ymin, 6);
      for (var x = Math.ceil(m.xmin / gx) * gx; x <= m.xmax + 1e-9; x += gx) { ctx.beginPath(); ctx.moveTo(m.X(x), m.y); ctx.lineTo(m.X(x), m.y + m.h); ctx.stroke(); }
      for (var y = Math.ceil(m.ymin / gy) * gy; y <= m.ymax + 1e-9; y += gy) { ctx.beginPath(); ctx.moveTo(m.x, m.Y(y)); ctx.lineTo(m.x + m.w, m.Y(y)); ctx.stroke(); }
    }
    ctx.strokeStyle = 'rgba(200,220,230,0.55)'; ctx.lineWidth = 1.4;
    if (m.ymin <= 0 && m.ymax >= 0) { ctx.beginPath(); ctx.moveTo(m.x, m.Y(0)); ctx.lineTo(m.x + m.w, m.Y(0)); ctx.stroke(); }
    if (m.xmin <= 0 && m.xmax >= 0) { ctx.beginPath(); ctx.moveTo(m.X(0), m.y); ctx.lineTo(m.X(0), m.y + m.h); ctx.stroke(); }
    ctx.fillStyle = C.muted; ctx.font = '10px ui-monospace, monospace';
    if (opt.labels !== false) {
      var gx2 = opt.gx || niceStep(m.xmax - m.xmin, 6), gy2 = opt.gy || niceStep(m.ymax - m.ymin, 5);
      for (var xx = Math.ceil(m.xmin / gx2) * gx2; xx <= m.xmax + 1e-9; xx += gx2) { if (Math.abs(xx) < 1e-9) continue; ctx.fillText(trimNum(xx), m.X(xx) - 8, m.Y(0) + 14); }
      for (var yy = Math.ceil(m.ymin / gy2) * gy2; yy <= m.ymax + 1e-9; yy += gy2) { if (Math.abs(yy) < 1e-9) continue; ctx.fillText(trimNum(yy), m.X(0) - 26, m.Y(yy) + 3); }
    }
    ctx.restore();
    return m;
  }
  function niceStep(span, n) {
    var raw = Math.abs(span) / Math.max(1, n), p = Math.pow(10, Math.floor(Math.log10(raw || 1)));
    var v = raw / p; return (v >= 5 ? 5 : v >= 2 ? 2 : 1) * p;
  }
  function trimNum(v) {
    if (Math.abs(v) < 1e-9) return '0';
    if (Math.abs(v) >= 100) return String(Math.round(v));
    return String(Math.round(v * 100) / 100);
  }
  function plotFn(ctx, m, f, s, color, lw, dash, n) {
    n = n || 260; ctx.save(); ctx.strokeStyle = color || C.cyan; ctx.lineWidth = lw || 2; if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); var started = false, prevY = null;
    for (var i = 0; i <= n; i++) {
      var x = m.xmin + (m.xmax - m.xmin) * i / n, y = f(x, s);
      if (!isFinite(y)) { started = false; prevY = null; continue; }
      var yy = clamp(y, m.ymin - (m.ymax - m.ymin) * 1.5, m.ymax + (m.ymax - m.ymin) * 1.5);
      var px = m.X(x), py = m.Y(yy);
      if (prevY !== null && Math.abs(py - prevY) > m.h * 1.4) started = false;
      if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
      prevY = py;
    }
    ctx.stroke(); ctx.restore();
  }
  function dot(ctx, x, y, r, color, label, labelColor) {
    circle(ctx, x, y, r || 4.5, color || C.gold, color || C.gold, 1.5);
    if (label) text(ctx, label, x + 8, y - 8, labelColor || C.white, '600 11px ui-monospace, monospace');
  }
  function band(ctx, x, y, w, h, pct, color, bg) {
    ctx.save(); ctx.fillStyle = bg || 'rgba(255,255,255,0.08)'; rc(ctx, x, y, w, h, 3); ctx.fill();
    ctx.fillStyle = color || C.cyan; rc(ctx, x, y, Math.max(1, w * clamp(pct, 0, 1)), h, 3); ctx.fill(); ctx.restore();
  }
  function readout(phen, num, formula, verbal) { return { phen: phen, num: num, formula: formula, verbal: verbal }; }
  function finish(task, base, s) {
    var out = readout(base.phen || '', base.num || '', task.formula || base.formula || '—', task.verbal || base.verbal || '—');
    if (typeof task.read === 'function') {
      var r = task.read(s, base, out);
      if (Array.isArray(r)) out = readout(r[0] || '', r[1] || '', r[2] || out.formula, r[3] || out.verbal);
      else if (r && typeof r === 'object') out = readout(r.phen != null ? r.phen : out.phen, r.num != null ? r.num : out.num, r.formula != null ? r.formula : out.formula, r.verbal != null ? r.verbal : out.verbal);
    }
    return out;
  }
  function sliderHTML(sp) {
    var key = sp[0], label = sp[1], min = sp[2], max = sp[3], step = sp[4], val = sp[5];
    return '<div class="param-row"><div class="param-label"><label for="in-' + esc(key) + '">' + esc(label) + '</label><span class="param-value" id="pv-' + esc(key) + '">' + esc(formatVal(val, sp[6], sp[7])) + '</span></div>' +
      '<input id="in-' + esc(key) + '" data-key="' + esc(key) + '" type="range" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '" aria-label="' + esc(label) + '"></div>';
  }
  function formatVal(v, dec, suffix) {
    var s = dec == null ? (Math.abs(v) < 10 && Math.abs(v) !== 0 && Math.abs(v) % 1 !== 0 ? String(Math.round(v * 100) / 100) : String(v)) : Number(v).toFixed(dec);
    return suffix ? s + suffix : s;
  }

  // ---------- 启动 ----------
  function boot() {
    var cid = document.body.getAttribute('data-chapter');
    var cfg = window.ATLAS && window.ATLAS[cid];
    if (!cfg) { console.error('Atlas: 未找到课时配置 ' + cid); return; }
    var subjKey = cfg.subjectKey || 'math';
    document.body.setAttribute('data-subject', subjKey);
    document.title = cfg.title + ' · 格物视界';
    var tnames = cfg.tasks.map(function (t) { return t.name; });
    var derived = {
      step0: '境 · ' + String(cfg.lead || '').split('。')[0] + '。',
      step1: '猜 · ' + cfg.predict.q,
      step2: '动 · 在「' + tnames.join(' / ') + '」之间切换，拖动参数或点对照预设，观察图形与读数怎样响应。',
      step3: '联 · ' + (cfg.link || '把图形变化翻译成公式与数值，再让公式回到图形上验证。'),
      step4: '辨 · ' + (cfg.dispute || '切换反例与边界预设，检查条件变化后结论是否仍成立。'),
      step5: '用 · ' + cfg.quiz.q,
      step6: '结 · ' + (cfg.summary || cfg.link || '模型、图像与公式互相对应。')
    };
    var steps = Array.isArray(cfg.steps) && cfg.steps.length === 7 ? cfg.steps : [derived.step0, derived.step1, derived.step2, derived.step3, derived.step4, derived.step5, derived.step6];
    function packOpts(arr) {
      return (arr || []).map(function (o) {
        if (Array.isArray(o)) return { text: o[0], ok: !!o[1], fb: o[2] || '' };
        return { text: o.text, ok: !!o.ok, fb: o.fb || '' };
      });
    }
    var predOpts = packOpts(cfg.predict.opts || cfg.predict.options);
    var quizOpts = packOpts(cfg.quiz.opts || cfg.quiz.options);

    var shellHTML = '<a class="skip-link" href="#lessonShell">跳到课时主体</a>' +
      '<header class="lesson-header"><div class="lesson-header-inner">' +
        '<a class="lesson-brand" href="../index.html#studentHome" aria-label="返回格物视界学习首页"><svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><rect x="2" y="2" width="32" height="32" stroke="currentColor" stroke-width="1.5"/><circle cx="18" cy="18" r="8" stroke="currentColor" stroke-width="1.5"/><path d="M18 2v32M2 18h32" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3"/><circle cx="26" cy="12" r="2.5" fill="currentColor"/></svg><span><span class="brand-text">格物视界</span><small>STEM VISUAL ATLAS · LESSON</small></span></a>' +
        '<div class="lesson-meta"><span class="subject-tag">' + esc(cfg.subject) + ' · ' + esc(cfg.bookLabel || cfg.book || '') + '</span><span class="lesson-id">' + esc(cfg.id) + '</span><a class="lesson-back" href="../index.html#studentHome">← <span class="back-text">返回学习首页</span></a></div>' +
      '</div></header>' +
      '<main class="lesson-main"><section class="lesson-hero" aria-labelledby="lessonTitle"><div>' +
        '<div class="eyebrow">' + esc(cfg.eyebrow || (cfg.subject + ' · ' + cfg.short)) + '</div><h1 id="lessonTitle">' + esc(cfg.title) + '</h1><p class="lead">' + esc(cfg.lead) + '</p></div>' +
        '<aside class="lesson-goal" aria-label="学习目标"><strong>学完你能</strong><ul class="hero-goal-list">' + (cfg.goals || []).map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('') + '</ul></aside>' +
      '</section>' +
      '<section class="lesson-shell" id="lessonShell" aria-label="' + esc(cfg.title) + '交互课时">' +
        '<div class="lesson-topbar"><div class="phase-tabs" id="phaseTabs"></div><div class="lesson-actions"><button class="tool-btn" id="resetBtn" type="button" title="恢复当前任务的标准参数">复位模型</button><span class="status-chip" id="lessonStatus"></span></div></div>' +
        '<div class="coach-bar"><span class="coach-step" id="coachStep"></span><p id="coachText"></p></div>' +
        '<div class="task-bar"><span class="task-bar-label">探究任务</span><div class="task-tabs" id="taskTabs" role="tablist" aria-label="课时探究任务"></div></div>' +
        '<div class="lesson-grid"><div class="stage-col"><div class="stage-head"><span class="stage-title" id="stageTitle"></span><span class="stage-pill" id="stagePill"></span></div>' +
          '<div class="stage-wrap" id="stageWrap"><canvas id="stageCanvas" tabindex="0" aria-label="交互模拟画布，可用滑块调整参数，方向键微调"></canvas><div class="stage-legend" id="legend"></div><div class="stage-hint" id="stageHint"></div></div>' +
          '<div class="rep-bar"><div class="rep-cell"><div class="rep-label">01 · 图像 / 现象</div><div class="rep-value" id="repPhenomenon"></div></div><div class="rep-cell"><div class="rep-label">02 · 数值读数</div><div class="rep-value mono" id="repNumeric"></div></div><div class="rep-cell"><div class="rep-label">03 · 符号公式</div><div class="rep-value formula" id="repFormula"></div></div><div class="rep-cell"><div class="rep-label">04 · 一句话规律</div><div class="rep-value" id="repVerbal"></div></div></div>' +
        '</div><aside class="inspector" aria-label="参数、预设与自检"><div id="predictionMount"></div><div id="enginePanel"></div><div id="quizMount"></div></aside></div>' +
        '<div class="boundary-note" id="boundaryNote"></div><div class="lesson-footer"><span>格物视界 · ' + esc(cfg.subject) + ' · 精做课时 · ' + esc(cfg.id) + '</span><a href="../index.html#studentHome">返回学习首页</a></div>' +
      '</section></main>';
    document.body.innerHTML = '<div id="atlasRoot">' + shellHTML + '</div>';
    var $stageTitle = $('#stageTitle'), $stagePill = $('#stagePill'), $legend = $('#legend'), $hint = $('#stageHint'), $panel = $('#enginePanel'), $taskTabs = $('#taskTabs'), $canvas = $('#stageCanvas');
    var taskIndex = 0, state = {}, shell = null, tipEl = null, activePreset = -1;

    shell = LessonShell.init({
      lessonId: cfg.id, title: cfg.title, steps: steps,
      prediction: { q: cfg.predict.q, options: predOpts, result: cfg.predict.result || '' },
      quiz: { q: cfg.quiz.q, options: quizOpts },
      legend: '', hint: '', boundary: cfg.boundary || ''
    });

    // 预测未提交时不允许跳过第 2 环
    var tabs = $('#phaseTabs');
    tabs.addEventListener('click', function (e) {
      if (!shell.getRecord().predicted) { e.preventDefault(); e.stopImmediatePropagation(); shell.setPhase(1); LessonShell.toast('先提交预测，再解锁演示与后续环节'); }
    }, true);

    function task() { return cfg.tasks[taskIndex]; }
    function defaults(tk) {
      var s = {};
      (tk.sliders || []).forEach(function (sp) { s[sp[0]] = Number(sp[5]); });
      if (tk.init) Object.keys(tk.init).forEach(function (k) { s[k] = tk.init[k]; });
      return s;
    }
    function buildTaskTabs() {
      $taskTabs.innerHTML = cfg.tasks.map(function (tk, i) {
        var lv = (tk.leaves && tk.leaves.length) ? '<small>细点 ' + tk.leaves.map(function (n) { return n + 1; }).join(' · ') + '</small>' : '';
        return '<button class="task-tab" type="button" role="tab" data-task="' + i + '" aria-selected="false">' + esc(tk.name) + lv + '</button>';
      }).join('');
      $$('.task-tab', $taskTabs).forEach(function (b) {
        b.addEventListener('click', function () {
          var idx = Number(b.dataset.task);
          if (idx === taskIndex) return;
          taskIndex = idx; startTask(true);
        });
      });
    }
    function startTask(fromUser) {
      var tk = task();
      state = defaults(tk);
      activePreset = -1;
      $$('.task-tab', $taskTabs).forEach(function (b) { b.setAttribute('aria-selected', String(Number(b.dataset.task) === taskIndex)); });
      $stageTitle.textContent = tk.title || tk.name;
      $stagePill.textContent = tk.pill || ((engineNames[tk.engine] || tk.engine) + ' · 交互沙盘');
      $legend.innerHTML = tk.legend || '';
      $hint.textContent = tk.hint || '拖动右侧滑块或点击对照预设，画布与四项读数会同步更新';
      renderPanel(tk);
      if (fromUser) shell.recordExplore();
      draw(performance.now());
    }
    function renderPanel(tk) {
      var html = '<div class="panel"><div class="panel-title">' + esc(tk.panelTitle || (tk.name + ' · 参数调节')) + '</div>';
      if (tk.sliders && tk.sliders.length) html += tk.sliders.map(sliderHTML).join('');
      else html += '<p class="tip-text">本任务通过下方「对照预设」切换情境，观察图形与读数如何随之变化。</p>';
      html += '<p class="tip-text" id="engineTip"></p></div>';
      if (tk.presets && tk.presets.length) {
        html += '<div class="panel"><div class="panel-title">' + esc(tk.presetTitle || '对照预设') + '</div><div class="preset-grid">' +
          tk.presets.map(function (p, i) { var name = Array.isArray(p) ? p[0] : p.n; return '<button class="dark-btn preset-btn" type="button" data-preset="' + i + '">' + esc(name) + '</button>'; }).join('') + '</div></div>';
      }
      $panel.innerHTML = html;
      tipEl = $('#engineTip');
      $$('input[type=range]', $panel).forEach(function (inp) {
        inp.addEventListener('input', function () {
          var sp = findSlider(tk, inp.dataset.key);
          state[inp.dataset.key] = Number(inp.value);
          updateSliderLabels(tk, inp.dataset.key);
          clearActivePreset(); shell.recordExplore(); updateTip();
        });
      });
      $$('.preset-btn', $panel).forEach(function (b) {
        b.addEventListener('click', function () {
          var p = tk.presets[Number(b.dataset.preset)]; if (!p) return;
          var vals = Array.isArray(p) ? p[1] : p.v;
          Object.keys(vals || {}).forEach(function (k) { state[k] = vals[k]; });
          syncSliders(tk);
          $$('.preset-btn', $panel).forEach(function (x) { x.classList.remove('is-active'); });
          b.classList.add('is-active'); activePreset = Number(b.dataset.preset);
          if (typeof tk.onPreset === 'function') tk.onPreset(state, vals, p);
          shell.recordExplore(); updateTip();
        });
      });
      updateTip();
    }
    function findSlider(tk, key) { return (tk.sliders || []).filter(function (sp) { return sp[0] === key; })[0]; }
    function updateSliderLabels(tk, onlyKey) {
      (tk.sliders || []).forEach(function (sp) {
        if (onlyKey && sp[0] !== onlyKey) return;
        var v = state[sp[0]]; if (v == null) return;
        var el = $('#pv-' + sp[0]); if (el) el.textContent = formatVal(v, sp[6], sp[7]);
        var inp = $('#in-' + sp[0]); if (inp && Number(inp.value) !== v) inp.value = v;
      });
    }
    function syncSliders(tk) { updateSliderLabels(tk); }
    function clearActivePreset() {
      activePreset = -1; $$('.preset-btn', $panel).forEach(function (x) { x.classList.remove('is-active'); });
    }
    function updateTip() {
      if (!tipEl) return;
      var tk = task(), txt = '';
      if (typeof tk.tip === 'function') txt = tk.tip(state) || '';
      else txt = tk.tip || '拖动右侧滑块或点击对照预设，观察图形与读数如何同步变化。';
      if (activePreset >= 0 && tk.presets && tk.presets[activePreset]) {
        var p = tk.presets[activePreset], pt = Array.isArray(p) ? p[2] : (p.tip || p.d || '');
        if (pt) txt = pt;
      }
      if (tipEl.textContent !== txt) tipEl.textContent = txt;
    }

    var cache = {};
    function setRep(id, val) {
      val = String(val == null || val === '' ? '—' : val);
      if (cache[id] === val) return; cache[id] = val;
      var el = document.getElementById(id); if (el) el.textContent = val;
    }
    function splitFormula(val) {
      var out = [], cur = '', depth = 0, cjk = 0;
      var breaks = '；，、：:/+→⇌=⇒≥≤≠≈∝<>';
      function push() { if (cur) { out.push(cur); cur = ''; } cjk = 0; }
      for (var i = 0; i < val.length; i++) {
        var ch = val.charAt(i);
        if (ch === '{') depth++;
        else if (ch === '}' && depth > 0) depth--;
        cur += ch;
        if (depth === 0 && breaks.indexOf(ch) >= 0 && i + 1 < val.length) { push(); continue; }
        if (/[\u4e00-\u9fff]/.test(ch)) {
          cjk++;
          if (cjk >= 6 && depth === 0 && i + 1 < val.length) push();
        }
      }
      push();
      return out;
    }
    function fitFormulaSegs(el) {
      var avail = el.clientWidth;
      if (!avail) return;
      var segs = el.querySelectorAll('.formula-seg');
      for (var i = 0; i < segs.length; i++) {
        var sp = segs[i];
        sp.style.fontSize = '';
        var w = sp.scrollWidth;
        if (w > avail + 1) {
          var base = parseFloat(window.getComputedStyle(sp).fontSize) || 14;
          var size = Math.max(8.5, base * avail / w);
          sp.style.fontSize = size.toFixed(2) + 'px';
        }
      }
    }
    function renderFormula(el, val) {
      if (!el) return;
      val = String(val == null || val === '' ? '—' : val);
      if (el._formulaRaw === val && el._formulaWidth === el.clientWidth) return;
      el._formulaRaw = val; el._formulaWidth = el.clientWidth;
      var rawFallback = val.replace(/\\([_%#&$])/g, '$1');
      if (window.katex && typeof window.katex.render === 'function' && val !== '—') {
        try {
          var segs = splitFormula(val);
          if (!segs.length) segs = [val];
          var frag = document.createDocumentFragment();
          for (var j = 0; j < segs.length; j++) {
            var span = document.createElement('span');
            span.className = 'formula-seg';
            var tex = segs[j]
              .replace(/%/g, '\\%')
              .replace(/~/g, '\\sim ')
              .replace(/_([=，；、）)])/g, '\\_$1');
            window.katex.render(tex, span, { throwOnError: true, strict: false, trust: false, displayMode: false });
            frag.appendChild(span);
          }
          el.innerHTML = '';
          el.appendChild(frag);
          el.classList.add('is-katex');
          fitFormulaSegs(el);
          return;
        } catch (err) { /* fall back to plain text below */ }
      }
      el.classList.remove('is-katex');
      el.textContent = rawFallback;
    }
    function draw(now) {
      var tk = task(), eng = engines[tk.engine];
      if (!eng) { setRep('repPhenomenon', '引擎未注册：' + tk.engine); return; }
      var env = LessonShell.fit($canvas), dpr = env.dpr, w = env.w, h = env.h;
      var ctx = $canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      var t = now / 1000;
      var out;
      try { out = eng.draw(ctx, { w: w, h: h, compact: w < 600, now: now, t: t }, tk, state, t); }
      catch (e) { out = { phen: '绘制异常：' + (e && e.message), num: '', formula: '', verbal: '' }; }
      out = finish(tk, out || {}, state);
      setRep('repPhenomenon', out.phen); setRep('repNumeric', out.num); renderFormula(document.getElementById('repFormula'), out.formula); setRep('repVerbal', out.verbal);
      updateTip();
    }

    $('#resetBtn').addEventListener('click', function () {
      var tk = task(); state = defaults(tk); activePreset = -1; clearActivePreset(); syncSliders(tk); updateTip();
      LessonShell.toast('已复位当前任务的标准参数');
    });
    $canvas.addEventListener('keydown', function (e) {
      var tk = task(); if (!tk.sliders || !tk.sliders.length) return;
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      var sp = tk.sliders[0], key = sp[0], stepv = Number(sp[4]) * (e.shiftKey ? 5 : 1);
      state[key] = clamp(Number(state[key]) + (e.key === 'ArrowRight' ? stepv : -stepv), Number(sp[2]), Number(sp[3]));
      clearActivePreset(); syncSliders(tk); shell.recordExplore(); updateTip();
    });
    window.addEventListener('resize', function () { cache = {}; draw(performance.now()); });

    buildTaskTabs();
    startTask(false);
    function loop(now) { if (!document.hidden) draw(now); requestAnimationFrame(loop); }
    requestAnimationFrame(loop);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  return {
    register: register, engineNames: engineNames,
    clamp: clamp, fmt: fmt, esc: esc, rc: rc, text: text, pill: pill, pillR: pillR, wrap: wrap, line: line, circle: circle, arrow: arrow,
    mapBox: mapBox, drawAxes: drawAxes, plotFn: plotFn, dot: dot, band: band, readout: readout, niceStep: niceStep, trimNum: trimNum
  };
})();
