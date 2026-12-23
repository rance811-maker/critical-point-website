(function () {
  'use strict';
  var CP = window.CP, B = CP.B;
  function b(p) { return B(p[0], p[1]); }
  var STRANDS = [
    ['NA', ['数与运算', 'Numbers & operations']],
    ['FR', ['分数', 'Fractions']],
    ['DP', ['小数与百分数', 'Decimals & percentage']],
    ['RA', ['比、速率与代数', 'Ratio, rate & algebra']],
    ['ME', ['测量', 'Measurement']],
    ['GE', ['几何', 'Geometry']],
    ['ST', ['统计', 'Statistics']]
  ];
  var MODULES = [
    ['NA01', '整数与数位', 'Whole numbers & place value', 'm'], ['NA02', '四则运算', 'Four operations', 'm'],
    ['NA03', '运算顺序', 'Order of operations', 'o'], ['NA04', '因数', 'Factors', 'o'],
    ['NA05', '倍数', 'Multiples', 'm'], ['NA06', '质数与合数', 'Prime & composite numbers', 'u'],
    ['NA07', '估算与取整', 'Estimation & rounding', 'm'], ['NA08', '负数', 'Negative numbers', 'u'],
    ['NA09', '多步应用题', 'Multi-step word problems', 'o'], ['NA10', '规律与数列', 'Number patterns', 'm'],
    ['NA11', '最大公因数', 'Highest common factor', 'u'], ['NA12', '最小公倍数', 'Lowest common multiple', 'u'],
    ['FR01', '分数的意义', 'Meaning of fractions', 'm'], ['FR02', '等值分数', 'Equivalent fractions', 'm'],
    ['FR03', '分数比较', 'Comparing fractions', 'm'], ['FR04', '分数加减', 'Adding & subtracting fractions', 'o'],
    ['FR05', '分数乘法', 'Multiplying fractions', 'o'], ['FR06', '分数除法', 'Dividing fractions', 'u'],
    ['FR07', '带分数', 'Mixed numbers', 'm'], ['FR08', '分数应用题', 'Fraction word problems', 'w'],
    ['FR09', '“剩余的几分之几”', 'Fraction of a remainder', 'r'],
    ['DP01', '小数的意义', 'Decimals & place value', 'm'], ['DP02', '小数四则', 'Operations with decimals', 'o'],
    ['DP03', '小数与分数互化', 'Decimals and fractions', 'm'], ['DP04', '百分数的意义', 'Meaning of percentage', 'o'],
    ['DP05', '求一个数的百分之几', 'Percentage of a quantity', 'u'], ['DP06', '折扣与利息', 'Discount & interest', 'u'],
    ['DP07', '百分比变化', 'Percentage change', 'u'], ['DP08', '百分数应用题', 'Percentage word problems', 'u'],
    ['RA01', '比的意义', 'Meaning of ratio', 'o'], ['RA02', '等值比', 'Equivalent ratios', 'u'],
    ['RA03', '比与分数', 'Ratio & fractions', 'u'], ['RA04', '变化中的比', 'Changing ratios', 'u'],
    ['RA05', '速率', 'Rate', 'u'], ['RA06', '速度', 'Speed', 'u'],
    ['RA07', '平均数', 'Average', 'm'], ['RA08', '代数式', 'Algebraic expressions', 'u'],
    ['RA09', '简易方程', 'Simple equations', 'u'], ['RA10', '正反比例', 'Direct & inverse proportion', 'u'],
    ['ME01', '长度、质量与容量', 'Length, mass & volume', 'm'], ['ME02', '时间', 'Time', 'm'],
    ['ME03', '钱币', 'Money', 'm'], ['ME04', '周长', 'Perimeter', 'm'],
    ['ME05', '长方形与正方形面积', 'Area of rectangles & squares', 'm'], ['ME06', '三角形面积', 'Area of triangles', 'o'],
    ['ME07', '平行四边形与梯形面积', 'Area of parallelograms & trapezia', 'w'], ['ME08', '圆的周长', 'Circumference', 'u'],
    ['ME09', '圆的面积', 'Area of circles', 'u'], ['ME10', '组合图形', 'Composite figures', 'u'],
    ['ME11', '长方体体积', 'Volume of cuboids', 'o'],
    ['GE01', '角', 'Angles', 'm'], ['GE02', '平行与垂直', 'Parallel & perpendicular lines', 'o'],
    ['GE03', '三角形的性质', 'Properties of triangles', 'o'], ['GE04', '四边形的性质', 'Properties of quadrilaterals', 'u'],
    ['GE05', '对称', 'Symmetry', 'm'], ['GE06', '立体图形与展开图', 'Solids & nets', 'u'],
    ['GE07', '求未知角', 'Finding unknown angles', 'u'],
    ['ST01', '表格与条形图', 'Tables & bar graphs', 'm'], ['ST02', '折线图', 'Line graphs', 'm'],
    ['ST03', '圆形图', 'Pie charts', 'u'], ['ST04', '数据解读', 'Interpreting data', 'o'],
    ['ST05', '图表应用题', 'Problems from graphs', 'u']
  ];
  var STATUS = {
    m: ['已掌握 · 降频', 'Mastered · less often'],
    o: ['观察中', 'Being observed'],
    w: ['薄弱 · 待验证', 'Weak · to verify'],
    r: ['待复测', 'Re-test due'],
    u: ['未观察', 'Not yet observed']
  };
  var FOCUS = 'NA04';
  var STEPS = [
    { view: 'parent', title: ['从知识地图选一项', 'Pick an item from the knowledge map'] },
    { view: 'child',  title: ['孩子独立做题', 'The child works alone'] },
    { view: 'parent', title: ['核对：先看参考答案，再看过程', 'Check: reference answer first, then the working'] },
    { view: 'parent', title: ['记录：选择记录方式', 'Record: choose how to log it'] },
    { view: 'parent', title: ['分支：降频，或讲解后换题', 'Branch: less often, or explain and re-try'] },
    { view: 'parent', title: ['延迟复测，写回地图', 'Delayed re-test, written back'] }
  ];
  var TYPES = [
    ['知识缺口', 'Knowledge gap'], ['概念混淆', 'Concept confusion'], ['计算', 'Calculation'],
    ['英文理解', 'English comprehension'], ['审题', 'Reading the question'], ['执行与复核', 'Execution & checking']
  ];
  var CHILD_LIST = [1, 2, 3, 4, 6, 9, 18, 22, 36];
  CP.mountMath = function (el) {
    var state = { step: 0, pick: null, compared: false, record: null, retest: null, hover: null, tried: false };
    function focusStatus() {
      if (state.retest === 'full') return 'm';
      if (state.retest === 'gap') return 'w';
      if (state.record === 'split') return state.step >= 5 ? 'r' : 'w';
      if (state.record === 'whole') return 'm';
      return 'o';
    }
    function statusOf(m) { return m[0] === FOCUS ? focusStatus() : m[3]; }
    function mapHTML() {
      var counts = { m: 0, o: 0, w: 0, r: 0, u: 0 };
      MODULES.forEach(function (m) { counts[statusOf(m)]++; });
      var html = '<div class="km-head"><h3>' + B('知识地图', 'Knowledge map') + '</h3><span class="km-count mono">62 ' + B('个模块', 'modules') + '</span></div>';
      html += '<div class="km-strands">' + STRANDS.map(function (s) {
        var tiles = MODULES.filter(function (m) { return m[0].slice(0, 2) === s[0]; }).map(function (m) {
          var st = statusOf(m), isFocus = m[0] === FOCUS;
          return '<button type="button" class="kt is-' + st + (isFocus ? ' is-focus' : '') + (isFocus && state.step === 0 ? ' is-call' : '') + '" data-code="' + m[0] + '"' +
            ' aria-label="' + m[0] + ' ' + CP.esc(CP.pick(m[1], m[2])) + ' · ' + CP.esc(CP.pick(STATUS[st][0], STATUS[st][1])) + '">' + m[0].slice(2) + '</button>';
        }).join('');
        return '<div class="km-strand"><span class="km-label"><b class="mono">' + s[0] + '</b>' + b(s[1]) + '</span><div class="km-tiles">' + tiles + '</div></div>';
      }).join('') + '</div>';
      var info = state.hover ? MODULES.filter(function (m) { return m[0] === state.hover; })[0] : MODULES.filter(function (m) { return m[0] === FOCUS; })[0];
      var ist = statusOf(info);
      html += '<p class="km-info" aria-live="polite"><b class="mono">' + info[0] + '</b><span>' + B(info[1], info[2]) + '</span><span class="km-st is-' + ist + '">' + b(STATUS[ist]) + '</span></p>';
      html += '<ul class="km-legend">' + ['m', 'o', 'w', 'r', 'u'].map(function (k) {
        return '<li><i class="kt is-' + k + '" aria-hidden="true"></i>' + b(STATUS[k]) + '<span class="mono">' + counts[k] + '</span></li>';
      }).join('') + '</ul>';
      return html;
    }
    function flowHTML() {
      var s = state.step;
      function node(id, idx, label, onAt) {
        var on = onAt.indexOf(s) > -1, done = s > Math.max.apply(null, onAt);
        if (id === 'retest') { on = s === 5 && !state.retest; done = !!state.retest; }
        if (id === 'write') { on = !!state.retest; done = false; }
        return '<li class="fl-node' + (on ? ' is-on' : '') + (done ? ' is-done' : '') + '" data-node="' + id + '"' + (on ? ' aria-current="step"' : '') + '>' +
          (idx ? '<span class="fl-idx mono">' + idx + '</span>' : '') + '<span>' + b(label) + '</span></li>';
      }
      var masteredOn = (s === 4) || (s === 3 && state.record === 'whole');
      var weakOn = (s === 4);
      return '<div class="flow" role="group" aria-label="' + CP.pick('每份作业的处理流程', 'How each piece of homework is processed') + '">' +
        '<ol class="fl-row">' +
          node('pick', 1, ['从知识地图选项', 'Pick from the map'], [0]) +
          node('solve', 2, ['孩子独立做英文数学题<small>不提前显示答案</small>', 'Child works the English maths question alone<small>answers stay hidden</small>'], [1]) +
          node('check', 3, ['先给家长完整参考答案，再核对答案与过程<small>答对也看过程</small>', 'Parent gets the full reference answer, then checks answer and working<small>working is checked even when right</small>'], [2]) +
          node('update', 4, ['更新各项状态<small>知识点 · 完成方式 · 问题类型</small>', 'Update each status<small>knowledge point · how it was done · error type</small>'], [3]) +
        '</ol>' +
        '<div class="fl-fork">' +
          '<div class="fl-branch is-mastered' + (masteredOn ? ' is-on' : '') + (s > 4 ? ' is-done' : '') + '">' +
            '<span class="fl-tag">' + B('已掌握', 'Mastered') + '</span>' +
            '<ol><li class="fl-node"><span>' + B('降低练习频率', 'Practise it less often') + '</span></li></ol></div>' +
          '<div class="fl-branch is-weak' + (weakOn ? ' is-on' : '') + (s > 4 ? ' is-done' : '') + '">' +
            '<span class="fl-tag">' + B('薄弱', 'Weak') + '</span>' +
            '<ol><li class="fl-node"><span>' + B('针对性讲解', 'Targeted explanation') + '</span></li>' +
            '<li class="fl-node"><span>' + B('换题再试', 'Re-try with a new question') + '</span></li>' +
            node('retest', 5, ['7–14 天后，新题独立复测<small>本案例的间隔</small>', 'New question, done alone, 7–14 days later<small>the interval in this case</small>'], [5]) +
            node('write', 6, ['结果写回知识地图', 'Result written back to the map'], state.retest ? [5] : [99]) +
            '</ol></div>' +
        '</div>' +
      '</div>';
    }
    function matrixHTML() {
      var keep = state.retest === 'full' ? '<span class="mx ok">' + B('新题通过', 'New question passed') + '</span>'
        : state.retest === 'gap' ? '<span class="mx bad">' + B('仍有遗漏', 'Still incomplete') + '</span>'
        : '<span class="mx due">' + B('7–14 天后复测', 'Re-test in 7–14 days') + '</span>';
      var empty = '<span class="mx none">—</span>';
      var again = state.retest === 'full' ? ' <span class="mx ok">' + B('复测：列全', 'Re-test: complete') + '</span>'
        : state.retest === 'gap' ? ' <span class="mx bad">' + B('复测：仍漏', 'Re-test: still missing') + '</span>' : '';
      return '<div class="mx-wrap" tabindex="0" role="region" aria-label="' + CP.pick('NA04 因数 · 分开观察', 'NA04 Factors · observed separately') + '" data-i18n-aria-label="NA04 因数 · 分开观察||NA04 Factors · observed separately"><table class="mx-table"><caption>' + B('NA04 因数 · 分开观察', 'NA04 Factors · observed separately') + '</caption>' +
        '<thead><tr><th scope="col"></th><th scope="col">' + B('独立完成', 'Alone') + '</th><th scope="col">' + B('提示后完成', 'After a hint') + '</th><th scope="col">' + B('成人带做', 'Adult-led') + '</th></tr></thead><tbody>' +
        '<tr><th scope="row">' + B('基础<small>列全因数</small>', 'Foundation<small>list all factors</small>') + '</th><td><span class="mx bad">' + B('漏 12 · 多写 22', '12 missing · 22 added') + '</span>' + again + '</td><td>' + empty + '</td><td>' + empty + '</td></tr>' +
        '<tr><th scope="row">' + B('应用<small>用因数解题</small>', 'Application<small>solve with factors</small>') + '</th><td><span class="mx ok">' + B('本题成立', 'Holds here') + '</span></td><td>' + empty + '</td><td>' + empty + '</td></tr>' +
        '<tr><th scope="row">' + B('迁移<small>换情境</small>', 'Transfer<small>new context</small>') + '</th><td colspan="3"><span class="mx none">' + B('尚未观察', 'Not yet observed') + '</span></td></tr>' +
        '<tr><th scope="row">' + B('保持<small>隔一段时间</small>', 'Retention<small>after a gap</small>') + '</th><td colspan="3">' + keep + '</td></tr>' +
        '</tbody></table></div>' +
        '<p class="mx-hint">' + B('横向滑动，可看“提示后完成”“成人带做”两列。', 'Swipe sideways for the “After a hint” and “Adult-led” columns.') + '</p>';
    }
    function childListHTML() {
      var chips = [];
      CHILD_LIST.forEach(function (n) {
        if (state.compared && n === 18) chips.push('<span class="fc is-missing"><b>12</b><small>' + B('漏了', 'missing') + '</small></span>');
        if (n === 22) chips.push('<span class="fc' + (state.compared ? ' is-extra' : '') + '"><b>22</b>' + (state.compared ? '<small>' + B('多写', 'extra') + '</small>' : '') + '</span>');
        else chips.push('<span class="fc"><b>' + n + '</b></span>');
      });
      return chips.join('');
    }
    function stepHTML() {
      var s = state.step, html = '';
      if (s === 0) {
        html += '<p>' + B('每次收到作业，先把每道题挂到知识点上。学校练习、日常作业和专项测试，都归到同一张地图里；没覆盖到的知识点可以再加。', 'Each time homework arrives, every question is first attached to a knowledge point. School exercises, daily homework and topical tests are all filed on the same map; points it doesn’t cover yet can be added.') + '</p>' +
          '<p class="ms-hint">' + B('地图上亮着的 <b class="mono">NA04</b>「因数」正在观察中。从这道题开始。', 'The highlighted <b class="mono">NA04</b> “Factors” is being observed. Start with this question.') + '</p>' +
          '<p><button type="button" class="btn btn-blue" data-act="next">' + B('打开 NA04 的这道题', 'Open this NA04 question') + '<span class="arr" aria-hidden="true">→</span></button></p>';
      } else if (s === 1) {
        html += '<div class="q-card"><p class="q-meta"><span class="tag">NA04 · Factors</span><span class="q-lock">' + B('参考答案已隐藏', 'Reference answer hidden') + '</span></p>' +
          '<p class="q-text" lang="en">Mrs Tan has 36 stickers. She packs all of them into bags so that every bag holds the same number of stickers. Each bag must hold <b>more than 4</b> but <b>fewer than 10</b> stickers. How many different ways can she pack them?</p>' +
          '<div class="q-opts" role="radiogroup" aria-label="' + CP.pick('选项', 'Options') + '">' + ['1', '2', '3', '4'].map(function (v, i) {
            var k = 'ABCD'[i];
            return '<button type="button" role="radio" aria-checked="' + (state.pick === k) + '" data-pick="' + k + '"><b class="mono">' + k + '</b>' + v + '</button>';
          }).join('') + '</div></div>' +
          '<p class="ms-note">' + B('孩子独立作答的阶段，不显示答案，也不给提示。你可以先替孩子选一个，也可以直接交卷。', 'While the child works alone, no answer and no hint is shown. You can choose an option as the child would, or simply hand it in.') + '</p>' +
          '<p><button type="button" class="btn btn-blue" data-act="next">' + B('交卷，看孩子的作答', 'Hand in and see the child’s work') + '<span class="arr" aria-hidden="true">→</span></button></p>';
      } else if (s === 2) {
        var yours = state.pick ? '<p class="ms-yours">' + B('你刚才选的是 ', 'You chose ') + '<b class="mono">' + state.pick + '</b>' + (state.pick === 'B' ? B('，和参考答案一致。', ', which matches the reference answer.') : B('；参考答案是 B。', '; the reference answer is B.')) + '</p>' : '';
        html += '<div class="ck-grid">' +
          '<div class="ck-card is-ref"><h4><span class="mono">①</span>' + B('完整参考答案 · 先给家长', 'Full reference answer · the parent sees this first') + '</h4>' +
            '<p class="ck-line" lang="en">36 = 1\u00a0×\u00a036 = 2\u00a0×\u00a018 = 3\u00a0×\u00a012 = 4\u00a0×\u00a09 = 6\u00a0×\u00a06</p>' +
            '<p class="ck-line" lang="en">Factors: 1, 2, 3, 4, 6, 9, 12, 18, 36</p>' +
            '<p class="ck-line" lang="en">More than 4, fewer than 10 → 6 and 9</p>' +
            '<p class="ck-line is-ans" lang="en">2 ways → (B)</p></div>' +
          '<div class="ck-card is-child"><h4><span class="mono">②</span>' + B('孩子的作答与草稿', 'The child’s answer and rough work') + '</h4>' +
            '<p class="ck-result"><span class="ck-tick" aria-hidden="true">✓</span>' + B('选了 (B)，答案正确', 'Chose (B): the answer is correct') + '</p>' +
            '<div class="paper"><p class="paper-cap">' + B('草稿', 'Rough work') + '</p><p class="hand">factors of 36:</p><p class="fc-row">' + childListHTML() + '</p>' +
            '<p class="hand">&gt; 4 and &lt; 10 → 6, 9</p><p class="hand">2 ways  (B)</p></div></div>' +
        '</div>' + yours;
        if (!state.compared) {
          html += '<p class="ms-note">' + B('答案对了。很多批改到这里就结束了。', 'The answer is right. Much marking would stop here.') + '</p>' +
            '<p><button type="button" class="btn btn-blue" data-act="compare">' + B('答对了，也对照一下过程', 'It’s right. Compare the working anyway') + '</button></p>';
        } else {
          html += '<p class="ms-find"><b>' + B('推理成立。', 'The reasoning holds.') + '</b>' + B('孩子知道“每袋一样多”就是找因数，范围也用对了。<b>因数表有两处问题：漏了 12，多写了 22。</b>这一次两处都在题目范围之外，所以答案没受影响。', 'The child knows that “the same number in each bag” means finding factors, and applied the range correctly. <b>The factor list has two faults: 12 is missing and 22 was added.</b> Both happen to fall outside this question’s range, so the answer was unaffected.') + '</p>' +
            '<p><button type="button" class="btn btn-blue" data-act="next">' + B('去记录这道题', 'Go on to record this question') + '<span class="arr" aria-hidden="true">→</span></button></p>';
        }
      } else if (s === 3) {
        html += '<p class="ms-q">' + B('答案对，过程里有两处错。这道题怎么记？', 'Right answer, two faults in the working. How should it be logged?') + '</p>' +
          '<div class="rc-opts" role="radiogroup">' +
            '<button type="button" role="radio" class="rc-opt" aria-checked="' + (state.record === 'whole') + '" data-record="whole"><small>' + B('只看对错', 'Right or wrong only') + '</small><strong>' + B('答对了，整题记为“已掌握”', 'Correct: log the whole question as “mastered”') + '</strong></button>' +
            '<button type="button" role="radio" class="rc-opt" aria-checked="' + (state.record === 'split') + '" data-record="split"><small>' + B('工作台的做法', 'What the workbench does') + '</small><strong>' + B('分开记：推理成立，因数列举有缺漏', 'Log separately: reasoning holds; factor listing is incomplete') + '</strong></button>' +
          '</div>';
        if (state.record === 'whole') {
          html += '<div class="rc-result is-warn"><p><b>' + B('地图上 NA04 变成“已掌握 · 降频”。', 'On the map, NA04 turns “Mastered · less often”.') + '</b>' + B('之后不会再有人检查孩子是怎么列因数的。', 'After that, nobody checks how the child lists factors.') + '</p>' +
            '<p class="rc-what"><span class="demo-flag">' + B('假设 · 演示', 'What if · demo') + '</span>' + B('把范围换成“多于 10、少于 20”：正确是 12 和 18，共 2 种；照这张因数表只找得到 18。', 'Change the range to “more than 10, fewer than 20”: the correct factors are 12 and 18, so 2 ways. This list would yield only 18.') + '</p>' +
            '<p><button type="button" class="btn btn-line btn-sm" data-record="split">' + B('改成分开记', 'Log it separately instead') + '</button></p></div>';
        } else if (state.record === 'split') {
          html += '<div class="rc-result"><dl class="slip">' +
            '<div><dt>' + B('知识点', 'Knowledge point') + '</dt><dd><span class="tag">NA04 · ' + B('因数', 'Factors') + '</span></dd></div>' +
            '<div><dt>' + B('答案', 'Answer') + '</dt><dd>' + B('正确 (B)', 'Correct (B)') + '</dd></div>' +
            '<div><dt>' + B('完成方式', 'How it was done') + '</dt><dd class="slip-chips"><span class="chip is-on">' + B('独立完成', 'Alone') + '</span><span class="chip">' + B('提示后完成', 'After a hint') + '</span><span class="chip">' + B('成人带做', 'Adult-led') + '</span></dd></div>' +
            '<div><dt>' + B('过程', 'Working') + '</dt><dd>' + B('推理：成立　·　因数列举：漏 12、多写 22', 'Reasoning: holds  ·  Factor list: 12 missing, 22 added') + '</dd></div>' +
            '<div><dt>' + B('问题类型', 'Error type') + '</dt><dd class="slip-chips">' + TYPES.map(function (t, i) { return '<span class="chip' + (i === 5 ? ' is-on is-hot' : '') + '">' + b(t) + '</span>'; }).join('') +
              '<small class="slip-fine">' + B('暂记为“执行与复核”：会找因数，但没有成对列、也没有回头检查。若换题后仍漏，再考虑知识缺口。', 'Provisionally “execution & checking”: the child can find factors but didn’t list them in pairs or check back. If factors are still missed on a new question, consider a knowledge gap.') + '</small></dd></div>' +
            '<div><dt>' + B('下一次', 'Next time') + '</dt><dd><b>' + B('重点检查能否成对列全因数', 'Check whether the factors can be listed completely, in pairs') + '</b></dd></div>' +
          '</dl>' + matrixHTML() +
          '<p><button type="button" class="btn btn-blue" data-act="next">' + B('看接下来怎么分支', 'See how it branches next') + '<span class="arr" aria-hidden="true">→</span></button></p></div>';
        }
      } else if (s === 4) {
        html += '<p>' + B('同一道题，被记成了两条。它们接下来走的路不一样。', 'One question has become two records. They take different paths from here.') + '</p>' +
          '<div class="br-grid">' +
            '<div class="br-card is-mastered"><p class="br-tag">' + B('应用 · 独立完成', 'Application · done alone') + '</p><h4>' + B('降低练习频率', 'Practise it less often') + '</h4><p>' + B('“用因数解平均分装的题”这一类，暂时不再加练，只在综合练习里偶尔出现。', 'Problems of the “equal bags, use factors” kind get no extra practice for now; they just reappear occasionally in mixed work.') + '</p></div>' +
            '<div class="br-card is-weak"><p class="br-tag">' + B('基础 · 列全因数', 'Foundation · listing all factors') + '</p><h4>' + B('针对性讲解，再换题试', 'Targeted explanation, then a new question') + '</h4>' +
              '<p>' + B('从 1 开始，一对一对地找，直到两个数相遇：', 'Start from 1 and find them pair by pair, until the two numbers meet:') + '</p>' +
              '<p class="br-pairs mono" lang="en">1\u00a0×\u00a036 · 2\u00a0×\u00a018 · 3\u00a0×\u00a012 · 4\u00a0×\u00a09 · 6\u00a0×\u00a06</p>' +
              '<div class="br-new"><span class="tag tag-line">' + B('换题', 'New question') + '</span><p lang="en">List all the factors of 48, in pairs.</p>' +
                (state.tried ? '<p class="br-pairs mono" lang="en">1\u00a0×\u00a048 · 2\u00a0×\u00a024 · 3\u00a0×\u00a016 · 4\u00a0×\u00a012 · 6\u00a0×\u00a08</p><p class="small muted">' + B('孩子独立做这一题；家长照样先看参考答案，再看过程。', 'The child does this one alone; the parent again sees the reference answer first, then the working.') + '</p>'
                  : '<button type="button" class="btn btn-line btn-sm" data-act="try">' + B('看成对列法', 'Show the pairs') + '</button>') + '</div></div>' +
          '</div>' +
          '<p><button type="button" class="btn btn-blue" data-act="next">' + B('过些天，再检查一次', 'Check again some days later') + '<span class="arr" aria-hidden="true">→</span></button></p>';
      } else {
        html += '<p>' + B('讲过、换题做对了，还不算完。<b>这个案例在 7–14 天后，用一道新题让孩子独立复测。</b>', 'Explained and right on a new question is not the end. <b>In this case, 7–14 days later the child does a new question alone.</b>') + '</p>' +
          '<div class="q-card is-slim"><p class="q-meta"><span class="tag">NA04 · ' + B('复测', 'Re-test') + '</span></p><p class="q-text" lang="en">Find all the factors of 60 that are greater than 5 and less than 20.</p></div>' +
          '<div class="rt"><span class="demo-flag">' + B('演示：选一个复测结果', 'Demo: choose a re-test result') + '</span>' +
            '<div class="seg"><button type="button" data-retest="full" aria-pressed="' + (state.retest === 'full') + '">' + B('独立列全了', 'Listed them all, alone') + '</button>' +
            '<button type="button" data-retest="gap" aria-pressed="' + (state.retest === 'gap') + '">' + B('仍有遗漏', 'Still missed some') + '</button></div></div>';
        if (state.retest === 'full') {
          html += '<div class="rt-out is-ok"><p><b>' + B('写回知识地图：NA04 → 已掌握 · 降频。', 'Written back: NA04 → Mastered · less often.') + '</b>' + B('“保持”一栏记为通过。地图上的格子变蓝，之后只在综合练习里偶尔出现。', 'Retention is logged as passed. The tile turns blue and the topic only reappears occasionally in mixed work.') + '</p></div>';
        } else if (state.retest === 'gap') {
          html += '<div class="rt-out is-bad"><p><b>' + B('写回知识地图：NA04 仍为薄弱。', 'Written back: NA04 stays weak.') + '</b>' + B('换一种讲法再试，例如用方格摆出面积为 36 的所有长方形，并重新安排一次复测。', 'Try a different explanation, for example building every rectangle of area 36 on squared paper, and schedule another re-test.') + '</p></div>';
        }
        if (state.retest) html += matrixHTML();
        html += '<p class="ms-note">' + B('7–14 天是这个案例里的安排，不是适用于所有孩子的处方。', '7–14 days is what was arranged in this case. It is not a prescription for every child.') + '</p>' +
          '<p><button type="button" class="btn btn-line btn-sm" data-act="restart">' + B('从头再走一遍', 'Start again') + '</button></p>';
      }
      return html;
    }
    function render(focusSel) {
      var st = STEPS[state.step];
      el.innerHTML =
        '<header class="wb-bar"><div class="wb-title"><span class="wb-logo" aria-hidden="true"></span><strong>Maths ' + B('工作台', 'Workbench') + '</strong><span class="demo-flag">' + B('演示 · 示例数据', 'Demo · sample data') + '</span></div>' +
          '<dl class="wb-meta"><div><dt>' + B('归档范围', 'Filed here') + '</dt><dd>' + B('学校练习 · 日常作业 · 专项测试', 'School exercises · daily homework · topical tests') + '</dd></div>' +
          '<div><dt>' + B('参照', 'Reference') + '</dt><dd>' + B('新加坡数学大纲', 'Singapore mathematics syllabus') + '</dd></div></dl></header>' +
        '<div class="ms-flow">' + flowHTML() + '</div>' +
        '<div class="ms-body">' +
          '<aside class="ms-map">' + mapHTML() + '</aside>' +
          '<section class="ms-step" aria-live="polite">' +
            '<div class="ms-rail" role="group" aria-label="' + CP.pick('步骤', 'Steps') + '">' + STEPS.map(function (x, i) {
              var reachable = i <= maxStep();
              return '<button type="button" class="ms-pip' + (i === state.step ? ' is-on' : '') + (i < state.step ? ' is-done' : '') + '" data-goto="' + i + '"' + (reachable ? '' : ' disabled') +
                ' aria-current="' + (i === state.step ? 'step' : 'false') + '" aria-label="' + CP.pick('第 ' + (i + 1) + ' 步', 'Step ' + (i + 1)) + '"><span class="mono">' + (i + 1) + '</span></button>';
            }).join('') + '</div>' +
            '<p class="ms-view is-' + st.view + '">' + (st.view === 'child' ? B('孩子视角', 'Child’s view') : B('家长视角', 'Parent’s view')) + '</p>' +
            '<h3 class="ms-title" tabindex="-1">' + b(st.title) + '</h3>' +
            '<div class="ms-content">' + stepHTML() + '</div>' +
          '</section>' +
        '</div>';
      if (focusSel) { var f = CP.qs(focusSel, el); if (f) f.focus({ preventScroll: true }); }
    }
    function maxStep() {
      if (state.retest || state.step >= 5) return 5;
      if (state.record === 'split') return Math.max(state.step, 4);
      if (state.compared) return Math.max(state.step, 3);
      return Math.max(state.step, state.step === 0 ? 0 : 2);
    }
    function go(n) {
      state.step = Math.max(0, Math.min(5, n));
      render('.ms-title');
      var top = CP.qs('.ms-step', el);
      if (top && top.getBoundingClientRect().top < 70) CP.scrollTo(top);
    }
    el.addEventListener('click', function (e) {
      var t = e.target.closest('button');
      if (!t || !el.contains(t)) return;
      var act = t.getAttribute('data-act');
      if (act === 'next') return go(state.step + 1);
      if (act === 'compare') { state.compared = true; return render('[data-act="next"]'); }
      if (act === 'try') { state.tried = true; return render('.br-new'); }
      if (act === 'restart') { state = { step: 0, pick: null, compared: false, record: null, retest: null, hover: null, tried: false }; return go(0); }
      if (t.hasAttribute('data-pick')) { state.pick = t.getAttribute('data-pick'); return render('[data-pick="' + state.pick + '"]'); }
      if (t.hasAttribute('data-record')) { state.record = t.getAttribute('data-record'); return render('.rc-opt[data-record="' + state.record + '"]'); }
      if (t.hasAttribute('data-retest')) { state.retest = t.getAttribute('data-retest'); return render('[data-retest="' + state.retest + '"]'); }
      if (t.hasAttribute('data-goto')) return go(+t.getAttribute('data-goto'));
      if (t.hasAttribute('data-code')) {
        var code = t.getAttribute('data-code');
        state.hover = code;
        if (code === FOCUS && state.step === 0) return go(1);
        return render('.kt[data-code="' + code + '"]');
      }
    });
    el.addEventListener('mouseover', function (e) {
      var t = e.target.closest('.kt[data-code]');
      if (!t || state.hover === t.getAttribute('data-code')) return;
      state.hover = t.getAttribute('data-code');
      var info = MODULES.filter(function (m) { return m[0] === state.hover; })[0], ist = statusOf(info);
      var p = CP.qs('.km-info', el);
      if (p) p.innerHTML = '<b class="mono">' + info[0] + '</b><span>' + B(info[1], info[2]) + '</span><span class="km-st is-' + ist + '">' + b(STATUS[ist]) + '</span>';
    });
    document.addEventListener('cp:lang', function () { render(); });
    render();
  };
  CP.ready(function () { CP.qsa('[data-math]').forEach(CP.mountMath); });
})();
