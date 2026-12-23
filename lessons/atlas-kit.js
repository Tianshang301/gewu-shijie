/* 格物视界 · 章节课时配置工具（把七环课时压缩为可读的章节定义） */
window.AtlasKit = (function () {
  'use strict';
  function subj(subject, sk) {
    return {
      reg: function (cid, o) {
        var tasks = (o.tasks || []).map(function (t) {
          t = t || {};
          if (!t.name) t.name = t.title || o.short;
          if (!t.title) t.title = t.name;
          if (!t.leaves || !t.leaves.length) t.leaves = [0];
          if (!t.sliders) t.sliders = [];
          if (!t.presets || !t.presets.length) t.presets = [['标准状态', {}, t.tip || o.dispute || o.summary || '']];
          if (!t.tip) t.tip = o.dispute || o.summary || '拖动滑块或切换预设，观察图像与读数同步变化。';
          if (!t.formula) t.formula = o.link || '';
          if (!t.verbal) t.verbal = o.summary || '';
          return t;
        });
        window.ATLAS[cid] = {
          id: o.id, cid: cid, subject: subject, subjectKey: sk, bookLabel: o.book, short: o.short,
          title: o.title, eyebrow: o.eyebrow || o.short, lead: o.lead || '',
          goals: o.goals || [], boundary: o.boundary || '', link: o.link || '', dispute: o.dispute || '',
          summary: o.summary || '', tasks: tasks, predict: o.predict, quiz: o.quiz
        };
      }
    };
  }
  // 简写：s(键, 标签, 最小, 最大, 步长, 初值)；p(名称, 状态, 提示)
  function s(k, label, min, max, step, val) { return [k, label, min, max, step, val]; }
  function p(name, vals, tip) { return [name, vals, tip]; }
  return { subj: subj, s: s, p: p };
})();
