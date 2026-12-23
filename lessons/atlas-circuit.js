/* 格物视界 · 直流电路 / 传感器 / 原电池与电解池引擎 */
(function () {
  'use strict';
  var A = Atlas, C = LessonShell.COL, clamp = A.clamp, fmt = A.fmt;

  function battery(ctx, x, y, col) { A.line(ctx, x, y - 18, x, y - 6, col, 2.5); A.line(ctx, x - 10, y - 6, x + 10, y - 6, col, 3); A.line(ctx, x - 6, y + 6, x + 6, y + 6, C.muted, 2); A.line(ctx, x, y + 6, x, y + 18, col, 2.5); }
  function resistor(ctx, x, y, w, label, col, val) {
    ctx.save(); ctx.fillStyle = 'rgba(255,209,102,0.14)'; A.rc(ctx, x - w / 2, y - 13, w, 26, 4); ctx.fill(); ctx.strokeStyle = col || C.gold; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    A.text(ctx, label, x, y + 4, C.white, '600 11px ui-monospace, monospace', 'center');
    if (val != null) A.text(ctx, val, x, y - 20, col || C.gold, '11px ui-monospace, monospace', 'center');
  }

  function drawDc(ctx, env, task, s, t) {
    var w = env.w, h = env.h, mode = task.mode || 'simple', E = s.E != null ? s.E : 12, r = s.r != null ? s.r : 1, R1 = s.R1 != null ? s.R1 : 4, R2 = s.R2 != null ? s.R2 : 6;
    if (mode === 'sensor') {
      var E2 = s.E != null ? s.E : 12, Rser = s.Rser != null ? s.Rser : 10, R0 = s.R0 != null ? s.R0 : 10, T = s.T != null ? s.T : 25, Rsen, envTxt;
      if (task.kind === 'ldr') { Rsen = R0 * Math.pow(0.5, (T - 20) / 20); envTxt = '光照强度 ' + fmt(T, 0) + ' lx'; }
      else { Rsen = R0 * Math.exp(-0.035 * (T - 20)); envTxt = '温度 ' + fmt(T, 1) + ' °C'; }
      Rsen = Math.max(0.2, Rsen); var I = E2 / (Rser + Rsen), U = I * Rsen;
      var x0 = w * 0.18, y0 = h * 0.22, x1 = w * 0.8, y1 = h * 0.66;
      A.line(ctx, x0, y0, x1, y0, 'rgba(200,225,235,0.65)', 2.2); A.line(ctx, x1, y0, x1, y1, 'rgba(200,225,235,0.65)', 2.2); A.line(ctx, x1, y1, x0, y1, 'rgba(200,225,235,0.65)', 2.2); A.line(ctx, x0, y1, x0, y0, 'rgba(200,225,235,0.65)', 2.2);
      battery(ctx, x0, (y0 + y1) / 2, C.gold); A.text(ctx, 'E=' + fmt(E2, 1) + ' V', x0 - 44, (y0 + y1) / 2 + 4, C.gold, '600 11px ui-monospace, monospace');
      resistor(ctx, (x0 + x1) / 2 - 50, y0, 70, 'R定值', C.cyan, fmt(Rser, 1) + ' Ω');
      resistor(ctx, (x0 + x1) / 2 + 50, y0, 70, task.kind === 'ldr' ? '光敏' : '热敏', C.coral, fmt(Rsen, 1) + ' Ω');
      A.circle(ctx, x0, y1, 18, 'rgba(200,225,235,0.7)', 'rgba(15,25,32,0.85)', 2); A.text(ctx, 'V', x0, y1 + 4, C.mint, '700 13px ui-monospace, monospace', 'center'); A.text(ctx, fmt(U, 2) + ' V', x0 + 28, y1 + 26, C.mint, '600 12px ui-monospace, monospace');
      A.pill(ctx, envTxt + ' · 分压输出 U=' + fmt(U, 2) + ' V', 12, 10, C.gold);
      A.text(ctx, '传感器把非电学量（温度/光照）转换为电阻变化，再通过分压电路转换为电压信号；输出电压随环境量增大而' + (task.kind === 'ldr' ? '减小' : '减小（NTC 热敏电阻）'), 16, h - 28, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
      return { phen: task.kind === 'ldr' ? '光敏电阻：光照增强，载流子增多，电阻减小，分压输出 U 降低' : '热敏电阻（NTC）：温度升高，电阻减小，它两端的分压 U 降低；若把热敏电阻与定值电阻位置互换，输出变化方向相反', num: envTxt + '，R传=' + fmt(Rsen, 2) + ' Ω，R定=' + fmt(Rser, 1) + ' Ω，E=' + fmt(E2, 1) + ' V；串联电流 I=E/(R定+R传)=' + fmt(I, 3) + ' A，传感器分压 U传=IR传=' + fmt(U, 2) + ' V；定值电阻分压=' + fmt(E2 - U, 2) + ' V；温度/光照升高 → R传↓ → U传↓' };
    }
    var par = task.par || !!s.par, Req, I, U, formula;
    if (mode === 'series') { Req = R1 + R2; formula = '串联：R=R₁+R₂，I 相等，U 按电阻正比分压'; }
    else if (mode === 'parallel') { Req = R1 * R2 / (R1 + R2); formula = '并联：1/R=1/R₁+1/R₂，U 相等，I 按电阻反比分流'; }
    else { Req = R1; R2 = 0; formula = '闭合电路欧姆定律：I=E/(R+r)，U=E−Ir'; }
    I = E / (Req + r); U = I * Req; var Pr = I * I * Req, PE = E * I, eta = U / E * 100, Pmax = r > 0 ? E * E / (4 * r) : E * E * 100;
    // 电路图
    var x0 = w * 0.18, y0 = h * 0.24, x1 = w * 0.82, y1 = h * 0.66;
    A.line(ctx, x0, y0, x1, y0, 'rgba(200,225,235,0.65)', 2.2); A.line(ctx, x1, y0, x1, y1, 'rgba(200,225,235,0.65)', 2.2); A.line(ctx, x1, y1, x0, y1, 'rgba(200,225,235,0.65)', 2.2); A.line(ctx, x0, y1, x0, y0, 'rgba(200,225,235,0.65)', 2.2);
    battery(ctx, x0, (y0 + y1) / 2, C.gold); A.text(ctx, 'E=' + fmt(E, 1) + ' V', x0 - 44, (y0 + y1) / 2 + 4, C.gold, '600 11px ui-monospace, monospace'); A.text(ctx, 'r=' + fmt(r, 2) + ' Ω', x0 - 42, (y0 + y1) / 2 + 22, C.coral, '11px ui-monospace, monospace');
    if (mode === 'series') { resistor(ctx, (x0 + x1) / 2 - 64, y0, 76, 'R₁', C.cyan, fmt(R1, 1) + 'Ω'); resistor(ctx, (x0 + x1) / 2 + 64, y0, 76, 'R₂', C.magenta, fmt(R2, 1) + 'Ω'); }
    else if (mode === 'parallel') {
      resistor(ctx, (x0 + x1) / 2 - 40, y0, 80, 'R₁', C.cyan, fmt(R1, 1) + 'Ω'); resistor(ctx, (x0 + x1) / 2 + 70, y0 + 46, 80, 'R₂', C.magenta, fmt(R2, 1) + 'Ω');
      var bx = (x0 + x1) / 2 - 40; A.line(ctx, bx, y0, bx, y0 + 46, 'rgba(200,225,235,0.65)', 2); A.line(ctx, bx, y0 + 46, (x0 + x1) / 2 + 30, y0 + 46, 'rgba(200,225,235,0.65)', 2); A.line(ctx, (x0 + x1) / 2 + 110, y0 + 46, x1, y0 + 46, 'rgba(200,225,235,0.65)', 2); A.line(ctx, x1, y0 + 46, x1, y1, 'rgba(200,225,235,0.65)', 2);
    }
    else resistor(ctx, (x0 + x1) / 2, y0, 92, 'R', C.cyan, fmt(R1, 1) + 'Ω');
    // 电流表 A 与电压表 V
    var ix = x1, iy = (y0 + y1) / 2; A.circle(ctx, ix, iy, 18, 'rgba(200,225,235,0.75)', 'rgba(15,25,32,0.9)', 2); A.text(ctx, 'A', ix, iy + 4, C.gold, '700 13px ui-monospace, monospace', 'center'); A.text(ctx, fmt(I, 3) + ' A', ix + 26, iy + 4, C.gold, '600 12px ui-monospace, monospace');
    var vx = (x0 + x1) / 2, vy = y1; A.circle(ctx, vx, vy, 18, 'rgba(200,235,220,0.55)', 'rgba(15,25,32,0.92)', 2); A.text(ctx, 'V', vx, vy + 4, C.mint, '700 13px ui-monospace, monospace', 'center'); A.text(ctx, fmt(U, 2) + ' V', vx + 26, vy + 4, C.mint, '600 12px ui-monospace, monospace');
    A.pill(ctx, (mode === 'series' ? (par ? '混联' : '串联') : mode === 'parallel' ? '并联' : '闭合电路') + ' · 外电阻 R外=' + fmt(Req, 2) + ' Ω', 12, 10, C.gold);
    A.text(ctx, '电流表串联测电流（内阻小）、电压表并联测电压（内阻大）；电流从电源正极流出经外电路回到负极', 16, h - 26, C.muted, '11px ui-sans-serif, system-ui, sans-serif');
    var maxCond = mode === 'simple' || mode === 'power' ? '；当 R=r 时输出功率最大 Pmax=E²/(4r)=' + fmt(Pmax, 2) + ' W，此时效率仅 50%；R 增大时效率 η=R/(R+r) 提高' : '';
    return { phen: mode === 'series' ? '串联电路中电流处处相等，各电阻两端电压与阻值成正比，总电阻等于各分电阻之和' : mode === 'parallel' ? '并联电路中各支路电压相等，总电流等于各支路电流之和，总电阻小于任一支路电阻' : '闭合电路中，电源内部电阻分压使路端电压随电流增大而减小：U=E−Ir；外电阻 R 越大，I 越小、U 越大、效率越高', num: 'E=' + fmt(E, 1) + ' V，r=' + fmt(r, 2) + ' Ω，R₁=' + fmt(R1, 1) + ' Ω' + (mode !== 'simple' && mode !== 'power' ? '，R₂=' + fmt(R2, 1) + ' Ω' : '') + '；R外=' + fmt(Req, 2) + ' Ω，I=E/(R外+r)=' + fmt(I, 3) + ' A，U外=IR外=' + fmt(U, 2) + ' V，P外=' + fmt(Pr, 2) + ' W，P总=EI=' + fmt(PE, 2) + ' W，效率 η=U/E=' + fmt(eta, 1) + '%' + maxCond };
  }

  function drawElectrochem(ctx, env, task, s, t) {
    var w = env.w, h = env.h, kind = task.kind || 'galvanic', I = s.I != null ? s.I : 1.2, tm = s.t != null ? s.t : 10, Q = I * tm * 60, ne = Q / 96485;
    var ox = w * 0.12, oy = h * 0.18, ow = w * 0.28, oh = h * 0.48, rx = w * 0.6, rw = w * 0.28;
    // 左/右容器
    ctx.save(); ctx.fillStyle = 'rgba(79,220,247,0.08)'; A.rc(ctx, ox, oy, ow, oh, 8); ctx.fill(); ctx.strokeStyle = 'rgba(200,225,235,0.6)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    if (kind === 'galvanic' && task.twobeaker !== false) { ctx.save(); ctx.fillStyle = 'rgba(232,121,249,0.07)'; A.rc(ctx, rx, oy, rw, oh, 8); ctx.fill(); ctx.strokeStyle = 'rgba(200,225,235,0.6)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
    var ax = ox + ow * 0.36, cx2 = ox + ow * 0.64, bx2 = rx + rw * 0.5, acx = kind === 'galvanic' && task.twobeaker !== false ? cx2 : ox + ow * 0.64;
    var cathX = kind === 'galvanic' && task.twobeaker !== false ? rx + rw * 0.42 : ox + ow * 0.64, anX = kind === 'galvanic' && task.twobeaker !== false ? ox + ow * 0.36 : rx + rw * 0.5;
    if (!(kind === 'galvanic' && task.twobeaker !== false)) { anX = ox + ow * 0.36; cathX = ox + ow * 0.66; }
    A.line(ctx, anX, oy - 20, anX, oy + oh - 14, C.gold, 7); A.line(ctx, cathX, oy - 20, cathX, oy + oh - 14, C.cyan, 7);
    A.text(ctx, task.anode || '阳极/负极', anX, oy + oh + 20, C.gold, '700 11px ui-sans-serif, system-ui, sans-serif', 'center'); A.text(ctx, task.cathode || '阴极/正极', cathX, oy + oh + 20, C.cyan, '700 11px ui-sans-serif, system-ui, sans-serif', 'center');
    // 溶液标签
    A.text(ctx, task.anodeSol || task.electrolyte || '', ox + ow * 0.36, oy + oh * 0.72, C.muted, '10px ui-monospace, monospace', 'center'); if (kind === 'galvanic' && task.twobeaker !== false) A.text(ctx, task.cathodeSol || task.electrolyte || '', rx + rw * 0.5, oy + oh * 0.72, C.muted, '10px ui-monospace, monospace', 'center');
    // 外电路导线 + 电子
    var wy = oy - 42;
    A.line(ctx, anX, oy - 20, anX, wy, 'rgba(200,225,235,0.75)', 2.2); A.line(ctx, anX, wy, cathX, wy, 'rgba(200,225,235,0.75)', 2.2); A.line(ctx, cathX, wy, cathX, oy - 20, 'rgba(200,225,235,0.75)', 2.2);
    // 电源/负载
    var midX = (anX + cathX) / 2;
    if (kind === 'electrolysis') { A.line(ctx, midX - 22, wy - 14, midX - 22, wy + 14, C.gold, 2.6); A.line(ctx, midX - 10, wy - 8, midX - 10, wy + 8, C.muted, 2.4); A.line(ctx, midX + 10, wy - 14, midX + 10, wy + 14, C.gold, 2.6); A.line(ctx, midX + 22, wy - 8, midX + 22, wy + 8, C.muted, 2.4); A.text(ctx, '直流电源', midX, wy - 26, C.gold, '600 11px ui-sans-serif, system-ui, sans-serif', 'center'); }
    else { A.circle(ctx, midX, wy, 20, 'rgba(200,225,235,0.75)', 'rgba(15,25,32,0.92)', 2); A.text(ctx, 'G', midX, wy + 4, C.gold, '700 13px ui-monospace, monospace', 'center'); A.text(ctx, '电流计/负载', midX, wy - 28, C.muted, '10px ui-sans-serif, system-ui, sans-serif', 'center'); }
    // 电子动画（外电路：从阳极到阴极）
    for (var e = 0; e < 7; e++) { var p = ((t * 0.18 + e / 7) % 1); var ex = anX + (cathX - anX) * p; A.circle(ctx, ex, wy, 3.2, null, C.gold, 1.2); }
    A.text(ctx, 'e⁻ →', ((anX + cathX) / 2) + 44, wy - 8, C.gold, '600 11px ui-monospace, monospace');
    // 内电路离子迁移箭头：阳离子→阴极、阴离子→阳极
    var iy2 = oy + oh * 0.42; A.arrow(ctx, ox + ow * 0.32, iy2, cathX - 12, iy2, C.coral, 2); A.text(ctx, '阳离子→阴极', (ox + ow * 0.28 + cathX) / 2, iy2 - 8, C.coral, '10px ui-sans-serif, system-ui, sans-serif', 'center');
    A.arrow(ctx, ox + ow * 0.7, iy2 + 22, anX + 12, iy2 + 22, C.cyan, 2); A.text(ctx, '阴离子→阳极', (ox + ow * 0.7 + anX) / 2, iy2 + 38, C.cyan, '10px ui-sans-serif, system-ui, sans-serif', 'center');
    // 反应文字
    var tx = 16, ty = h - 82;
    A.text(ctx, '阳极/负极：' + (task.anodeRxn || '—'), tx, ty, C.gold, '600 12px ui-sans-serif, system-ui, sans-serif'); A.text(ctx, '阴极/正极：' + (task.cathodeRxn || '—'), tx, ty + 21, C.cyan, '600 12px ui-sans-serif, system-ui, sans-serif');
    A.text(ctx, '总反应：' + (task.overall || '—'), tx, ty + 42, C.mint, '600 12px ui-sans-serif, system-ui, sans-serif');
    A.pill(ctx, (kind === 'electrolysis' ? '电解池' : kind === 'fuel' ? '燃料电池' : kind === 'corrosion' ? '电化学腐蚀' : '原电池') + ' · ' + (task.tag || ''), 12, 10, C.gold);
    return { phen: task.phenomenon || (kind === 'electrolysis' ? '电解池中电能转化为化学能：阳极发生氧化反应（失电子），阴极发生还原反应（得电子）；电子从阳极经外电源流向阴极' : '原电池中化学能转化为电能：负极（阳极）失电子发生氧化反应，正极（阴极）得电子发生还原反应；电子经外电路由负极流向正极，溶液中阳离子移向正极、阴离子移向负极'), num: '电流 I=' + fmt(I, 2) + ' A，通电时间 t=' + fmt(tm, 0) + ' min；通过电量 Q=It=' + fmt(Q, 1) + ' C，转移电子 n(e⁻)=Q/F=' + fmt(ne, 4) + ' mol（F=96485 C/mol）；' + (task.quant || '') };
  }

  function drawResist(ctx, env, task, s, t) {
    var w = env.w, h = env.h, rho = s.rho != null ? s.rho : 0.05, L = s.L != null ? s.L : 5, S = s.S != null ? s.S : 1, T = s.T != null ? s.T : 20, R20 = rho * L / S, RT = R20 * (1 + 0.004 * (T - 20));
    var cx = w / 2, cy = h * 0.4, wl = Math.min(w * 0.6, 420), wh = clamp(S * 16, 18, 64);
    ctx.save(); ctx.fillStyle = 'rgba(255,166,90,0.35)'; A.rc(ctx, cx - wl / 2, cy - wh / 2, wl, wh, 6); ctx.fill(); ctx.strokeStyle = 'rgba(255,200,140,0.85)'; ctx.lineWidth = 2.2; ctx.stroke(); ctx.restore();
    for (var i = 0; i < 12; i++) { var ex = cx - wl / 2 + 30 + ((t * 50 + i * 37) % (wl - 50)); A.circle(ctx, ex, cy + Math.sin(i * 2 + t * 2) * wh * 0.18, 4, null, C.gold, 1.3); }
    A.text(ctx, '导线（长度 L=' + fmt(L, 1) + ' m，横截面积 S=' + fmt(S, 2) + ' mm²）', cx, cy + wh / 2 + 28, C.muted, '11px ui-sans-serif, system-ui, sans-serif', 'center');
    A.text(ctx, 'ρ₀=' + fmt(rho, 3) + ' Ω·mm²/m，温度 T=' + fmt(T, 0) + ' °C', cx, cy + wh / 2 + 50, C.gold, '600 12px ui-monospace, monospace', 'center');
    A.pill(ctx, '电阻定律：R = ρL/S', 12, 10, C.gold);
    return { phen: '同种材料导线电阻与长度成正比、与横截面积成反比；温度升高时金属电阻率增大，电阻变大（电阻温度计原理）；电阻是导体本身性质，与两端电压和电流无关', num: 'ρ₀=' + fmt(rho, 3) + ' Ω·mm²/m，L=' + fmt(L, 1) + ' m，S=' + fmt(S, 2) + ' mm² → R₂₀=ρL/S=' + fmt(R20, 3) + ' Ω；T=' + fmt(T, 0) + ' °C 时 R≈' + fmt(RT, 3) + ' Ω（α≈0.004/°C）；电阻率由材料与温度决定；超导现象：温度降到临界温度以下电阻突然变为 0；电动机线圈电阻只能用 R=ρL/S 或伏安法测，不能用 R=U/I 计算正常工作的非纯电阻' };
  }

  A.register('circuit.dc', { draw: drawDc });
  A.register('circuit.electrochem', { draw: drawElectrochem });
  A.register('circuit.resist', { draw: drawResist });
})();
