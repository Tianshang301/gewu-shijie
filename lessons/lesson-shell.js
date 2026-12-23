/* 格物视界 · 精做课时共用外壳（七环引导 / 预测锁 / 迁移自检 / 本地掌握记录） */
window.LessonShell = (function () {
  'use strict';

  const COL = {
    cyan: '#4fdcf7', coral: '#ff7a5c', gold: '#ffd166', mint: '#7ef0b2',
    blue: '#8da8ff', white: '#f0f7f9', muted: '#9bb2bd', magenta: '#e879f9',
    heavy: '#c084fc', light: '#4fdcf7', violet: '#a78bfa', paper: '#f2f5f0'
  };
  const PHASE_NAMES = ['境', '猜', '动', '联', '辨', '用', '结'];
  const PHASE_FULL = ['情境锚定', '预测先行', '动手操控', '表征对齐', '反例辨误', '迁移应用', '回顾建模'];
  const RECORD_PREFIX = 'stem-atlas:v1:lesson:';

  function $(sel, root) { return (root || document).querySelector(sel); }
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmt(n, d) {
    if (!isFinite(n)) return '—';
    return Number(n).toFixed(d == null ? 2 : d);
  }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  function arrow2D(ctx, x1, y1, x2, y2, color, width, dash) {
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const head = Math.min(12, Math.hypot(x2 - x1, y2 - y1) * 0.35);
    ctx.save();
    ctx.strokeStyle = color || COL.gold; ctx.fillStyle = color || COL.gold; ctx.lineWidth = width || 2;
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(ang - 0.45), y2 - head * Math.sin(ang - 0.45));
    ctx.lineTo(x2 - head * Math.cos(ang + 0.45), y2 - head * Math.sin(ang + 0.45));
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function fit(canvas) {
    const wrap = canvas.parentElement;
    const r = wrap.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(10, Math.round(r.width)), h = Math.max(10, Math.round(r.height));
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    return { w: w, h: h, dpr: dpr };
  }

  let toastTimer = null;
  function toast(msg) {
    let el = $('.toast');
    if (!el) { el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite'); document.body.appendChild(el); }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2800);
  }

  function blankRecord() {
    return { predicted: false, explore: false, quiz: false, masteredAt: null, prediction: null, quizChoice: null, mistakes: [] };
  }
  function normalizeRecord(r) {
    const base = blankRecord();
    if (!r || typeof r !== 'object') return base;
    return {
      predicted: !!r.predicted, explore: !!r.explore, quiz: !!r.quiz,
      masteredAt: typeof r.masteredAt === 'number' ? r.masteredAt : null,
      prediction: r.prediction && typeof r.prediction === 'object' ? r.prediction : null,
      quizChoice: typeof r.quizChoice === 'number' ? r.quizChoice : null,
      mistakes: Array.isArray(r.mistakes) ? r.mistakes.filter(function (m) { return m && typeof m === 'object'; }).slice(-8) : []
    };
  }
  function loadRecord(id) {
    try { return normalizeRecord(JSON.parse(localStorage.getItem(RECORD_PREFIX + id) || 'null')); }
    catch (e) { return blankRecord(); }
  }
  function saveRecord(id, rec) {
    try { localStorage.setItem(RECORD_PREFIX + id, JSON.stringify(rec)); } catch (e) { /* 隐私模式忽略 */ }
  }

  function init(cfg) {
    if (!cfg || !cfg.lessonId) throw new Error('LessonShell.init 需要 lessonId');
    const rec = loadRecord(cfg.lessonId);
    let phase = 1;
    try { localStorage.setItem('stem-atlas:v1:lastLesson', cfg.lessonId); } catch (e) { /* 隐私模式忽略 */ }
    try {
      const role = localStorage.getItem('stem-atlas:v1:role') === 'teacher' ? 'teacher' : 'student';
      const back = document.querySelector('.lesson-back');
      if (back && role === 'teacher') {
        back.setAttribute('href', '../index.html#teacherHome');
        const label = back.querySelector('.back-text');
        if (label) label.textContent = '返回教师工作台';
      }
    } catch (e) { /* ignore */ }

    // 静态说明（图例 / 提示 / 边界）
    const legendEl = $('#legend');
    if (legendEl) legendEl.innerHTML = cfg.legend || '';
    const hintEl = $('#stageHint');
    if (hintEl) hintEl.textContent = cfg.hint || '';
    const boundaryEl = $('#boundaryNote');
    if (boundaryEl) boundaryEl.innerHTML = '<b>模型边界</b> · ' + esc(cfg.boundary || '');

    // 七环标签
    const tabs = $('#phaseTabs');
    tabs.setAttribute('role', 'tablist');
    tabs.setAttribute('aria-label', '七环学习步骤');
    tabs.innerHTML = cfg.steps.map(function (_, i) {
      return '<button class="phase-tab" type="button" role="tab" data-phase="' + i + '" aria-selected="false" title="第' + (i + 1) + '环：' + PHASE_FULL[i] + '"><b>' + PHASE_NAMES[i] + '</b><span>' + (i + 1) + '</span></button>';
    }).join('');

    // 预测锁（覆盖在舞台之上，先预测再解锁）
    const stageWrap = $('#stageWrap');
    const lock = document.createElement('div');
    lock.className = 'predict-lock'; lock.id = 'predictLock'; lock.hidden = true;
    lock.innerHTML = '<div class="predict-card" role="dialog" aria-label="预测先行">' +
      '<div class="predict-kicker">第 2 环 · 猜 · 先提交你的预测，再解锁演示</div>' +
      '<p id="predictQuestion"></p>' +
      '<div class="predict-options" id="predictOptions"></div>' +
      '<p class="predict-result" id="predictResult" hidden></p>' +
      '<button class="predict-unlock" id="predictUnlockBtn" type="button" hidden>解锁观察演示</button>' +
      '</div>';
    stageWrap.appendChild(lock);
    $('#predictQuestion').textContent = cfg.prediction.q;

    // 预测对照卡 + 自检题挂载
    const predMount = $('#predictionMount');
    if (predMount) predMount.innerHTML = '<div id="predictionCardBox"></div>';
    const quizMount = $('#quizMount');
    if (quizMount) {
      quizMount.innerHTML = '<div class="panel" id="quizPanel"><div class="panel-title">迁移自检</div>' +
        '<div class="quiz-box"><div class="quiz-question">' + esc(cfg.quiz.q) + '</div>' +
        '<div class="quiz-options">' + cfg.quiz.options.map(function (o, i) {
          return '<button class="dark-btn" type="button" data-quiz-index="' + i + '" aria-pressed="false" style="text-align:left;white-space:normal;line-height:1.45">' + 'ABC'.charAt(i) + '. ' + esc(o.text) + '</button>';
        }).join('') + '</div>' +
        '<div class="quiz-feedback" id="quizFeedback"></div></div></div>';
    }

    function recordPredictionMistake(opt) {
      rec.mistakes.push({ kind: '预测', question: cfg.prediction.q, choice: opt.text, feedback: opt.fb, at: Date.now() });
      rec.mistakes = rec.mistakes.slice(-8);
    }
    function recordQuizMistake(opt) {
      rec.mistakes.push({ kind: '自检', question: cfg.quiz.q, choice: opt.text, feedback: opt.fb, at: Date.now() });
      rec.mistakes = rec.mistakes.slice(-8);
    }

    function updateStatus() {
      const chip = $('#lessonStatus');
      if (!chip) return;
      const n = [rec.predicted, rec.explore, rec.quiz].filter(Boolean).length;
      const done = !!rec.masteredAt;
      chip.textContent = done ? '✓ 已掌握（预测 · 反例 · 自检）' : '学习进度 ' + n + '/3（预测 · 反例 · 自检）';
      chip.classList.toggle('is-done', done);
      chip.title = '① 预测已提交：' + (rec.predicted ? '是' : '否') + '；② 反例/对照探索：' + (rec.explore ? '是' : '否') + '；③ 迁移自检答对：' + (rec.quiz ? '是' : '否');
    }
    function checkMastery() {
      if (rec.predicted && rec.explore && rec.quiz && !rec.masteredAt) {
        rec.masteredAt = Date.now();
        saveRecord(cfg.lessonId, rec);
        updateStatus();
        toast('三项达标：《' + (cfg.title || '本课') + '》已记录掌握，1/3/7 天后建议复测');
      }
    }
    function recordExplore() {
      if (rec.explore) return;
      rec.explore = true;
      saveRecord(cfg.lessonId, rec);
      updateStatus();
      checkMastery();
    }

    function renderPredictionCard() {
      const box = $('#predictionCardBox');
      if (!box) return;
      if (!rec.prediction) {
        box.innerHTML = '<div class="prediction-card"><summary>我的预测：尚未提交（第 2 环「猜」会锁定舞台，先预测再观察）</summary></div>';
        return;
      }
      const opt = cfg.prediction.options[rec.prediction.index] || null;
      box.innerHTML = '<details class="prediction-card"><summary>我的预测对照卡（点开回看）</summary>' +
        '<p>' + esc(cfg.prediction.q) + '</p>' +
        '<p><b>你的预测：</b>' + esc(rec.prediction.text) + ' <span class="' + (opt && opt.ok ? 'ok' : 'no') + '">' + (opt && opt.ok ? '✓' : '✗') + '</span></p>' +
        '<p>' + esc(opt ? opt.fb : '') + '</p>' +
        '<p><b>' + esc(cfg.prediction.result) + '</b></p></details>';
    }

    function showPrediction(mode) {
      const optsEl = $('#predictOptions'), resEl = $('#predictResult'), unlock = $('#predictUnlockBtn');
      if (mode === 'result') {
        const opt = rec.prediction ? cfg.prediction.options[rec.prediction.index] : null;
        optsEl.innerHTML = '';
        resEl.hidden = false; unlock.hidden = false;
        resEl.innerHTML = '<span class="' + (opt && opt.ok ? 'ok' : 'no') + '">你的预测：' + esc(opt ? opt.text : '—') + (opt && opt.ok ? ' ✓ 与模型一致' : ' ✗ 与模型不符，看证据') + '</span><br>' + (opt ? esc(opt.fb) : '') + '<br><b>' + esc(cfg.prediction.result) + '</b>';
        lock.hidden = false;
        lock.dataset.mode = 'result';
      } else {
        resEl.hidden = true; unlock.hidden = true;
        optsEl.innerHTML = cfg.prediction.options.map(function (o, i) {
          return '<button class="predict-option" type="button" data-predict-index="' + i + '">' + 'ABC'.charAt(i) + '. ' + esc(o.text) + '</button>';
        }).join('');
        lock.hidden = false;
        lock.dataset.mode = 'ask';
      }
    }
    function syncLock() {
      if (phase === 1 && !rec.predicted) showPrediction('ask');
      else lock.hidden = true;
    }

    tabs.addEventListener('click', function (e) {
      const b = e.target.closest('[data-phase]');
      if (b) setPhase(Number(b.dataset.phase));
    });
    $('#predictOptions').addEventListener('click', function (e) {
      const b = e.target.closest('[data-predict-index]');
      if (!b) return;
      if (rec.predicted) return;
      const idx = Number(b.dataset.predictIndex), opt = cfg.prediction.options[idx];
      if (!opt) return;
      rec.predicted = true;
      rec.prediction = { index: idx, text: opt.text, ok: !!opt.ok, at: Date.now() };
      if (!opt.ok) recordPredictionMistake(opt);
      saveRecord(cfg.lessonId, rec);
      updateStatus();
      renderPredictionCard();
      checkMastery();
      showPrediction('result');
      if (cfg.onPredict) cfg.onPredict(opt);
    });
    $('#predictUnlockBtn').addEventListener('click', function () {
      lock.hidden = true;
      if (cfg.onUnlock) cfg.onUnlock();
    });
    $('#quizPanel').addEventListener('click', function (e) {
      const b = e.target.closest('[data-quiz-index]');
      if (!b) return;
      const idx = Number(b.dataset.quizIndex), opt = cfg.quiz.options[idx];
      if (!opt) return;
      rec.quizChoice = idx;
      if (opt.ok) rec.quiz = true; else recordQuizMistake(opt);
      saveRecord(cfg.lessonId, rec);
      updateStatus();
      checkMastery();
      const box = b.closest('.quiz-box');
      Array.prototype.forEach.call(box.querySelectorAll('[data-quiz-index]'), function (btn) {
        const active = Number(btn.dataset.quizIndex) === idx;
        btn.setAttribute('aria-pressed', String(active));
        btn.style.borderColor = active ? (opt.ok ? COL.mint : COL.coral) : '';
      });
      const fb = $('#quizFeedback', box);
      fb.className = 'quiz-feedback ' + (opt.ok ? 'correct' : 'wrong');
      fb.textContent = opt.fb;
      if (cfg.onQuiz) cfg.onQuiz(opt);
    });

    function setPhase(i) {
      phase = clamp(Number(i) || 0, 0, cfg.steps.length - 1);
      Array.prototype.forEach.call(tabs.querySelectorAll('[data-phase]'), function (b) {
        b.setAttribute('aria-selected', String(Number(b.dataset.phase) === phase));
      });
      const stepEl = $('#coachStep');
      if (stepEl) stepEl.textContent = 'STEP 0' + (phase + 1) + ' · ' + PHASE_NAMES[phase] + ' · ' + PHASE_FULL[phase];
      const textEl = $('#coachText');
      if (textEl) textEl.textContent = cfg.steps[phase];
      syncLock();
      if (cfg.onPhase) cfg.onPhase(phase);
    }

    // 初始挂载
    renderPredictionCard();
    updateStatus();
    if (rec.quizChoice !== null) {
      const prev = cfg.quiz.options[rec.quizChoice];
      if (prev) {
        const btns = document.querySelectorAll('#quizPanel [data-quiz-index]');
        Array.prototype.forEach.call(btns, function (btn) {
          const active = Number(btn.dataset.quizIndex) === rec.quizChoice;
          btn.setAttribute('aria-pressed', String(active));
          btn.style.borderColor = active ? (prev.ok ? COL.mint : COL.coral) : '';
        });
        const fb = $('#quizFeedback');
        fb.className = 'quiz-feedback ' + (prev.ok ? 'correct' : 'wrong');
        fb.textContent = '上次作答：' + prev.fb;
      }
    }
    setPhase(1);

    return {
      getPhase: function () { return phase; },
      setPhase: setPhase,
      recordExplore: recordExplore,
      isMastered: function () { return !!rec.masteredAt; },
      getRecord: function () { return rec; },
      toast: toast
    };
  }

  return { init: init, COL: COL, fmt: fmt, clamp: clamp, arrow2D: arrow2D, fit: fit, toast: toast, PHASE_NAMES: PHASE_NAMES, PHASE_FULL: PHASE_FULL };
})();
