/* 格物视界 · 全章交互课时配置（按章节 ID 索引；每个章节一个七环课时） */
window.ATLAS = window.ATLAS || {};
Object.assign(window.ATLAS, {
  '数-01-01': {
    id: 'MATH-XB1-SET-01', cid: '数-01-01', subject: '数学', subjectKey: 'math', bookLabel: '必修第一册',
    short: '集合与常用逻辑用语',
    title: '集合与常用逻辑用语：范围一画，条件就清楚？',
    eyebrow: 'SETS & LOGIC · 集合与常用逻辑用语',
    lead: '把集合画成 Venn 图、把条件放进同一张图，交并补与充分必要条件就不再是绕口令。拖动元素个数或切换关系预设，看区域和推理如何同步变化。',
    goals: ['用 Venn 图求交集、并集与补集，理解容量公式', '用集合包含关系判断充分条件与必要条件', '写出全称/存在命题的否定并会找反例'],
    boundary: 'Venn 图用于集合关系与计数关系演示；元素具体取值不影响交并补区域，含重复元素时集合按互异性去重。',
    link: 'p⇒q 当且仅当 P⊆Q；全称命题的否定是存在命题，反之亦然。',
    dispute: '看到“p⇒q”为真，不能立刻说 p 是 q 的充要条件，还要反过来检查 q⇒p 是否成立。',
    summary: '集合看区域，条件看包含；否定量词时“全称变存在、结论取反”。',
    tasks: [
      {
        name: '交并补的 Venn 图', leaves: [0], engine: 'geom.set', mode: 'venn', title: 'Venn 图：A∩B、A∪B、∁U A',
        sliders: [['cA', '集合 A 元素个数', 1, 6, 1, 5], ['cB', '集合 B 元素个数', 1, 6, 1, 4], ['both', 'A∩B 元素个数', 0, 4, 1, 2]],
        presets: [['高亮 A∩B', { op: 0 }, '红色与蓝色圆重叠的区域同时属于 A 和 B，元素个数为 |A∩B|。'], ['高亮 A∪B', { op: 1 }, '两个圆覆盖的全部区域都属于 A 或 B，重复部分只算一次。'], ['高亮 ∁U A', { op: 2 }, '补集是全集 U 中不属于 A 的全部元素。'], ['高亮 A 中不含 B', { op: 3 }, 'A∩(∁U B) 表示属于 A 但不属于 B 的区域。'], ['高亮 ∁U(A∪B)', { op: 4 }, '两个圆之外的区域表示既不属于 A 也不属于 B。']],
        tip: '拖动「both」观察重叠区域与总计数：|A∪B| = |A| + |B| − |A∩B|。',
        formula: '|A∪B| = |A| + |B| − |A∩B|，|∁U A| = |U| − |A|',
        verbal: '交并补先看元素落在哪些区域，计数时交集只算一次。',
        legend: '<span class="legend-pill"><i class="legend-dot" style="background:#4fdcf7"></i>集合 A</span><span class="legend-pill"><i class="legend-dot" style="background:#e879f9"></i>集合 B</span><span class="legend-pill"><i class="legend-dot" style="background:#ffd166"></i>高亮区域</span>'
      },
      {
        name: '充分必要条件判定', leaves: [1], engine: 'geom.set', mode: 'condition', title: '充分必要条件：P 与 Q 的包含关系',
        init: { rel: 0 },
        presets: [['P ⊂ Q：p 是 q 的充分不必要条件', { rel: 0 }, 'P 中任一元素都在 Q 中：p 成立一定能推出 q 成立；但 Q 中有 P 之外的元素，所以 q 推不出 p。'], ['Q ⊂ P：p 是 q 的必要不充分条件', { rel: 1 }, 'q 成立能推出 p（p 是 q 成立的必要条件）；但 p 成立未必 q 成立。'], ['P、Q 相交：既不充分也不必要', { rel: 2 }, '既有 P 中不属于 Q 的元素，也有 Q 中不属于 P 的元素，两个方向都推不出。'], ['P、Q 相离：既不充分也不必要', { rel: 3 }, '两个条件互不包含，p⇒q 与 q⇒p 都不成立。']],
        tip: '点击预设切换 P 与 Q 的相对位置，牢记“小推大”：小集合能推出大集合。',
        formula: 'p⇒q ⇔ P⊆Q；p 是 q 的充分条件，q 是 p 的必要条件',
        verbal: '充分看“推出”，必要看“被推出”；用集合包含判断最不容易错。',
        legend: '<span class="legend-pill"><i class="legend-dot" style="background:#4fdcf7"></i>条件 p 对应的集合 P</span><span class="legend-pill"><i class="legend-dot" style="background:#e879f9"></i>条件 q 对应的集合 Q</span>'
      },
      {
        name: '量词命题与反例', leaves: [2], engine: 'geom.set', mode: 'quantifier', title: '全称量词与存在量词：逐点检验',
        init: { claim: 0, kind: 0, xmin: -2, xmax: 2 },
        presets: [['∀x∈[−2,2]，x²≥1', { claim: 0, kind: 0 }, 'x=0 时 x²=0<1，找到反例，所以全称命题为假；其否定“∃x，x²<1”为真。'], ['∃x∈[−2,2]，x²≥1', { claim: 1, kind: 0 }, 'x=2 时 x²=4≥1，找到一个实例，存在命题为真。'], ['∀x∈[−2,2]，x²≥0', { claim: 0, kind: 1 }, '所有实数的平方都非负，全部采样点成立，全称命题为真。'], ['∃x∈[−2,2]，x²<0', { claim: 1, kind: 2 }, '实数平方不可能为负，没有实例，存在命题为假。']],
        tip: '切换四个命题：全称命题假只需一个反例，存在命题真只需一个实例。',
        formula: '¬(∀x P(x)) ⇔ ∃x ¬P(x)；¬(∃x P(x)) ⇔ ∀x ¬P(x)',
        verbal: '全称命题找反例即可推翻；存在命题找实例即可证实。',
        pred: function (x, s) { return s.kind === 2 ? x * x < 0 : s.kind === 1 ? x * x >= 0 : x * x >= 1; },
        legend: '<span class="legend-pill"><i class="legend-dot" style="background:#7ef0b2"></i>P(x) 成立</span><span class="legend-pill"><i class="legend-dot" style="background:#ff7a5c"></i>P(x) 不成立</span>'
      }
    ],
    predict: {
      q: '已知 A={1,2,3}，B={3,4}，则 |A∩B| 与 |A∪B| 分别是：',
      opts: [['1 和 4', true, 'A∩B={3}，A∪B={1,2,3,4}。'], ['2 和 4', false, 'A∩B 只有公共元素 3，不是 2 个。'], ['1 和 5', false, '并集要去掉重复的 3，共 4 个元素而不是 5 个。']],
      result: 'A∩B={3}（1 个），A∪B={1,2,3,4}（4 个）。'
    },
    quiz: {
      q: '设 p：x>2，q：x>1。则 p 是 q 的什么条件？',
      opts: [['充分不必要条件', true, 'x>2 一定能推出 x>1；但 x=1.5 满足 q 不满足 p，所以充分不必要。'], ['必要不充分条件', false, '方向反了：p 推得出 q，q 推不出 p。'], ['既不充分也不必要条件', false, 'x>2 时一定有 x>1，p⇒q 成立，因此至少有充分性。']]
    }
  },

  '数-01-02': {
    id: 'MATH-XB1-QUAD-01', cid: '数-01-02', subject: '数学', subjectKey: 'math', bookLabel: '必修第一册',
    short: '一元二次函数、方程和不等式',
    title: '三个二次：图像一开口，方程不等式都连上了？',
    eyebrow: 'QUADRATICS · 一元二次函数、方程和不等式',
    lead: '二次函数图像与 x 轴的位置关系，同时决定方程有没有根、不等式解集在哪里。让判别式、开口方向和区间扫描同屏联动，再用半圆看懂基本不等式。',
    goals: ['由 a、b、c 读出开口、顶点与判别式', '在函数图像、方程根与不等式解集之间互译', '用半圆模型理解 √(ab) ≤ (a+b)/2'],
    boundary: '仅讨论实系数一元二次函数；a=0 时不是二次函数，判别式失效，需单独按一次方程讨论。',
    link: 'Δ>0 ⇔ 两个不等实根 ⇔ 图像与 x 轴两次相交；Δ=0 相切；Δ<0 无实根。',
    dispute: 'Δ<0 只说明没有实根，不代表函数值恒正；还要看开口方向，才可判断恒正或恒负。',
    summary: '开口看 a、位置看 Δ、顶点看 −b/2a；不等式解集就是图像在 x 轴上/下方的范围。',
    tasks: [
      {
        name: '开口、顶点与判别式', leaves: [0, 1], engine: 'plot.curve', title: '二次函数 f(x)=ax²+bx+c 与 Δ',
        sliders: [['a', '二次项系数 a', -2, 2, 0.1, 1], ['b', '一次项系数 b', -4, 4, 0.5, 0], ['c', '常数项 c', -4, 4, 0.5, -2]],
        xmin: -5, xmax: 5, ymin: -6, ymax: 6, roots: true,
        presets: [['开口向上 · 两交点', { a: 1, b: 0, c: -2 }, 'a>0 开口向上，Δ=8>0，图像与 x 轴有两个交点，对应方程有两个不等实根。'], ['开口向下 · 两交点', { a: -1, b: 0, c: 2 }, 'a<0 开口向下，Δ>0 仍有两个交点；不等式 >0 的解集变成两根之间。'], ['Δ=0 · 相切', { a: 1, b: -2, c: 1 }, '顶点落在 x 轴上，图像与 x 轴相切，方程有两个相等实根。'], ['Δ<0 · 无实根', { a: 1, b: 0, c: 2 }, '图像悬在 x 轴上方，无实根；此时 a>0 保证 ax²+bx+c>0 恒成立。'], ['a=0 的反例', { a: 0, b: 1, c: -2 }, 'a=0 退化为一次函数，判别式 Δ=b²−4ac 不再决定交点个数。']],
        f: function (x, s) { return s.a * x * x + s.b * x + s.c; },
        read: function (s, base) {
          var D = s.b * s.b - 4 * s.a * s.c, vx = Math.abs(s.a) < 1e-9 ? NaN : -s.b / (2 * s.a), vy = Math.abs(s.a) < 1e-9 ? NaN : s.c - s.b * s.b / (4 * s.a);
          if (Math.abs(s.a) < 1e-9) return { phen: 'a=0：图像退化为直线 y=' + s.b + 'x+' + s.c + '，不再有对称轴和顶点公式', num: 'Δ=' + fmt(D, 2) + '，但只表示 b²−4ac 的数值；此时应直接解一次方程', formula: 'a=0 ⇒ 一次函数（不是二次函数）', verbal: '先确认 a≠0，才能使用判别式与顶点公式。' };
          return { phen: 'a=' + fmt(s.a, 1) + (s.a > 0 ? ' > 0 开口向上' : ' < 0 开口向下') + '；Δ=' + fmt(D, 2) + (D > 1e-6 ? ' > 0，两个交点' : Math.abs(D) <= 1e-6 ? ' = 0，与 x 轴相切' : ' < 0，没有交点') + '；' + base.num, num: 'a=' + fmt(s.a, 2) + '，b=' + fmt(s.b, 2) + '，c=' + fmt(s.c, 2) + '；Δ=' + fmt(D, 3) + '；顶点(' + fmt(vx, 2) + ', ' + fmt(vy, 2) + ')；对称轴 x=' + fmt(vx, 2) };
        },
        formula: 'Δ = b² − 4ac；顶点 (−b/2a, (4ac−b²)/4a)',
        verbal: 'a 决定开口方向，Δ 决定与 x 轴交点个数，顶点决定最值。',
        legend: '<span class="legend-pill"><i class="legend-line" style="background:#4fdcf7"></i>函数图像</span><span class="legend-pill"><i class="legend-dot" style="background:#ffd166"></i>零点（方程实根）</span>'
      },
      {
        name: '不等式的数轴解集', leaves: [2], engine: 'geom.set', mode: 'numberline', title: '区间扫描：f(x)≥0 与 f(x)≤0 的解集',
        sliders: [['a', 'a（二次项）', -2, 2, 0.1, 1], ['b', 'b（一次项）', -4, 4, 0.5, 0], ['c', 'c（常数项）', -4, 4, 0.5, -2], ['probe', '探针 x₀', -4, 4, 0.1, 0.5]],
        init: { sense: -1 }, xmin: -4, xmax: 4,
        presets: [['解 f(x) ≤ 0', { sense: -1, a: 1, b: 0, c: -2 }, '开口向上且 Δ>0 时，f(x)≤0 的解集是两根之间的闭区间。'], ['解 f(x) ≥ 0', { sense: 1, a: 1, b: 0, c: -2 }, 'f(x)≥0 取两根之外：x≤−√2 或 x≥√2。'], ['Δ<0 时的 ≤0', { sense: -1, a: 1, b: 0, c: 2 }, '图像全在 x 轴上方，f(x)≤0 无解，解集为空集。'], ['开口向下 · ≥0', { sense: 1, a: -1, b: 0, c: 2 }, '开口向下时 f(x)≥0 变成两根之间，与开口向上正好相反。']],
        tip: '上方蓝线是 y=f(x)，下方数轴金色线段是满足不等式的 x 范围；拖动探针查看具体函数值。',
        f: function (x, s) { return s.a * x * x + s.b * x + s.c; },
        formula: 'ax²+bx+c>0（a>0，Δ>0）⇔ x<x₁ 或 x>x₂',
        verbal: '大于取两边、小于取中间，前提是开口向上且 Δ>0；否则先画图再写解集。',
        legend: '<span class="legend-pill"><i class="legend-dot" style="background:#ffd166"></i>解集区间</span><span class="legend-pill"><i class="legend-line" style="background:#4fdcf7"></i>y=f(x)</span>'
      },
      {
        name: '基本不等式的半圆模型', leaves: [3], engine: 'geom.amgm', title: '半圆中的算术平均与几何平均',
        sliders: [['a', '线段 a', 1, 8, 0.2, 3], ['b', '线段 b', 1, 8, 0.2, 5]],
        presets: [['a≠b：√(ab)<R', { a: 3, b: 5 }, '高 CD=√(ab) 严格小于半径 R=(a+b)/2，基本不等式取严格小于。'], ['a=b：取等号', { a: 4, b: 4 }, '当且仅当 a=b 时，几何平均数与算术平均数相等，高与半径重合。'], ['极端悬殊', { a: 0.8, b: 8 }, 'b 远大于 a 时，√(ab) 远小于 (a+b)/2，说明“和定积最大、积定和最小”的取等条件很关键。']],
        tip: '半圆直径被分成 a 和 b 两段，C 在分点处垂直于直径；比较 CD 与半径 R。',
        formula: '√(ab) ≤ (a+b)/2，当且仅当 a=b 时取等号',
        verbal: '几何平均数不超过算术平均数，半圆中“高 ≤ 半径”就是它的几何证据。'
      }
    ],
    predict: {
      q: 'a>0 时，一元二次方程 ax²+bx+c=0 的 Δ=b²−4ac<0，对应二次函数图像与 x 轴：',
      opts: [['没有交点', true, 'Δ<0 ⇔ 方程无实根 ⇔ 图像与 x 轴不相交；再结合 a>0 可知图像全在 x 轴上方。'], ['有两个交点', false, '有两个交点需要 Δ>0；Δ<0 时没有实根。'], ['恰好一个交点', false, '恰好一个交点是 Δ=0 的情形，此时有两个相等实根。']],
      result: 'Δ<0 且 a>0：图像悬在 x 轴上方，没有交点，ax²+bx+c>0 对一切实数成立。'
    },
    quiz: {
      q: '不等式 x²−x−2≤0 的解集是：',
      opts: [['[−1, 2]', true, '因式分解 (x−2)(x+1)≤0，开口向上，小于取中间，得 [−1,2]。'], ['(−∞,−1]∪[2,+∞)', false, '这是大于等于 0 的解集（取两边）；小于等于 0 应取两根之间。'], ['(−1, 2)', false, '原不等式含等号，端点 −1 和 2 也满足，应为闭区间。']]
    }
  },

  '数-01-03': {
    id: 'MATH-XB1-FUNC-01', cid: '数-01-03', subject: '数学', subjectKey: 'math', bookLabel: '必修第一册',
    short: '函数的概念与性质',
    title: '函数的概念与性质：图像为什么能“说话”？',
    eyebrow: 'FUNCTIONS · 概念与性质',
    lead: '定义域是函数的第一道边界，单调性看区间，奇偶性看对称，变换看参数。四条线索都落在同一张图上，拖动参数检验你的判断。',
    goals: ['由解析式求定义域并理解对应关系', '在图像上标出单调区间与最值', '用 f(−x) 判断奇偶性并解释图像变换'],
    boundary: '本课图像采样只展示解析式在实数范围内的可见部分；定义域为空或分段函数需回到解析式单独讨论。',
    link: '单调性看导数/图像升降；奇偶性看关于 y 轴或原点对称；变换遵循“左加右减、上加下减”。',
    dispute: '偶函数图像关于 y 轴对称，但关于 y 轴对称的函数不一定连续；单调区间不能用“∪”连接。',
    summary: '先看定义域，再判奇偶，后用图像读单调与最值；变换时对 x 直接作用。',
    tasks: [
      {
        name: '定义域与对应关系', leaves: [0], engine: 'plot.curve', title: '定义域：y=√(a−x²) 的可见范围',
        sliders: [['a', '被开方参数 a', 0.5, 9, 0.5, 4]],
        xmin: -4, xmax: 4, ymin: -0.6, ymax: 3.4, forceZero: true,
        presets: [['a=4：定义域 [−2,2]', { a: 4 }, '根号内 a−x²≥0，所以 −√a≤x≤√a；a=4 时定义域为 [−2,2]。'], ['a=9：定义域 [−3,3]', { a: 9 }, 'a 增大，定义域向两侧扩展为 [−3,3]，值域仍为 [0,√a]。'], ['a=1：收缩', { a: 1 }, '定义域缩为 [−1,1]，图像更窄。'], ['a 接近 0', { a: 0.5 }, '定义域为 [−√0.5, √0.5]，注意 a 不能为负，否则定义域为空。']],
        f: function (x, s) { return Math.sqrt(Math.max(0, s.a - x * x)); },
        read: function (s, base) { var r = Math.sqrt(s.a); return { phen: '只有蓝线存在的 x 范围才在定义域内；图像是上半个椭圆弧', num: '定义域 [−' + fmt(r, 3) + ', ' + fmt(r, 3) + ']，值域 [0, ' + fmt(r, 3) + ']；f(0)=' + fmt(r, 3) + '；' + base.num }; },
        formula: 'a − x² ≥ 0 ⇔ −√a ≤ x ≤ √a',
        verbal: '定义域先让解析式有意义：偶次根号下非负。',
        legend: '<span class="legend-pill"><i class="legend-line" style="background:#4fdcf7"></i>y=√(a−x²)</span>'
      },
      {
        name: '单调性与最值', leaves: [1], engine: 'plot.curve', title: '二次函数：升降区间与顶点最值',
        sliders: [['a', '开口大小 a', 0.2, 2, 0.1, 0.8], ['h', '对称轴 x=h', -3, 3, 0.2, -1], ['k', '顶点纵坐标 k', -2, 3, 0.2, 2], ['x0', '动点横坐标 x₀', -4, 4, 0.1, 1]],
        xmin: -4, xmax: 4, ymin: -4, ymax: 5, derivsign: true, tangent: true,
        presets: [['开口向下 · 有最大值', { a: 0.8, h: -1, k: 2 }, 'a>0 时开口向上？注意本预设 a>0 开口向上，顶点是最小值；把 a 调成负数观察最大值。'], ['a<0：最大值', { a: -0.8, h: 1, k: 2 }, 'a<0 开口向下，顶点 (1,2) 是最高点；x≤1 递增、x≥1 递减。'], ['单调区间分界', { a: 0.6, h: 0, k: -1, x0: 1.5 }, '对称轴 x=h 把定义域分成两段单调区间；x=h 处导数为 0。']],
        tip: '横轴上的绿/红条表示导数正负（增/减）；拖动动点 x₀ 看切线斜率如何在顶点两侧变号。',
        f: function (x, s) { return s.a * Math.pow(x - s.h, 2) + s.k; },
        read: function (s, base) { var up = s.a > 0, ext = up ? '最小值' : '最大值'; return { phen: 'a=' + fmt(s.a, 2) + (up ? ' >0 开口向上，顶点 (' + fmt(s.h, 2) + ',' + fmt(s.k, 2) + ') 是最小值点' : ' <0 开口向下，顶点 (' + fmt(s.h, 2) + ',' + fmt(s.k, 2) + ') 是最大值点') + '；' + base.num, num: '对称轴 x=' + fmt(s.h, 2) + '，' + ext + '=' + fmt(s.k, 2) + (up ? '，增区间 [' + fmt(s.h, 2) + ',+∞)' : '，增区间 (−∞,' + fmt(s.h, 2) + ']') + '；f(x₀)=' + fmt(s.a * Math.pow(s.x0 - s.h, 2) + s.k, 3), formula: 'f(x)=a(x−h)²+k；a>0 时在 (−∞,h] 减、[h,+∞) 增' }; },
        formula: 'f(x)=a(x−h)²+k；对称轴 x=h',
        verbal: '开口方向决定顶点是最大值还是最小值，区间单调性以对称轴为分界。',
        legend: '<span class="legend-pill"><i class="legend-line" style="background:#4fdcf7"></i>f(x)</span><span class="legend-pill"><i class="legend-dot" style="background:#ffd166"></i>切线/动点</span><span class="legend-pill">绿条 f′&gt;0 · 红条 f′&lt;0</span>'
      },
      {
        name: '奇偶性与对称', leaves: [2], engine: 'plot.curve', title: '偶函数与奇函数：镜像点成对出现',
        sliders: [['p', '三次项系数 p', -2, 2, 0.1, 1], ['q', '一次项系数 q', -3, 3, 0.2, -1], ['xp', '取样点 x₀', -3, 3, 0.2, 1.5]],
        xmin: -3.5, xmax: 3.5, ymin: -6, ymax: 6, init: { parity: 1 },
        presets: [['奇函数 f(x)=x³−x', { parity: 1, p: 1, q: -1 }, 'f(−x)=−x³+x=−f(x)，图像关于原点中心对称：点 (x₀,y₀) 的对称点 (−x₀,−y₀) 也在图像上。'], ['奇函数 f(x)=x³+x', { parity: 1, p: 1, q: 1 }, '各项都是奇次幂，f(−x)=−f(x)，仍是奇函数。'], ['偶函数 f(x)=x²+1', { parity: 0, p: 1, q: 1 }, '偶函数只含偶次幂与常数：f(−x)=f(x)，关于 y 轴左右对称。'], ['非奇非偶', { parity: 2, p: 1, q: 1 }, '图像既不关于 y 轴对称也不关于原点对称，f(−x) 与 ±f(x) 都不恒等。']],
        tip: '预设切换奇/偶/非奇非偶；金色点是 P 与其对称点 P′，拖动 x₀ 观察两点纵坐标关系。',
        f: function (x, s) { return s.parity === 0 ? s.p * x * x + s.q : s.parity === 1 ? s.p * x * x * x + s.q * x : s.p * x * x + s.q * x; },
        dots: function (s) { var y = s.parity === 0 ? s.p * s.xp * s.xp + s.q : s.parity === 1 ? s.p * Math.pow(s.xp, 3) + s.q * s.xp : s.p * s.xp * s.xp + s.q * s.xp; var sym = s.parity === 0 ? [s.xp, -y] : s.parity === 1 ? [-s.xp, -y] : [-s.xp, y]; return [[s.xp, y, '#ffd166', 'P'], sym.concat([s.parity === 2 ? '#ff7a5c' : '#4fdcf7', s.parity === 0 ? "P' 关于y轴" : s.parity === 1 ? "P' 关于原点" : "P' 不对称"])]; },
        read: function (s, base) { var y = s.parity === 0 ? s.p * s.xp * s.xp + s.q : s.parity === 1 ? s.p * Math.pow(s.xp, 3) + s.q * s.xp : s.p * s.xp * s.xp + s.q * s.xp; return { phen: s.parity === 0 ? '偶函数图像关于 y 轴对称：P(x₀,y₀) 的对称点 P′(−x₀,y₀) 也在图像上' : s.parity === 1 ? '奇函数图像关于原点对称：P(x₀,y₀) 的对称点 P′(−x₀,−y₀) 也在图像上' : '非奇非偶：对称点不在图像上', num: 'x₀=' + fmt(s.xp, 2) + '，f(x₀)=' + fmt(y, 3) + '，f(−x₀)=' + fmt(s.parity === 2 ? (s.p * (-s.xp) * (-s.xp) + s.q * (-s.xp)) : (s.parity === 0 ? y : -y), 3) + (s.parity === 0 ? ' = f(x₀)' : s.parity === 1 ? ' = −f(x₀)' : ' 与 ±f(x₀) 都不等') }; },
        formula: '偶：f(−x)=f(x) 关于 y 轴对称；奇：f(−x)=−f(x) 关于原点对称',
        verbal: '判断奇偶先看定义域是否关于原点对称，再比较 f(−x) 与 f(x)。',
        legend: '<span class="legend-pill"><i class="legend-line" style="background:#4fdcf7"></i>f(x)</span><span class="legend-pill"><i class="legend-dot" style="background:#ffd166"></i>P 与对称点 P′</span>'
      },
      {
        name: '图像平移、伸缩与翻折', leaves: [3], engine: 'plot.curve', title: '从 y=x² 到 y=A(x−h)²+k 的参数分解',
        sliders: [['A', '伸缩/翻折系数 A', -2, 2, 0.1, 1], ['h', '水平平移 h（左加右减）', -3, 3, 0.2, 1], ['k', '竖直平移 k（上加下减）', -3, 3, 0.2, -1]],
        xmin: -4, xmax: 4, ymin: -5, ymax: 7, xy: 6,
        presets: [['y=x²（原像）', { A: 1, h: 0, k: 0 }, 'A=1、h=0、k=0 时就是母函数 y=x²。'], ['向右 1、向下 1', { A: 1, h: 1, k: -1 }, '把 x 换成 x−1 得向右平移 1；整体减 1 得向下平移 1。'], ['横向压缩 + 翻折', { A: -1, h: 1, k: 1 }, 'A<0 把图像关于 x 轴翻折，同时竖直方向伸缩。'], ['竖直拉伸', { A: 1.8, h: 0, k: 0 }, 'A>1 使开口变窄，图像在竖直方向拉伸。']],
        tip: '品红虚线是母函数 y=x²，青色是变换后的图像；先平移还是先伸缩要按解析式括号内外区分。',
        f: function (x, s) { return s.A * Math.pow(x - s.h, 2) + s.k; },
        g: function (x) { return x * x; }, gColor: '#e879f9', gDash: [6, 4],
        read: function (s, base) { return { phen: '品红虚线 y=x² 经过 A、h、k 三步变成青色抛物线：A 控制开口与翻折，h 控制左右，k 控制上下', num: 'A=' + fmt(s.A, 2) + '，h=' + fmt(s.h, 2) + '，k=' + fmt(s.k, 2) + '；顶点由 (0,0) 移到 (' + fmt(s.h, 2) + ', ' + fmt(s.k, 2) + ')' + (s.A < 0 ? '；A<0 开口向下（关于 x 轴翻折）' : '') + (Math.abs(s.A) > 1 ? '；|A|>1 纵向拉伸' : Math.abs(s.A) < 1 && s.A !== 0 ? '；|A|<1 纵向压缩' : '') }; },
        formula: 'y=A(x−h)²+k：左右平移看括号内，上下平移看常数项',
        verbal: '左加右减作用于 x 本身，上加下减作用于整体 y。',
        legend: '<span class="legend-pill"><i class="legend-line" style="background:#e879f9"></i>母函数 y=x²</span><span class="legend-pill"><i class="legend-line" style="background:#4fdcf7"></i>变换后图像</span>'
      }
    ],
    predict: {
      q: '函数 f(x)=x³ 的图像关于：',
      opts: [['原点中心对称', true, 'f(−x)=(−x)³=−x³=−f(x)，是奇函数，图像关于原点中心对称。'], ['y 轴对称', false, '关于 y 轴对称要求 f(−x)=f(x)，但 (−x)³=−x³≠x³，这是奇函数不是偶函数。'], ['x 轴对称', false, '函数图像不可能关于 x 轴对称（否则一个 x 对应两个 y，不满足函数定义）。']],
      result: 'f(x)=x³ 满足 f(−x)=−f(x)，是奇函数，图像关于原点中心对称。'
    },
    quiz: {
      q: '函数 f(x)=x²−2x 的单调递增区间是：',
      opts: [['[1, +∞)', true, 'f(x)=(x−1)²−1，开口向上，对称轴 x=1，所以在 [1,+∞) 递增。'], ['(−∞, 1]', false, '这是单调递减区间；对称轴右侧才是递增。'], ['[−1, +∞)', false, '配方得对称轴为 x=1 而不是 −1，注意 −b/2a=−(−2)/2=1。']]
    }
  },

  '数-01-04': {
    id: 'MATH-XB1-EXPLOG-01', cid: '数-01-04', subject: '数学', subjectKey: 'math', bookLabel: '必修第一册',
    short: '指数函数与对数函数',
    title: '指数与对数：增长、镜像与二分逼近',
    eyebrow: 'EXPONENTIAL & LOG · 指数函数与对数函数',
    lead: '指数函数描述越来越快的增长，对数函数是它关于 y=x 的镜像。换底数、看镜像、让区间二分收缩，把“爆炸增长”和“零点存在”变成看得见的过程。',
    goals: ['比较不同底数下指数函数的增长差异', '理解同底指对函数关于 y=x 对称', '用二分法逐步缩小零点所在区间'],
    boundary: '实数范围内指数函数底数要求 a>0 且 a≠1；对数函数定义域为 (0,+∞)。二分法只保证在连续且端点异号的区间内有效。',
    link: 'y=aˣ 与 y=logₐx 互为反函数；aᵇ=N ⇔ b=logₐN。',
    dispute: '底数 a 在 (0,1) 时指数函数单调递减，不能套用“底大图高”；对数函数的真数必须大于 0。',
    summary: '底数决定指数的增减，指对互为镜像；判零点先看端点异号再用二分缩区间。',
    tasks: [
      {
        name: '指数增长与底数', leaves: [0], engine: 'plot.curve', title: 'y = a·bˣ：底数 b 怎样改变增长速度',
        sliders: [['a', '初始值 a', 0.5, 3, 0.1, 1], ['b', '底数 b', 0.3, 3, 0.1, 2]],
        xmin: -3, xmax: 3, ymin: 0, ymax: 18,
        dots: function (s) { return [-1, 0, 1, 2, 3].map(function (x) { return [x, s.a * Math.pow(s.b, x), '#ffd166', '']; }); },
        presets: [['b=2：翻倍增长', { a: 1, b: 2 }, 'x 每增加 1，函数值乘 2，增长越来越快。'], ['b=0.5：衰减', { a: 1, b: 0.5 }, '底数在 (0,1) 内时函数单调递减，x 每增加 1 函数值减半。'], ['b=1：常函数', { a: 2, b: 1 }, 'b=1 时 y=a 不随 x 变化，不是严格指数增长。'], ['底数更大 b=3', { a: 0.8, b: 3 }, 'b 越大，x>0 一侧增长越陡；但图像都过点 (0,a)。']],
        tip: '拖动底数 b：所有指数函数图像都过 (0,a)；b>1 增、0<b<1 减。',
        f: function (x, s) { return s.a * Math.pow(s.b, x); },
        read: function (s, base) { return { phen: 'b=' + fmt(s.b, 1) + (s.b > 1 ? ' > 1，函数单调递增，且增长越来越快' : s.b < 1 ? ' 在 (0,1) 内，函数单调递减' : ' = 1，函数退化为常函数'), num: 'a=' + fmt(s.a, 2) + '，b=' + fmt(s.b, 2) + '；f(0)=' + fmt(s.a, 2) + '，f(1)=' + fmt(s.a * s.b, 3) + '，f(2)=' + fmt(s.a * s.b * s.b, 3) + '，f(3)=' + fmt(s.a * Math.pow(s.b, 3), 3) }; },
        formula: 'y=a·bˣ（a>0，b>0，b≠1）；b>1 递增，0<b<1 递减',
        verbal: '底数大于 1 时“越往后越陡”，在 0 到 1 之间时“越往后越平”。',
        legend: '<span class="legend-pill"><i class="legend-line" style="background:#4fdcf7"></i>y=a·bˣ</span><span class="legend-pill"><i class="legend-dot" style="background:#ffd166"></i>整数点取样</span>'
      },
      {
        name: '指数与对数的镜像', leaves: [1], engine: 'plot.curve', title: 'y=bˣ 与 y=log_b x 关于 y=x 对称',
        sliders: [['b', '底数 b', 1.2, 3, 0.1, 2]],
        xmin: -4, xmax: 6, ymin: -4, ymax: 6, inverse: true,
        presets: [['b=2：标准镜像', { b: 2 }, 'y=2ˣ 与 y=log₂x 互为反函数，图像关于 y=x 对称，都过 (0,1)/(1,0) 的对应点。'], ['b=1.5：较平缓', { b: 1.5 }, '底数更接近 1，两条曲线都更平缓。'], ['b=2.7：增长更陡', { b: 2.7 }, '底数越大，指数曲线在 x>0 越陡，对数曲线在 x>1 越平缓。']],
        tip: '绿色虚线是对称轴 y=x，品红虚线是反函数 y=log_b x 的镜像；两曲线关于 y=x 对称。',
        f: function (x, s) { return Math.pow(s.b, x); },
        g: function (x, s) { return Math.log(x) / Math.log(s.b); }, gColor: '#e879f9', gDash: [5, 4],
        read: function (s, base) { return { phen: '青色 y=' + fmt(s.b, 1) + 'ˣ 与品红虚线 y=log_' + fmt(s.b, 1) + 'x 关于绿色虚线 y=x 对称', num: 'b=' + fmt(s.b, 2) + '；指数点 (0,1) ↔ 对数点 (1,0)，(1,' + fmt(s.b, 2) + ') ↔ (' + fmt(s.b, 2) + ',1)；log_b(b)=1，log_b(1)=0' }; },
        formula: 'y=aˣ ⇔ x=logₐy；反函数图像关于 y=x 对称',
        verbal: '指数函数的输入输出对调，就得到同底对数函数。',
        legend: '<span class="legend-pill"><i class="legend-line" style="background:#4fdcf7"></i>y=bˣ</span><span class="legend-pill"><i class="legend-line" style="background:#e879f9"></i>y=log_b x</span><span class="legend-pill"><i class="legend-line dashed" style="background:#7ef0b2"></i>对称轴 y=x</span>'
      },
      {
        name: '对数运算的数值互验', leaves: [2], engine: 'plot.curve', title: 'y=log₂x：把乘法变成加法',
        sliders: [['b', '底数 b', 1.5, 3, 0.1, 2], ['xp', '取样点 x₀', 1.2, 9, 0.1, 4]],
        xmin: 0.1, xmax: 9, ymin: -3, ymax: 4,
        dots: function (s) { var b = s.b; return [[b, 1, '#ffd166', 'log_b b=1'], [b * b, 2, '#7ef0b2', 'log_b b²=2'], [s.xp, Math.log(s.xp) / Math.log(b), '#ff7a5c', 'P']]; },
        presets: [['b=2，x₀=4', { b: 2, xp: 4 }, 'log₂4=2；log₂(2×4)=log₂2+log₂4=1+2=3。'], ['b=2，x₀=8', { b: 2, xp: 8 }, 'log₂8=3：2³=8，所以对数是“求指数的运算”。'], ['b=3，x₀=9', { b: 3, xp: 9 }, 'log₃9=2；底数变化后同一整数点位置改变。'], ['b=2，x₀=1.2', { b: 2, xp: 1.2 }, 'x₀ 在 1 附近时对数值接近 0，且真数必须大于 0。']],
        tip: '拖动取样点：对数给出“底数要几次方才能得到真数”；乘积的 log 等于 log 之和。',
        f: function (x, s) { return Math.log(x) / Math.log(s.b); },
        read: function (s, base) { return { phen: '曲线只出现在 y 轴右侧（真数 x>0）；x=b 时值为 1，x=b² 时值为 2', num: 'b=' + fmt(s.b, 2) + '，log_b(' + fmt(s.xp, 2) + ')=' + fmt(Math.log(s.xp) / Math.log(s.b), 4) + '；log_b(b)=1，log_b(b²)=2；' + base.num }; },
        formula: 'logₐ(MN)=logₐM+logₐN；logₐ(M/N)=logₐM−logₐN；logₐMⁿ=n·logₐM',
        verbal: '对数把乘法降为加法、幂降为倍数，但真数必须为正。',
        legend: '<span class="legend-pill"><i class="legend-line" style="background:#4fdcf7"></i>y=log_b x</span><span class="legend-pill"><i class="legend-dot" style="background:#ffd166"></i>整指数点</span>'
      },
      {
        name: '零点存在与二分法', leaves: [3], engine: 'plot.curve', title: 'f(x)=x³−x−1：用二分法夹住零点',
        sliders: [['l', '区间左端 l', 0.8, 1.6, 0.05, 1.2], ['r', '区间右端 r', 0.8, 2, 0.05, 1.6]],
        xmin: 0.4, xmax: 2.2, ymin: -1.6, ymax: 2.6, vlines: function (s) { return [[s.l, 'l'], [s.r, 'r']]; },
        presets: [['[1.2, 1.6]', { l: 1.2, r: 1.6 }, 'f(1.2)<0，f(1.6)>0，端点异号且函数连续，零点在区间内。'], ['缩到 [1.3, 1.4]', { l: 1.3, r: 1.4 }, '区间长度 0.1，零点仍被夹在中间，继续二分会更快逼近。'], ['[1.32, 1.33]', { l: 1.32, r: 1.33 }, '二分三次左右区间长度已缩到 0.01，零点约为 1.3247。'], ['端点为负反例', { l: 0.8, r: 0.9 }, 'f(0.8) 与 f(0.9) 都为负，不满足异号条件，不能断定区间内有零点。']],
        tip: '拖动 l、r 观察两端函数值；只有 f(l)·f(r)<0 且函数连续时，才能断言区间内存在零点。',
        f: function (x) { return x * x * x - x - 1; },
        read: function (s) { var fl = Math.pow(s.l, 3) - s.l - 1, fr = Math.pow(s.r, 3) - s.r - 1, same = fl * fr > 0; return { phen: same ? '两端函数值同号（都' + (fl > 0 ? '为正' : '为负') + '），零点存在定理的条件不满足' : '两端函数值异号，且 f(x) 连续，区间内必有零点', num: 'f(' + fmt(s.l, 2) + ')=' + fmt(fl, 3) + '，f(' + fmt(s.r, 2) + ')=' + fmt(fr, 3) + '；区间长=' + fmt(Math.abs(s.r - s.l), 2) + '；实根约 1.3247（f≈0）' }; },
        formula: 'f(l)·f(r)<0 且 f 连续 ⇒ ∃c∈(l,r)，f(c)=0',
        verbal: '二分法每一步取中点，保留使端点异号的那一半区间。',
        legend: '<span class="legend-pill"><i class="legend-line" style="background:#4fdcf7"></i>f(x)=x³−x−1</span><span class="legend-pill"><i class="legend-line dashed" style="background:#e879f9"></i>当前区间端点</span>'
      }
    ],
    predict: {
      q: '函数 y=2ˣ 与 y=log₂x 的图像关于哪条直线对称？',
      opts: [['y=x', true, '它们互为反函数，图像关于直线 y=x 对称。'], ['y 轴', false, '关于 y 轴对称是偶函数特征；这里是指对互为反函数的对称。'], ['x 轴', false, '关于 x 轴对称会把函数变成 −f(x)，不是反函数关系。']],
      result: '同底指数函数与对数函数互为反函数，图像关于 y=x 对称。'
    },
    quiz: {
      q: '方程 2ˣ=8 的解与 log₂8 的值分别是：',
      opts: [['3 和 3', true, '2³=8 所以 x=3；log₂8 表示 2 的多少次方为 8，也等于 3。'], ['8 和 3', false, '把指数方程的解与幂混淆了：2³=8，解是 3 不是 8。'], ['3 和 8', false, 'x=3 正确，但 log₂8=3，不是 8。']]
    }
  },

  '数-01-05': {
    id: 'MATH-XB1-TRIG-01', cid: '数-01-05', subject: '数学', subjectKey: 'math', bookLabel: '必修第一册',
    short: '三角函数',
    title: '三角函数：圆一转，波就来了？',
    eyebrow: 'TRIGONOMETRY · 单位圆与解三角形',
    lead: '把旋转角放到单位圆上，正弦线、余弦线就是点的坐标；再让圆的运动在右侧展开成 y=A sin(ωx+φ) 的图像。最后把正弦定理、余弦定理放进同一個可拖动三角形里验证。',
    goals: ['在单位圆中理解弧度、正弦与余弦', '读出 A、ω、φ 对正弦曲线的影响', '用正弦定理、余弦定理解三角形'],
    boundary: '单位圆演示角用弧度参与计算、显示保留角度；解三角形时需保证两边之和大于第三边、三角形内角和为 180°。',
    link: '单位圆上终边与单位圆交点 (cosθ, sinθ)；y=A sin(ωx+φ) 的周期 T=2π/ω。',
    dispute: '平移是“左加右减”作用于 x 本身：y=sin(2x+φ) 的平移量是 φ/2 而不是 φ。',
    summary: '角转圆、圆生波；A 管振幅、ω 管周期、φ 管初相；解三角形两定理把边角互相翻译。',
    tasks: [
      {
        name: '单位圆与任意角', leaves: [0, 1], engine: 'geom.trig', title: '单位圆：角、弧度与正余弦线',
        sliders: [['deg', '角 θ（度）', 0, 720, 5, 45], ['A', '振幅 A', 0.3, 2, 0.1, 1], ['om', '角频率 ω', 0.2, 3, 0.1, 1], ['phi', '初相 φ（度）', -180, 180, 5, 0]],
        presets: [['θ=45°，标准正弦', { deg: 45, A: 1, om: 1, phi: 0 }, '单位圆交点坐标 (cos45°, sin45°)=(√2/2, √2/2)，右侧曲线在同一 x 处取相同 y。'], ['θ=180°，sin=0', { deg: 180, A: 1, om: 1, phi: 0 }, '转过半圈，终边落在 x 轴负半轴，sin180°=0，cos180°=−1。'], ['θ=390°，终边相同', { deg: 390, A: 1, om: 1, phi: 0 }, '390°=360°+30°，与 30° 终边相同，三角函数值相同。'], ['负角与多圈', { deg: 585, A: 1, om: 1, phi: 0 }, '终点位置由转过的整圈数与终边决定，体现任意角与周期性。']],
        tip: '拖动 θ 看单位圆上的点如何把高度投影成 sin、水平投影成 cos；右侧曲线随 θ 同步描点。',
        formula: 'sinθ=y，cosθ=x（单位圆）；弧度 θ_rad = θ_deg × π/180',
        verbal: '任意角终边与单位圆交点的坐标就是余弦和正弦，转整圈值重复。',
        legend: '<span class="legend-pill"><i class="legend-dot" style="background:#ffd166"></i>单位圆动点 P</span><span class="legend-pill"><i class="legend-line" style="background:#ff7a5c"></i>sin 线（纵向）</span><span class="legend-pill"><i class="legend-line" style="background:#7ef0b2"></i>cos 线（横向）</span>'
      },
      {
        name: 'A、ω、φ 与图像变换', leaves: [2, 4], engine: 'geom.trig', title: 'y=A sin(ωx+φ)：三个参数怎样改造正弦波',
        sliders: [['deg', '取样横坐标 θ（度）', 0, 360, 5, 60], ['A', '振幅 A', 0.3, 2, 0.1, 1.2], ['om', '角频率 ω', 0.2, 3, 0.1, 1.5], ['phi', '初相 φ（度）', -180, 180, 5, 30]],
        presets: [['标准 y=sin x', { A: 1, om: 1, phi: 0, deg: 45 }, 'A=1、ω=1、φ=0，振幅 1，周期 2π。'], ['振幅加倍', { A: 2, om: 1, phi: 0, deg: 45 }, 'A 从 1 变 2：最大值、最小值都乘 2，周期不变。'], ['周期压缩 ω=2', { A: 1, om: 2, phi: 0, deg: 45 }, 'ω 变大，周期 T=2π/ω 变小，图像横向压缩为原来的一半。'], ['初相 φ=90°', { A: 1, om: 1, phi: 90, deg: 0 }, 'φ=π/2 时 y=sin(x+π/2)=cos x，图像向左平移 π/2。'], ['简谐量拟合', { A: 1.5, om: 0.8, phi: -45, deg: 90 }, '实际简谐运动用 A 表振幅、ω 表角频率、φ 表初相，周期 T=2π/ω。']],
        tip: '灰色虚线是 y=sin x 的基准，青色是变换后的曲线；注意图像变换中 φ 对 x 的平移量要除以 ω。',
        formula: 'y=A sin(ωx+φ)：振幅 |A|，周期 T=2π/ω，初相 φ',
        verbal: 'A 拉伸纵向、ω 压缩横向、φ 左右平移；认准“作用于 x 本身”。',
        legend: '<span class="legend-pill"><i class="legend-line" style="background:#4fdcf7"></i>y=A sin(ωx+φ)</span><span class="legend-pill"><i class="legend-line dashed" style="background:#9bb2bd"></i>基准 y=sin x</span><span class="legend-pill"><i class="legend-dot" style="background:#ffd166"></i>同步动点</span>'
      },
      {
        name: '正弦定理与余弦定理', leaves: [3], engine: 'geom.triangle', title: '解三角形：角与边互相翻译',
        sliders: [['A', '角 A（度）', 20, 140, 1, 60], ['B', '角 B（度）', 10, 150, 1, 70], ['circ', '显示外接圆（0/1）', 0, 1, 1, 1]],
        presets: [['等边三角形', { A: 60, B: 60, circ: 1 }, 'A=B=C=60°，a=b=c，正弦定理比值为 2R。'], ['直角三角形', { A: 90, B: 45, circ: 1 }, 'A=90° 时 a 为斜边，a/sinA=2R；勾股定理与余弦定理一致。'], ['钝角三角形', { A: 120, B: 30, circ: 1 }, '钝角余弦为负，余弦定理中 −2bc cosA 变号，注意符号。'], ['等腰三角形', { A: 50, B: 65, circ: 1 }, 'A=50°、B=C=65°，等角对等边，b=c。']],
        mode: 'angles',
        tip: '拖动 A、B 改变形状；外接圆半径 R 满足 a/sinA=b/sinB=c/sinC=2R。',
        formula: 'a/sinA = b/sinB = c/sinC = 2R；a²=b²+c²−2bc cosA',
        verbal: '正弦定理把边与对角的正弦成比例，余弦定理把三边与一个角连起来；已知两边夹角优先用余弦定理。',
        legend: '<span class="legend-pill"><i class="legend-dot" style="background:#ffd166"></i>角与边读数</span><span class="legend-pill"><i class="legend-line dashed" style="background:#ff7a5c"></i>外接圆 / 高线</span>'
      }
    ],
    predict: {
      q: '把 y=sin x 的图像向左平移 π/3 个单位，得到的解析式是：',
      opts: [['y=sin(x+π/3)', true, '左加右减，对 x 左移 π/3 即把 x 换成 x+π/3。'], ['y=sin(x−π/3)', false, '这是向右平移 π/3；向左平移应该用 x+π/3。'], ['y=sin(3x)', false, '这是横向周期压缩，不是平移。']],
      result: '向左平移 π/3 个单位：y=sin(x+π/3)。'
    },
    quiz: {
      q: '在 △ABC 中，A=30°，B=45°，a=2，则 b=：',
      opts: [['2√2', true, '由正弦定理 b/sinB=a/sinA，b=2·sin45°/sin30°=2×(√2/2)/(1/2)=2√2。'], ['√2', false, '系数算错了：2×(√2/2)=√2，再除以 sin30°=1/2 还要乘 2，得 2√2。'], ['4', false, '4 是 2/sin30° 的值，漏乘了 sin45°。']]
    }
  },

  '数-02-01': {
    id: 'MATH-XB2-VEC-01', cid: '数-02-01', subject: '数学', subjectKey: 'math', bookLabel: '必修第二册',
    short: '平面向量及其应用',
    title: '平面向量：既有方向，就要用“形”来算',
    eyebrow: 'VECTORS · 平面向量及其应用',
    lead: '向量既有大小又有方向：加减看平行四边形，数量积看投影与夹角，基底分解看系数，解三角形看边角关系。动手拖动箭头，让“形”的直觉和“数”的运算对上。',
    goals: ['用作图理解向量加减与数乘', '由数量积判断夹角与投影', '把向量分解到基底并解三角形'],
    boundary: '零向量与任意向量共线，共线向量不能作为基底；数量积是标量，不满足结合律 (a·b)·c≠a·(b·c)。',
    link: 'u·v=|u||v|cosθ；共线 ⇔ 坐标成比例；基底不共线才能唯一表示。',
    dispute: '向量的数量积为负说明夹角为钝角（或反向），但夹角为钝角时数量积为负；注意“夹角为钝角”要求 cosθ<0 且 θ≠π。',
    summary: '加减靠三角形/平行四边形，数量积靠投影，基底靠不共线，解三角形靠正余弦定理。',
    tasks: [
      {
        name: '加减法与平行四边形', leaves: [0], engine: 'geom.vector', title: '向量加法与减法：平行四边形与三角形法则',
        init: { op: 0 },
        sliders: [['ux', 'u 的 x 分量', -4, 4, 0.25, 3], ['uy', 'u 的 y 分量', -4, 4, 0.25, 1], ['vx', 'v 的 x 分量', -4, 4, 0.25, 1], ['vy', 'v 的 y 分量', -4, 4, 0.25, 3]],
        presets: [['u+v：平行四边形', { ux: 3, uy: 1, vx: 1, vy: 3 }, '以 u、v 为邻边作平行四边形，对角线即 u+v。'], ['v−u：由 u 指向 v', { ux: 3, uy: 1, vx: -1, vy: 2 }, '从 u 的终点指向 v 的终点，差向量 = v + (−u)。'], ['反向向量', { ux: 2, uy: 1, vx: -2, vy: -1 }, 'v=−u 时，u+v=0，两向量等长反向。'], ['共线特例', { ux: 1, uy: 0.5, vx: 2, vy: 1 }, 'u 与 v 同向共线，平行四边形退化成一条线。']],
        tip: '青色 u 与品红 v 共起点；金色 u+v 是平行四边形对角线，红色虚线是 v−u。',
        formula: 'u+v=(x₁+x₂, y₁+y₂)；v−u=(x₂−x₁, y₂−y₁)',
        verbal: '首尾相接是三角形法则，共起点作平行四边形是加法；减法“指向被减向量”。',
        legend: '<span class="legend-pill"><i class="legend-line" style="background:#4fdcf7"></i>u</span><span class="legend-pill"><i class="legend-line" style="background:#e879f9"></i>v</span><span class="legend-pill"><i class="legend-line" style="background:#ffd166"></i>u+v</span>'
      },
      {
        name: '数量积与投影', leaves: [1], engine: 'geom.vector', title: '数量积：投影长度 × 被投影向量模长',
        init: { op: 1 },
        sliders: [['ux', 'u 的 x 分量', -4, 4, 0.25, 3], ['uy', 'u 的 y 分量', -4, 4, 0.25, 1], ['vx', 'v 的 x 分量', -4, 4, 0.25, 1], ['vy', 'v 的 y 分量', -4, 4, 0.25, 2]],
        presets: [['锐角：u·v>0', { ux: 3, uy: 1, vx: 2, vy: 2 }, '夹角为锐角，cosθ>0，数量积为正；金色投影与 u 同向。'], ['直角：u·v=0', { ux: 3, uy: 1, vx: -1, vy: 3 }, 'u·v=3×(−1)+1×3=0，两向量垂直，投影退化为一点。'], ['钝角：u·v<0', { ux: 3, uy: 1, vx: -2, vy: 1 }, 'uv 夹角大于 90°，cosθ<0，数量积为负，投影落在 u 的反向延长线上。'], ['共线反向', { ux: 2, uy: 0, vx: -3, vy: 0 }, '夹角 180°，u·v=−|u||v|=−6。']],
        tip: '金色粗线段是 v 在 u 方向上的投影；点积正负由夹角余弦决定。',
        formula: 'u·v=|u||v|cosθ=x₁x₂+y₁y₂；投影向量=(u·v/|u|²)u',
        verbal: '数量积正负看夹角：锐角为正、直角为零、钝角为负。',
        legend: '<span class="legend-pill"><i class="legend-line" style="background:#ffd166"></i>v 在 u 上的投影</span><span class="legend-pill"><i class="legend-line dashed" style="background:#ff7a5c"></i>垂直分量</span>'
      },
      {
        name: '基底分解与共线反例', leaves: [2], engine: 'geom.vector', title: '平面向量基本定理：w=αu+βv 的系数',
        init: { op: 2 },
        sliders: [['ux', '基底 u 的 x 分量', -3, 3, 0.25, 2], ['uy', '基底 u 的 y 分量', -3, 3, 0.25, 1], ['vx', '基底 v 的 x 分量', -3, 3, 0.25, 1], ['vy', '基底 v 的 y 分量', -3, 3, 0.25, 3], ['wx', '目标 w 的 x 分量', -4, 4, 0.25, 2], ['wy', '目标 w 的 y 分量', -4, 4, 0.25, -1]],
        presets: [['不共线：唯一分解', { ux: 2, uy: 1, vx: 1, vy: 3, wx: 2, wy: -1 }, 'u、v 不共线，平面内任意向量 w 都唯一表示成 αu+βv。'], ['正交基底', { ux: 2, uy: 0, vx: 0, vy: 2, wx: 3, wy: 1 }, '基底互相垂直时，α、β 就是坐标分量除以基向量长度。'], ['基底接近共线', { ux: 2, uy: 1, vx: 2.25, vy: 1, wx: 2, wy: -1 }, 'v=(2.25,1) 与 u=(2,1) 夹角约 2.4°，det=−0.25≠0：仍可唯一分解，但 α=−17、β=16 系数很大，数值不稳定。'], ['基底共线：分解失效', { ux: 1, uy: 1, vx: 2, vy: 2, wx: 1, wy: -1 }, 'u、v 共线，det(u,v)=0，不能张成整个平面，w 不在同一直线上时无法分解。']],
        tip: '点阵是基底能表示的格点；当 u、v 共线时 det=0，分解按钮不再给出唯一系数。',
        formula: 'w=αu+βv；α=(wx·vy−wy·vx)/(ux·vy−uy·vx)，β=(ux·wy−uy·wx)/(ux·vy−uy·vx)',
        verbal: '基底必须不共线；共线时只能表示同一直线上的向量。',
        legend: '<span class="legend-pill"><i class="legend-line" style="background:#4fdcf7"></i>基底 u</span><span class="legend-pill"><i class="legend-line" style="background:#e879f9"></i>基底 v</span><span class="legend-pill"><i class="legend-line" style="background:#ffd166"></i>目标 w</span>'
      },
      {
        name: '正弦定理、余弦定理与多解', leaves: [3], engine: 'geom.triangle', mode: 'sas', title: '两边及夹角：先用余弦定理求第三边',
        sliders: [['b', '边 b（CA）', 1, 6, 0.2, 4], ['c', '边 c（AB）', 1, 6, 0.2, 5], ['A', '夹角 A（度）', 15, 150, 1, 60]],
        presets: [['a²=b²+c²−2bc cos60°', { b: 4, c: 5, A: 60 }, 'a²=16+25−40×0.5=21，所以 a=√21≈4.58。'], ['直角夹角 A=90°', { b: 4, c: 5, A: 90 }, 'cos90°=0，余弦定理退化为勾股定理 a²=b²+c²。'], ['钝角 A=120°', { b: 4, c: 5, A: 120 }, 'cos120°=−1/2，−2bc cosA 变为加号，a²=16+25+20=61。'], ['两边相等 b=c', { b: 4, c: 4, A: 70 }, '等腰三角形，a=2b sin(A/2)，底角相等。']],
        tip: '拖动 b、c、A 观察三边与三个角如何联动；已知两边及夹角时余弦定理直接给第三边。',
        formula: 'a²=b²+c²−2bc cosA；cosA=(b²+c²−a²)/(2bc)',
        verbal: '已知两边夹角用余弦定理；已知两角一边用正弦定理；已知两边对角可能有两解，需讨论。',
        legend: '<span class="legend-pill"><i class="legend-dot" style="background:#ffd166"></i>已知 b、c、A，求 a</span>'
      }
    ],
    predict: {
      q: '|u|=3，|v|=4，u·v=6，则 u 与 v 的夹角余弦值为：',
      opts: [['1/2', true, 'cosθ=u·v/(|u||v|)=6/(3×4)=1/2，夹角 60°。'], ['√3/2', false, '√3/2 对应 30°，但 cosθ=6/12=0.5；可算得 θ=60°。'], ['2/3', false, '2/3 是 8/12，说明把数量积算成了 8，题目给的是 6。']],
      result: 'cosθ = 6/(3×4) = 1/2，夹角 60°。'
    },
    quiz: {
      q: '在 △ABC 中，b=3，c=4，A=60°，则 a=：',
      opts: [['√13', true, '余弦定理：a²=3²+4²−2×3×4×cos60°=9+16−12=13，a=√13。'], ['√37', false, '把 −2bc cosA 错算成了 +12；cos60°=1/2，中间项应减 12。'], ['7', false, '7=3+4 是两边之和，不是第三边；三角形第三边应由余弦定理算出 √13。']]
    }
  },

  '数-02-02': {
    id: 'MATH-XB2-COMPLEX-01', cid: '数-02-02', subject: '数学', subjectKey: 'math', bookLabel: '必修第二册',
    short: '复数',
    title: '复数：把“转圈”变成乘法',
    eyebrow: 'COMPLEX NUMBERS · 复数',
    lead: '复数 z=a+bi 是复平面上的向量，加法是向量合成，乘以 i 就是旋转 90°。拖动 z、w 的实部与虚部，看乘法如何实现“模相乘、角相加”。',
    goals: ['把复数与复平面上的点和向量对应', '用几何意义解释复数加减与乘除', '用三角形式理解乘方与旋转'],
    boundary: '复平面中实轴与虚轴都是数轴；复数不能比较大小（除非都是实数），共轭复数的虚部变号。',
    link: 'z·w：模相乘、辐角相加；z+w：向量相加；z̄：关于实轴对称。',
    dispute: 'i²=−1，不是 1；|z| 是模长不是绝对值，|z|²=z·z̄=a²+b²。',
    summary: '复数 = 实部 + 虚部；加法平移、乘法旋转伸缩，模与辐角刻画几何效果。',
    tasks: [
      {
        name: '复平面上的点与共轭', leaves: [0], engine: 'geom.complex', title: 'z=a+bi 与共轭复数 z̄',
        init: { op: 0 }, sliders: [['a', '实部 a', -4, 4, 0.25, 2], ['b', '虚部 b', -4, 4, 0.25, 1.5]],
        presets: [['第一象限 z=2+1.5i', { a: 2, b: 1.5 }, 'z 对应复平面点 (2,1.5)，向量长 |z|，与实轴正向夹角为辐角。'], ['纯虚数 z=3i', { a: 0, b: 3 }, '实部为 0 的纯虚数落在虚轴上。'], ['实数 z=−2', { a: -2, b: 0 }, '虚部为 0 时复数就是实数，落在实轴上。'], ['第三象限 z=−2−2.5i', { a: -2, b: -2.5 }, '实部、虚部都为负，对应点在第三象限，共轭关于实轴对称。']],
        tip: '青色箭头是 z，金色点是 z 关于实轴的对称点 z̄；单位圆帮助读取模与辐角。',
        formula: 'z=a+bi ↔ 点(a,b)；|z|=√(a²+b²)；z̄=a−bi',
        verbal: '实部看横坐标、虚部看纵坐标；共轭复数把纵坐标变号，关于实轴对称。',
        legend: '<span class="legend-pill"><i class="legend-line" style="background:#4fdcf7"></i>z 对应向量</span><span class="legend-pill"><i class="legend-dot" style="background:#ffd166"></i>共轭 z̄</span>'
      },
      {
        name: '复数加减的向量合成', leaves: [1], engine: 'geom.complex', title: 'z+w：复数加法就是向量加法',
        init: { op: 1 }, sliders: [['a', 'z 的实部', -3, 3, 0.25, 2], ['b', 'z 的虚部', -3, 3, 0.25, 1], ['c', 'w 的实部', -3, 3, 0.25, 1], ['d', 'w 的虚部', -3, 3, 0.25, 1.5]],
        presets: [['z=2+i，w=1+1.5i', { a: 2, b: 1, c: 1, d: 1.5 }, 'z+w=(2+1)+(1+1.5)i=3+2.5i，等于两向量首尾相接。'], ['w 为 z 的相反数', { a: 2, b: 1, c: -2, d: -1 }, 'z+w=0，两复数互为相反数，向量等长反向。'], ['实部相加、虚部相加', { a: 2.5, b: -1, c: -1, d: 2 }, 'z+w=(2.5−1)+(−1+2)i=1.5+i。'], ['纯虚数相加', { a: 0, b: 2, c: 0, d: 1 }, '都在虚轴上，和为 3i，仍是纯虚数。']],
        tip: '金色向量是 z+w，它由 z、w 作平行四边形得到；实部与实部加、虚部与虚部加。',
        formula: '(a+bi)+(c+di)=(a+c)+(b+d)i',
        verbal: '复数加减就是对应坐标分别加减，与平面向量加法完全相同。',
        legend: '<span class="legend-pill"><i class="legend-line" style="background:#4fdcf7"></i>z</span><span class="legend-pill"><i class="legend-line" style="background:#e879f9"></i>w</span><span class="legend-pill"><i class="legend-line" style="background:#ffd166"></i>z+w</span>'
      },
      {
        name: '复数乘法的旋转与伸缩', leaves: [1, 2], engine: 'geom.complex', title: 'z·w：模相乘、辐角相加',
        init: { op: 2 }, sliders: [['a', 'z 的实部', -3, 3, 0.25, 2], ['b', 'z 的虚部', -3, 3, 0.25, 1], ['c', 'w 的实部', -2, 2, 0.25, 0.5], ['d', 'w 的虚部', -2, 2, 0.25, 1.5]],
        presets: [['乘以 i：旋转 90°', { a: 2, b: 1, c: 0, d: 1 }, '(2+i)·i=−1+2i，模不变、逆时针旋转 90°（辐角加 π/2）。'], ['实数倍：只伸缩', { a: 2, b: 1, c: 2, d: 0 }, '乘以正实数 2：模变 2 倍、方向不变。'], ['乘以 −1（i²）：转 180°', { a: 2, b: 1, c: -1, d: 0 }, 'i²=−1：z 乘以 −1 得 −z，模不变、辐角加 π（旋转 180°）。'], ['一般旋转伸缩', { a: 1.5, b: 1, c: 1, d: 0.75 }, 'z·w 的模=|z||w|，辐角=arg z+arg w。']],
        tip: '金色向量 z·w 是 z 经过“伸缩 |w| 倍、逆时针转 arg w”后的结果。',
        formula: '|zw|=|z||w|；arg(zw)=arg z+arg w；z·z̄=|z|²',
        verbal: '复数乘法就是复平面上的旋转伸缩：模相乘、角相加。',
        legend: '<span class="legend-pill"><i class="legend-line" style="background:#4fdcf7"></i>z</span><span class="legend-pill"><i class="legend-line" style="background:#e879f9"></i>w</span><span class="legend-pill"><i class="legend-line" style="background:#ffd166"></i>z·w</span>'
      },
      {
        name: '三角形式与乘方', leaves: [2], engine: 'geom.complex', mode: 'power', title: 'z·wⁿ：每乘一次，模相乘、辐角相加',
        init: { op: 2 }, sliders: [['a', '起始 z 实部', -2, 2, 0.25, 1], ['b', '起始 z 虚部', -2, 2, 0.25, 0], ['c', '乘方底 w 实部', -1.5, 1.5, 0.25, 0.5], ['d', '底 w 虚部', -1.5, 1.5, 0.25, 0.866], ['n', '连乘次数 n', 1, 4, 1, 2]],
        presets: [['(1+i)²=2i', { a: 1, b: 0, c: 1, d: 1, n: 2 }, '取 z=1、w=1+i：z·w=1+i，z·w²=1+2i+i²=2i；|w|=√2、arg w=45°，乘 2 次模变 2、辐角变 90°。'], ['单位复数：只旋转', { a: 1, b: 0, c: 0.5, d: 0.866, n: 3 }, 'w 的模为 1、辐角 60°；连乘 3 次始终落在单位圆上，每次只旋转 60° 不伸缩。'], ['模大于 1：螺旋放大', { a: 1, b: 0, c: 1, d: 1, n: 4 }, 'w=1+i 的模 √2>1、辐角 45°；每乘一次模乘 √2 并逆时针转 45°，点列向外螺旋，z·w⁴=−4。'], ['共轭相乘得实数', { a: 1.5, b: 1, c: 1.5, d: -1, n: 1 }, '取 z=1.5+i、w=z̄=1.5−i：z·w=|z|²=3.25，虚部抵消为实数。']],
        tip: '金色折线依次连接 z·wᵏ：每乘一次 w，模长乘 |w|、辐角加 arg w；拖动 n 观察乘方就是在复平面连续旋转伸缩。',
        formula: 'z=r(cosθ+i sinθ)，zⁿ=rⁿ(cos nθ+i sin nθ)；z·wⁿ 每步模×|w|、角+arg w',
        verbal: '三角形式下乘方只需把模取 n 次方、辐角乘 n，这就是棣莫弗公式；乘以 z 只是再叠加起始伸缩与旋转。',
        legend: '<span class="legend-pill"><i class="legend-line" style="background:#4fdcf7"></i>起始 z</span><span class="legend-pill"><i class="legend-line" style="background:#e879f9"></i>底 w</span><span class="legend-pill"><i class="legend-line" style="background:#ffd166"></i>连乘 z·wᵏ</span>'
      }
    ],
    predict: {
      q: '(1+i)(1−i) 的结果是：',
      opts: [['2', true, '平方差：(1+i)(1−i)=1²−i²=1−(−1)=2。'], ['0', false, 'i²=−1，所以 1−i²=1+1=2，不是 0。'], ['2i', false, '这是 (1+i)² 的结果，不是 (1+i)(1−i)。']],
      result: '(1+i)(1−i)=1−i²=2。'
    },
    quiz: {
      q: '复数 z=2−2i 的模与辐角主值分别是：',
      opts: [['2√2，−π/4', true, '|z|=√(2²+(−2)²)=2√2；点 (2,−2) 在第四象限，tanθ=−1，辐角主值 −π/4。'], ['2，−π/4', false, '模漏了平方和开方：√(4+4)=2√2，不是 2。'], ['2√2，π/4', false, '虚部为负，点应在第四象限，辐角为 −π/4 而不是 π/4。']]
    }
  },

  '数-02-03': {
    id: 'MATH-XB2-SOLID-01', cid: '数-02-03', subject: '数学', subjectKey: 'math', bookLabel: '必修第二册',
    short: '立体几何初步',
    title: '立体几何初步：把空间“转”到眼前',
    eyebrow: 'SOLID GEOMETRY · 立体几何初步',
    lead: '空间想象不等于凭空猜：把柱、锥、球转起来，再用平面去截正方体，观察截面形状怎样随平面位置变化。用可旋转的三维模型验证平行、垂直与体积公式。',
    goals: ['识别柱、锥、球并计算体积与表面积', '用平面截正方体判断截面形状与线面关系', '在三维模型中辨认线线角、线面角与二面角'],
    boundary: '模型为透视示意，长度比例以读数为准；截面演示限定为平面 x+y+z=c 截单位正方体，其他截面位置需重新设定。',
    link: '柱体 V=Sh、锥体 V=Sh/3、球 V=4πR³/3；截面是平面与几何体表面的交线围成的图形。',
    dispute: '锥体体积不是底面积乘高，必须乘 1/3；截面形状取决于平面位置，不能只看“像什么”。',
    summary: '先转起来建立空间感，再用截面与公式检验；平行垂直关系要回到定义与判定定理。',
    tasks: [
      {
        name: '柱、锥、球与体积', leaves: [0], engine: 'molecule.solid', title: '旋转体与多面体：形状、展开与体积',
        init: { shape: 'cube' },
        presets: [['正方体', { shape: 'cube' }, '六个面都是全等正方形；V=a³，S=6a²。'], ['圆柱', { shape: 'cylinder' }, '由矩形绕一边旋转得到；侧面展开是矩形，V=πr²h。'], ['圆锥', { shape: 'cone' }, '由直角三角形绕直角边旋转得到；V=πr²h/3，侧面展开是扇形。'], ['球', { shape: 'sphere' }, '由半圆绕直径旋转得到；S=4πR²，V=4πR³/3。'], ['三棱柱', { shape: 'prism' }, '两个底面平行全等，侧面都是平行四边形；V=Sh。'], ['四棱锥', { shape: 'pyramid' }, '一个底面 + 共顶点的三角形侧面；V=Sh/3。']],
        tip: '点击预设切换几何体；立体模型持续缓慢转动，注意被遮挡的棱与可见轮廓。',
        read: function (s) { var sh = s.shape || 'cube', map = { cube: ['正方体：6 个全等正方形面', '棱长 a 时 V=a³，S=6a²；体对角线长 √3a'], cylinder: ['圆柱：上下底面为全等圆，侧面展开为矩形', 'V=πr²h，侧面积 S侧=2πrh，全面积 S=2πr(r+h)'], cone: ['圆锥：底面圆 + 一个扇形侧面', 'V=πr²h/3，母线 l=√(r²+h²)，侧面积 S侧=πrl'], sphere: ['球：任意截面都是圆，过球心为大圆', 'S=4πR²，V=4πR³/3；球的截面圆半径 r=√(R²−d²)'], prism: ['三棱柱：两底面平行全等，侧棱互相平行', 'V=Sh，S侧=底面周长×侧棱长（直棱柱）'], pyramid: ['四棱锥：底面四边形 + 四个共顶点三角形', 'V=Sh/3，体积是等底等高柱体的三分之一'] }; return { phen: map[sh][0], num: map[sh][1] + '；拖动或点击其他预设切换几何体', formula: '柱体 V=Sh；锥体 V=Sh/3；球 V=4πR³/3', verbal: '柱体体积是底面积乘高，锥体是它的三分之一，球由半径决定。' }; },
        formula: 'V柱=Sh，V锥=Sh/3，V球=4πR³/3',
        verbal: '旋转体看轴截面，多面体看底面与高。'
      },
      {
        name: '正方体截面与位置关系', leaves: [1, 2, 3], engine: 'molecule.solid', shape: 'cube', section: true, labels: ['A', 'B', 'C', 'D', 'A₁', 'B₁', 'C₁', 'D₁'],
        title: '平面 x+y+z=c 截正方体：截面怎样从三角形变成六边形',
        init: { shape: 'cube', cut: 0.0 },
        sliders: [['cut', '截面参数 c（x+y+z=c）', -2.6, 2.6, 0.1, 0.0]],
        presets: [['c=0：正六边形截面', { cut: 0.0 }, '平面过正方体中心且与体对角线垂直，截六个面得到正六边形，这是截面边数最多的情形（6 条边）。'], ['c=0.6：一般六边形', { cut: 0.6 }, '-1<c<1 时平面与六个面都相交，截面仍为六边形，但不一定是正六边形。'], ['c=1.0：三角形（过三顶点）', { cut: 1.0 }, 'c=1 时平面恰好经过三个顶点，截面是等边三角形。'], ['c=2.0：三角形截角', { cut: 2.0 }, '|c|>1 时平面只截去一个顶角，与三个面相交，截面是三角形。']],
        tip: '拖动 c 观察平面 x+y+z=c 截正方体：|c|<1 时截面为六边形，|c|>1 时退化为三角形；拖动时注意边数变化。',
        read: function (s) { var c = s.cut, n = Math.abs(c) < 1 - 1e-6 ? 6 : 3; return { phen: '平面 x+y+z=' + fmt(c, 2) + ' 与正方体相交：' + (n === 6 ? (Math.abs(c) < 0.02 ? '过中心的正六边形' : '六边形（与六个面相交）') : '三角形（只截去一个顶角，与三个面相交）'), num: 'c=' + fmt(c, 2) + '，截面边数=' + n + '；正方体截面边数范围 3~6，最多为六边形；线面平行判定的关键是“平面外一条直线与平面内一条直线平行”' }; },
        formula: '截面边数 = 平面与正方体相交的面数（最多 6）；线面平行：a⊄α，b⊂α，a∥b ⇒ a∥α',
        verbal: '截面是平面与各表面的交线围成的多边形；截面边数由平面与几个面相交决定，证线面平行要“面外线平行面内线”。'
      },
      {
        name: '空间角与球', leaves: [4, 5], engine: 'molecule.solid', shape: 'cube', section: true, labels: ['A', 'B', 'C', 'D', 'A₁', 'B₁', 'C₁', 'D₁'],
        title: '正方体中的空间角、外接球与内切球',
        init: { shape: 'cube', cut: 1.5 },
        sliders: [['cut', '辅助截面位置 c', 0.6, 3.0, 0.05, 1.5]],
        presets: [['正方体 · 体对角线与底面角', { shape: 'cube', cut: 1.2 }, '体对角线与底面所成角 sinθ=高/对角线=a/(√3a)=1/√3，θ≈35.26°。'], ['外接球：过 8 个顶点', { shape: 'cube', cut: 2.0 }, '正方体外接球直径=体对角线 √3a，R=√3a/2。'], ['内切球：与 6 个面相切', { shape: 'cube', cut: 2.6 }, '内切球直径=棱长 a，r=a/2；内切球与外接球半径比 1:√3，体积比 1:(3√3)。'], ['球截面', { shape: 'sphere', cut: 1.5 }, '球的截面圆半径 r=√(R²−d²)（d 为球心到截面距离）；球模型用于观察 R、d、r 的直角三角形关系。']],
        tip: '切换预设查看正方体辅助截面与球；在正方体预设下拖动 c 改变截面位置，观察截面从六边形变为三角形。',
        read: function (s) { var cube = (s.shape || 'cube') === 'cube'; return { phen: cube ? '正方体中的空间角与球：先找垂线，再把空间角转化为直角三角形中的角' : '球心到截面的距离 d、球半径 R 与截面圆半径 r 构成直角三角形', num: cube ? '设棱长 a：体对角线 √3a；外接球 R=√3a/2，内切球 r=a/2；体对角线与底面所成角约 35.26°，与棱所成角约 54.74°；辅助截面 x+y+z=' + fmt(s.cut, 2) + ' 用来观察截面与棱的关系' : 'R²=d²+r²；截面过球心时 d=0，截面圆最大（大圆）；球模型展示 R、d、r 的直角三角形关系' }; },
        formula: '外接球 2R=体对角线；内切球 2r=棱长；球截面 r=√(R²−d²)',
        verbal: '空间角要“平移归面”或“作垂线构直角三角形”；球的问题抓住球心与截面距离。'
      }
    ],
    predict: {
      q: '用一个平面去截正方体，截面边数最多是：',
      opts: [['6', true, '正方体有 6 个面，平面最多与 6 个面各相交一次，得到六边形；不可能有 7 条边。'], ['4', false, '平行于面截得四边形，但斜着截可以同时穿过 5 个甚至 6 个面，得到五边形/六边形。'], ['8', false, '正方体一共只有 6 个面，截面每条边来自一个面，最多 6 条边。']],
      result: '截面最多与 6 个面相交，所以最多是六边形。'
    },
    quiz: {
      q: '棱长为 2 的正方体的外接球半径是：',
      opts: [['√3', true, '正方体外接球直径等于体对角线：2R=√(2²+2²+2²)=2√3，所以 R=√3。'], ['2', false, '2 是棱长，外接球直径是体对角线 2√3，半径应为 √3。'], ['2√3', false, '2√3 是外接球的直径（体对角线），别忘了再除以 2。']]
    }
  },

  '数-02-04': {
    id: 'MATH-XB2-STAT-01', cid: '数-02-04', subject: '数学', subjectKey: 'math', bookLabel: '必修第二册',
    short: '统计',
    title: '统计：样本怎样代表总体？',
    eyebrow: 'STATISTICS · 用样本估计总体',
    lead: '统计不是“算平均数”这么简单：样本量越大，样本均值越稳定；直方图把分布压缩成面积，均值、中位数、百分位数从不同角度描述同一批数据。',
    goals: ['比较不同样本量下样本均值的波动', '读懂频率分布直方图并估计均值、中位数', '区分均值、中位数、众数与百分位数'],
    boundary: '本课用正态总体模拟抽样；真实总体可能偏斜或有离群值，此时均值对极端值敏感，应结合中位数与直方图判断。',
    link: '样本均值服从集中趋势：n 越大，样本均值的标准差 σ/√n 越小。',
    dispute: '频率分布直方图的纵轴是“频率/组距”，矩形面积才是频率；不要把纵轴高度直接当频率。',
    summary: '样本量决定估计稳定性；直方图看分布形状，均值/中位数/百分位数给位置，标准差给离散程度。',
    tasks: [
      {
        name: '抽样与样本均值波动', leaves: [0], engine: 'stats.hist', mode: 'sampling', title: '反复抽样：样本均值为什么越来越稳',
        sliders: [['n', '每次样本量 n', 5, 60, 5, 20], ['bins', '直方图组数', 4, 12, 1, 8]],
        presets: [['n=10：波动较大', { n: 10, bins: 8 }, '每次只抽 10 个，样本均值标准差约 σ/√10≈3.2，直方图较分散。'], ['n=30：开始集中', { n: 30, bins: 9 }, 'n 增大到 30，均值标准差缩为 σ/√30≈1.8。'], ['n=50：更稳定', { n: 50, bins: 10 }, '样本量继续增大，样本均值分布更窄，估计总体均值更稳定。']],
        tip: '总体均值 μ=60；滑块改变每次抽样个数 n，观察 90 次重复抽样的样本均值分布如何收紧。',
        formula: 'E(x̄)=μ；σ(x̄)=σ/√n；n 越大，样本均值越集中',
        verbal: '样本量越大，样本均值的随机波动越小，用样本估计总体越稳定。',
        legend: '<span class="legend-pill"><i class="legend-dot" style="background:#ffd166"></i>总体均值 μ</span><span class="legend-pill">直方图为 90 次重复抽样的样本均值</span>'
      },
      {
        name: '频率分布直方图与数字特征', leaves: [1, 2], engine: 'stats.hist', mode: 'hist', title: '直方图：均值、中位数、众数与百分位数',
        sliders: [['n', '样本量 n', 30, 200, 10, 100], ['bins', '组数', 5, 12, 1, 8]],
        presets: [['n=40，样本较小', { n: 40, bins: 6 }, '样本较小时直方图起伏明显，均值、中位数可能偏离总体。'], ['n=100，分布更清晰', { n: 100, bins: 8 }, '样本量增大，直方图轮廓更接近钟形分布。'], ['n=200，稳定', { n: 200, bins: 10 }, '样本量很大时均值、中位数接近，分布形态稳定。']],
        tip: '金色虚线为均值，红色点线为中位数；拖 n 看样本量对分布形状的影响。',
        formula: '频率=频数/样本量；直方图面积=1；中位数左右面积各 0.5',
        verbal: '直方图看整体分布，均值反映平均水平、中位数反映位置中心、百分位数给分位位置，标准差度量离散。',
        legend: '<span class="legend-pill"><i class="legend-line dashed" style="background:#ffd166"></i>均值</span><span class="legend-pill"><i class="legend-line dashed" style="background:#ff7a5c"></i>中位数</span>'
      }
    ],
    predict: {
      q: '样本量 n 增大时，样本均值的标准差（标准误）通常会：',
      opts: [['变小', true, '样本均值标准差为 σ/√n，n 增大时分母变大，波动变小。'], ['变大', false, '样本量越大，样本均值越接近总体均值，波动反而变小。'], ['保持不变', false, '单次样本的方差不变，但均值的标准差按 σ/√n 缩小，并非不变。']],
      result: '标准误 σ/√n 随 n 增大而减小，样本均值更稳定。'
    },
    quiz: {
      q: '数据 1, 2, 2, 3, 5 的中位数和众数分别是：',
      opts: [['2 和 2', true, '排序后中间第 3 个数是 2；2 出现两次最多，所以中位数 2、众数 2。'], ['2.5 和 2', false, '2.5 是偶数个数据时中间两数的平均；这组有 5 个数，中位数是第 3 个 2。'], ['3 和 2', false, '3 是最大值附近的数据不是中位数；中位数是排序后正中间的 2。']]
    }
  },

  '数-02-05': {
    id: 'MATH-XB2-PROB-01', cid: '数-02-05', subject: '数学', subjectKey: 'math', bookLabel: '必修第二册',
    short: '概率',
    title: '概率：为什么“感觉会中”总是不准？',
    eyebrow: 'PROBABILITY · 样本空间与概率模型',
    lead: '概率不是运气，而是对样本空间的度量。用树状图枚举样本点、用几何面积算概率、用大量重复试验看频率稳定，再把互斥与独立分清。',
    goals: ['用树状图列出样本空间并计算概率', '用面积比求几何概型概率', '区分互斥事件与相互独立事件'],
    boundary: '本课频率模拟使用伪随机数（固定随机种子），展示频率稳定趋势而非预测下一次结果；几何概型要求每个点等可能。',
    link: '古典概型 P(A)=A包含样本点数/样本点总数；互斥事件 P(A∪B)=P(A)+P(B)；独立事件 P(A∩B)=P(A)P(B)。',
    dispute: '互斥不等于独立：互斥时 P(A∩B)=0，而独立要求 P(A∩B)=P(A)P(B)；若 P(A)>0，两者不可能同时成立。',
    summary: '先写样本空间，再数样本点或算测度；频率在大量试验中稳定到概率，但短期会波动。',
    tasks: [
      {
        name: '样本空间与树状图', leaves: [0], engine: 'stats.prob', mode: 'tree', title: '树状图：逐层分叉枚举样本点',
        sliders: [['depth', '分叉层数', 1, 3, 1, 2], ['p', '每次发生概率 p', 0.2, 0.8, 0.05, 0.5]],
        presets: [['抛 2 次：4 个样本点', { depth: 2, p: 0.5 }, '每层 2 个分支，2 层共 2×2=4 个等可能样本点。'], ['抛 3 次：8 个样本点', { depth: 3, p: 0.5 }, '3 层共 2³=8 个样本点，每个概率 (1/2)³=1/8。'], ['有偏硬币 p=0.7', { depth: 2, p: 0.7 }, '每次正面概率 0.7、反面 0.3，各路径概率相乘；样本点仍 4 个但不再等可能。']],
        tip: '树状图从第 1 层到第 depth 层逐层分叉，叶子数就是样本点总数。',
        formula: 'n 层二叉分叉：样本点总数 2ⁿ；路径概率=各层概率之积',
        verbal: '画树状图不重不漏地列出所有样本点，再判断每个样本点是否等可能。',
        legend: '<span class="legend-pill"><i class="legend-dot" style="background:#4fdcf7"></i>中间节点</span><span class="legend-pill"><i class="legend-dot" style="background:#ffd166"></i>样本点（叶）</span>'
      },
      {
        name: '几何概型：面积测度', leaves: [1], engine: 'stats.prob', mode: 'area', title: '随机撒点估计 π：面积比就是概率',
        sliders: [['n', '撒点总数 N', 100, 1500, 50, 600]],
        presets: [['N=200：粗略估计', { n: 200 }, '撒点少，命中率波动大，π 的估计误差较大。'], ['N=700：较稳定', { n: 700 }, '点数增加，命中率接近 π/4≈0.7854。'], ['N=1500：更接近', { n: 1500 }, '大量随机点使频率稳定，这就是蒙特卡洛方法。']],
        tip: '每个点等可能落在单位正方形内；落在四分之一圆内的概率=圆面积/正方形面积=π/4。',
        formula: 'P(落入圆内)=S圆/S正方形=π/4；估计 π≈4×命中数/N',
        verbal: '几何概型的概率等于目标区域测度与总区域测度之比，撒点频率可估计它。'
      },
      {
        name: '频率趋近概率', leaves: [2], engine: 'stats.prob', mode: 'sim', title: '重复试验：频率折线怎样稳定下来',
        sliders: [['n', '试验次数 n', 20, 2000, 20, 400], ['p', '事件理论概率 p', 0.1, 0.9, 0.05, 0.5]],
        presets: [['抛硬币 p=0.5', { n: 400, p: 0.5 }, '理论概率 0.5；n 较小时频率可能偏离，n 增大逐渐靠近 0.5。'], ['掷骰子得 6 点 p≈0.167', { n: 800, p: 0.1667 }, '模拟 800 次，观察频率围绕 1/6 波动。'], ['小概率事件 p=0.1', { n: 600, p: 0.1 }, 'p 越小，早期频率越容易大起大落，需要更多试验才稳定。'], ['n 很小：短期波动', { n: 40, p: 0.5 }, '仅做 40 次试验时频率可能明显偏离 0.5，说明“频率≠概率”。']],
        tip: '青色折线是累计频率，金色水平线是理论概率；拖动 n 观察收敛过程。',
        formula: '频率 fₙ(A)=n(A)/n；大量重复试验中 fₙ(A) 稳定于 P(A)',
        verbal: '频率是试验结果，概率是理论值；试验次数越大，频率通常在概率附近摆动。',
        legend: '<span class="legend-pill"><i class="legend-line" style="background:#4fdcf7"></i>累计频率</span><span class="legend-pill"><i class="legend-line dashed" style="background:#ffd166"></i>理论概率</span>'
      },
      {
        name: '互斥与独立事件', leaves: [3], engine: 'stats.events', title: '互斥还是独立？看交集概率',
        sliders: [['pa', 'P(A)', 0.1, 0.8, 0.05, 0.5], ['pb', 'P(B)', 0.1, 0.8, 0.05, 0.4], ['pab', 'P(A∩B)', 0, 0.5, 0.02, 0.2]],
        presets: [['相互独立', { pa: 0.5, pb: 0.4, pab: 0.2 }, 'P(A∩B)=0.2=P(A)P(B)，所以 A、B 独立；此时可以同时发生。'], ['互斥事件', { pa: 0.5, pb: 0.4, pab: 0 }, 'P(A∩B)=0，A、B 不能同时发生，P(A∪B)=P(A)+P(B)=0.9。'], ['既不互斥也不独立', { pa: 0.5, pb: 0.4, pab: 0.1 }, '交集不为 0（不互斥），且 0.1≠0.5×0.4=0.2（不独立）。'], ['包含关系', { pa: 0.3, pb: 0.6, pab: 0.3 }, 'A⊂B：P(A∩B)=P(A)=0.3，P(A∪B)=P(B)=0.6，二者不独立。']],
        tip: '拖动 P(A∩B)：Venn 图重叠区变化；右侧自动比较 P(A)P(B) 判断独立性。',
        formula: 'P(A∪B)=P(A)+P(B)−P(A∩B)；独立 ⇔ P(A∩B)=P(A)P(B)',
        verbal: '互斥看能不能同时发生（交集为 0），独立看交集概率是否等于概率之积。',
        legend: '<span class="legend-pill"><i class="legend-dot" style="background:#4fdcf7"></i>A</span><span class="legend-pill"><i class="legend-dot" style="background:#e879f9"></i>B</span><span class="legend-pill"><i class="legend-dot" style="background:#ffd166"></i>A∩B</span>'
      }
    ],
    predict: {
      q: '连续抛一枚均匀硬币 10 次，正面出现 6 次。第 11 次出现正面的概率是：',
      opts: [['1/2', true, '每次抛硬币相互独立，均匀硬币正面概率始终为 1/2，历史结果不影响下一次。'], ['0.6', false, '0.6 是前 10 次的频率，不能当作下一次的概率；独立试验频率会波动。'], ['0', false, '每次试验独立，前面出现再多正面也不会让下一次正面概率变成 0。']],
      result: '独立重复试验中，下一次正面概率仍为 1/2。'
    },
    quiz: {
      q: '同时投掷两枚均匀骰子，点数之和为 7 的概率是：',
      opts: [['1/6', true, '样本点 36 个，和为 7 的有 (1,6)(2,5)(3,4)(4,3)(5,2)(6,1) 共 6 个，概率 6/36=1/6。'], ['1/12', false, '和为 7 有 6 种情况，不是 3 种；6/36=1/6。'], ['5/36', false, '和为 6 或 8 才是 5 种；和为 7 有 6 种情况。']]
    }
  },

  '数-03-01': {
    id: 'MATH-XB1-SPACEVEC-01', cid: '数-03-01', subject: '数学', subjectKey: 'math', bookLabel: '选择性必修第一册',
    short: '空间向量与立体几何',
    title: '空间向量：把立体几何变成坐标运算',
    eyebrow: '3D VECTORS · 空间向量与立体几何',
    lead: '建立空间直角坐标系后，线线角、线面角、二面角都能交给向量公式。拖动三维向量的坐标，检查数量积、法向量与点到平面距离怎样随坐标改变。',
    goals: ['进行空间向量的线性运算与坐标运算', '用叉积/待定系数求平面法向量', '用向量公式求空间角与点到平面距离'],
    boundary: '叉积 u×v 只适用于三维向量；零向量与共线向量不能张成平面。向量法求线面角时方向向量与法向量夹角的正弦/余弦关系要转换。',
    link: 'n·u=0 且 n·v=0 ⇒ n 是平面法向量；cos⟨u,v⟩=u·v/(|u||v|)。',
    dispute: '线面角 θ 与方向向量、法向量夹角 φ 互余：sinθ=|cosφ|，不是 cosθ=|cosφ|。',
    summary: '建系、写坐标、求法向量，再用数量积算角与距离；几何关系全部翻译成代数方程。',
    tasks: [
      {
        name: '空间向量坐标运算', leaves: [0], engine: 'geom.vec3', title: '三维坐标中的向量加减与模长',
        init: { op: 0 }, sliders: [['ax', 'u 的 x 分量', -3, 3, 1, 2], ['ay', 'u 的 y 分量', -3, 3, 1, 1], ['az', 'u 的 z 分量', -3, 3, 1, 0], ['bx', 'v 的 x 分量', -3, 3, 1, 0], ['by', 'v 的 y 分量', -3, 3, 1, 1], ['bz', 'v 的 z 分量', -3, 3, 1, 2]],
        presets: [['u=(2,1,0)，v=(0,1,2)', { ax: 2, ay: 1, az: 0, bx: 0, by: 1, bz: 2 }, '对应分量相加得 u+v=(2,2,2)；坐标运算与平面向量一致。'], ['u 与 v 同向共线', { ax: 1, ay: 1, az: 1, bx: 2, by: 2, bz: 2 }, 'v=2u，两向量共线；叉积为零，不能张成平面。'], ['垂直的坐标向量', { ax: 2, ay: 0, az: 0, bx: 0, by: 2, bz: 0 }, 'u·v=0，两向量垂直，分别沿 x 轴与 y 轴。'], ['一般斜向量', { ax: 2, ay: -1, az: 2, bx: 1, by: 2, bz: -1 }, '观察三个分量同时变化时空间方向的变化。']],
        tip: '拖动六个坐标滑块，看三维箭头 u、v 与 u+v 如何改变。',
        formula: 'u±v=(u_x±v_x, u_y±v_y, u_z±v_z)；|u|=√(u_x²+u_y²+u_z²)',
        verbal: '空间向量运算按坐标逐分量进行，几何上仍是平行四边形法则。',
        legend: '<span class="legend-pill"><i class="legend-line" style="background:#4fdcf7"></i>u</span><span class="legend-pill"><i class="legend-line" style="background:#e879f9"></i>v</span><span class="legend-pill"><i class="legend-line" style="background:#ffd166"></i>u+v</span>'
      },
      {
        name: '数量积与空间夹角', leaves: [1, 2], engine: 'geom.vec3', init: { op: 1 }, title: 'u·v=|u||v|cosθ：空间夹角也靠数量积',
        sliders: [['ax', 'u 的 x 分量', -3, 3, 1, 2], ['ay', 'u 的 y 分量', -3, 3, 1, 1], ['az', 'u 的 z 分量', -3, 3, 1, 0], ['bx', 'v 的 x 分量', -3, 3, 1, 0], ['by', 'v 的 y 分量', -3, 3, 1, 1], ['bz', 'v 的 z 分量', -3, 3, 1, 2]],
        presets: [['垂直：u·v=0', { ax: 2, ay: 0, az: 0, bx: 0, by: 0, bz: 3 }, '点积为 0，两向量垂直，夹角 90°。'], ['同向锐角', { ax: 1, ay: 1, az: 0, bx: 1, by: 0, bz: 0 }, '点积=1，|u|=√2，|v|=1，cosθ=1/√2，θ=45°。'], ['反向钝角', { ax: 1, ay: 0, az: 0, bx: -2, by: 0, bz: 0 }, '点积为负，两向量反向，夹角 180°。'], ['二面角的法向量', { ax: 1, ay: 0, az: 1, bx: 0, by: 1, bz: -1 }, '两个法向量夹角与二面角相等或互补，需结合图形判断锐钝。']],
        tip: '拖动坐标观察点积正负与夹角大小；空间角都可由数量积余弦公式求得。',
        formula: 'cos⟨u,v⟩ = (u·v)/(|u||v|)；线面角 sinθ=|u·n|/(|u||n|)',
        verbal: '数量积把空间角变成坐标计算；线面角用正弦、二面角用法向量夹角的补角判断。',
        legend: '<span class="legend-pill"><i class="legend-line" style="background:#4fdcf7"></i>u</span><span class="legend-pill"><i class="legend-line" style="background:#e879f9"></i>v</span><span class="legend-pill"><i class="legend-dot" style="background:#ffd166"></i>夹角 θ</span>'
      },
      {
        name: '法向量与平面', leaves: [1], engine: 'geom.vec3', init: { op: 2 }, title: '平面法向量 n = u × v：同时垂直于平面内两方向',
        sliders: [['ax', 'u 的 x 分量', -3, 3, 1, 2], ['ay', 'u 的 y 分量', -3, 3, 1, 1], ['az', 'u 的 z 分量', -3, 3, 1, 0], ['bx', 'v 的 x 分量', -3, 3, 1, 0], ['by', 'v 的 y 分量', -3, 3, 1, 1], ['bz', 'v 的 z 分量', -3, 3, 1, 2]],
        presets: [['u、v 张成斜面', { ax: 2, ay: 1, az: 0, bx: 0, by: 1, bz: 2 }, 'u×v=(2,−4,2)，n·u=4−4=0、n·v=−4+4=0，所以 n 同时垂直于 u、v，是平面的法向量。'], ['xOy 平面', { ax: 1, ay: 0, az: 0, bx: 0, by: 1, bz: 0 }, 'u、v 沿 x、y 轴，法向量 n=(0,0,1) 沿 z 轴。'], ['u、v 垂直时 |n|=|u||v|', { ax: 2, ay: 0, az: 0, bx: 0, by: 2, bz: 0 }, '两方向向量垂直，叉积模等于两者模长乘积。'], ['u、v 共线反例', { ax: 1, ay: 1, az: 1, bx: 2, by: 2, bz: 2 }, 'u、v 共线，u×v=0，无法确定唯一法向量。']],
        tip: '金色箭头是法向量 n=u×v；u、v 不共线时它同时垂直于平面内两个方向，共线时叉积为零。',
        formula: 'n=u×v；n·u=0，n·v=0；平面方程 n·(x−x₀)=0',
        verbal: '两个不共线方向向量叉积得到法向量；法向量是求线面角、二面角的核心。',
        legend: '<span class="legend-pill"><i class="legend-line" style="background:#4fdcf7"></i>平面内方向 u</span><span class="legend-pill"><i class="legend-line" style="background:#e879f9"></i>v</span><span class="legend-pill"><i class="legend-line" style="background:#ffd166"></i>法向量 n</span>'
      },
      {
        name: '点到平面的向量距离', leaves: [3], engine: 'geom.vec3', init: { op: 3 }, title: 'd = |AP·n| / |n|：距离就是投影长度',
        sliders: [['ax', '平面方向 u 的 x 分量', -3, 3, 1, 2], ['ay', 'u 的 y 分量', -3, 3, 1, 1], ['az', 'u 的 z 分量', -3, 3, 1, 0], ['bx', '平面方向 v 的 x 分量', -3, 3, 1, 0], ['by', 'v 的 y 分量', -3, 3, 1, 1], ['bz', 'v 的 z 分量', -3, 3, 1, 2], ['px', '点 P 的 x 坐标', -3, 3, 1, 1], ['py', '点 P 的 y 坐标', -3, 3, 1, 2], ['pz', '点 P 的 z 坐标', -3, 3, 1, 1]],
        presets: [['P 在平面外', { ax: 2, ay: 1, az: 0, bx: 0, by: 1, bz: 2, px: 1, py: 2, pz: 1 }, '红色垂线段长度就是点到平面的距离，等于 AP 在法向量方向上的投影绝对值。'], ['P 落在平面内', { ax: 1, ay: 0, az: 0, bx: 0, by: 1, bz: 0, px: 2, py: 2, pz: 0 }, 'P 在 z=0 平面内，AP·n=0，距离为 0。'], ['P 在法线方向', { ax: 1, ay: 0, az: 0, bx: 0, by: 1, bz: 0, px: 0, py: 0, pz: 2 }, 'P=(0,0,2)，到 xOy 平面距离为 2。'], ['斜投影对比', { ax: 2, ay: 1, az: 0, bx: 0, by: 1, bz: 2, px: -1, py: 2, pz: 1 }, 'AP 不与平面垂直，但它在法向量上的投影长度仍等于距离。']],
        tip: '金色平面由 u、v 张成，金色箭头为法向量 n，点 P 到平面的红色垂线段即距离。',
        formula: 'd = |AP·n| / |n|（A 为平面内任一点，n 为平面法向量）',
        verbal: '点到平面的距离就是斜线段在法向量方向上的投影长度，垂线段最短。',
        legend: '<span class="legend-pill"><i class="legend-line" style="background:#ffd166"></i>法向量 n</span><span class="legend-pill"><i class="legend-line" style="background:#ff7a5c"></i>点到平面距离</span>'
      }
    ],
    predict: {
      q: '两个非零空间向量 u、v 满足 u·v=0，则它们的夹角是：',
      opts: [['90°（互相垂直）', true, 'u·v=|u||v|cosθ=0，|u|、|v| 非零，所以 cosθ=0，θ=90°。'], ['0°（同向共线）', false, '同向共线时点积为正，不是 0；点积为 0 对应垂直。'], ['180°（反向共线）', false, '反向共线时点积为负，不是 0。']],
      result: 'u·v=0 且向量非零 ⇒ 夹角 90°。'
    },
    quiz: {
      q: '棱长为 1 的正方体中，从顶点 (0,0,0) 到 (1,1,1) 的体对角线长度是：',
      opts: [['√3', true, '空间两点距离 √(1²+1²+1²)=√3，即体对角线长。'], ['√2', false, '√2 是面对角线长，体对角线还要加上第三个方向的 1²。'], ['3', false, '距离是平方和开根号，不是平方和本身。']]
    }
  },

  '数-03-02': {
    id: 'MATH-XB1-LINECIRC-02', cid: '数-03-02', subject: '数学', subjectKey: 'math', bookLabel: '选择性必修第一册',
    short: '直线和圆的方程',
    title: '直线与圆：斜率、距离和位置关系',
    eyebrow: 'LINES & CIRCLES · 直线和圆的方程',
    lead: '倾斜角决定斜率，距离决定位置关系。拖动直线的倾角、截距与圆的半径，让几何法（d 与 r）和代数法（判别式 Δ）同时给出答案，并推广到两圆位置关系。',
    goals: ['在倾斜角与斜率之间转换并识别斜率不存在', '用几何法与代数法判断直线与圆的位置关系', '判断两圆位置关系并计算公共弦长与切线长'],
    boundary: '倾斜角 α∈[0°,180°)，α=90° 时斜率不存在；几何法比较 d 与 r 只适用于圆，代数法联立时注意二次项系数不为零。',
    link: 'd=|b|/√(k²+1)（或竖直时 d=|b|）；相切 d=r ⇔ Δ=0；相交 d<r ⇔ Δ>0。',
    dispute: '斜率不存在不等于直线不存在；竖直直线 x=b 不能写成 y=kx+b。',
    summary: '斜率看倾角、位置看 d 与 r、相交算弦长用 2√(r²−d²)；两圆看圆心距与半径和差。',
    tasks: [
      {
        name: '倾斜角与斜率', leaves: [0, 1], engine: 'geom.line', title: '直线的倾斜角 α 与斜率 k=tanα',
        sliders: [['deg', '倾斜角 α（度）', 0, 180, 5, 50], ['b', '截距 b（或竖直直线 x=b）', -4, 4, 0.5, 1]],
        presets: [['α=45°，k=1', { deg: 45, b: 1 }, '倾斜角 45°，斜率 tan45°=1，直线 y=x+1。'], ['α=135°，k=−1', { deg: 135, b: 1 }, '钝角倾斜角斜率为负，tan135°=−1。'], ['α=90°：斜率不存在', { deg: 90, b: 2 }, '直线 x=2 垂直于 x 轴，倾斜角 90°，斜率不存在，点斜式/斜截式都失效。'], ['α 接近 90°：斜率剧烈变化', { deg: 85, b: 0 }, 'α 越接近 90°，|tanα| 越大，斜率变化越快，但不是单调关系：0°到 90°递增，90°到 180°也递增。'], ['过原点的直线', { deg: 30, b: 0 }, 'b=0 时直线过原点，斜率 tan30°≈0.577。']],
        tip: '拖动倾斜角 α 与截距 b；α=90° 时直线变成竖直 x=b，斜率显示“不存在”。',
        formula: 'k=tanα（α≠90°）；点斜式 y−y₀=k(x−x₀)；斜截式 y=kx+b',
        verbal: '倾斜角定方向，斜率是倾斜角的正切；倾斜角为 90° 时直线竖直、斜率不存在。',
        legend: '<span class="legend-pill"><i class="legend-line" style="background:#4fdcf7"></i>直线</span><span class="legend-pill"><i class="legend-line" style="background:#ffd166"></i>Δx=1, Δy=k</span><span class="legend-pill"><i class="legend-line" style="background:#7ef0b2"></i>倾斜角 α</span>'
      },
      {
        name: '直线与圆：几何法 vs 代数法', leaves: [2], engine: 'geom.circleline', title: '圆与直线：比较 d 与 r，或看 Δ 符号',
        sliders: [['r', '圆半径 r', 1, 5, 0.1, 3], ['k', '直线斜率 k', -2, 2, 0.05, 0.75], ['b', '直线截距 b', -6, 6, 0.1, 2.5], ['vert', '竖直直线 x=b（0/1）', 0, 1, 1, 0]],
        presets: [['相交：d<r', { r: 3, k: 0.75, b: 2.5, vert: 0 }, 'd=2<r=3，直线与圆相交于两点，弦长=2√(r²−d²)=2√5。'], ['相切：d=r', { r: 3, k: 0.75, b: 3.75, vert: 0 }, 'd=3=r，Δ=0，直线与圆相切，只有一个公共点。'], ['相离：d>r', { r: 3, k: 0.75, b: 5, vert: 0 }, 'd=4>r=3，没有公共点，Δ<0。'], ['竖直相切 x=3', { r: 3, k: 0.75, b: 3, vert: 1 }, '竖直直线 x=3 到圆心距离 d=3=r，相切于 (3,0)。'], ['竖直相割 x=1.5', { r: 3, k: 0.75, b: 1.5, vert: 1 }, 'd=1.5<r，竖直直线穿过圆，弦长=2√(9−2.25)=3√3。']],
        tip: '青色圆半径 r；金色直线、红色虚线 d；金色弦是相交弦。拖 k、b 或切换竖直。',
        formula: 'd=|b|/√(k²+1)；d<r ⇔ Δ>0（相交）；d=r ⇔ Δ=0（相切）；d>r ⇔ Δ<0（相离）',
        verbal: '几何法算圆心到直线距离 d 与 r 比大小；代数法联立消元看 Δ 的符号，两者结论一致。',
        legend: '<span class="legend-pill"><i class="legend-line" style="background:#ffd166"></i>直线</span><span class="legend-pill"><i class="legend-line dashed" style="background:#ff7a5c"></i>圆心到直线距离 d</span><span class="legend-pill"><i class="legend-line" style="background:#ffd166"></i>相交弦</span>'
      },
      {
        name: '圆与圆的位置关系', leaves: [3], engine: 'geom.circlecircle', title: '两圆：圆心距 d 与 R+r、|R−r| 比较',
        sliders: [['R', '圆 O₁ 半径 R', 1, 4, 0.1, 3], ['r', '圆 O₂ 半径 r', 1, 4, 0.1, 1.5], ['d', '圆心距 d', 0, 7, 0.1, 3]],
        presets: [['相交：公共弦', { R: 3, r: 1.5, d: 3 }, '|R−r|=1.5<d=3<R+r=4.5，两圆相交，公共弦垂直于连心线。'], ['外切：d=R+r', { R: 3, r: 1.5, d: 4.5 }, 'd=4.5=R+r，两圆外切，有一个公共点。'], ['内切：d=|R−r|', { R: 3, r: 1.5, d: 1.5 }, 'd=1.5=R−r，小圆内切于大圆。'], ['外离：d>R+r', { R: 2, r: 1, d: 5 }, 'd=5>3，两圆外离，有 4 条公切线（含 2 条外公切线）。'], ['内含：d<|R−r|', { R: 4, r: 1, d: 1 }, 'd=1<3，小圆完全在大圆内部，无公共点。']],
        tip: '拖动 d 或半径改变相对位置；相交时金色线段是公共弦。',
        formula: '相交：|R−r|<d<R+r；外切 d=R+r；内切 d=|R−r|；外离 d>R+r；内含 d<|R−r|',
        verbal: '两圆位置关系由圆心距 d 与 R+r、|R−r| 的大小关系决定；相交时连心线垂直平分公共弦。',
        legend: '<span class="legend-pill"><i class="legend-line" style="background:#ffd166"></i>公共弦</span><span class="legend-pill"><i class="legend-line" style="background:#4fdcf7"></i>O₁ 圆</span><span class="legend-pill"><i class="legend-line" style="background:#e879f9"></i>O₂ 圆</span>'
      }
    ],
    predict: {
      q: '直线 x=2 的斜率是：',
      opts: [['不存在', true, '直线 x=2 垂直于 x 轴，倾斜角为 90°，tan90° 无意义，所以斜率不存在。'], ['0', false, '斜率为 0 是水平直线 y=常数，不是竖直直线。'], ['2', false, '2 是直线在 x 轴上的截距/位置，不是斜率。']],
      result: '竖直直线倾斜角为 90°，斜率不存在。'
    },
    quiz: {
      q: '圆 x²+y²=25 与直线 3x+4y−15=0 的位置关系及相交时弦长是：',
      opts: [['相交，弦长 8', true, 'd=|−15|/√(3²+4²)=3<r=5，相交；弦长=2√(r²−d²)=2√(25−9)=8。'], ['相切，弦长 0', false, 'd=3 而 r=5，d<r 不是相切；相切需要 d=r。'], ['相离，没有弦', false, 'd=3<5，直线穿过圆，有两个交点，存在弦。']]
    }
  },

  '数-03-03': {
    id: 'MATH-XB1-CONIC-01', cid: '数-03-03', subject: '数学', subjectKey: 'math', bookLabel: '选择性必修第一册',
    short: '圆锥曲线的方程',
    title: '圆锥曲线：为什么都绕不开“到定点的距离”？',
    eyebrow: 'CONIC SECTIONS · 椭圆、双曲线、抛物线',
    lead: '一个定义串起三种曲线：到定点距离与到定直线距离之比为常数 e。拖动离心率 e、参数与动点，观察椭圆、双曲线、抛物线如何统一，并用弦长与中点把直线与曲线联立起来。',
    goals: ['由椭圆定义与 a、b、c 关系求离心率', '识别双曲线渐近线与抛物线焦点准线', '联立直线与椭圆求弦长和中点'],
    boundary: '本课以焦点在 x 轴的标准方程为例；焦点在 y 轴时方程与渐近线形式需相应交换。弦长计算要求二次项系数不为零且 Δ>0。',
    link: '椭圆：|PF₁|+|PF₂|=2a，c²=a²−b²，e=c/a<1；双曲线：||PF₁|−|PF₂||=2a，c²=a²+b²，e>1；抛物线：|PF|=d(P,l)，e=1。',
    dispute: '椭圆的 b²=a²−c²，双曲线是 b²=c²−a²；不要混用。离心率 e 越大椭圆越扁，但双曲线两支越张开。',
    summary: '焦点、准线、离心率把三种圆锥曲线统一；联立直线方程后用韦达定理求弦长与中点。',
    tasks: [
      {
        name: '椭圆定义与离心率', leaves: [0, 3], engine: 'geom.conic', kind: 'ellipse', title: '椭圆：|PF₁|+|PF₂|=2a，e=c/a 决定扁圆',
        sliders: [['a', '长半轴 a', 1.5, 4.5, 0.1, 4], ['e', '离心率 e', 0, 0.92, 0.02, 0.6], ['theta', '动点 P 的离心角 θ（度）', 0, 360, 5, 55]],
        presets: [['e=0：圆', { a: 3, e: 0, theta: 45 }, 'e=0 时 c=0，两焦点重合于中心，b=a，椭圆变成圆。'], ['e=0.6：标准椭圆', { a: 4, e: 0.6, theta: 55 }, 'a=4，c=2.4，b=√(16−5.76)=3.2；|PF₁|+|PF₂| 恒为 8。'], ['e=0.9：很扁', { a: 4, e: 0.9, theta: 40 }, 'e 越接近 1，b 越小，椭圆越扁；焦点越靠近长轴端点。'], ['焦点三角形面积', { a: 4, e: 0.6, theta: 90 }, 'P 在短轴端点时，焦点三角形面积 = b×c = 3.2×2.4 = 7.68。']],
        tip: '金色两段为焦半径 PF₁、PF₂；两段长度随 P 移动但和恒为 2a；品红虚线为准线。',
        formula: '|PF₁|+|PF₂|=2a；b²=a²−c²；e=c/a；准线 x=±a²/c',
        verbal: '椭圆上点到两焦点距离之和为定值 2a，离心率刻画“扁”的程度。',
        legend: '<span class="legend-pill"><i class="legend-dot" style="background:#ff7a5c"></i>焦点 F₁、F₂</span><span class="legend-pill"><i class="legend-line" style="background:#ffd166"></i>焦半径</span><span class="legend-pill"><i class="legend-line dashed" style="background:#e879f9"></i>准线</span>'
      },
      {
        name: '双曲线与渐近线', leaves: [1], engine: 'geom.conic', kind: 'hyperbola', title: '双曲线：c²=a²+b²，渐近线定骨架',
        sliders: [['a', '实半轴 a', 0.8, 3, 0.1, 2], ['b', '虚半轴 b', 0.5, 3, 0.1, 1.6], ['u', '动点参数 u', -1.7, 1.7, 0.05, 0.8]],
        presets: [['标准双曲线 a=2，b=1.6', { a: 2, b: 1.6, u: 0.8 }, 'c=√(4+2.56)=2.56，e=1.28；渐近线 y=±0.8x。'], ['等轴双曲线 a=b', { a: 2, b: 2, u: 0.7 }, 'a=b 时渐近线互相垂直 y=±x，离心率 e=√2；两渐近线夹角 90°。'], ['b 大：开口更开阔', { a: 1.2, b: 2.6, u: 0.7 }, 'b/a 越大，渐近线越陡，双曲线张口越大，e 越大。'], ['b 小：贴近 x 轴', { a: 2.4, b: 0.9, u: 0.8 }, 'b/a 越小，渐近线越平缓，两支贴近实轴。']],
        tip: '品红虚线为两条渐近线；金色折线为 PF₁、PF₂，长度之差恒为 2a。',
        formula: 'x²/a²−y²/b²=1；c²=a²+b²；e=c/a>1；渐近线 y=±(b/a)x',
        verbal: '双曲线两支沿渐近线方向无限延伸，实轴在焦点所在轴上，c 最大。',
        legend: '<span class="legend-pill"><i class="legend-line dashed" style="background:#e879f9"></i>渐近线</span><span class="legend-pill"><i class="legend-line" style="background:#ffd166"></i>焦半径差 = 2a</span>'
      },
      {
        name: '抛物线定义：焦点与准线', leaves: [2], engine: 'geom.conic', kind: 'parabola', title: '抛物线：到焦点距离 = 到准线距离',
        sliders: [['p', '焦准距 p（焦点到准线距离）', 0.5, 3, 0.1, 1.6], ['theta', '动点参数 t（y=pt）', -2.2, 2.2, 0.1, 1.4]],
        presets: [['p=1.6：标准开口向右', { p: 1.6, theta: 1.4 }, '焦点 (0.8,0)，准线 x=−0.8；y²=3.2x，P 到焦点距离等于到准线距离。'], ['p 增大：张口变宽', { p: 2.8, theta: 1.4 }, 'p 越大，焦点越远，相同 x 处抛物线张得越开。'], ['p 减小：更贴近 y 轴', { p: 0.8, theta: 1.4 }, 'p 小，焦点靠近顶点，抛物线较窄。'], ['P 在顶点', { p: 1.6, theta: 0.05 }, 't=0 时 P 在顶点 (0,0)，到焦点与准线距离都等于 p/2。']],
        tip: '金色线段 PF 与绿色线段 PD（到准线）长度始终相等：PF=√((x−p/2)²+y²)=x+p/2=PD。',
        formula: 'y²=2px（p>0）；焦点(p/2,0)；准线 x=−p/2；|PF|=x_P+p/2',
        verbal: '抛物线上的点到焦点与准线等距，离心率恒为 1；p 决定开口宽度。',
        legend: '<span class="legend-pill"><i class="legend-dot" style="background:#ff7a5c"></i>焦点 F</span><span class="legend-pill"><i class="legend-line dashed" style="background:#e879f9"></i>准线</span><span class="legend-pill"><i class="legend-line" style="background:#7ef0b2"></i>PD = PF</span>'
      },
      {
        name: '直线与椭圆：弦长与中点', leaves: [4], engine: 'geom.conic', kind: 'ellipse', mode: 'chord', title: '联立直线 y=kx+m 与椭圆，求弦长与中点',
        sliders: [['a', '长半轴 a', 2, 4.5, 0.1, 4], ['e', '离心率 e', 0, 0.85, 0.02, 0.6], ['k', '直线斜率 k', -2, 2, 0.05, 0.5], ['m', '直线截距 m', -4, 4, 0.1, 0.8]],
        presets: [['相交弦', { a: 4, e: 0.6, k: 0.5, m: 0.8 }, 'Δ>0，直线与椭圆交于 A、B 两点；弦长公式 √(1+k²)|x₁−x₂|。'], ['相切：Δ=0', { a: 4, e: 0.6, k: 0.6, m: 4 }, 'm²=16=a²k²+b²=16×0.36+10.24，Δ=0：直线 y=0.6x+4 与椭圆相切于 (−2.4, 2.56)，弦长退化为 0。'], ['相离：Δ<0', { a: 4, e: 0.6, k: 0.5, m: 5.5 }, '直线在椭圆外，Δ<0，没有公共点。'], ['过中心的弦', { a: 4, e: 0.6, k: 0.5, m: 0 }, 'm=0 时弦过原点，中点就是椭圆中心 (0,0)。']],
        tip: '金色线段为弦 AB，红点为弦中点 M；拖动 k、m 观察 Δ 与弦长的变化。',
        formula: '联立消元得 Ax²+Bx+C=0；弦长=√(1+k²)·|x₁−x₂|=√(1+k²)·√Δ/|A|',
        verbal: '联立后看 Δ 判断位置关系；弦长用韦达定理与 √(1+k²)，中点是两交点坐标平均。',
        legend: '<span class="legend-pill"><i class="legend-line" style="background:#ffd166"></i>弦 AB</span><span class="legend-pill"><i class="legend-dot" style="background:#ff7a5c"></i>弦中点 M</span>'
      }
    ],
    predict: {
      q: '椭圆 x²/25+y²/9=1 的半焦距 c 与离心率 e 分别是：',
      opts: [['c=4，e=0.8', true, 'a²=25，b²=9，c²=a²−b²=16，c=4；e=c/a=4/5=0.8。'], ['c=8，e=0.8', false, '8 是焦距 2c，半焦距 c=4。'], ['c=4，e=0.6', false, 'e=c/a=4/5=0.8，不是 0.6（0.6 是 b/a=3/5）。']],
      result: 'c=√(25−9)=4，e=c/a=4/5=0.8。'
    },
    quiz: {
      q: '双曲线 x²/9−y²/16=1 的渐近线方程是：',
      opts: [['y=±(4/3)x', true, 'a=3，b=4，渐近线 y=±(b/a)x=±(4/3)x。'], ['y=±(3/4)x', false, '把 b/a 顺序写反了；a=3 是 x² 分母的平方根，b=4，应为 4/3。'], ['y=±(16/9)x', false, '这是 b²/a²，不是 b/a；渐近线斜率是 4/3。']]
    }
  },

  '数-04-01': {
    id: 'MATH-XB2-SERIES-01', cid: '数-04-01', subject: '数学', subjectKey: 'math', bookLabel: '选择性必修第二册',
    short: '数列',
    title: '数列：离散的函数，递推的秩序',
    eyebrow: 'SEQUENCES · 等差数列与等比数列',
    lead: '数列是定义在正整数集上的函数，图像是一串离散的点。拖住首项、公差/公比与项数，观察通项、求和与递推结构怎样连成一条线，再理解错位相减与数学归纳法。',
    goals: ['把数列看作离散函数并读出递推关系', '推导等差数列通项与倒序相加求和', '区分等比数列 q=1 边界并用错位相减、裂项相消求和'],
    boundary: '等比数列求和公式要求 q≠1；q=1 时 Sₙ=na₁。错位相减适用于“等差×等比”型通项，裂项相消需保证裂项恒等。',
    link: '等差：aₙ=a₁+(n−1)d，Sₙ=n(a₁+aₙ)/2；等比：aₙ=a₁qⁿ⁻¹，Sₙ=a₁(1−qⁿ)/(1−q)（q≠1）。',
    dispute: '等比数列公比 q 可以为负，此时项正负交替；q=1 是常数列，不能套求和分式。',
    summary: '等差数列看恒定差，等比数列看恒定比；求和先看结构：倒序相加、错位相减、裂项相消各有适用场景。',
    tasks: [
      {
        name: '数列是离散函数', leaves: [0], engine: 'plot.curve', discrete: true, title: 'aₙ=a₁+(n−1)d：离散点列与一次函数',
        sliders: [['a1', '首项 a₁', -3, 5, 0.5, 1], ['d', '公差 d', -2, 3, 0.25, 1.5], ['n', '当前项 n', 1, 8, 1, 4]],
        xmin: 1, xmax: 8, ymin: -4, ymax: 14, termKey: 'n', showValues: true,
        presets: [['a₁=1，d=1.5', { a1: 1, d: 1.5, n: 4 }, '通项 aₙ=1+1.5(n−1)，图像是直线 y=1.5x−0.5 上的离散点。'], ['递减数列', { a1: 5, d: -1, n: 4 }, 'd<0 时数列递减，点列向右下方排列。'], ['常数列 d=0', { a1: 2, d: 0, n: 5 }, 'd=0 时所有项相等，是公差为 0 的等差数列。'], ['摆动？一次递推不会摆动', { a1: 2, d: 0.5, n: 6 }, '等差数列的点永远在同一直线上，不会上下摆动；递推 aₙ₊₁=aₙ+d 保持恒定差。']],
        tip: '金色大点表示当前项 aₙ；拖动 n 与 d 观察点列如何沿直线排列。',
        f: function (x, s) { return s.a1 + (x - 1) * s.d; },
        formula: 'aₙ=a₁+(n−1)d；递推 aₙ₊₁−aₙ=d（常数）',
        verbal: '等差数列是“差恒定”的离散函数，图像落在一条直线上；首项定起点、公差定斜率。',
        legend: '<span class="legend-pill"><i class="legend-dot" style="background:#ffd166"></i>当前项 aₙ</span><span class="legend-pill"><i class="legend-dot" style="background:#4fdcf7"></i>数列各项</span>'
      },
      {
        name: '倒序相加与等差数列求和', leaves: [1], engine: 'plot.curve', discrete: true, title: 'Sₙ=n(a₁+aₙ)/2：倒序相加的几何图景',
        sliders: [['a1', '首项 a₁', -3, 5, 0.5, 1], ['d', '公差 d', -2, 3, 0.25, 1.5], ['n', '当前项 n', 1, 8, 1, 6]],
        xmin: 1, xmax: 8, ymin: 0, ymax: 16, termKey: 'n', sum: true,
        presets: [['a₁=1，d=1.5，n=6', { a1: 1, d: 1.5, n: 6 }, '前 6 项和 S₆=6×(1+8.5)/2=28.5；首尾配对 (1+8.5)、(2.5+7)…每对和相等。'], ['递减数列求和', { a1: 5, d: -1, n: 6 }, 'S₆=6×(5+0)/2=15，倒序相加仍成立。'], ['n 增大', { a1: 1, d: 1, n: 8 }, 'n 越大，点列越高，Sₙ 按二次函数增长。'], ['d=0：常数列求和', { a1: 2, d: 0, n: 5 }, 'Sₙ=na₁，此时倒序相加只是复制。']],
        tip: '蓝色点列是各项；读数给出当前项与前 n 项和，倒序相加把每一项与倒数项配成相等和。',
        f: function (x, s) { return s.a1 + (x - 1) * s.d; },
        read: function (s, base) { var n = Math.round(s.n), an = s.a1 + (n - 1) * s.d, Sn = n * (s.a1 + an) / 2; return { phen: '前 ' + n + ' 项可首尾配对，每对之和都等于 a₁+aₙ', num: 'a₁=' + fmt(s.a1, 2) + '，aₙ=' + fmt(an, 2) + '，前 ' + n + ' 项和 Sₙ=' + fmt(Sn, 3) + '＝' + n + '×(' + fmt(s.a1, 2) + '+' + fmt(an, 2) + ')/2' }; },
        formula: 'Sₙ=n(a₁+aₙ)/2=na₁+n(n−1)d/2',
        verbal: '倒序相加：正着写一遍、倒着写一遍，相加时每一列的和都等于首项加末项。',
        legend: '<span class="legend-pill"><i class="legend-dot" style="background:#ffd166"></i>当前项 aₙ</span><span class="legend-pill"><i class="legend-dot" style="background:#4fdcf7"></i>数列各项</span>'
      },
      {
        name: '等比数列与 q=1 边界', leaves: [2], engine: 'plot.curve', discrete: true, title: 'aₙ=a₁qⁿ⁻¹：等比数列的爆炸、衰减与摆动',
        sliders: [['a1', '首项 a₁', 0.5, 4, 0.5, 1], ['q', '公比 q', -1.5, 2, 0.1, 2], ['n', '当前项 n', 1, 8, 1, 4]],
        xmin: 1, xmax: 8, ymin: -6, ymax: 26, termKey: 'n', showValues: true,
        presets: [['q=2：指数增长', { a1: 1, q: 2, n: 4 }, '1,2,4,8,… 每项乘 2；点列按指数上升。'], ['q=0.5：衰减到 0', { a1: 4, q: 0.5, n: 4 }, '4,2,1,0.5,… 逐渐趋近 0 但不等于 0。'], ['q=1：常数列', { a1: 2, q: 1, n: 5 }, '所有项等于首项 2；求和公式分母 1−q=0，必须单独处理 Sₙ=na₁。'], ['q=−1：摆动数列', { a1: 2, q: -1, n: 4 }, '2,−2,2,−2,… 在正负之间摆动，正负交替。'], ['q=−1.5：振幅发散', { a1: 1, q: -1.5, n: 4 }, '绝对值越来越大且符号交替，既非单调也非收敛。']],
        tip: '拖动公比 q 观察图像：q>1 爆炸增长，0<q<1 衰减，q<0 正负摆动，q=1 常数列。',
        f: function (x, s) { return s.a1 * Math.pow(s.q, x - 1); },
        read: function (s, base) { var n = Math.round(s.n), an = s.a1 * Math.pow(s.q, n - 1); var Sn = Math.abs(s.q - 1) < 1e-9 ? n * s.a1 : s.a1 * (1 - Math.pow(s.q, n)) / (1 - s.q); return { phen: Math.abs(s.q - 1) < 1e-9 ? 'q=1：常数列，每项都等于 a₁，不能用分式求和公式' : s.q > 0 ? (s.q > 1 ? 'q>1：每项乘大于 1 的数，绝对值爆炸增长' : '0<q<1：每项乘以小于 1 的正数，衰减趋于 0') : 'q<0：正负交替摆动，|q|>1 时振幅发散', num: 'a₁=' + fmt(s.a1, 2) + '，q=' + fmt(s.q, 2) + '，aₙ=' + fmt(an, 3) + '，前 n 项和 Sₙ=' + fmt(Sn, 3) + (Math.abs(s.q - 1) < 1e-9 ? '（q=1 用 Sₙ=na₁）' : '') }; },
        formula: 'aₙ=a₁qⁿ⁻¹；q≠1 时 Sₙ=a₁(1−qⁿ)/(1−q)，q=1 时 Sₙ=na₁',
        verbal: '等比数列由首项和公比决定；公比的正负、与 1 的大小决定增长、衰减或摆动，求和认定 q=1 边界。',
        legend: '<span class="legend-pill"><i class="legend-dot" style="background:#ffd166"></i>当前项 aₙ</span><span class="legend-pill"><i class="legend-dot" style="background:#4fdcf7"></i>数列各项</span>'
      },
      {
        name: '错位相减与裂项相消', leaves: [3], engine: 'plot.curve', discrete: true, title: '结构透视：错位相减与裂项相消',
        sliders: [['seq', '结构：0 等差×等比 / 1 裂项', 0, 1, 1, 0], ['q', '公比 q（等差×等比型）', 0.5, 2, 0.1, 2], ['n', '当前项 n', 1, 8, 1, 5]],
        xmin: 1, xmax: 8, ymin: 0, ymax: function (s) { return s.seq === 1 ? 0.6 : 260; }, termKey: 'n', sum: true,
        presets: [['aₙ=n·2ⁿ⁻¹：错位相减', { seq: 0, q: 2, n: 5 }, '通项是“等差×等比”，乘公比 q 后与原式错位相减，中间项成等比数列求和；n=5 时 a₅=80，S₅=129。'], ['q=0.5：收敛型', { seq: 0, q: 0.5, n: 5 }, '0<q<1 时 aₙ=n·qⁿ⁻¹ 先短暂增大（或持平）后递减趋于 0，Sₙ 有界并收敛于 1/(1−q)²=4。'], ['q=1：等差型', { seq: 0, q: 1, n: 6 }, 'q=1 时 aₙ=n，退化为等差数列，用倒序相加得 Sₙ=n(n+1)/2。'], ['裂项相消：1/[n(n+1)]', { seq: 1, q: 0.99, n: 8 }, '切换为裂项型：aₙ=1/[n(n+1)]=1/n−1/(n+1)，前 8 项和只剩 1−1/9=8/9≈0.8889。']],
        tip: '切换“结构”滑块（0 等差×等比 / 1 裂项）：读数同时给出 aₙ 与 Sₙ，思考中间项如何“错位”或“抵消”。',
        f: function (x, s) { return s.seq === 1 ? 1 / (x * (x + 1)) : x * Math.pow(s.q, x - 1); },
        read: function (s, base) { var n = Math.round(s.n), q = s.q; if (s.seq === 1) { var an0 = 1 / (n * (n + 1)), Sn0 = 1 - 1 / (n + 1); return { phen: '裂项相消：aₙ=1/[n(n+1)]=1/n−1/(n+1)，逐项相加时中间项两两抵消', num: 'aₙ=1/[' + n + '×' + (n + 1) + ']=' + fmt(an0, 4) + '，Sₙ=1−1/' + (n + 1) + '=' + fmt(Sn0, 4) + '（=n/(n+1)）；只剩首项 1 与末项 −1/(n+1)' }; } var qn = Math.pow(q, n), Sn2; if (Math.abs(q - 1) < 1e-9) Sn2 = n * (n + 1) / 2; else Sn2 = (1 - (n + 1) * qn + n * Math.pow(q, n + 1)) / ((1 - q) * (1 - q)); return { phen: Math.abs(q - 1) < 1e-9 ? 'q=1 时 aₙ=n，退化为等差数列，可用倒序相加' : 'aₙ=n·qⁿ⁻¹ 是等差×等比型：乘 q 后与原式错位相减', num: 'aₙ=n·qⁿ⁻¹=' + fmt(n * Math.pow(q, n - 1), 3) + '，Sₙ=' + fmt(Sn2, 3) + '，qⁿ=' + fmt(qn, 4) }; },
        formula: '错位相减：Sₙ−qSₙ 化为等比求和；裂项：1/[n(n+1)]=1/n−1/(n+1)',
        verbal: '错位相减用于“等差×等比”，裂项相消把每项拆成相邻两项之差，让中间项抵消。',
        legend: '<span class="legend-pill"><i class="legend-dot" style="background:#ffd166"></i>当前项 aₙ</span><span class="legend-pill"><i class="legend-dot" style="background:#4fdcf7"></i>aₙ=n·qⁿ⁻¹</span>'
      }
    ],
    predict: {
      q: '等差数列 {aₙ} 中，a₁=2，d=3，则 a₅=：',
      opts: [['14', true, 'a₅=a₁+4d=2+4×3=14。'], ['15', false, 'n=5 时是加 4 个公差，不是 5 个：2+4×3=14。'], ['17', false, '这是 a₆=2+5×3=17，a₅ 应加 4 个公差。']],
      result: 'a₅=2+4×3=14。'
    },
    quiz: {
      q: '等比数列 {aₙ} 中，a₁=1，q=2，则前 5 项和 S₅=：',
      opts: [['31', true, 'S₅=a₁(1−2⁵)/(1−2)=1×(−31)/(−1)=31。'], ['32', false, '32 是 2⁵=32，是第 6 项，不是前 5 项和。'], ['16', false, '16 是 a₅ 或部分和，不是 S₅；逐项相加 1+2+4+8+16=31。']]
    }
  },

  '数-04-02': {
    id: 'MATH-XB2-DERIV-02', cid: '数-04-02', subject: '数学', subjectKey: 'math', bookLabel: '选择性必修第二册',
    short: '一元函数的导数及其应用',
    title: '导数及其应用：从割线到最优，只差一个极限',
    eyebrow: 'DERIVATIVES · 变化率与优化',
    lead: '平均变化率是割线斜率，让 h 趋于 0，割线贴向切线，斜率变成瞬时变化率。把导函数符号、原函数单调性、极值最值与实际优化放在同一条链上，导数就不再只是求导公式。',
    goals: ['从平均变化率过渡到瞬时变化率与切线斜率', '用导数符号判断单调区间、极值与最值', '建立实际优化问题的函数模型并求最值'],
    boundary: '可导必连续，连续不一定可导（如 y=|x| 在 x=0 处有尖角、无切线）。极值点要求导数变号，导数为 0 不一定是极值点。',
    link: 'f′(x₀)=lim(h→0)[f(x₀+h)−f(x₀)]/h；f′>0 递增，f′<0 递减，f′变号处取极值。',
    dispute: '“f′(x₀)=0”是极值的必要不充分条件，如 f(x)=x³ 在 x=0 处导数为 0 但不是极值点。',
    summary: '割线斜率取极限得切线斜率；导数符号控制单调性，变号点给极值，闭区间最值再比较端点。',
    tasks: [
      {
        name: '平均变化率与切线斜率', leaves: [0, 1], engine: 'plot.curve', title: '割线逼近切线：f(x)=Ax²+bx 在 x₀ 处',
        sliders: [['A', '二次项系数 A', -1.5, 2, 0.1, 0.8], ['b', '一次项系数 b', -3, 3, 0.1, 0], ['x0', '切点横坐标 x₀', -2.5, 2.5, 0.1, 0.8], ['h', '增量 h（割线步长）', -2, 2, 0.05, 1.2]],
        xmin: -3.5, xmax: 3.5, ymin: -4, ymax: 6, tangent: true,
        presets: [['h 较大：割线远离切线', { A: 0.8, b: 0, x0: 0.8, h: 1.2 }, 'h=1.2 时割线斜率与切线斜率仍有明显差距。'], ['h→0：割线贴向切线', { A: 0.8, b: 0, x0: 0.8, h: 0.1 }, 'h 缩小，割线绕 P 转动并趋近切线。'], ['h 为负：从左侧逼近', { A: 0.8, b: 0, x0: 0.8, h: -0.15 }, 'h<0 表示右侧点移到左侧，割线斜率仍趋近同一极限。'], ['二次函数：f′=2Ax+b', { A: -0.6, b: 1, x0: 0.5, h: 0.15 }, '求导得 f′(x)=2Ax+b，在 x₀ 处切线斜率就是 f′(x₀)。']],
        tip: '金色虚线是切线，红色虚线是割线 PQ；拖动 h 从 ±2 向 0 靠近，观察割线斜率读数逼近切线斜率。',
        f: function (x, s) { return s.A * x * x + s.b * x; },
        read: function (s, base) { var x0 = s.x0, y0 = s.A * x0 * x0 + s.b * x0, kt = 2 * s.A * x0 + s.b; if (Math.abs(s.h) < 1e-9) { return { phen: 'h=0 时 P、Q 两点重合，割线退化为一点；割线的极限位置才是切线', num: 'x₀=' + fmt(x0, 3) + '，f(x₀)=' + fmt(y0, 3) + '，切线斜率 f′(x₀)=2A x₀+b=' + fmt(kt, 3) + '；h=0 时割线斜率不存在，需取 h→0 的极限' }; } var x1 = x0 + s.h, y1 = s.A * x1 * x1 + s.b * x1, ks = (y1 - y0) / s.h; return { phen: '割线 PQ 随 h→0 绕点 P 转动，最终与切线重合', num: 'x₀=' + fmt(x0, 3) + '，f(x₀)=' + fmt(y0, 3) + '，h=' + fmt(s.h, 3) + '，f(x₀+h)=' + fmt(y1, 3) + '；切线斜率 f′(x₀)=' + fmt(kt, 3) + '，当前割线斜率=' + fmt(ks, 3) + '，差=' + fmt(Math.abs(ks - kt), 3) + (Math.abs(s.h) < 0.08 ? '（已经很接近切线）' : '') }; },
        formula: 'f′(x₀)=lim(h→0)[f(x₀+h)−f(x₀)]/h；二次函数 f′(x)=2Ax+b',
        verbal: '平均变化率是割线斜率，取极限得瞬时变化率即切线斜率；h 可正可负，极限必须唯一。',
        legend: '<span class="legend-pill"><i class="legend-line dashed" style="background:#ffd166"></i>切线（斜率 f′）</span><span class="legend-pill"><i class="legend-line dashed" style="background:#ff7a5c"></i>割线 PQ</span>'
      },
      {
        name: '求导与复合函数', leaves: [2], engine: 'plot.curve', title: '求导公式与复合链式法则：f(x)=A sin(ωx)',
        sliders: [['A', '振幅系数 A', 0.5, 2, 0.1, 1.2], ['w', '内层角频率 ω', 0.4, 2, 0.1, 1.2], ['x0', '求导点 x₀', -3, 3, 0.1, 0.6]],
        xmin: -3.5, xmax: 3.5, ymin: -2.5, ymax: 2.5, tangent: true,
        presets: [['A=1.2，ω=1.2', { A: 1.2, w: 1.2, x0: 0.6 }, 'f′(x)=Aω cos(ωx)=1.44cos(0.72)，链式法则要乘内层导数 ω。'], ['x₀=0：f′ 最大', { A: 1, w: 1, x0: 0 }, 'sin 在 0 处斜率为 1，乘 Aω 后切线斜率等于 Aω。'], ['x₀=π/2w 附近', { A: 1, w: 1, x0: 1.57 }, 'cos(π/2)=0，切线水平，对应正弦的波峰。'], ['漏乘 ω 的对比', { A: 1, w: 2, x0: 0 }, '内层 ω=2 时 f′=Aω cos(ωx)=2cos0=2，若漏乘 ω 会错算成 1。']],
        tip: '拖动 x₀、A、ω：切线斜率读数与公式 Aω cos(ωx₀) 对照，体会链式法则的“内层导数”。',
        f: function (x, s) { return s.A * Math.sin(s.w * x); },
        read: function (s, base) { var k = s.A * s.w * Math.cos(s.w * s.x0); return { phen: '正弦曲线在 x₀ 处的切线斜率随 x₀ 周期变化', num: 'f(x₀)=' + fmt(s.A * Math.sin(s.w * s.x0), 3) + '，f′(x₀)=Aω cos(ωx₀)=' + fmt(k, 3) + '；A=' + fmt(s.A, 2) + '，ω=' + fmt(s.w, 2) + '；' + base.num }; },
        formula: '(sin u)′=cos u·u′；f(x)=A sin(ωx) ⇒ f′(x)=Aω cos(ωx)',
        verbal: '复合函数求导从外到内逐层求导再相乘：外层 sin 导数是 cos，内层 ωx 导数是 ω。',
        legend: '<span class="legend-pill"><i class="legend-line" style="background:#4fdcf7"></i>f(x)=A sin(ωx)</span><span class="legend-pill"><i class="legend-line dashed" style="background:#ffd166"></i>切线</span>'
      },
      {
        name: '导数符号与单调性', leaves: [3], engine: 'plot.curve', title: 'f′(x) 正负决定 f(x) 升降',
        sliders: [['a', '参数 a（f=x³/3−ax）', -2, 3, 0.1, 1.5], ['x0', '动点 x₀', -3, 3, 0.1, 1], ['h', '增量 h', 0.05, 1, 0.05, 0.2]],
        xmin: -3.2, xmax: 3.2, ymin: -4, ymax: 4, derivsign: true, tangent: true, roots: false,
        presets: [['a>0：先增后减再增', { a: 1.5, x0: 1, h: 0.2 }, 'f′(x)=x²−a，两根 ±√a：f′>0 增、f′<0 减、f′>0 增。'], ['a=0：驻点不变号', { a: 0, x0: 0, h: 0.2 }, 'f(x)=x³/3，f′(x)=x²≥0，x=0 处 f′=0 但两侧都递增，不是极值点。'], ['a<0：全区间递增', { a: -1, x0: 0.5, h: 0.2 }, 'f′(x)=x²−a>0 恒成立，函数在整个实数集上递增。']],
        tip: '横轴上方绿条表示 f′>0（递增），红条表示 f′<0（递减）；x₀ 处切线斜率为 0 时可能是极值点，也可能不是。',
        f: function (x, s) { return Math.pow(x, 3) / 3 - s.a * x; },
        read: function (s, base) { var fp = s.x0 * s.x0 - s.a; var r = Math.sqrt(Math.max(0, s.a)); return { phen: fp > 1e-6 ? 'f′(' + fmt(s.x0, 2) + ')>0：曲线在该点附近上升' : fp < -1e-6 ? 'f′(' + fmt(s.x0, 2) + ')<0：曲线在该点附近下降' : 'f′(' + fmt(s.x0, 2) + ')=0：切线水平（需看左右是否变号判断极值）', num: 'f′(x)=x²−' + fmt(s.a, 2) + '，f′(x₀)=' + fmt(fp, 3) + '；' + (s.a > 0 ? '单调增区间 (−∞,−' + fmt(r, 2) + '] 与 [' + fmt(r, 2) + ',+∞)，减区间 [' + fmt(-r, 2) + ',' + fmt(r, 2) + ']' : s.a === 0 ? 'f′(x)=x²≥0，全区间递增，x=0 不是极值点' : 'f′(x)=x²+' + fmt(-s.a, 2) + '>0，全区间递增') + '；' + base.num }; },
        formula: 'f′(x)>0 ⇒ f 递增；f′(x)<0 ⇒ f 递减；f′ 变号处取极值',
        verbal: '导数是函数升降的“开关”：正增负减，变号才是极值点；仅导数为 0 不够。',
        legend: '<span class="legend-pill"><i class="legend-line" style="background:#4fdcf7"></i>f(x)=x³/3−ax</span><span class="legend-pill">绿条 f′&gt;0 · 红条 f′&lt;0</span>'
      },
      {
        name: '极值最值与实际优化', leaves: [4, 5], engine: 'plot.curve', title: '盒子体积优化：V(x)=x(a−2x)² 的最大值',
        sliders: [['a', '正方形纸板边长 a', 3, 9, 0.2, 6], ['x', '剪去小正方形边长 x', 0.05, 2.4, 0.05, 1]],
        xmin: function (s) { return 0; }, xmax: function (s) { return s.a / 2; }, ymin: 0, ymax: function (s) { return Math.pow(s.a, 3) * 0.08; }, tangent: true,
        presets: [['a=6：x=1 时体积最大', { a: 6, x: 1 }, 'V(x)=x(6−2x)²，V′(x)=(6−2x)(6−6x)，驻点 x=1（x=3 为端点舍去），V(1)=16。'], ['x 偏小：材料未用足', { a: 6, x: 0.4 }, 'x 太小，底面积大但盒子太浅，体积没有达到最大。'], ['x 偏大：底面积太小', { a: 6, x: 1.8 }, 'x 接近 a/2 时底面趋于 0，体积重新减小。'], ['a=8：最优点 x=a/6', { a: 8, x: 8 / 6 }, 'a=8 时 x=a/6≈1.333，V=x(8−2x)²=2a³/27≈37.93；最佳剪去边长约 1.33。']],
        tip: 'V′(x)=0 的驻点在 x=a/6；比较端点 x→0、x→a/2（体积为 0）与驻点，得到最大值。',
        f: function (x, s) { return x * Math.pow(s.a - 2 * x, 2); },
        read: function (s, base) { var xm = s.a / 6, Vm = xm * Math.pow(s.a - 2 * xm, 2), V = s.x * Math.pow(s.a - 2 * s.x, 2); return { phen: '在 (0, a/2) 内 V(x) 先增后减，在 x=a/6 处取得最大值', num: 'a=' + fmt(s.a, 2) + '，当前 x=' + fmt(s.x, 3) + '，V=' + fmt(V, 3) + '；V′=(a−2x)(a−6x)，驻点 x=a/6=' + fmt(xm, 3) + '，Vmax=2a³/27=' + fmt(Vm, 3) }; },
        formula: 'V=x(a−2x)²，V′=(a−2x)(a−6x)；令 V′=0 得 x=a/6',
        verbal: '实际优化先建函数模型并写定义域，求导找驻点，再与端点比较得最值。',
        legend: '<span class="legend-pill"><i class="legend-line" style="background:#4fdcf7"></i>V(x)</span><span class="legend-pill"><i class="legend-line dashed" style="background:#ffd166"></i>切线</span>'
      }
    ],
    predict: {
      q: '函数 f(x)=x² 在 x=1 处的切线斜率是：',
      opts: [['2', true, 'f′(x)=2x，f′(1)=2。'], ['1', false, '切线斜率是导数而非 x 本身；f′(1)=2×1=2。'], ['0', false, 'f′(0)=0 对应顶点处水平切线；x=1 处斜率为 2。']],
      result: 'f′(x)=2x，所以 f′(1)=2。'
    },
    quiz: {
      q: '函数 f(x)=x³−3x 的极大值点是：',
      opts: [['x=−1', true, 'f′(x)=3x²−3=3(x−1)(x+1)；x<−1 时 f′>0，−1<x<1 时 f′<0，所以在 x=−1 由增变减取极大值 f(−1)=2。'], ['x=1', false, 'x=1 处 f′ 由负变正，是极小值点，不是极大值点。'], ['x=0', false, 'f′(0)=−3≠0，x=0 不是极值点，只是单调递减区间内的一点。']]
    }
  },

  '数-05-01': {
    id: 'MATH-XB3-COUNT-01', cid: '数-05-01', subject: '数学', subjectKey: 'math', bookLabel: '选择性必修第三册',
    short: '计数原理',
    title: '计数原理：不重不漏的排列组合',
    eyebrow: 'COUNTING · 两个原理与二项式定理',
    lead: '分类用加法、分步用乘法。用网格路径数把两个原理画出来，用杨辉三角看组合数递推与对称，再用通项公式定位二项展开式中的指定项。',
    goals: ['区分分类加法与分步乘法计数原理', '用杨辉三角理解组合数递推与对称性', '写出二项展开通项并求指定项系数'],
    boundary: '分类要求各类互斥、并集为全集；分步要求每步方法数不依赖前一步选择。“相邻捆绑、不相邻插空”需检查是否出现重复计数。',
    link: '分步乘法：N=m₁×m₂×…×mₙ；二项通项 T_{k+1}=C(n,k)aⁿ⁻ᵏbᵏ。',
    dispute: '排列与组合的区别是“顺序是否有关”：选人组成代表队用组合，排座位用排列。',
    summary: '分类相加、分步相乘；组合数由杨辉三角递推；二项展开先写通项再定 k。',
    tasks: [
      {
        name: '分类加法与分步乘法', leaves: [0, 1], engine: 'stats.paths', title: '网格最短路径：每一步都要走，方向可分类',
        sliders: [['m', '向右步数 m', 1, 7, 1, 4], ['n', '向上步数 n', 1, 6, 1, 3]],
        presets: [['4 右 3 上', { m: 4, n: 3 }, '最短路径必须恰好走 4+3=7 步；每步选向右或向上，总数 C(7,4)=35。'], ['2 右 2 上', { m: 2, n: 2 }, '2+2=4 步，路径数 C(4,2)=6，可用枚举验证。'], ['6 右 2 上', { m: 6, n: 2 }, '总步数 8，选 2 步向上或 6 步向右，C(8,2)=28。'], ['1 右 4 上', { m: 1, n: 4 }, '路径数 C(5,1)=5：只有一次向右，可在 5 个位置中选择。']],
        tip: '每个节点上的数字是从起点到该点的最短路径数，它等于左边和下边节点数字之和（分类加法）。',
        formula: '路径总数 = C(m+n, m) = C(m+n, n)',
        verbal: '到达某点要么从左边来、要么从下边来，两类相加；全程固定走 m+n 步，选步数用组合。',
        legend: '<span class="legend-pill">节点数字 = 到该点的最短路径数</span><span class="legend-pill"><i class="legend-dot" style="background:#ffd166"></i>终点</span>'
      },
      {
        name: '杨辉三角与组合数对称', leaves: [2], engine: 'stats.pascal', title: '杨辉三角：每个数都是肩上两数之和',
        sliders: [['n', '行号 n', 1, 9, 1, 5], ['k', '列号 k', 0, 9, 1, 2]],
        presets: [['第 5 行，k=2', { n: 5, k: 2 }, 'C(5,2)=10=C(4,1)+C(4,2)=4+6；对称项 C(5,3)=10。'], ['第 6 行，k=3', { n: 6, k: 3 }, 'C(6,3)=20；n=6 为偶数，正中间只有一项，关于自身对称，两端 C(6,0)=C(6,6)=1。'], ['两端项', { n: 7, k: 0 }, 'C(7,0)=1，每行两端都是 1。'], ['另一端 k=n', { n: 3, k: 3 }, 'C(3,3)=1，正好是右端点；C(n,0)=C(n,n)=1，每行两端都是 1。']],
        tip: '拖动 n、k：金色格是 C(n,k)，看它等于上一行左右两个肩数之和。',
        formula: 'C(n,k)=C(n−1,k−1)+C(n−1,k)；C(n,k)=C(n,n−k)；C(n,0)=C(n,n)=1',
        verbal: '杨辉三角把组合数递推关系排成表：每个数等于两肩之和，左右对称。',
        legend: '<span class="legend-pill"><i class="legend-dot" style="background:#ffd166"></i>当前 C(n,k)</span>'
      },
      {
        name: '二项展开通项与指定项', leaves: [3], engine: 'stats.pascal', title: '(a+b)ⁿ 展开：用通项锁定第 k+1 项',
        sliders: [['n', '幂次 n', 1, 9, 1, 4], ['k', '通项编号参数 k', 0, 9, 1, 2]],
        presets: [['(a+b)⁴ 的 x² 项（k=2）', { n: 4, k: 2 }, 'T₃=C(4,2)a²b²，系数 6；若 b=x、a=1，即为 6x²。'], ['(x+1)⁵ 的 x³ 项', { n: 5, k: 2 }, 'T₃=C(5,2)x³·1²=10x³；注意 k 从 0 开始，第 3 项对应 k=2。'], ['中间项', { n: 6, k: 3 }, 'n=6 展开共 7 项，最中间是第 4 项 T₄=C(6,3)a³b³，系数 20。'], ['二项式系数最大项', { n: 5, k: 2 }, 'n=5 时中间两项 T₃、T₄ 的二项式系数最大且相等：C(5,2)=C(5,3)=10。']],
        tip: '金色格是当前 C(n,k)；通项 T_{k+1}=C(n,k)aⁿ⁻ᵏbᵏ，注意 k 从 0 起编号。',
        formula: 'T_{k+1}=C(n,k)aⁿ⁻ᵏbᵏ；展开式共 n+1 项',
        verbal: '求指定项先写通项、再根据指数列方程求 k，最后代回通项算系数与符号。',
        legend: '<span class="legend-pill"><i class="legend-dot" style="background:#ffd166"></i>第 k+1 项系数 C(n,k)</span>'
      }
    ],
    predict: {
      q: '从 5 名同学中选出 2 名参加座谈会，共有多少种选法？',
      opts: [['10', true, '选出两人不区分顺序，组合数 C(5,2)=5×4/2=10。'], ['20', false, '20 是排列数 A(5,2)：选了之后还排了顺序，座谈会选人不需要顺序。'], ['25', false, '每人都可选/不选不是 5²；要正好选 2 人，应为 C(5,2)=10。']],
      result: 'C(5,2)=10 种。'
    },
    quiz: {
      q: '(x+1)⁴ 展开式中 x² 的系数是：',
      opts: [['6', true, '通项 T_{k+1}=C(4,k)x^{4−k}·1^k，令 4−k=2 得 k=2，系数 C(4,2)=6。'], ['4', false, 'C(4,1)=4 对应 x³ 项，不是 x² 项。'], ['8', false, '把二项式系数与系数混淆了：x² 项系数是 C(4,2)=6。']]
    }
  },

  '数-05-02': {
    id: 'MATH-XB3-DIST-01', cid: '数-05-02', subject: '数学', subjectKey: 'math', bookLabel: '选择性必修第三册',
    short: '随机变量及其分布',
    title: '随机变量及其分布：把不确定性算成数',
    eyebrow: 'DISTRIBUTIONS · 二项分布与正态分布',
    lead: '分布列列出所有可能取值与概率，期望给出长期平均，方差衡量波动。拖动 n、p、μ、σ，看二项分布与正态曲线的形状如何改变，再用期望与方差做风险权衡。',
    goals: ['从二项分布理解独立重复试验与分布列', '读出并计算二项分布的期望与方差', '用正态分布的 μ、σ 与 3σ 原则估计概率'],
    boundary: '二项分布要求每次试验独立且成功概率相同；正态分布是连续模型，单点概率为 0，只讨论区间概率。',
    link: 'E(X)=np，D(X)=np(1−p)；正态曲线关于 x=μ 对称，σ 决定胖瘦。',
    dispute: '二项分布概率最大项不一定是 np（需比较相邻项比值）；正态分布 σ 越大曲线越矮胖，峰值密度变小但总面积仍为 1。',
    summary: '二项分布看 n 与 p，期望方差有公式；正态分布看 μ 与 σ，3σ 原则给区间概率。',
    tasks: [
      {
        name: '二项分布与期望方差', leaves: [0, 1], engine: 'stats.dist', mode: 'binomial', title: 'X~B(n,p)：n 次独立重复试验的成功次数',
        sliders: [['n', '试验次数 n', 1, 30, 1, 10], ['p', '每次成功概率 p', 0.05, 0.95, 0.05, 0.5]],
        presets: [['n=10，p=0.5：对称', { n: 10, p: 0.5 }, '分布关于 k=5 对称，E=np=5，D=np(1−p)=2.5。'], ['n=10，p=0.2：右偏', { n: 10, p: 0.2 }, '成功概率小，高峰左移；E=2，D=1.6，分布右偏。'], ['n=20，p=0.5：更集中', { n: 20, p: 0.5 }, 'n 增大，分布更接近钟形，标准差 √5≈2.24。'], ['n=30，p=0.8：左偏', { n: 30, p: 0.8 }, '成功概率大，高峰靠近 k=24；E=24，D=4.8。']],
        tip: '柱高是 P(X=k)，金色柱标出 μ±σ 范围；拖 n、p 观察分布偏移与分散程度。',
        formula: 'P(X=k)=C(n,k)pᵏ(1−p)ⁿ⁻ᵏ；E(X)=np，D(X)=np(1−p)',
        verbal: '二项分布由 n 次独立重复与成功概率 p 决定，期望 np、方差 np(1−p) 直接由参数读出。',
        legend: '<span class="legend-pill"><i class="legend-dot" style="background:#ffd166"></i>μ±σ 范围内</span><span class="legend-pill"><i class="legend-dot" style="background:#4fdcf7"></i>分布列各概率</span>'
      },
      {
        name: '正态分布与 3σ 原则', leaves: [2], engine: 'stats.dist', mode: 'normal', title: 'X~N(μ,σ²)：对称钟形曲线与 3σ 原则',
        sliders: [['mu', '均值 μ（对称轴）', 40, 80, 1, 60], ['sigma', '标准差 σ', 2, 18, 0.5, 8]],
        presets: [['μ=60，σ=8', { mu: 60, sigma: 8 }, '约 68.27% 数据落在 [52,68]，95.45% 在 [44,76]，99.73% 在 [36,84]。'], ['σ 减半：更集中', { mu: 60, sigma: 4 }, 'σ 变小曲线变瘦高，同样的 1σ 区间更窄，数据更集中。'], ['σ 增大：更分散', { mu: 60, sigma: 14 }, 'σ 变大曲线变矮胖，峰值密度下降但总面积仍为 1。'], ['μ 平移：形状不变', { mu: 52, sigma: 8 }, '均值改变只让曲线左右平移，σ 不变形状不变。']],
        tip: '拖动 μ、σ：金色阴影是 μ±σ（68.27%），蓝青色阴影是 μ±2σ（95.45%）。',
        formula: 'f(x)=1/(σ√(2π))·e^{−(x−μ)²/(2σ²)}；P(|X−μ|<σ)≈68.27%',
        verbal: '正态曲线由均值 μ 定位、标准差 σ 定胖瘦；3σ 原则给出常用区间概率。',
        legend: '<span class="legend-pill">金色 μ±σ ≈68.27%</span><span class="legend-pill">青色 μ±2σ ≈95.45%</span>'
      },
      {
        name: '期望与方差的风险权衡', leaves: [0, 3], engine: 'stats.decision', title: '期望相同，风险不同：σ 帮你做决策',
        sliders: [['p1', '方案 A 成功概率 p₁', 0.1, 0.9, 0.05, 0.5], ['p2', '方案 B 成功概率 p₂', 0.1, 0.9, 0.05, 0.8]],
        actions: [{ name: '方案 A（高风险高收益）', win: 100, lose: -40 }, { name: '方案 B（稳健）', win: 45, lose: -5 }],
        presets: [['高风险方案 A 期望更高', { p1: 0.7, p2: 0.5 }, 'E(A)=0.7×100+0.3×(−40)=58，E(B)=0.5×45+0.5×(−5)=20；但 A 的 σ 明显更大。'], ['稳健方案 B 期望更稳', { p1: 0.3, p2: 0.8 }, 'E(A)=0.3×100+0.7×(−40)=2，E(B)=0.8×45+0.2×(−5)=35；B 期望更高且风险更小。'], ['期望接近时比较方差', { p1: 0.4, p2: 0.4 }, 'E(A)=0.4×100+0.6×(−40)=16，E(B)=0.4×45+0.6×(−5)=15，期望接近；但 σ(A)≈68.6 远大于 σ(B)≈24.5，风险厌恶者选 B。'], ['高胜率低风险', { p1: 0.9, p2: 0.9 }, '两个方案成功率都高时，A 的期望与风险都高于 B。']],
        tip: '拖动成功概率观察期望收益 E 与标准差 σ；条形以中轴为零点，向右为正收益、向左为负收益。',
        formula: 'E(X)=Σxᵢpᵢ；D(X)=Σ(xᵢ−E(X))²pᵢ；σ=√D',
        verbal: '期望相同还要看方差：方差越大波动越大，决策要同时考虑期望收益与风险承受力。',
        legend: '<span class="legend-pill"><i class="legend-dot" style="background:#7ef0b2"></i>正期望</span><span class="legend-pill"><i class="legend-dot" style="background:#ff7a5c"></i>负期望</span>'
      }
    ],
    predict: {
      q: '掷一枚均匀骰子，点数 X 的数学期望 E(X)=：',
      opts: [['3.5', true, 'E(X)=(1+2+3+4+5+6)/6=21/6=3.5。'], ['3', false, '3 是偏小的整数；期望可以是平均意义下的非整数 3.5。'], ['4', false, '4 不是期望；6 个面等可能，平均点数为 3.5。']],
      result: 'E(X)=(1+2+…+6)/6=3.5。'
    },
    quiz: {
      q: '随机变量 X~B(10, 0.3)，则 E(X) 与 D(X) 分别是：',
      opts: [['3 和 2.1', true, 'E=np=10×0.3=3；D=np(1−p)=10×0.3×0.7=2.1。'], ['3 和 0.9', false, '0.9=10×0.3×0.3，误把 (1−p) 也取成了 0.3；方差应为 np(1−p)=10×0.3×0.7=2.1。'], ['2.1 和 3', false, '把期望和方差对调了：期望是 3，方差才是 2.1。']]
    }
  },

  '数-05-03': {
    id: 'MATH-XB3-REG-01', cid: '数-05-03', subject: '数学', subjectKey: 'math', bookLabel: '选择性必修第三册',
    short: '成对数据的统计分析',
    title: '成对数据：散点背后的相关与回归',
    eyebrow: 'CORRELATION & REGRESSION · 成对数据统计分析',
    lead: '两个变量一起变化，散点图先看形状，相关系数 r 度量线性相关强弱与方向，最小二乘回归线穿过样本中心。再用残差检查和 2×2 列联表判断模型是否合适、两个分类变量是否相关。',
    goals: ['由散点图与 r 判断线性相关方向与强弱', '理解最小二乘回归线过样本中心并会预测', '用残差图诊断模型、用 χ² 检验列联表独立性'],
    boundary: '相关不等于因果；相关系数 r 只度量线性相关，r=0 不代表完全无关。回归预测应在样本数据范围内，区间外推可能失真。',
    link: 'r=Σ(xᵢ−x̄)(yᵢ−ȳ)/√[Σ(xᵢ−x̄)²Σ(yᵢ−ȳ)²]；b=Σ(xᵢ−x̄)(yᵢ−ȳ)/Σ(xᵢ−x̄)²，回归线过 (x̄,ȳ)。',
    dispute: 'r 的绝对值越接近 1 线性相关越强，但 r=0.8 并不表示“80% 的数据点”在线上；决定系数 R² 才表示解释比例。',
    summary: '散点看形状，r 看方向强弱；回归线过中心，残差查模型；分类变量用列联表与 χ² 检验。',
    tasks: [
      {
        name: '散点图与相关系数', leaves: [0], engine: 'stats.scatter', title: '散点图与 r：方向、强弱与异常点',
        sliders: [['n', '样本点数 n', 8, 40, 1, 18], ['slope', '真实趋势斜率', -1.5, 2, 0.1, 0.9], ['noise', '随机噪声 σ', 0.1, 4, 0.1, 1.2]],
        presets: [['强正相关：r 接近 1', { n: 18, slope: 1.2, noise: 0.4 }, '点紧密围绕上升趋势，r 接近 1。'], ['强负相关：r 接近 −1', { n: 18, slope: -1, noise: 0.5 }, '点紧密围绕下降趋势，r 接近 −1。'], ['弱相关：噪声大', { n: 18, slope: 0.6, noise: 3.5 }, '散点分散，线性趋势被噪声掩盖，r 绝对值变小。'], ['更多样本：趋势更清晰', { n: 40, slope: 0.9, noise: 1.2 }, '样本量增大时散点更多，但 r 仍由噪声与趋势强度的比例决定。']],
        tip: '拖动斜率、噪声与样本量：r 由散点围绕回归线的紧密程度决定；预设可切换正/负/弱相关。',
        formula: 'r = Σ(xᵢ−x̄)(yᵢ−ȳ) / √[Σ(xᵢ−x̄)²·Σ(yᵢ−ȳ)²]，|r|≤1',
        verbal: '散点从左下到右上为正相关，从左上到右下为负相关；点越贴近直线，|r| 越接近 1。',
        legend: '<span class="legend-pill"><i class="legend-dot" style="background:#4fdcf7"></i>样本点</span><span class="legend-pill"><i class="legend-line" style="background:#ffd166"></i>回归直线</span>'
      },
      {
        name: '最小二乘回归与残差诊断', leaves: [1, 2], engine: 'stats.scatter', mode: 'residual', title: '回归直线与残差：预测值和真实值差多少',
        sliders: [['n', '样本点数 n', 8, 40, 1, 18], ['slope', '趋势斜率', -1.5, 2, 0.1, 1], ['noise', '随机噪声 σ', 0.1, 3, 0.1, 0.9]],
        presets: [['噪声小：残差随机', { n: 20, slope: 1, noise: 0.4 }, '散点紧贴直线，残差在 0 线两侧随机分布，线性模型合适。'], ['噪声大：残差散乱', { n: 20, slope: 1, noise: 2.5 }, '残差波动大但仍无明显模式，说明线性解释力变弱。'], ['下降趋势：负斜率', { n: 18, slope: -1.2, noise: 0.6 }, '斜率 b 为负，说明 x 增大时 y 平均下降。'], ['样本量增加', { n: 36, slope: 0.8, noise: 0.8 }, '样本越多，回归直线估计越稳定，预测区间通常更窄。']],
        tip: '上方散点与金色回归线，下方红色线段是残差 e=y−ŷ；回归线必过样本中心 (x̄,ȳ)。',
        formula: 'ŷ=b̂x+â，b̂=Σ(xᵢ−x̄)(yᵢ−ȳ)/Σ(xᵢ−x̄)²，â=ȳ−b̂x̄；残差 eᵢ=yᵢ−ŷᵢ',
        verbal: '最小二乘让残差平方和最小；回归直线一定经过样本中心，残差图无明显模式说明模型合适。',
        legend: '<span class="legend-pill"><i class="legend-line" style="background:#ffd166"></i>回归直线</span><span class="legend-pill"><i class="legend-line" style="background:#ff7a5c"></i>残差 e</span>'
      },
      {
        name: '2×2 列联表与独立性检验', leaves: [3], engine: 'stats.table', title: '列联表：两个分类变量有没有关联',
        sliders: [['n11', '第一组 · 结果+', 0, 80, 1, 30], ['n12', '第一组 · 结果−', 0, 80, 1, 20], ['n21', '第二组 · 结果+', 0, 80, 1, 15], ['n22', '第二组 · 结果−', 0, 80, 1, 35]],
        presets: [['强关联：暴露组阳性率高', { n11: 40, n12: 10, n21: 15, n22: 35 }, 'ad−bc=40×35−10×15=1250，χ² 很大，拒绝独立。'], ['接近独立', { n11: 25, n12: 25, n21: 25, n22: 25 }, 'ad−bc=0，χ²=0，没有关联证据。'], ['样本量小：证据不足', { n11: 8, n12: 5, n21: 4, n22: 7 }, 'ad−bc=36 但样本量小，χ² 可能小于 3.841，不能下结论。'], ['反向关联', { n11: 12, n12: 38, n21: 36, n22: 14 }, 'ad−bc<0，第一组阳性率反而更低，仍可能显著关联。']],
        tip: '拖动四个格子的频数，观察 ad−bc 与 χ²；χ²>3.841 时约 95% 把握认为两分类变量有关联。',
        formula: 'χ² = n(ad−bc)² / [(a+b)(c+d)(a+c)(b+d)]，α=0.05 临界值 3.841',
        verbal: '列联表先看 ad−bc 的方向与大小，再用 χ² 与临界值比较判断独立性。',
        legend: '<span class="legend-pill">χ² &gt; 3.841：拒绝独立假设（有关联）</span>'
      }
    ],
    predict: {
      q: '相关系数 r=−0.95 说明两个变量：',
      opts: [['线性负相关很强', true, 'r<0 表示负相关，|r| 接近 1 表示线性相关很强，所以是强负线性相关。'], ['线性正相关很强', false, '正相关要求 r>0；r=−0.95 是负相关。'], ['没有任何关系', false, '|r|=0.95 很接近 1，线性关系很强，不是无关。']],
      result: 'r=−0.95：强负线性相关；但相关不等于因果。'
    },
    quiz: {
      q: '线性回归直线 ŷ=b̂x+â 一定经过哪个点？',
      opts: [['样本中心 (x̄, ȳ)', true, '最小二乘估计使 â=ȳ−b̂x̄，所以 x=x̄ 时 ŷ=ȳ，直线必过样本中心。'], ['原点 (0, 0)', false, '只有当样本中心在原点（x̄=ȳ=0）时才一定过原点；一般不过原点。'], ['(0, ȳ)', false, 'x=0 时 ŷ=â，通常不等于 ȳ；过的是 (x̄,ȳ)。']]
    }
  },

  '物-01-01': {
    id: 'PHYS-B1-KINEM-01', cid: '物-01-01', subject: '物理', subjectKey: 'physics', bookLabel: '必修第一册', short: '运动的描述',
    title: '运动的描述：怎样把“怎么动”说清楚？',
    eyebrow: 'KINEMATICS · 运动的描述',
    lead: '质点、参考系、位移、速度、加速度——这些概念不是文字游戏，而是描述运动时必须先约定的语言。让物块在直线上动起来，比较位置、位移与路程，再读 x-t、v-t 图与加速度。',
    goals: ['说明把物体看成质点的条件和参考系的作用', '区分位置、位移、路程，并由图像求速度与加速度', '判断速度、速度变化量和加速度的方向关系'],
    boundary: '本课用一维直线运动演示概念；二维曲线运动中位移大小一般小于路程，质点模型是否适用取决于研究问题而非物体大小。',
    link: 'v=Δx/Δt（x-t 图斜率），a=Δv/Δt（v-t 图斜率）；位移是矢量、路程是标量。',
    dispute: '速度大加速度不一定大，加速度大速度也不一定大；加速度方向与速度方向相反时物体减速。',
    summary: '选参考系、看质点条件；位移看初末位置、速度看 x-t 斜率、加速度看 v-t 斜率。',
    tasks: [
      { name: '质点与参考系', leaves: [0], engine: 'motion.linear', title: '选好参考系：同一运动可以有不同的描述', sliders: [['x0', '初始位置 x₀', -5, 5, 1, 0], ['v0', '初速度 v₀（m/s）', -6, 8, 1, 4], ['a', '加速度 a（m/s²）', -3, 3, 0.5, 0]], presets: [['匀速直线（a=0）', { x0: 0, v0: 4, a: 0 }, 'a=0 时 v 不变，x-t 图是倾斜直线。'], ['匀加速', { x0: -2, v0: 2, a: 2 }, 'a>0 与 v 同向，物体做匀加速直线运动。'], ['参考系反选（v→−v）', { x0: 0, v0: -4, a: 0 }, '选不同参考系时，同一物体速度可以反向，但加速度和受力不变。'], ['大物体何时可视为质点', { x0: 0, v0: 6, a: 0 }, '研究列车从北京到上海的时间时可视为质点；研究车轮转动或过桥时间时不能。']], tip: '物块沿轨道运动：上方箭头与 v-t 图同步；质点模型有条件，不是“小物体一定是质点”。', formula: '参考系可任选；质点：物体的大小和形状对所研究问题可忽略', verbal: '运动是相对的，描述运动先选参考系；当形状大小可忽略时把物体看成质点。' },
      { name: '位移、路程与 x-t 图', leaves: [1, 2], engine: 'motion.linear', title: '位置、位移与路程：x-t 图的斜率', sliders: [['x0', '初始位置 x₀（m）', -5, 5, 1, 0], ['v0', '初速度 v₀（m/s）', -6, 6, 1, 3], ['a', '加速度 a（m/s²）', -3, 3, 0.5, -1]], presets: [['先正向减速再反向', { x0: 0, v0: 3, a: -1 }, 'v 先正后负，x 先增后减：位移看起点到终点，路程是实际轨迹长度。'], ['一直匀速前进', { x0: -3, v0: 2, a: 0 }, '速度不变，位移大小等于路程。'], ['匀加速（v 与 a 同向）', { x0: 0, v0: 1, a: 1 }, 'x-t 图向上弯曲，斜率越来越大。']], tip: 'v-t 图斜率是加速度、面积是位移；x-t 图斜率是速度；注意位移是初末位置差。', formula: '位移 Δx=x−x₀；路程 s=∫|v|dt；平均速度 v̄=Δx/Δt', verbal: '位移是从初位置指向末位置的有向线段，路程是轨迹长度；只有单向直线运动两者大小相等。', read: function (s, base) { var t = (base.num.match(/t=([\d.]+)/) || [0, 0])[1] * 1, x = s.x0 + s.v0 * t + 0.5 * s.a * t * t; return { phen: base.phen, num: 't=' + t.toFixed(2) + ' s，位置 x=' + x.toFixed(2) + ' m，位移 Δx=' + (x - s.x0).toFixed(2) + ' m，速度 v=' + (s.v0 + s.a * t).toFixed(2) + ' m/s' }; } },
      { name: '速度、速度变化量与加速度', leaves: [3], engine: 'motion.linear', title: '加速度：描述速度变化快慢，不是速度大小', sliders: [['x0', '初始位置', -2, 2, 1, 0], ['v0', '初速度 v₀（m/s）', -4, 8, 1, 4], ['a', '加速度 a（m/s²）', -6, 6, 0.5, -2]], presets: [['v>0，a<0：减速', { x0: 0, v0: 4, a: -2 }, '加速度方向与速度方向相反，物体做减速运动，但加速度本身为正还是负取决于规定正方向。'], ['v>0，a>0：加速', { x0: 0, v0: 2, a: 2 }, 'v 与 a 同向，速度每秒增加 2 m/s。'], ['v<0，a>0：减速', { x0: 0, v0: -4, a: 2 }, '速度为负、加速度为正，两者反向，物体沿负方向减速。'], ['a=0：速度不变', { x0: 0, v0: 4, a: 0 }, '加速度为 0 表示速度不变化，物体做匀速直线运动。']], tip: '加速度的正负表示方向，不表示大小；判断加速减速看 a 与 v 是否同号。', formula: 'a=Δv/Δt=(v−v₀)/t（矢量式）；a 与 v 同向加速、反向减速', verbal: '加速度是速度的变化率；速度大时加速度可以为零，加速度大时速度也可以很小。', read: function (s, base) { var t = (base.num.match(/t=([\d.]+)/) || [0, 0])[1] * 1, v = s.v0 + s.a * t; return { phen: base.phen, num: 't=' + t.toFixed(2) + ' s，v₀=' + s.v0.toFixed(1) + ' m/s，v=' + v.toFixed(2) + ' m/s，Δv=' + (v - s.v0).toFixed(2) + ' m/s，a=' + s.a.toFixed(1) + ' m/s²；' + (s.a === 0 ? 'a=0 速度不变' : s.a * s.v0 > 0 ? 'a 与 v 同向：加速' : 'a 与 v 反向：减速') }; } }
    ],
    predict: { q: '质点做直线运动，速度 v=4 m/s，加速度 a=−2 m/s²。此时物体：', opts: [['做减速运动', true, 'v 与 a 符号相反，加速度方向与速度方向相反，所以减速。'], ['做加速运动', false, '加速要求 a 与 v 同向（同号）；这里 v 正 a 负，反向所以减速。'], ['静止', false, 'v=4 m/s 说明当前速度不为 0，只是每秒速度减少 2 m/s。']], result: 'v>0、a<0，两者反向，物体做减速运动。' },
    quiz: { q: '关于加速度，下列说法正确的是：', opts: [['加速度是速度的变化率，方向与速度变化量方向相同', true, 'a=Δv/Δt，矢量方向就是 Δv 的方向，表示速度变化的快慢。'], ['速度越大，加速度一定越大', false, '速度很大的匀速直线运动加速度为 0；加速度与速度大小无必然关系。'], ['加速度为负，物体一定做减速运动', false, '若速度为负、加速度也为负，两者同向，物体做加速运动。']] }
  },

  '物-01-02': {
    id: 'PHYS-B1-UNIFORM-01', cid: '物-01-02', subject: '物理', subjectKey: 'physics', bookLabel: '必修第一册', short: '匀变速直线运动的研究',
    title: '匀变速直线运动：公式不是背出来的，是图像读出来的',
    eyebrow: 'UNIFORM MOTION · 匀变速直线运动',
    lead: '匀变速直线运动的 v-t 图是一条倾斜直线：斜率是加速度，面积是位移。让物块动起来，追及相遇看速度相等临界，纸带用逐差法把加速度算出来。',
    goals: ['从 v-t 图推导 v=v₀+at 与 x=v₀t+½at²', '理解自由落体与重力加速度', '用速度临界分析追及相遇，用逐差法处理纸带'],
    boundary: '公式适用于加速度恒定的直线运动；自由落体只在忽略空气阻力时成立；追及问题要先判断速度相等前是否已相遇。',
    link: 'v=v₀+at；x=v₀t+½at²；v²−v₀²=2ax；Δx=aT²。',
    dispute: '追及问题不是“位移相等就追上”，必须先看速度相等时距离是否最近；刹车问题要先判断停止时间。',
    summary: 'v-t 图斜率与面积串起公式族；自由落体是 v₀=0、a=g 的特例；追及抓速度临界，纸带用逐差法。',
    tasks: [
      { name: 'v-t 图与公式族', leaves: [0], engine: 'motion.linear', title: 'v-t 图：斜率=加速度，面积=位移', sliders: [['x0', '初始位置 x₀（m）', -4, 4, 1, 0], ['v0', '初速度 v₀（m/s）', -4, 10, 1, 2], ['a', '加速度 a（m/s²）', -4, 4, 0.5, 2]], presets: [['匀加速：v₀=2，a=2', { x0: 0, v0: 2, a: 2 }, 'v=v₀+at=2+2t；位移 x=2t+t²。'], ['匀减速到停止', { x0: 0, v0: 8, a: -2 }, 't=4 s 时速度减为 0；位移为三角形面积 ½×4×8=16 m。'], ['初速度为 0 的匀加速', { x0: 0, v0: 0, a: 3 }, 'v=3t，x=1.5t²。'], ['反向初速度', { x0: 0, v0: -4, a: 2 }, '先沿负方向减速再反向加速，v-t 图穿过 t 轴。']], tip: '下方 v-t 图的斜率是加速度、图线与时间轴围成面积是位移；拖动参数看数值同步。', formula: 'v=v₀+at；x=v₀t+½at²；v²−v₀²=2ax', verbal: '匀变速直线运动的 v-t 图是倾斜直线，斜率恒定所以加速度恒定，面积给出位移。' },
      { name: '自由落体与重力加速度', leaves: [1], engine: 'motion.linear', title: '自由落体：初速度为 0、加速度为 g', sliders: [['x0', '初始位置（m）', 0, 0.01, 0.01, 0], ['v0', '初速度 v₀（m/s）', 0, 0.01, 0.01, 0], ['a', '重力加速度 g（m/s²）', 1.6, 12, 0.1, 9.8]], presets: [['地球表面 g=9.8', { v0: 0, a: 9.8 }, '忽略空气阻力，v=gt≈9.8t，h=½gt²≈4.9t²。'], ['月球表面 g≈1.6', { v0: 0, a: 1.6 }, '同一高度下落时间更长，说明 g 由天体决定。'], ['粗糙 g=10（估算）', { v0: 0, a: 10 }, '估算时取 10 m/s²，计算更简便。'], ['有初速度的竖直运动', { v0: 4, a: 9.8 }, 'v₀≠0 时不是自由落体，而是竖直下抛/上抛运动。']], tip: '自由落体条件：初速度为 0 且只受重力（忽略空气阻力）；读数展示速度与位移随下落时间的变化。', formula: 'v=gt；h=½gt²；v²=2gh', verbal: '自由落体是加速度为 g 的匀加速直线运动，与物体质量无关；g 随纬度和高度略有变化。', read: function (s, base) { return { phen: s.v0 === 0 ? '从静止释放：只受重力（忽略阻力），加速度为 g 的匀加速直线运动' : '有初速度的匀变速运动，不是自由落体', num: base.num + '；g=' + s.a.toFixed(1) + ' m/s²（' + (s.a < 5 ? '地外天体' : '地球附近') + '）' }; } },
      { name: '追及相遇与速度临界', leaves: [2], engine: 'motion.linear', two: true, Tmax: 5, title: '追及相遇：速度相等时距离最大或最小', sliders: [['x0', '甲初始位置（m）', -10, 4, 1, 0], ['v0', '甲初速度（m/s）', 0, 12, 1, 6], ['a', '甲加速度（m/s²）', -4, 2, 0.5, 0], ['x2', '乙初始位置（m）', 2, 20, 1, 10], ['v2', '乙初速度（m/s）', 0, 10, 1, 2], ['a2', '乙加速度（m/s²）', 0, 4, 0.5, 0]], presets: [['甲匀速追乙匀速', { x0: 0, v0: 6, a: 0, x2: 10, v2: 2, a2: 0 }, 'v甲>v乙，甲追近；速度始终大于乙，相遇。'], ['甲减速追乙匀速', { x0: 0, v0: 8, a: -2, x2: 10, v2: 4, a2: 0 }, '速度相等 t=(8−4)/2=2 s 时是临界：若此时仍未追上，就再也追不上。'], ['乙加速，甲匀速', { x0: 0, v0: 4, a: 0, x2: 0, v2: 0, a2: 2 }, '乙从静止加速，速度相等前甲在前；此后乙反超。'], ['相向相遇', { x0: 0, v0: 3, a: 0, x2: 12, v2: -3, a2: 0 }, '相向运动，路程之和等于初始间距时相遇。']], tip: 'v-t 图两条线交点对应速度相等，是距离极值临界时刻；是否相遇还要看位移与初始间距。', formula: '相遇：x甲=x乙；追及最大/最小距离出现在 v甲=v乙 时', verbal: '追及问题的钥匙是速度相等：它决定距离是被拉大还是缩小，再比较此时位移与初始间距判断能否追上。' },
      { name: '纸带与逐差法', leaves: [3], engine: 'motion.linear', paper: true, title: '纸带逐差：Δx=aT² 求加速度', sliders: [['x0', '起点位置（cm）', 0, 0.1, 0.1, 0], ['v0', '初速度（cm/s）', 0, 40, 1, 15], ['a', '加速度（cm/s²）', 0.5, 12, 0.5, 4], ['dt', '打点周期 T（s）', 0.02, 0.2, 0.02, 0.1]], presets: [['T=0.1 s，a=4 cm/s²', { v0: 15, a: 4, dt: 0.1 }, '相邻相等时间位移差 Δx=aT²=4×0.01=0.04 cm。'], ['a 增大到 8', { v0: 15, a: 8, dt: 0.1 }, '位移差加倍，Δx=0.08 cm，说明 Δx 与 a 成正比。'], ['T=0.05 s 更密打点', { v0: 15, a: 4, dt: 0.05 }, '打点更密，Δx=aT² 变为原来的 1/4。'], ['初速度为零', { v0: 0, a: 4, dt: 0.1 }, '纸带从静止开始加速，仍满足逐差关系。']], tip: '纸带逐差法：连续相等时间 T 内位移差 Δx=aT²；实际处理用后三段之和减前三段之和除以 (3T)² 求 a。', formula: 'Δx=x₂−x₁=aT²；v中=x/t；逐差法 a=[(x₄+x₅+x₆)−(x₁+x₂+x₃)]/(9T²)', verbal: '匀变速直线运动在连续相等时间内位移差恒定，逐差法利用这一点减小偶然误差。', read: function (s, base) { return { phen: '纸带上打点间隔相等，相邻计数点间距逐渐增大；位移差恒定说明匀变速', num: base.num + '；Δx=aT²=' + (s.a * s.dt * s.dt).toFixed(3) + ' cm' }; } }
    ],
    predict: { q: '物体从静止开始做自由落体运动（g 取 10 m/s²），第 2 s 末的速度是：', opts: [['20 m/s', true, 'v=gt=10×2=20 m/s。'], ['10 m/s', false, '10 m/s 是第 1 s 末的速度，第 2 s 末要乘 2 s。'], ['40 m/s', false, 'v=gt，不是 ½gt²；20 m/s 才是正确速度。']], result: 'v=gt=10×2=20 m/s。' },
    quiz: { q: '物体做初速度为 0 的匀加速直线运动，第 1 s 内位移为 2 m，则第 2 s 内位移为：', opts: [['6 m', true, '连续相等时间位移比 1:3:5…；第 1 s 为 2 m，第 2 s 为 3×2=6 m（也可算 ½a·4−½a·1=4−2? a=4，第 2 s=8−2=6 m）。'], ['4 m', false, '4 m 是第 2 秒末的总位移或错误地按匀速计算；第 2 s 内位移应为 6 m。'], ['8 m', false, '8 m 是前 2 s 的总位移，题目问第 2 s 内（2~3 秒? 1~2 s 间）的位移。']] }
  },

  '物-01-03': {
    id: 'PHYS-B1-FORCE-01', cid: '物-01-03', subject: '物理', subjectKey: 'physics', bookLabel: '必修第一册', short: '相互作用——力',
    title: '相互作用——力：先受力分析，再谈运动',
    eyebrow: 'FORCES · 重力、弹力、摩擦力与平衡',
    lead: '力不能离开物体单独存在。把物块放在斜面上，让重力、支持力、摩擦力和外力一起出现，用平行四边形法则与正交分解把“受哪些力、各多大”算清楚。',
    goals: ['判断重力、弹力、摩擦力的有无与方向', '用平行四边形法则求合力及范围', '在斜面上正交分解并处理静摩擦力与动态平衡'],
    boundary: '本课斜面模型只画物块所受共点力；静摩擦力大小由平衡条件决定，范围 0≤f≤f_max，不能用 f=μN 直接算。',
    link: '正交分解：沿斜面 x 轴与垂直斜面 y 轴；平衡条件 ΣFx=0、ΣFy=0；f_max≈μN。',
    dispute: '支持力 N=mg cosθ 只在垂直斜面方向无加速度或平衡时成立；有沿斜面外力 F 时 F 也有垂直分量，N 要重新算。',
    summary: '先找力（重力、接触力）、再分解、后平衡；静摩擦看趋势，滑动摩擦用 μN。',
    tasks: [
      { name: '斜面受力：重力、支持力、摩擦力', leaves: [0, 4], engine: 'motion.incline', title: '斜面上的物块：三类力与静摩擦范围', sliders: [['theta', '倾角 θ（度）', 5, 80, 5, 30], ['mu', '动摩擦/最大静摩擦因数 μ', 0.05, 1.2, 0.05, 0.5], ['m', '质量 m（kg）', 0.5, 10, 0.5, 2], ['F', '沿斜面向上的外力 F（N）', 0, 40, 1, 0]], presets: [['静止：F=0，f 静摩擦平衡', { theta: 30, mu: 0.8, m: 2, F: 0 }, '重力沿斜面分量 mg sinθ 被静摩擦力平衡，f=mg sinθ < f_max，物块静止。'], ['临界滑动', { theta: 30, mu: 0.577, m: 2, F: 0 }, 'tanθ≈μ 时恰好临界，最大静摩擦≈mg sinθ。'], ['粗糙斜面下滑', { theta: 40, mu: 0.2, m: 2, F: 0 }, 'mg sinθ>f_max，物块加速下滑，滑动摩擦 f=μN 方向沿斜面向上。'], ['外力上拉：静摩擦反向', { theta: 30, mu: 0.8, m: 2, F: 20 }, 'F 较大时物块有上滑趋势，静摩擦力沿斜面向下，大小 f=F−mg sinθ。']], tip: '物体受力：重力 mg、支持力 N（垂直斜面）、摩擦力 f（沿斜面）；判断静摩擦还是滑动看外力与最大静摩擦的比较。', formula: 'N=mg cosθ（无垂直斜面外力时）；沿斜面：F−mg sinθ+f=ma；静摩擦 |f|≤μN', verbal: '受力分析先重力、再弹力、后摩擦力；静摩擦力由平衡或牛顿第二定律求，方向与相对运动趋势相反。' },
      { name: '力的合成与范围', leaves: [1], engine: 'geom.vector', init: { op: 0 }, title: '两个共点力合成：平行四边形法则与合力范围', sliders: [['ux', '力 F₁ 的 x 分量', -5, 5, 0.5, 3], ['uy', '力 F₁ 的 y 分量', -5, 5, 0.5, 1], ['vx', '力 F₂ 的 x 分量', -5, 5, 0.5, 1], ['vy', '力 F₂ 的 y 分量', -5, 5, 0.5, 3]], presets: [['互相垂直', { ux: 3, uy: 0, vx: 0, vy: 4 }, 'F=√(3²+4²)=5 N，方向与 F₁ 成 53°。'], ['同向最大', { ux: 3, uy: 0, vx: 4, vy: 0 }, '同向时合力最大 F=F₁+F₂=7 N。'], ['反向最小', { ux: 3, uy: 0, vx: -4, vy: 0 }, '反向时合力最小 |F₁−F₂|=1 N，方向同较大的力。'], ['夹角 120°', { ux: 3, uy: 0, vx: -1.5, vy: 2.6 }, '两个等大力夹角 120° 时合力大小等于分力（平行四边形为菱形）。']], tip: '金色箭头是合力，红色虚线是两分力差向量；两力夹角变化时合力在 |F₁−F₂| 到 F₁+F₂ 之间。', formula: 'F合=√(F₁²+F₂²+2F₁F₂cosθ)，|F₁−F₂|≤F合≤F₁+F₂', verbal: '平行四边形对角线表示合力；分力夹角越大合力越小，同向最大、反向最小。' },
      { name: '斜面的正交分解', leaves: [2], engine: 'motion.incline', title: '为什么支持力不是 mg？沿斜面与垂直斜面分解', sliders: [['theta', '倾角 θ（度）', 5, 75, 5, 37], ['mu', '摩擦因数 μ', 0, 1, 0.05, 0.2], ['m', '质量 m（kg）', 0.5, 10, 0.5, 2], ['F', '沿斜面向上的外力 F（N）', 0, 30, 1, 0]], presets: [['θ=37°，无外力', { theta: 37, mu: 0.2, m: 2, F: 0 }, 'N=mg cos37°≈15.7 N，mg sin37°≈11.8 N；物块下滑。'], ['θ=0：水平面', { theta: 0, mu: 0.3, m: 2, F: 0 }, 'θ=0 时 N=mg，沿斜面方向没有重力分量；用力 F 推才加速。'], ['θ=60°，很陡', { theta: 60, mu: 0.3, m: 2, F: 0 }, 'θ 增大，mg sinθ 增大、N=mg cosθ 减小，摩擦力上限减小，下滑更快。'], ['外力沿斜面拉', { theta: 30, mu: 0.4, m: 2, F: 24 }, '外力 F 沿斜面，垂直分量仍不改变 N；比较 F 与 mg sinθ+μN 判断是否加速上滑。']], tip: '把重力分解为沿斜面 mg sinθ 和垂直斜面 mg cosθ；支持力 N 与垂直斜面的平衡决定，别把 mg 当成 N。', formula: 'x 轴沿斜面：F−mg sinθ±f=ma；y 轴垂直斜面：N=mg cosθ（无其他垂直分量）', verbal: '正交分解的关键是让尽量多的力落在坐标轴上；斜面问题通常沿斜面和垂直斜面建轴，重力需要分解。' },
      { name: '动态平衡：矢量三角形', leaves: [3], engine: 'geom.vector', init: { op: 0 }, title: '三力平衡：首尾相接构成闭合矢量三角形', sliders: [['ux', '重力 G 的 x 分量', -4, 4, 0.5, 0], ['uy', '重力 G 的 y 分量', -5, 0, 0.5, -4], ['vx', '支持力 N 的 x 分量', -4, 4, 0.5, 2], ['vy', '支持力 N 的 y 分量', -1, 5, 0.5, 3]], presets: [['三力平衡', { ux: 0, uy: -4, vx: 2.4, vy: 3.2 }, 'G+N+F=0，三力首尾相接闭合；若 F 方向缓慢改变，可用矢量三角形图解法判断 N、F 大小变化。'], ['两力合成第三力', { ux: 0, uy: -4, vx: 2, vy: 2 }, '合力 u+v 与重力等大反向时平衡。'], ['悬挂物动态平衡', { ux: 0, uy: -3, vx: 1, vy: 2.5 }, '结点受三力：重力、两绳拉力；一绳方向缓慢转动时，垂直于该绳的力先达最小。']], tip: '三个共点力平衡时，任意两个力的合力与第三个力等大反向，首尾相接构成闭合三角形。', formula: '三力平衡：F₁+F₂+F₃=0（矢量三角形闭合）；图解法：方向变化时看三角形边长变化', verbal: '动态平衡问题把变力画成矢量三角形：哪个力方向不变、哪个角不变，就能看出力的大小如何变化。' }
    ],
    predict: { q: '物体静止在倾角为 θ 的斜面上，关于支持力 N，下列说法正确的是：', opts: [['N=mg cosθ，方向垂直斜面向上', true, '垂直斜面方向受力平衡，支持力平衡重力的垂直分量 mg cosθ。'], ['N=mg，方向竖直向上', false, '重力垂直斜面分量只是 mg cosθ，小于 mg；N 不是 mg。'], ['N=mg sinθ，方向沿斜面向上', false, 'mg sinθ 是重力沿斜面分量，被静摩擦力平衡；支持力垂直斜面。']], result: 'N 垂直斜面，大小等于重力垂直斜面分量 mg cosθ。' },
    quiz: { q: '两个共点力大小分别为 3 N 和 5 N，它们的合力大小不可能是：', opts: [['9 N', true, '合力范围 |5−3|≤F≤5+3，即 2 N≤F≤8 N，9 N 超出范围。'], ['4 N', false, '4 N 在 2~8 N 范围内，可以出现。'], ['8 N', false, '两力同向时合力最大为 8 N，可能出现。']] }
  },

  '物-01-04': {
    id: 'PHYS-B1-NEWTON-01', cid: '物-01-04', subject: '物理', subjectKey: 'physics', bookLabel: '必修第一册', short: '运动和力的关系',
    title: '运动和力的关系：力到底改变了什么？',
    eyebrow: 'NEWTON’S LAWS · 牛顿运动定律',
    lead: '力不是维持运动的原因，而是改变速度的原因。让升降机超重失重、连接体一起加速、斜面上的物块受拉力，观察 F合=ma 如何统一这些情境。',
    goals: ['理解牛顿第一定律与惯性，区分惯性大小与速度', '用控制变量法探究 a 与 F、m 的关系', '分析超重失重、连接体内力与传送带多阶段问题'],
    boundary: '牛顿第二定律只适用于惯性参考系和宏观低速物体；超重失重时重力不变，变化的是支持力（视重）；连接体内力要用隔离法。',
    link: 'F合=ma；超重 N=m(g+a)，失重 N=m(g−a)；连接体 a=F合/(m₁+m₂)，再隔离求内力。',
    dispute: '超重不是重力变大、失重不是重力消失；完全失重时 N=0，但重力仍为 mg。',
    summary: '惯性与质量有关；牛二定律把力、质量、加速度连起来；先整体求 a、再隔离求内力；失重看加速度方向。',
    tasks: [
      { name: '惯性、牛一与牛二', leaves: [0, 1, 2], engine: 'motion.elevator', title: '升降机中的视重：超重、失重与 a 的方向', sliders: [['m', '人的质量 m（kg）', 20, 100, 5, 60], ['a', '加速度 a（m/s²，向上为正）', -9.8, 5, 0.2, 0]], presets: [['静止/匀速：a=0', { m: 60, a: 0 }, '静止或匀速直线运动时，N=mg，视重等于体重；合力为 0，运动状态不变。'], ['加速上升/减速下降：超重', { m: 60, a: 2 }, 'a 向上，N=m(g+a)=708 N>G，视重变大。'], ['加速下降/减速上升：失重', { m: 60, a: -2 }, 'a 向下，N=m(g+a)=468 N<G，视重变小。'], ['自由落体：完全失重', { m: 60, a: -9.8 }, 'a=−g，N=0，完全失重，但重力仍为 588 N。']], tip: '体重计示数是支持力（视重）不是重力；a 向上超重、a 向下失重，a=−g 完全失重。', formula: 'N=m(g+a)（a 向上为正）；失重 N=m(g−a)，完全失重 a=g 时 N=0', verbal: '物体有向上的加速度时超重、向下的加速度时失重；重力不变，变化的是支持力。', read: function (s, base) { return { phen: (s.a === 0 ? 'a=0：物体处于平衡状态，保持静止或匀速直线运动（牛顿第一定律）；' : s.a > 0 ? 'a 向上：超重；' : 'a 向下：失重；') + base.phen, num: base.num }; } },
      { name: '牛二定律：a 与 F、m', leaves: [1], engine: 'motion.incline', title: '控制变量：a=F/m 与 a∝F、a∝1/m', sliders: [['theta', '倾角（度，置 0 为水平）', 0, 0.01, 0.01, 0], ['mu', '摩擦因数 μ（0 为光滑）', 0, 0.01, 0.01, 0], ['m', '质量 m（kg）', 0.5, 10, 0.5, 2], ['F', '水平拉力 F（N）', 0, 30, 0.5, 6]], presets: [['F=6 N，m=2 kg → a=3', { m: 2, F: 6 }, 'a=F/m=6/2=3 m/s²；F 加倍 a 加倍。'], ['F 加倍到 12 N', { m: 2, F: 12 }, 'm 不变，a 与 F 成正比：a=6 m/s²。'], ['m 加倍到 4 kg', { m: 4, F: 6 }, 'F 不变，a 与 m 成反比：a=1.5 m/s²。'], ['有摩擦的实际情况', { m: 2, F: 12 }, '若接触面粗糙，a=(F−μmg)/m；本演示取 μ=0 检验正比关系。']], tip: '水平面 θ=0、光滑 μ=0：物块加速度 a=F/m；改变 F 或 m 验证控制变量结论。', formula: 'F合=ma；水平光滑时 a=F/m；有摩擦 a=(F−μmg)/m', verbal: '质量一定时加速度与合外力成正比，合外力一定时加速度与质量成反比，加速度方向与合外力方向相同。' },
      { name: '连接体：先整体后隔离', leaves: [3], engine: 'motion.connected', title: '连接体：整体法求 a，隔离法求绳张力', sliders: [['m1', '桌面物块 m₁（kg）', 0.5, 8, 0.5, 2], ['m2', '悬挂物块 m₂（kg）', 0.5, 8, 0.5, 1], ['mu', '桌面摩擦因数 μ', 0, 1, 0.05, 0.2]], presets: [['m₁=2，m₂=1，μ=0.2', { m1: 2, m2: 1, mu: 0.2 }, '整体 a=(m₂g−μm₁g)/(m₁+m₂)≈1.96 m/s²；隔离 m₂ 得 T=m₂(g−a)≈7.84 N。'], ['光滑桌面 μ=0', { m1: 2, m2: 1, mu: 0 }, 'a=m₂g/(m₁+m₂)=g/3≈3.27 m/s²，T=m₁m₂g/(m₁+m₂)≈6.53 N。'], ['m₂ 很重', { m1: 1, m2: 5, mu: 0.1 }, 'a 接近但小于 g；绳张力 T=m₁(a+μg)，远小于 m₂g。'], ['摩擦太大：系统静止', { m1: 5, m2: 1, mu: 0.8 }, 'm₂g≤μm₁g，整体 a=0，此时静摩擦平衡而不是 μN 滑动摩擦。']], tip: '整体法把连接体看成整体求共同加速度；隔离悬挂物或用桌面物块求绳张力。', formula: '整体 a=(m₂g−μm₁g)/(m₁+m₂)；隔离 m₂：T=m₂(g−a)', verbal: '连接体加速度相同，先整体求 a 再隔离求内力；绳张力一般不等于悬挂物重力。' },
      { name: '传送带与板块：多阶段摩擦', leaves: [4], engine: 'motion.incline', title: '水平传送带：摩擦力的方向与加速度突变', sliders: [['theta', '倾角（置 0 为水平传送带）', 0, 0.01, 0.01, 0], ['mu', '动摩擦因数 μ', 0.05, 1, 0.05, 0.4], ['m', '物块质量 m（kg）', 0.5, 6, 0.5, 1], ['F', '传送带摩擦力驱动力（N，置 0 为减速）', 0, 20, 0.5, 0]], presets: [['物块滑上传送带：减速', { theta: 0, mu: 0.4, m: 1, F: 0 }, '物块相对传送带向前滑，滑动摩擦向后，a=−μg=−3.92 m/s²，减速直到与带共速。'], ['共速后：静摩擦为 0', { theta: 0, mu: 0.4, m: 1, F: 0 }, '若传送带匀速，共速后无相对运动趋势，f=0、a=0，一起匀速。'], ['传送带加速：静摩擦带动', { theta: 0, mu: 0.4, m: 1, F: 2 }, '带加速时静摩擦向前，提供 a；超过最大静摩擦后打滑，a=μg。'], ['板块模型：多阶段', { theta: 0, mu: 0.4, m: 1, F: 4 }, '相对滑动阶段用滑动摩擦，共速后判断能否一起运动；各阶段分别列牛二定律。']], tip: '摩擦力方向由相对运动（趋势）决定；共速是阶段分界点，共速后要重新判断摩擦类型。', formula: '滑动摩擦 f=μN=μmg，方向与相对运动方向相反；共速后静摩擦 0≤f≤μmg', verbal: '传送带问题抓“共速”临界：之前滑动摩擦恒定、之后可能静摩擦或一起匀速，分段求加速度与位移。', read: function (s, base) { return { phen: '水平面上物块受摩擦力驱动/阻碍：相对滑动时用滑动摩擦 f=μmg，共速后摩擦可能突变为静摩擦甚至为 0', num: base.num }; } }
    ],
    predict: { q: '电梯以加速度 a 竖直向上加速运动，站在电梯里的人对体重计的压力：', opts: [['大于人所受重力', true, 'a 向上，支持力 N=m(g+a)>mg，视重变大，属于超重。'], ['小于人所受重力', false, 'a 向下才失重；这里加速度向上，N>mg。'], ['等于人所受重力', false, '只有 a=0 或匀速时 N=mg；有向上加速度时 N 更大。']], result: '加速度向上，N=m(g+a)>mg，超重。' },
    quiz: { q: '光滑水平面上，用 6 N 的水平力拉质量为 2 kg 的物体，物体的加速度为：', opts: [['3 m/s²', true, 'a=F/m=6/2=3 m/s²。'], ['12 m/s²', false, '把 F 与 m 相乘了；a=F/m 应相除，得 3。'], ['1/3 m/s²', false, '把 m/F 当加速度；a=F/m=3 m/s²。']] }
  },

  '物-02-01': {
    id: 'PHYS-B2-PROJ-02', cid: '物-02-01', subject: '物理', subjectKey: 'physics', bookLabel: '必修第二册', short: '抛体运动',
    title: '抛体运动：把曲线运动拆成两个直线运动',
    eyebrow: 'PROJECTILE MOTION · 运动的合成与分解',
    lead: '曲线运动看似复杂，但平抛与斜抛都能分解成水平匀速和竖直匀变速。拖动初速度、抛射角与重力加速度，验证轨迹、射程、射高与互余角对称；再用小船渡河看运动的合成。',
    goals: ['理解曲线运动速度方向沿轨迹切线、合力指向凹侧', '用运动的合成与分解处理小船渡河与平抛、斜抛', '推导并验证斜抛射程公式与互余角射程相同'],
    boundary: '抛体运动忽略空气阻力，g 取常量；小船渡河模型中船速相对于水、水速相对于岸均恒定；实际空气阻力会改变轨迹与最佳抛射角。',
    link: '平抛：x=v₀t，y=½gt²；斜抛：R=v₀²sin2θ/g，H=v₀²sin²θ/(2g)，T=2v₀sinθ/g。',
    dispute: '射程最大对应 45°（不计空气阻力），但互余的两角（如 30° 与 60°）射程相同、射高不同。',
    summary: '曲线运动分解为两个直线运动；平抛水平匀速、竖直自由落体；斜抛对称性与射程公式统一。',
    tasks: [
      { name: '小船渡河：速度的合成', leaves: [1], engine: 'motion.boat', title: '小船渡河：最短时间与最短位移', sliders: [['v1', '船在静水中的速度 v船（m/s）', 1, 8, 0.2, 4], ['v2', '水流速度 v水（m/s）', 0, 6, 0.2, 3], ['d', '河宽 d（m）', 30, 120, 5, 60], ['theta', '船头与河岸夹角 θ（度）', 20, 160, 5, 90]], presets: [['最短时间：θ=90°', { v1: 4, v2: 3, d: 60, theta: 90 }, '船头垂直河岸，渡河时间 t=d/v船=15 s 最短，但被水流冲向下游 45 m。'], ['v船>v水：最短位移=河宽', { v1: 4, v2: 3, d: 60, theta: 138 }, '合速度垂直河岸时位移最短=d，需船头斜向上游，cosθ=−v水/v船。'], ['顺流斜着开', { v1: 4, v2: 2, d: 60, theta: 60 }, '船头偏向下游，渡河时间变长、漂移更大。'], ['逆流斜着开', { v1: 4, v2: 2, d: 60, theta: 120 }, '船头偏向上游，漂移减小；θ=90°时时间最短。']], tip: '拖动船速、水速、河宽与船头方向：渡河时间只由垂直于河岸的分速度决定；漂移由沿河分速度决定。', formula: '渡河时间 t=d/(v船 sinθ)；漂移 x=(v水+v船 cosθ)t；最短时间 tmin=d/v船', verbal: '渡河问题中船的实际运动是船相对于水的运动与水流的合成；最短时间看垂直分速度，最短位移看合速度方向。' },
      { name: '平抛与斜抛：轨迹与分解', leaves: [0, 2, 3], engine: 'motion.projectile', title: '平抛与斜抛：水平匀速 + 竖直匀变速', sliders: [['v0', '初速度 v₀（m/s）', 5, 35, 1, 22], ['angle', '抛射角 θ（度）', 0, 85, 5, 45], ['h0', '初始高度 h₀（m）', 0, 30, 1, 0], ['g', '重力加速度 g（m/s²）', 1.6, 12, 0.1, 9.8]], presets: [['平抛：θ=0，高台抛出', { v0: 18, angle: 0, h0: 20, g: 9.8 }, '水平方向匀速，竖直方向自由落体；轨迹向下弯曲，合力（重力）指向轨迹凹侧。'], ['斜抛 45°：射程最大', { v0: 22, angle: 45, h0: 0, g: 9.8 }, 'v₀=22 m/s 时 R=v₀²/g≈49.4 m，射高 H≈12.3 m。'], ['互余角 30° 与 60°：射程相同', { v0: 22, angle: 30, h0: 0, g: 9.8 }, '30° 与 60° 的 2θ 分别为 60°、120°，sin2θ 相等，射程相同，但 60° 射高更大。'], ['月球表面：g=1.6', { v0: 22, angle: 45, h0: 0, g: 1.6 }, '同样初速度下射程与射高都变为地球上的约 6 倍。'], ['陡角 60°：高而近', { v0: 22, angle: 60, h0: 0, g: 9.8 }, 'tan60° 大，射高 H≈18.5 m，射程仍约 42.8 m? 与 30° 相同。']], tip: '拖动初速度、抛射角、高度与 g：金色虚线为完整轨迹，当前球的速度分解为水平 vₓ（不变）和竖直 v_y（均匀变化）。', formula: '平抛：x=v₀t，y=h₀+½gt²；斜抛：R=v₀²sin2θ/g（h₀=0），H=v₀²sin²θ/(2g)，T=2v₀sinθ/g', verbal: '抛体运动的速度方向沿轨迹切线；水平匀速与竖直匀变速互不影响，合成轨迹是抛物线。' }
    ],
    predict: { q: '不计空气阻力，斜抛初速度大小相同时，下列哪组抛射角的射程相等？', opts: [['30° 与 60°', true, '互余两角 30°+60°=90°，2θ 为 60°与 120°，sin2θ 相等，所以射程相同。'], ['30° 与 45°', false, '30°+45°=75°≠90°，sin60°≠sin90°，射程不同。'], ['45° 与 60°', false, '45° 射程最大；60° 与其不互余，射程更小。']], result: '互余两角（和为 90°）在初速度大小相同时射程相等。' },
    quiz: { q: '从高 h 处以水平速度 v₀ 抛出小球，不计空气阻力，落地时间由什么决定？', opts: [['高度 h 和重力加速度 g', true, '竖直方向自由落体：h=½gt²，所以 t=√(2h/g)，与水平初速度无关。'], ['水平初速度 v₀', false, '水平分运动与竖直分运动独立，v₀ 只决定水平射程 x=v₀t。'], ['初速度 v₀ 和高度 h', false, 'v₀ 不参与竖直方向运动，落地时间只由 h、g 决定。']] }
  },

  '物-02-02': {
    id: 'PHYS-B2-CIRC-01', cid: '物-02-02', subject: '物理', subjectKey: 'physics', bookLabel: '必修第二册', short: '圆周运动',
    title: '圆周运动：为什么速度大小不变，合力却不为零？',
    eyebrow: 'CIRCULAR MOTION · 圆周运动',
    lead: '匀速圆周运动的速度方向时刻改变，所以一定有指向圆心的向心加速度。拖动半径、角速度与绳长，比较线速度、角速度、周期与向心力，再看竖直面圆周的临界条件与皮带传动。',
    goals: ['掌握 v、ω、T、n 之间关系并能互相换算', '理解向心加速度与向心力来源', '分析竖直面圆周最高点临界与同轴/皮带传动'],
    boundary: 'v=ωr 中 v、ω、r 必须是同一圆周；向心力是按效果命名的力，分析受力时不能重复画；竖直面轻绳与轻杆模型临界条件不同。',
    link: 'v=ωr=2πr/T；a向=ω²r=v²/r；F向=mω²r；竖直面轻绳最高点 v≥√(gr)。',
    dispute: '匀速圆周运动的向心力不是“额外的力”，而是重力、弹力、摩擦力等的合力；皮带传动轮边缘线速度相等，同轴角速度相等。',
    summary: '线速度沿切线、向心加速度指向圆心；同轴同 ω、皮带同 v；竖直面圆周抓最高点临界。',
    tasks: [
      { name: 'v、ω、T 与向心力', leaves: [0, 1], engine: 'motion.circular', mode: 'basic', title: '匀速圆周运动：半径与角速度决定 v 和向心力', sliders: [['r', '半径 r（m）', 0.5, 5, 0.1, 2], ['omega', '角速度 ω（rad/s）', 0.4, 6, 0.2, 2], ['m', '质量 m（kg）', 0.2, 5, 0.2, 1]], presets: [['r=2，ω=2', { r: 2, omega: 2, m: 1 }, 'v=ωr=4 m/s，T=π≈3.14 s，a向=8 m/s²，F向=8 N。'], ['保持 v 不变，r 减半', { r: 1, omega: 4, m: 1 }, 'ω 增大以保持 v=4 m/s；由 a=v²/r 知半径减小向心加速度加倍。'], ['保持 ω 不变，r 加倍', { r: 4, omega: 2, m: 1 }, 'v、a、F 都随 r 正比增大。'], ['质量加倍', { r: 2, omega: 2, m: 2 }, '运动学量不变，向心力加倍 F=mω²r。']], tip: '速度矢量沿切线（青色），向心力指向圆心（红色）；拖动 r、ω、m 观察 v、T、a、F 同步变化。', formula: 'v=ωr=2πr/T；a向=ω²r=v²/r；F向=mω²r=mv²/r', verbal: '线速度描述转动快慢的“边缘速度”，角速度描述转过的角度快慢；向心力大小由 m、r、ω 共同决定，方向始终指向圆心。' },
      { name: '竖直面圆周：最高点临界', leaves: [2], engine: 'motion.circular', mode: 'vertical', title: '轻绳模型：最高点为什么不能太慢？', sliders: [['r', '圆周半径 r（m）', 0.2, 3, 0.1, 0.6], ['vb', '最低点速度 v底（m/s）', 1, 12, 0.2, 5], ['m', '小球质量 m（kg）', 0.1, 2, 0.1, 0.5]], presets: [['刚好通过最高点', { r: 0.6, vb: 5, m: 0.5 }, 'v底=√(5gr)≈5.42 m/s 时 v顶=√(gr)，绳张力恰好为 0；本组接近临界。'], ['能通过最高点', { r: 0.6, vb: 7, m: 0.5 }, 'v顶=√(v底²−4gr)≈5.07 m/s>√(gr)，绳有拉力，能通过。'], ['不能通过：中途松弛', { r: 0.6, vb: 3, m: 0.5 }, 'v底<√(5gr)，最高点所需向心力小于重力或 v顶不足，轻绳会松弛，小球脱轨。'], ['轻杆模型：v顶可为 0', { r: 0.6, vb: 2, m: 0.5 }, '杆既能拉也能支持；最高点 v=0 时杆支持力 N=mg，仍可通过。']], tip: '拖动最低点速度：右侧读数给出 v顶 与绳张力；若 v顶<√(gr)，轻绳模型会脱离圆轨道。', formula: '最低点：T底−mg=mv底²/r；最高点：T顶+mg=mv顶²/r；轻绳临界 T顶=0 ⇒ v顶≥√(gr)，v底≥√(5gr)', verbal: '竖直面圆周最低点绳张力最大、最高点最小；轻绳只能拉不能推，最高点必须 v≥√(gr) 才不脱离轨道。' },
      { name: '同轴与皮带传动', leaves: [3], engine: 'motion.circular', mode: 'belt', title: '皮带与同轴：谁和谁相等？', sliders: [['R1', '主动轮半径 R₁', 1, 4, 0.1, 2], ['R2', '从动轮半径 R₂', 0.5, 3, 0.1, 1], ['w1', '主动轮角速度 ω₁（rad/s）', 0.5, 8, 0.2, 4]], presets: [['R₁=2，R₂=1：ω₂ 加倍', { R1: 2, R2: 1, w1: 4 }, '皮带边缘线速度相等 v=ω₁R₁=8 m/s，ω₂=v/R₂=8 rad/s，ω₁:ω₂=R₂:R₁=1:2。'], ['半径相等', { R1: 2, R2: 2, w1: 4 }, '两轮半径相同，ω₁=ω₂、v 相等；若同轴则边缘半径不同处 v 不同。'], ['从动轮更大', { R1: 1, R2: 3, w1: 6 }, '大轮转得慢：ω₂=ω₁R₁/R₂=2 rad/s。'], ['同轴两轮：ω 相同', { R1: 2, R2: 0.8, w1: 4 }, '若两轮同轴（不是皮带），则角速度相等，边缘线速度 v=ωr 与半径成正比；注意区分两种连接方式。']], tip: '皮带不打滑：两轮边缘线速度 v 相等；同轴转动：角速度 ω 相等、v 与半径成正比。', formula: '皮带：v=ω₁R₁=ω₂R₂；同轴：ω₁=ω₂，v₁:v₂=R₁:R₂', verbal: '同轴找角速度相等，皮带找线速度相等；再代入 v=ωr 换算周期与向心加速度。' }
    ],
    predict: { q: '做匀速圆周运动的物体，下列物理量中保持不变的是：', opts: [['线速度的大小（速率）', true, '匀速圆周运动速度大小不变、方向时刻变化，所以速率不变、线速度（矢量）变化。'], ['线速度的方向', false, '速度方向沿切线，时刻改变；不变的是大小不是方向。'], ['向心加速度', false, '向心加速度大小不变但方向始终指向圆心，也时刻改变。']], result: '速率不变，速度方向与向心加速度方向时刻改变。' },
    quiz: { q: '两个轮子用皮带连接且不打滑，主动轮半径是从动轮的 2 倍，则从动轮与主动轮的角速度之比为：', opts: [['2 : 1', true, '皮带边缘线速度相等：ω₁R₁=ω₂R₂，所以 ω₂/ω₁=R₁/R₂=2/1。'], ['1 : 2', false, '半径大的转得慢；从动轮半径小，角速度应更大，比为 2:1。'], ['1 : 4', false, '线速度相等时 ω 与 r 成反比而不是平方反比。']] }
  },

  '物-02-03': {
    id: 'PHYS-B2-GRAV-01', cid: '物-02-03', subject: '物理', subjectKey: 'physics', bookLabel: '必修第二册', short: '万有引力与宇宙航行',
    title: '万有引力与宇宙航行：同一套引力，管住天上与人间',
    eyebrow: 'GRAVITATION · 天体运动与卫星',
    lead: '苹果落地与月球绕地是同一个引力规律。用开普勒面积定律看近日点与远日点，用万有引力提供向心力推卫星速度与周期，再理解变轨与双星为什么绕共同质心转。',
    goals: ['理解开普勒三定律并用面积定律比较近日点、远日点速度', '推导卫星 v、ω、T 与轨道半径的关系及第一宇宙速度', '解释卫星变轨能量变化与双星系统周期、半径关系'],
    boundary: '圆轨道卫星公式 r 为轨道半径（从地心算起），不是离地高度；第一宇宙速度是近地圆轨道速度也是最小发射速度；双星间距不等于任一星轨道半径。',
    link: 'GMm/r²=mv²/r=mω²r=m(4π²/T²)r；GM=gR²；开普勒第三定律 a³/T²=k。',
    dispute: '卫星加速会做离心运动到更高轨道，但到达高轨道后稳定运行速度反而更小；变轨时动能与势能都变化。',
    summary: '引力提供向心力，轨道越高 v 越小、T 越大；变轨看供需关系；双星同周期、半径反比于质量。',
    tasks: [
      { name: '开普勒定律与面积速度', leaves: [0], engine: 'motion.orbit', mode: 'kepler', title: '开普勒第二定律：相等时间扫过相等面积', sliders: [['e', '轨道离心率 e', 0, 0.85, 0.05, 0.5]], presets: [['e=0.5：明显椭圆', { e: 0.5 }, '近日点距离 a(1−e)=0.5a，远日点 1.5a；近日点速度是远日点的 3 倍。'], ['e=0：圆轨道', { e: 0 }, '圆轨道上相等时间扫过相同圆心角扇形，速率恒定。'], ['e=0.8：很扁的彗星轨道', { e: 0.8 }, '近日点距离仅 0.2a、远日点 1.8a，速度比 9:1；面积定律仍成立。'], ['e=0.2：接近圆', { e: 0.2 }, '椭圆越接近圆，近日点、远日点速度差异越小。']], tip: '拖动离心率 e：青色、红色扇形面积相等，但对应弧长不同；近日点快、远日点慢。', formula: '开普勒第一定律：轨道是椭圆，恒星在焦点；第二定律：相等时间扫过相等面积；第三定律：a³/T²=k', verbal: '行星在近日点运动最快、远日点最慢，因为相等时间必须扫过相等面积。' },
      { name: '卫星轨道：越高越慢', leaves: [1, 2, 3], engine: 'motion.orbit', mode: 'satellite', title: '万有引力提供向心力：轨道半径决定 v、T、ω', sliders: [['r', '轨道半径 r（×10⁷ m）', 0.6, 42, 0.1, 4.2]], presets: [['近地卫星 r≈0.66×10⁷ m（约 200 km 高度）', { r: 0.66 }, 'v≈7.8 km/s，周期约 89 min；紧贴地表 r=6.4×10⁶ m 时第一宇宙速度 v₁≈7.9 km/s、T≈85 min。'], ['同步卫星 r=4.2×10⁷ m', { r: 4.2 }, '周期 24 h，位于赤道平面；轨道半径由 GM/(4π²/T²) 唯一决定。'], ['中轨道卫星 r=2.6×10⁷ m', { r: 2.6 }, 'v≈3.9 km/s，T≈12 h；高度越高 v 越小、T 越大。'], ['月球轨道 r≈3.8×10⁸ m', { r: 38.3 }, 'r≈3.83×10⁸ m，v≈1.02 km/s，T≈27.3 天；距地更远，绕行更慢。']], tip: '拖动轨道半径：卫星绕行速度与周期同步变化；金色箭头是线速度方向，半径连线长度随 r 变化。', formula: 'GMm/r²=mv²/r ⇒ v=√(GM/r)；T=2π√(r³/(GM))；GM=gR²（黄金代换）', verbal: '轨道半径越大，卫星线速度越小、角速度越小、周期越大；第一宇宙速度 v₁=√(GM/R)≈7.9 km/s。' },
      { name: '双星系统：绕共同质心', leaves: [4], engine: 'motion.orbit', mode: 'binary', title: '双星：同周期同角速度，半径与质量成反比', sliders: [['m1', '星体 1 质量 m₁', 0.5, 6, 0.5, 2], ['m2', '星体 2 质量 m₂', 0.5, 6, 0.5, 1], ['L', '两星间距 L', 2, 8, 0.5, 4]], presets: [['m₁:m₂=2:1', { m1: 2, m2: 1, L: 4 }, 'r₁=L·m₂/(m₁+m₂)=4/3，r₂=8/3；r₁:r₂=m₂:m₁=1:2，线速度也是 1:2。'], ['等质量双星', { m1: 2, m2: 2, L: 4 }, 'r₁=r₂=L/2=2，两星绕连线中点转动。'], ['质量悬殊', { m1: 6, m2: 1, L: 5 }, '大质量星轨道半径很小，小质量星半径很大，共同质心靠近大星。'], ['间距增大', { m1: 2, m2: 1, L: 7 }, '周期 T∝√(L³/(m₁+m₂)) 显著变长。']], tip: '双星都绕共同质心（灰点）转动，周期相同、连线上始终在质心两侧；拖动质量看轨道半径如何分配。', formula: 'Gm₁m₂/L²=m₁ω²r₁=m₂ω²r₂；r₁+r₂=L；r₁:r₂=m₂:m₁；T=2π√(L³/[G(m₁+m₂)])', verbal: '双星由万有引力提供各自向心力，同周期同角速度，轨道半径与质量成反比，间距等于两半径之和。' }
    ],
    predict: { q: '两颗质量相同的恒星组成双星系统，它们做圆周运动的半径关系是：', opts: [['半径相等', true, 'm₁=m₂，由 m₁r₁=m₂r₂ 得 r₁=r₂，共同质心在连线中点。'], ['质量大的半径大', false, '半径与质量成反比：质量大的离质心更近、半径更小。'], ['无法确定', false, '引力大小相等，向心力大小相等：m₁ω²r₁=m₂ω²r₂，同 ω 时半径与质量成反比，可以确定。']], result: '双星半径与质量成反比；等质量时半径相等。' },
    quiz: { q: '关于地球卫星，下列说法正确的是：', opts: [['轨道半径越大，线速度越小、周期越大', true, '由 v=√(GM/r)、T=2π√(r³/GM)，r 越大 v 越小、T 越大。'], ['轨道半径越大，线速度越大', false, 'v=√(GM/r)，r 在分母，r 越大 v 越小。'], ['同步卫星可以定点在北京上空', false, '同步卫星必须位于赤道上空，否则万有引力水平分量无法提供指向地轴的向心力。']] }
  },

  '物-02-04': {
    id: 'PHYS-B2-ENERGY-01', cid: '物-02-04', subject: '物理', subjectKey: 'physics', bookLabel: '必修第二册', short: '机械能守恒定律',
    title: '机械能守恒定律：能量记账，过程再乱也不怕',
    eyebrow: 'WORK & ENERGY · 功、功率与机械能',
    lead: '功是能量转化的量度。让机车以恒定功率启动、让物块从斜面滑下再在粗糙面上减速，用能量账本看清动能、重力势能与摩擦生热之间怎样转移。',
    goals: ['计算恒力做功、功率与机车启动最大速度', '用动能定理处理多过程与变力做功', '理解重力做功与路径无关、机械能守恒条件与摩擦生热'],
    boundary: '机械能守恒要求只有重力或系统内弹力做功；有摩擦时机械能减少但不消失，转化为内能 Q=f·Δs（Δs 为相对滑动路程）。',
    link: 'W合=ΔEk；P=Fv；机车恒功率 vmax=P/f；E机=Ek+Ep 守恒；Q=fΔs。',
    dispute: '摩擦生热 Q=f·Δs 用相对滑动路程，不是物体对地位移；一对滑动摩擦力做功之和为负，产生内能。',
    summary: '功看力与位移的夹角；功率看 Fv；动能定理只管初末状态与总功；机械能守恒先检查条件，摩擦生热看相对路程。',
    tasks: [
      { name: '机车启动：恒定功率', leaves: [0], engine: 'motion.car', title: 'P=Fv：恒定功率启动的 v、a 变化', sliders: [['P', '额定功率 P（kW）', 20, 200, 5, 60], ['f', '阻力 f（N）', 500, 8000, 100, 2000], ['m', '质量 m（kg）', 500, 5000, 100, 1000], ['v', '当前速度 v（m/s）', 1, 40, 0.5, 10]], presets: [['刚开始加速', { P: 60, f: 2000, m: 1000, v: 5 }, 'v 小，F=P/v 很大，a=(F−f)/m 很大。'], ['速度增大，a 减小', { P: 60, f: 2000, m: 1000, v: 15 }, 'P 不变，v 增大使 F 减小，a 减小但仍为正。'], ['达到最大速度', { P: 60, f: 2000, m: 1000, v: 30 }, 'F=f=2000 N 时 a=0，vmax=P/f=30 m/s，之后匀速。'], ['减小阻力', { P: 60, f: 1200, m: 1000, v: 30 }, 'f 减小后 vmax=P/f=50 m/s，a 再次为正继续加速。']], tip: '绿色曲线是实际输出功率 Fv=min(P额, fv)；F=P/v 随 v 增大而减小，a 逐渐减为 0 时速度最大 vmax=P/f。', formula: 'P=Fv（瞬时功率）；恒功率启动：F=P/v，a=(P/v−f)/m；vmax=P/f', verbal: '恒定功率启动时加速度逐渐减小，速度渐近最大速度 vmax=P/f；恒定加速度启动则先匀加速、功率达到额定后再变加速。' },
      { name: '动能定理与机械能守恒', leaves: [1, 2, 3], engine: 'motion.energy', title: '斜面滑下再过粗糙面：动能定理与能量账本', sliders: [['m', '物块质量 m（kg）', 0.5, 5, 0.5, 1], ['h', '斜面高度 h（m）', 0.5, 4, 0.1, 2], ['mu', '水平面摩擦因数 μ', 0, 0.8, 0.05, 0.2], ['L', '粗糙段长度 L（m）', 0.5, 8, 0.5, 3]], presets: [['光滑（μ=0）：机械能守恒', { m: 1, h: 2, mu: 0, L: 3 }, 'mgh=½mv²，底端速度 v=√(2gh)=6.26 m/s，机械能守恒。'], ['粗糙 μ=0.2：部分转化为热', { m: 1, h: 2, mu: 0.2, L: 3 }, '摩擦生热 Q=μmgL=5.88 J，剩余动能 13.72 J，机械能不守恒但总能量守恒。'], ['粗糙段很长：最终停下', { m: 1, h: 2, mu: 0.2, L: 7 }, '滑行距离 d=v²/(2μg)=10 m，若 L 不足则减速不到 0；加长到 L>10 后停下。'], ['增大质量', { m: 3, h: 2, mu: 0.2, L: 3 }, '各能量项都随 m 正比增大，速度与滑行距离与质量无关。']], tip: '重力做功看高度差、与路径无关；机械能是否守恒看有没有摩擦等非保守力做功；摩擦生热 Q=μmgL。', formula: 'W合=ΔEk；mgh=½mv²；Q=μmgL（相对滑动路程）；E机=Ek+Ep', verbal: '只有重力做功时机械能守恒；有摩擦时减少的机械能转化为内能，但总能量仍守恒。' },
      { name: '摩擦力做功与生热', leaves: [4], engine: 'motion.energy', title: '摩擦生热：Q=f·Δs 不是 f·x', sliders: [['m', '物块质量 m（kg）', 0.5, 5, 0.5, 2], ['h', '滑下高度 h（m）', 0.5, 3, 0.1, 1.5], ['mu', '摩擦因数 μ', 0.1, 1, 0.05, 0.5], ['L', '粗糙段长度 L（m）', 0.5, 6, 0.5, 2]], presets: [['μ=0.5：快速减速', { m: 2, h: 1.5, mu: 0.5, L: 2 }, 'v底=√(2gh)=5.42 m/s，a=μg=4.9 m/s²，滑行 d≈3.0 m；本段 L=2 m 未停下。'], ['刚好滑到粗糙段末端停止', { m: 2, h: 1.5, mu: 0.5, L: 3 }, 'd=v²/(2μg)≈3.0 m≈L，物块恰好停在末端，动能全部转为内能 ' + 'mgh=29.4 J。'], ['摩擦生热与质量成正比', { m: 4, h: 1.5, mu: 0.5, L: 3 }, 'Q=μmgL 随 m 加倍，但滑行距离 d 不变。'], ['比较 Q 与动能损失', { m: 2, h: 1.5, mu: 0.3, L: 3 }, 'Q=μmgL=17.64 J，底端动能 29.4 J，剩余动能 11.76 J。']], tip: '能量账本：起点重力势能 mgh → 底端动能 ½mv² → 摩擦生热 Q=μmgL → 剩余动能。摩擦生热与相对路程成正比。', formula: 'Q=f·Δs相对=μmgL；ΔEk=−Wf；Wf=−μmgL', verbal: '滑动摩擦力做负功把机械能转化为内能，生热多少看相对滑动路程；系统总能量仍然守恒。' }
    ],
    predict: { q: '物体沿粗糙斜面下滑过程中，下列说法正确的是：', opts: [['机械能减少，内能增加，总能量守恒', true, '摩擦生热使机械能转化为内能，总能量守恒。'], ['机械能守恒', false, '有摩擦力做负功，机械能不守恒。'], ['动能一定增加', false, '若摩擦很大或匀速下滑，动能可能不变；需看合力做功。']], result: '摩擦生热使机械能减少，但总能量守恒。' },
    quiz: { q: '机车额定功率为 60 kW，所受阻力为 2000 N，其最大行驶速度为：', opts: [['30 m/s', true, '最大速度时 F=f，P=fvmax，vmax=P/f=60000/2000=30 m/s。'], ['20 m/s', false, '计算错误：60000/2000=30，不是 20。'], ['120 m/s', false, 'P/f=60000/2000=30 m/s，120 是把功率和阻力乘起来了。']] }
  },

  '物-03-01': {
    id: 'PHYS-B3-EFIELD-01', cid: '物-03-01', subject: '物理', subjectKey: 'physics', bookLabel: '必修第三册', short: '静电场及其应用',
    title: '静电场及其应用：看不见的力，怎样用场来描述？',
    eyebrow: 'ELECTRIC FIELD · 电荷、库仑定律与电场',
    lead: '电荷之间的力不需要接触，电场是传递相互作用的媒介。拖动点电荷与试探点，看场强矢量叠加、电势高低与零场点位置，再用导体屏蔽理解静电平衡。',
    goals: ['理解电荷守恒与库仑定律的距离平方反比关系', '用电场线描述电场强弱与方向并求点电荷场强', '分析场强叠加与静电平衡、静电屏蔽'],
    boundary: '本课点电荷场强与库仑力采用真空近似；实际带电体在 r 较小时不能当点电荷。电场线是假想曲线，不是电荷运动轨迹。',
    link: 'F=kq₁q₂/r²；E=F/q=kQ/r²；电场线密处场强大、方向沿切线；导体静电平衡内部 E=0。',
    dispute: '电场强度由电场本身决定，与试探电荷的电荷量、电性无关；E=0 处电势不一定为 0。',
    summary: '电荷守恒、库仑平方反比；场强矢量叠加、电场线疏密表强弱；导体平衡内部场强为零、电荷分布外表面。',
    tasks: [
      { name: '点电荷电场与叠加', leaves: [0, 1, 2], engine: 'field.charges', title: '两个点电荷的合场强：矢量叠加与零场点', sliders: [['q1', '左侧电荷 q₁（μC）', -6, 6, 0.5, 3], ['q2', '右侧电荷 q₂（μC）', -6, 6, 0.5, -2], ['px', '试探点 P 的 x（m）', -3, 3, 0.2, 1.2], ['py', '试探点 P 的 y（m）', -2.5, 2.5, 0.2, 1.4]], presets: [['异种电荷：电场线从正到负', { q1: 3, q2: -2, px: 1.2, py: 1.4 }, '两电荷之间电场方向大致相同，P 点合场强由矢量相加；存在零场点。'], ['等量异种：中垂线场强水平', { q1: 4, q2: -4, px: 0, py: 1.5 }, '中垂线上合场强平行于连线，方向由正指向负；关于中垂线对称点场强大小相等。'], ['等量同号：中点场强为 0', { q1: 3, q2: 3, px: 0, py: 0.4 }, '两正电荷中点处两分场强等大反向，合场强为 0；中垂线上场强向外。'], ['距离增大：库仑力按平方反比减小', { q1: 2, q2: 2, px: 2.5, py: 0.3 }, '距离越远，试探点处场强与力越小，遵循 E=kQ/r²。']], tip: '拖动电荷量和试探点 P：金色箭头是合场强，虚箭头是各点电荷分场强；观察 E、方向与电势 φ 的变化。', formula: 'F=kq₁q₂/r²；E=F/q=kQ/r²；E合=ΣEᵢ（矢量相加），φ=Σkqᵢ/rᵢ', verbal: '电场强度是矢量，多个点电荷的场按平行四边形法则叠加；电场线越密场强越大，沿电场线方向电势降低。' },
      { name: '静电平衡与静电屏蔽', leaves: [3], engine: 'field.shield', title: '导体在电场中：内部场强为何为 0？', sliders: [['E', '外电场强度 E₀（相对值）', 0, 4, 0.2, 2], ['ground', '是否接地（0/1）', 0, 1, 1, 0]], presets: [['导体不接地', { E: 2, ground: 0 }, '外电场使自由电子向左移动，左表面感应负电荷、右表面感应正电荷，内部感应电场与外电场抵消，E内=0。'], ['导体接地', { E: 2, ground: 1 }, '右端正电荷被大地来的电子中和，导体带负电；内部仍 E内=0，外部电场被改变。'], ['强外电场', { E: 4, ground: 0 }, '感应电荷增多，但内部始终 E内=0；表面电荷面密度与表面曲率有关，尖端处最大。'], ['无外电场', { E: 0, ground: 0 }, '无外电场时导体不带电也不出现感应电荷。']], tip: '外电场用金色箭头表示，导体内部不画电场线（E内=0）；感应电荷左负右正，接地后多余电子从大地进入导体。', formula: '静电平衡：E内=0，导体为等势体，表面场强垂直于表面；静电屏蔽：空腔导体内部不受外电场影响', verbal: '导体内部自由电子在电场力作用下定向移动，直到感应电荷产生的电场与外电场在导体内完全抵消；接地导体可屏蔽外部电场。' }
    ],
    predict: { q: '关于电场强度 E=F/q，下列说法正确的是：', opts: [['E 由电场本身决定，与试探电荷 q 无关', true, 'E=F/q 是定义式，比值由场源电荷和位置决定，与试探电荷电荷量、电性无关。'], ['若 q 减半，则 E 加倍', false, 'q 减半时 F 也减半，比值 F/q 不变。'], ['电场中某点不放试探电荷，该点场强为 0', false, '场强是电场本身的属性，不放试探电荷也存在。']], result: 'E 由场源电荷与位置决定，是电场本身的属性。' },
    quiz: { q: '真空中两个点电荷电荷量都为 Q，相距 r 时库仑力为 F；若距离变为 2r，电荷量不变，则库仑力变为：', opts: [['F/4', true, '库仑力与距离平方成反比：F∝1/r²，r 变为 2r 时 F 变为原来的 1/4。'], ['F/2', false, '平方反比不是一次反比；应为 F/4。'], ['2F', false, '距离增大库仑力减小而不是增大；应为 F/4。']] }
  },

  '物-03-02': {
    id: 'PHYS-B3-EPOT-01', cid: '物-03-02', subject: '物理', subjectKey: 'physics', bookLabel: '必修第三册', short: '静电场中的能量',
    title: '静电场中的能量：电场力做功、电势与电容器',
    eyebrow: 'ELECTRIC POTENTIAL & CAPACITORS · 静电场中的能量',
    lead: '电场力做功只与初末位置有关，电势能随之变化；电势是标量，沿电场线降低。让试探电荷在点电荷场中移动，再把平行板电容器拉近、错开或插入介质，观察 C、Q、U、E 如何联动。',
    goals: ['理解电场力做功与电势能变化、电势差的关系', '在匀强电场中用 U=Ed 分析板间电压与场强', '分析平行板电容器动态变化（Q 不变与 U 不变）'],
    boundary: '电势零点是人为选取的，电势能变化量与零点无关；U=Ed 中 d 是沿电场方向的距离；电容器动态分析要先判断是带电量 Q 不变还是电压 U 不变。',
    link: 'W_AB=qU_AB=−ΔEp；φ=Ep/q；U=Ed（匀强电场）；C=Q/U=ε₀S/d。',
    dispute: '沿电场线方向电势降低，但场强大小由电场线疏密决定，不一定沿电场线增大或减小；电势能正负由电荷正负与电势共同决定。',
    summary: '电场力做功看初末位置、与路径无关；电势沿电场线降低；电容器 C 由结构决定，Q=CU，E=U/d。',
    tasks: [
      { name: '电势能、电势与等势面', leaves: [0, 1], engine: 'field.charges', title: '点电荷场中的电势与电场力做功', sliders: [['q1', '场源电荷 q₁（μC）', -6, 6, 0.5, 4], ['q2', '第二电荷 q₂（μC）', -6, 6, 0.5, -2], ['px', '试探点 P 的 x（m）', -3, 3, 0.2, 1.6], ['py', '试探点 P 的 y（m）', -2.5, 2.5, 0.2, 1.2]], presets: [['靠近正电荷：电势升高', { q1: 4, q2: 0, px: 1.0, py: 0.6 }, '离正电荷越近电势越高，正试探电荷的电势能越大；电场力做正功时电势能减少。'], ['靠近负电荷：电势降低', { q1: -4, q2: 0, px: 1.0, py: 0.6 }, '离负电荷越近电势越低；负电荷在电势低处电势能反而更大。'], ['等势面与电场线正交', { q1: 4, q2: -4, px: 0, py: 1.5 }, '等势面在每一点都与电场线垂直；沿等势面移动电荷电场力不做功。'], ['中垂线为等势线', { q1: 4, q2: -4, px: 0, py: 0.2 }, '等量异种电荷连线的中垂线上各点电势相等（取无穷远为 0 时等于 0）。']], tip: '金色箭头为 P 点合场强，读数给出 P 点电势 φ；电场线与等势面处处正交，沿电场线电势降低。', formula: 'W_AB=qU_AB；U_AB=φ_A−φ_B；W_AB=−ΔEp；φ=kQ/r（点电荷）', verbal: '电场力做正功，电势能减少；做负功，电势能增加；电势是标量，正电荷在电势高处电势能大，负电荷相反。' },
      { name: '匀强电场 U=Ed', leaves: [2], engine: 'field.capacitor', title: '平行板间匀强电场：U=Ed 与储能', sliders: [['U', '板间电压 U（V）', 20, 300, 10, 120], ['d', '板间距离 d（mm）', 1, 10, 0.5, 4], ['S', '正对面积 S（cm²）', 20, 300, 10, 100]], presets: [['U=120 V，d=4 mm', { U: 120, d: 4, S: 100 }, 'E=U/d=30 kV/m；移动电荷 q 时 W=qEd=qU。'], ['d 加倍，U 不变：E 减半', { U: 120, d: 8, S: 100 }, '电压不变时 E=U/d 与 d 成反比；电容减半、Q 减半。'], ['U 加倍：E 与储能都增大', { U: 240, d: 4, S: 100 }, 'E 加倍，储能 W=½CU² 变为 4 倍。'], ['增大正对面积', { U: 120, d: 4, S: 200 }, 'C∝S，电容加倍、Q 加倍，但 E=U/d 不变。']], tip: '板间金色箭头为匀强电场；拖动 U、d、S 看 C、Q、E 与储能如何变化。', formula: 'E=U/d（匀强电场）；C=Q/U=ε₀S/d（平行板电容器）；W=½CU²', verbal: '匀强电场中场强等于沿电场方向单位距离的电势差；电容器电容由 S、d、介质决定，与 Q、U 无关。' },
      { name: '电容器动态：Q 不变 vs U 不变', leaves: [3], engine: 'field.capacitor', title: '电容器动态分析：先判断谁不变', sliders: [['U', '初始电压 U（V）', 20, 300, 10, 120], ['d', '板间距离 d（mm）', 1, 10, 0.5, 4], ['S', '正对面积 S（cm²）', 20, 300, 10, 100]], presets: [['与电源相连：U 不变', { U: 150, d: 4, S: 100 }, '保持与电源相连则 U 不变：d 增大→C 减小→Q=CU 减小，但 E=U/d 减小。'], ['充电后断开：Q 不变', { U: 150, d: 8, S: 100 }, '断开电源 Q 不变：d 增大→C 减小→U=Q/C 增大→E=Q/(ε₀S) 不变（与 d 无关）。'], ['断开后增大正对面积', { U: 150, d: 4, S: 200 }, 'Q 不变、S 增大→C 增大→U 减小→E 减小。'], ['插入电介质（等效增大 C）', { U: 150, d: 4, S: 100 }, '插入相对介电常数 εr>1 的介质，C 增大为 εr 倍；若 Q 不变，U、E 都减小。']], tip: '先看电容器是否与电源相连：相连时 U 不变，断开时 Q 不变；再按 C=ε₀S/d 与 Q=CU、E=U/d 推理。', formula: '与电源相连：U 不变；断开电源：Q 不变；C=ε₀S/d；E=U/d=Q/(Cd)∝Q/S', verbal: '动态分析抓住不变量：U 不变则 Q 随 C 变；Q 不变则 U 随 1/C 变，且只改变 d 时 E 不变。', read: function (s, base) { return { phen: '电容器动态决策树：① 与电源相连 → U 不变；② 充电后断开 → Q 不变；再根据 C=ε₀S/d 判断 C 变化，推出 Q=CU 或 U=Q/C 及 E=U/d', num: base.num + '；解题模板：先定不变量，再判 C，最后推 Q、U、E；注意插入电介质相当于 εr 增大使 C 增大' }; } }
    ],
    predict: { q: '平行板电容器充电后与电源断开，保持带电量 Q 不变，将两板间距 d 增大为原来的 2 倍，则板间场强 E：', opts: [['不变', true, 'E=U/d=Q/(Cd) 且 C∝1/d，所以 E=4πkQ/(εS) 与 d 无关，保持不变。'], ['变为原来的 2 倍', false, '若 U 不变，d 加倍才使 E 减半；Q 不变时 E 与 d 无关。'], ['变为原来的一半', false, '此为 U 不变时 d 加倍的结果；本题 Q 不变，E 不变。']], result: 'Q 不变时只改变 d，E=4πkQ/(εS) 不变，U=Ed 随 d 增大。' },
    quiz: { q: '匀强电场中，沿电场线方向相距 0.2 m 的两点间电势差为 40 V，则场强大小为：', opts: [['200 V/m', true, 'E=U/d=40/0.2=200 V/m。'], ['8 V/m', false, '40×0.2=8 是把公式乘了；E=U/d 应相除，得 200。'], ['400 V/m', false, '把 0.2 m 当成 0.1 m 或计算错误；应为 200 V/m。']] }
  },
});
