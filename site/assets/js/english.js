(function () {
  'use strict';
  var CP = window.CP, B = CP.B;
  function b(p) { return B(p[0], p[1]); }
  var CHAIN = [
    { id: 'listen',  short: ['首听', 'Listen'],   name: ['首听笔记', 'First-listen notes'],
      ask: ['先听一遍，不看文字。记下你听到的观点和事实。', 'Listen once without the text. Note the viewpoints and facts you catch.'] },
    { id: 'read',    short: ['读原文', 'Read'],    name: ['读原文补充', 'Read the transcript and add'],
      ask: ['打开原文。用另一种颜色补上漏掉的内容，圈出不懂的地方。', 'Open the transcript. In another colour, add what you missed and circle what you don’t understand.'] },
    { id: 'speak',   short: ['复述', 'Retell'],    name: ['口头复述', 'Oral retell'],
      ask: ['合上原文，看着笔记，把内容讲给家长听。', 'Close the transcript. Using your notes, tell a parent what it said.'] },
    { id: 'write',   short: ['论证', 'Argue'],     name: ['书面论证', 'Written argument'],
      ask: ['写一段话：你的观点是什么？用笔记里的事实支持它，并回应一个反对意见。', 'Write a paragraph. What is your view? Support it with facts from your notes and answer one objection.'] },
    { id: 'grammar', short: ['语法', 'Grammar'],   name: ['语法', 'Grammar'],
      ask: ['检查你写的段落：时态、主谓一致、连接词。', 'Check your paragraph: tense, subject–verb agreement, linking words.'] }
  ];
  var TRANSCRIPT = [
    ['P', 'Today’s question: should the school day start later? Our reporter visited a school that tried it.'],
    ['R', 'Last term the school moved its first lesson from eight o’clock to eight fifty.'],
    ['R', 'Teachers say fewer students now arrive late.'],
    ['R', 'One student told me she sleeps forty minutes longer and feels more awake in maths.'],
    ['P', 'So is everyone happy?'],
    ['R', 'Not quite. Parents whose work starts at nine say the later drop-off clashes with their shifts.'],
    ['R', 'And the after-school clubs now finish at half past five, so some children get home in the dark.']
  ];
  var ORIGINAL_PLAN = [
    [15, ['再听一遍', 'Listen again']],
    [15, ['新开一篇听力', 'A new listening piece']]
  ];
  var TODO = { type: 'todo', see: ['这一步还没有开始。', 'This step has not started yet.'] };
  var SAMPLES = {
    A: {
      pickShort: ['首听无事实，读后明白', 'No facts heard; clear in print'],
      status: { listen: 'break', read: 'ok', speak: 'ok', write: 'todo', grammar: 'todo' },
      breakAt: 'listen',
      breakName: ['听 → 记：耳朵没抓住事实', 'Hearing → notes: the ear missed the facts'],
      evidence: [
        ['首听笔记只有观点，没有时间和数字', 'The first-listen notes hold viewpoints only: no times, no numbers'],
        ['读原文后，自己补上了 8:50、40 分钟、5:30', 'After reading, they added 8:50, 40 minutes and 5:30 on their own'],
        ['孩子说：“我听成 eight fifteen 了。”', 'The child says: “I heard eight fifteen.”']
      ],
      ruledOut: [
        ['词义：读文字时都认识', 'Vocabulary: every word was known in print'],
        ['句子结构：读文字时说得清谁做了什么', 'Sentence structure: in print they can say who did what']
      ],
      next: ['核对辨音：-ty 与 -teen、连读和弱读', 'Check sound discrimination: -ty vs -teen, linking and weak forms'],
      plan: [
        [10, ['辨音核对：含数字的 3 句逐句听写，对照原文', 'Sound check: dictate the 3 sentences with numbers, compare with the transcript']],
        [8,  ['带着原文再听同一段，补全笔记', 'Listen to the same section with the transcript; complete the notes']],
        [12, ['用补全的笔记口头复述，带上两个事实', 'Retell from the completed notes, using two facts']]
      ],
      drop: [['整篇反复重听', 'Replaying the whole piece'], ['新开一篇听力', 'A new listening piece']],
      verify: {
        when: ['下一套校内听力', 'The next school listening set'],
        look: ['首听笔记里有没有出现数字和事实。', 'Do numbers and facts appear in the first-listen notes?'],
        yes: ['辨音专项降低频率，回到正常的听力节奏。', 'Sound-discrimination work drops in frequency; back to the normal listening rhythm.'],
        no: ['继续辨音专项，范围从数字扩到连读和弱读。', 'Keep the sound work going, widening from numbers to linking and weak forms.']
      },
      art: {
        listen: { type: 'notes', mark: 'break',
          lines: ['school start later?', 'teachers – good', 'student – happy, sleep more', 'parents – not happy'],
          see: ['有观点，没有事实：时间和数字一个都没记下。', 'Viewpoints, but no facts: not one time or number was noted.'] },
        read: { type: 'notes', mark: 'ok',
          lines: ['school start later?', 'teachers – good', 'student – happy, sleep more', 'parents – not happy'],
          added: ['8:00 → 8:50', 'sleeps 40 min longer', 'clubs finish 5:30'],
          said: ['“我听成 eight fifteen 了。”', '“I heard eight fifteen.”'],
          see: ['读文字就懂，并自己补全了三条事实。', 'Reading made it clear, and they added three facts themselves.'] },
        speak: { type: 'said', mark: 'ok',
          text: ['看着补全后的笔记复述，带上了“从 8:00 改到 8:50”和“多睡 40 分钟”。', 'Retold from the completed notes, including “moved from 8:00 to 8:50” and “40 minutes more sleep”.'],
          see: ['读懂以后，说得出来。', 'Once understood, they can say it.'] },
        write: TODO, grammar: TODO
      }
    },
    B: {
      pickShort: ['首听无事实，读后仍不懂', 'No facts heard; unclear in print too'],
      status: { listen: 'symptom', read: 'break', speak: 'todo', write: 'todo', grammar: 'todo' },
      breakAt: 'read',
      breakName: ['读：文字也没读懂', 'Reading: the text itself wasn’t understood'],
      evidence: [
        ['首听笔记只有零星几个词', 'The first-listen notes hold only a few scattered words'],
        ['读了原文，仍说不清家长为什么反对', 'After reading, they still can’t say why the parents object'],
        ['告诉词义后，仍把 whose work starts at nine 理解错', 'Even with the words explained, “whose work starts at nine” is misread']
      ],
      ruledOut: [
        ['辨音暂不判断：文字没懂，听不出来是正常的', 'Sound discrimination is not judged yet: if the text isn’t understood, not hearing it is expected']
      ],
      next: ['先查词义，再查句子结构；读懂之后再回到听', 'Word meaning first, then sentence structure; return to listening once it is understood'],
      plan: [
        [8,  ['词义：drop-off、clash、shift 放回原句理解', 'Meaning: drop-off, clash and shift, understood inside the original sentence']],
        [12, ['句子结构：把长句拆成“谁 / 做什么 / 为什么”', 'Structure: split the long sentence into who / does what / why']],
        [10, ['读懂后再听这一句，口头说出家长的反对理由', 'Then listen to that sentence again and say the parents’ objection aloud']]
      ],
      drop: [['重复听整篇', 'Replaying the whole piece'], ['新开一篇听力', 'A new listening piece']],
      verify: {
        when: ['下一篇校内阅读或听力原文', 'The next school reading or listening transcript'],
        look: ['遇到同类长句，能否独立说清“谁做了什么”。', 'Meeting a similar long sentence, can they say on their own who did what?'],
        yes: ['回到听力，再看首听能否留下事实。', 'Return to listening, and see whether a first listen now leaves facts.'],
        no: ['句子结构继续专项，从更短的句子起步。', 'Keep working on sentence structure, starting from shorter sentences.']
      },
      art: {
        listen: { type: 'notes', mark: 'symptom',
          lines: ['school later', 'teacher ✓', 'parents ??'],
          see: ['只有零星的词。光看这一步，还分不清是没听清，还是没听懂。', 'Scattered words only. From this step alone you can’t tell “didn’t catch it” from “didn’t understand it”.'] },
        read: { type: 'transcript', mark: 'break', focus: 5, words: ['drop-off', 'clashes', 'shifts'],
          said: ['孩子的解释：“家长九点才起床？”', 'The child explains: “The parents get up at nine?”'],
          see: ['圈出三个生词。告诉词义后，仍分不清是谁九点上班。', 'Three unknown words circled. With the meanings given, they still can’t tell whose work starts at nine.'] },
        speak: TODO, write: TODO, grammar: TODO
      }
    },
    C: {
      pickShort: ['首听有事实，写作用不上', 'Facts heard; unused in writing'],
      status: { listen: 'ok', read: 'ok', speak: 'ok', write: 'break', grammar: 'todo' },
      breakAt: 'write',
      breakName: ['写：手里有事实，没有用来支持观点', 'Writing: the facts are in hand, but not used to support the view'],
      evidence: [
        ['首听笔记里，时间、数字和反对理由都在', 'The first-listen notes already hold the times, the numbers and the objection'],
        ['复述流畅，事实都带上了', 'The retell is fluent and includes the facts'],
        ['作文没有引用任何一条事实，还写成了“家长会喜欢”', 'The paragraph cites none of them, and even says “parents will like it”']
      ],
      ruledOut: [
        ['听力：首听已取得事实，不需要重复听', 'Listening: the first listen already captured the facts; no repeat needed'],
        ['词汇与句子：读原文时只补了一个词', 'Vocabulary and sentences: only one word was added when reading']
      ],
      next: ['拿原笔记练“观点—证据—解释”', 'Practise claim – evidence – explanation using the existing notes'],
      plan: [
        [12, ['从原笔记挑两条事实，各写一句“证据 + 它说明什么”', 'Pick two facts from the notes; for each write one sentence: the evidence and what it shows']],
        [8,  ['写一句话，回应家长的质疑', 'Write one sentence answering the parents’ objection']],
        [10, ['连成段落，自查语法', 'Join them into a paragraph and self-check the grammar']]
      ],
      drop: [['重复听力：首听已取得事实', 'Repeat listening: the facts are already captured'], ['新开一篇听力', 'A new listening piece']],
      verify: {
        when: ['下一篇校内写作', 'The next school writing task'],
        look: ['不给提示，孩子能否独立引用事实。', 'With no prompting, can the child cite facts independently?'],
        yes: ['专项练习停止，证据使用转入日常检查。', 'The targeted practice stops; use of evidence becomes a routine check.'],
        no: ['继续专项，改成先口头说出证据，再动笔。', 'Keep the targeted practice, but say the evidence aloud first, then write.']
      },
      art: {
        listen: { type: 'notes', mark: 'ok',
          lines: ['start 8:00 → 8:50', 'late ↓  (teachers)', 'sleep +40 min, awake in maths', 'parents: work at 9 → clash', 'clubs end 5:30, dark'],
          see: ['事实齐全：时间、数字、反对理由都记下了。', 'The facts are all here: times, numbers and the objection.'] },
        read: { type: 'notes', mark: 'ok',
          lines: ['start 8:00 → 8:50', 'late ↓  (teachers)', 'sleep +40 min, awake in maths', 'parents: work at 9 → clash', 'clubs end 5:30, dark'],
          added: ['shifts = 轮班'],
          see: ['读原文只补了一个词。', 'Reading added just one word.'] },
        speak: { type: 'said', mark: 'ok',
          text: ['复述流畅：学校把第一节课从 8:00 改到 8:50，迟到的人少了；家长九点上班，接送时间冲突。', 'A fluent retell: the school moved the first lesson from 8:00 to 8:50 and fewer students are late; parents start work at nine, so drop-off clashes.'],
          see: ['事实说得出来。', 'They can say the facts.'] },
        write: { type: 'essay', mark: 'break',
          text: 'I think schools should start later. It is good for students. They will be happy and study better. <mark>Parents will like it too.</mark> So I agree.',
          see: ['观点清楚，但笔记里的事实一条也没用上，家长的质疑也没有回应。', 'The view is clear, but none of the facts in the notes are used and the parents’ objection goes unanswered.'] },
        grammar: { type: 'todo', see: ['等段落重写后再自查。', 'To be checked once the paragraph is rewritten.'] }
      }
    }
  };
  var STATE_LABEL = {
    ok: ['通', 'Fine'], break: ['断在这里', 'Breaks here'], symptom: ['有症状', 'Symptom'], todo: ['未到', 'Not yet']
  };
  CP.english = { CHAIN: CHAIN, SAMPLES: SAMPLES };
  function chainHTML(sample, active, interactive) {
    var s = SAMPLES[sample];
    return '<ol class="chain' + (interactive ? ' is-interactive' : '') + '">' + CHAIN.map(function (c, i) {
      var st = s.status[c.id];
      var inner = '<span class="chain-dot" aria-hidden="true"></span>' +
        '<span class="chain-label"><span class="chain-no mono">' + (i + 1) + '</span>' + b(c.short) + '</span>' +
        '<span class="chain-state">' + b(STATE_LABEL[st]) + '</span>';
      var cls = 'chain-node is-' + st + (active === c.id ? ' is-active' : '');
      return '<li class="' + cls + '">' + (interactive
        ? '<button type="button" data-step="' + c.id + '" aria-pressed="' + (active === c.id) + '">' + inner + '</button>'
        : '<span class="chain-cell">' + inner + '</span>') + '</li>';
    }).join('') + '</ol>';
  }
  function barHTML(blocks, cls) {
    return '<div class="plan-bar ' + cls + '" aria-hidden="true">' + blocks.map(function (bl, i) {
      return '<span style="flex:' + bl[0] + '" class="seg-' + i + '"><i class="mono">' + bl[0] + '′</i></span>';
    }).join('') + '</div>';
  }
  function dropHTML(sample) {
    return '<p class="plan-drop"><b>' + B('减少', 'Cut back') + '</b>' +
      SAMPLES[sample].drop.map(function (d) { return '<span class="drop-chip">' + b(d) + '</span>'; }).join('') + '</p>';
  }
  function planHTML(sample, school, withDrop) {
    var s = SAMPLES[sample];
    var html = '<div class="plan">';
    html += '<div class="plan-row is-before"><span class="plan-tag">' + B('原计划', 'Original plan') + '</span>' + barHTML(ORIGINAL_PLAN, 'is-before') +
      '<p class="plan-before-text">' + ORIGINAL_PLAN.map(function (p) { return '<s>' + b(p[1]) + '</s>'; }).join('<span aria-hidden="true"> + </span>') + '</p></div>';
    html += '<div class="plan-row is-after"><span class="plan-tag">' + B('调整后', 'Adjusted') + '</span>' + barHTML(s.plan, 'is-after') +
      '<ol class="plan-list">' + s.plan.map(function (p, i) {
        return '<li class="seg-' + i + '"><b class="mono">' + p[0] + '′</b><span>' + b(p[1]) + '</span></li>';
      }).join('') + '</ol></div>';
    if (withDrop) html += dropHTML(sample);
    if (school) {
      html += '<p class="plan-school">' + B('今天的材料换成校内任务，上面三步照做。<strong>替换，不叠加</strong>：仍是 30 分钟。', 'Today’s material becomes the school task; the three steps above stay the same. <strong>It replaces, it doesn’t add</strong>: still 30 minutes.') + '</p>';
    }
    return html + '</div>';
  }
  function artHTML(sample, stepId) {
    var a = SAMPLES[sample].art[stepId];
    var html = '';
    if (a.type === 'notes') {
      html += '<div class="paper"><p class="paper-cap">' + B('孩子的笔记', 'The child’s notes') + '</p>' +
        a.lines.map(function (l) { return '<p class="hand">' + l + '</p>'; }).join('') +
        (a.added ? a.added.map(function (l) { return '<p class="hand is-added">+ ' + l + '</p>'; }).join('') +
          '<p class="paper-legend"><i></i>' + B('读原文后补上的', 'Added after reading') + '</p>' : '') + '</div>';
    } else if (a.type === 'transcript') {
      html += '<div class="paper is-print"><p class="paper-cap">' + B('原文（演示自拟）', 'Transcript (written for this demo)') + '</p>' +
        TRANSCRIPT.map(function (t, i) {
          var text = t[1];
          if (i === a.focus) a.words.forEach(function (w) { text = text.replace(w, '<u>' + w + '</u>'); });
          return '<p class="tline' + (i === a.focus ? ' is-focus' : '') + '"><span class="mono">' + t[0] + '</span>' + text + '</p>';
        }).join('') + '</div>';
    } else if (a.type === 'said') {
      html += '<div class="bubble">' + b(a.text) + '</div>';
    } else if (a.type === 'essay') {
      html += '<div class="paper"><p class="paper-cap">' + B('孩子写的段落', 'The child’s paragraph') + '</p><p class="hand is-essay">' + a.text + '</p></div>';
    } else {
      html += '<div class="art-todo">' + B('尚未进行', 'Not started') + '</div>';
    }
    if (a.said) html += '<p class="art-said">' + b(a.said) + '</p>';
    html += '<p class="art-see is-' + (a.mark || 'todo') + '"><span class="art-see-dot" aria-hidden="true"></span>' + b(a.see) + '</p>';
    return html;
  }
  CP.mountEnglish = function (el) {
    var state = { sample: 'C', step: 'write', school: false, outcome: null };
    var keys = ['A', 'B', 'C'];
    el.innerHTML =
      '<header class="wb-bar">' +
        '<div class="wb-title"><span class="wb-logo" aria-hidden="true"></span><strong>English ' + B('工作台', 'Workbench') + '</strong>' +
          '<span class="demo-flag">' + B('演示 · 示例数据', 'Demo · sample data') + '</span></div>' +
        '<dl class="wb-meta">' +
          '<div><dt>' + B('学校的要求', 'School expects') + '</dt><dd>' + B('听出观点 · 引用事实 · 回应质疑', 'Identify views · cite facts · answer objections') + '</dd></div>' +
          '<div><dt>' + B('家里的时间', 'Time at home') + '</dt><dd>' + B('每天 30 分钟', '30 minutes a day') + '</dd></div>' +
          '<div><dt>' + B('已有材料', 'Materials in hand') + '</dt><dd>BBC 6 Minute English · ' + B('校内听力 12 套 · 校内语法 9 套', '12 school listening sets · 9 school grammar sets') + '</dd></div>' +
        '</dl>' +
      '</header>' +
      '<div class="wb-pick"><p class="wb-pick-label">' + B('选择一份作答，下面三步随之变化', 'Pick a piece of work; the three steps below change with it') + '</p>' +
        '<div class="wb-samples" role="radiogroup">' + keys.map(function (k) {
          return '<button type="button" role="radio" class="wb-sample" data-s="' + k + '" aria-checked="false"><span class="dc-key mono" aria-hidden="true">' + k + '</span><span>' + b(SAMPLES[k].pickShort) + '</span></button>';
        }).join('') + '</div></div>' +
      '<div class="wb-chain"></div>' +
      '<div class="wb-switch" role="group" aria-label="' + CP.pick('查看哪一步', 'Which step to view') + '" data-i18n-aria-label="查看哪一步||Which step to view">' +
        [['孩子的作答', 'The child’s work'], ['家长的判断', 'Parent’s reading'], ['第二天的安排', 'Next day’s plan']].map(function (t, i) {
          return '<button type="button" data-col="' + i + '" aria-pressed="' + (i === 0) + '"><span class="mono">' + (i + 1) + '</span>' + b(t) + '</button>';
        }).join('') + '</div>' +
      '<div class="wb-cols" data-col="0">' +
        '<section class="wb-col wb-child" aria-live="polite"></section>' +
        '<section class="wb-col wb-parent" aria-live="polite"></section>' +
        '<section class="wb-col wb-next" aria-live="polite"></section>' +
      '</div>' +
      '<p class="wb-fine">' + B('演示用的对话稿为自拟，并非 BBC 原文。', 'The dialogue in this demo is our own, not BBC content.') + '</p>';
    var cols = CP.qs('.wb-cols', el), sw = CP.qs('.wb-switch', el);
    sw.addEventListener('click', function (e) {
      var t = e.target.closest('button');
      if (!t) return;
      cols.setAttribute('data-col', t.getAttribute('data-col'));
      CP.qsa('button', sw).forEach(function (x) { x.setAttribute('aria-pressed', String(x === t)); });
    });
    var samples = CP.qsa('.wb-sample', el);
    var chainEl = CP.qs('.wb-chain', el), child = CP.qs('.wb-child', el), parent = CP.qs('.wb-parent', el), next = CP.qs('.wb-next', el);
    function render() {
      var s = SAMPLES[state.sample];
      var stepIdx = CHAIN.map(function (c) { return c.id; }).indexOf(state.step);
      var step = CHAIN[stepIdx];
      samples.forEach(function (o) {
        var on = o.getAttribute('data-s') === state.sample;
        o.setAttribute('aria-checked', String(on)); o.tabIndex = on ? 0 : -1;
      });
      chainEl.innerHTML = '<p class="wb-chain-cap">' + B('听、读、说、写、语法，五个环节分别记录。点任一环节，看孩子在这一步留下了什么。', 'Listening, reading, speaking, writing and grammar are recorded separately. Select any step to see what the child left there.') + '</p>' + chainHTML(state.sample, state.step, true);
      child.innerHTML = '<h3 class="wb-h"><span class="wb-step mono">1</span>' + B('孩子的作答', 'The child’s work') + '</h3>' +
        '<p class="wb-ask"><span class="tag tag-line">' + B('第 ' + (stepIdx + 1) + ' 步', 'Step ' + (stepIdx + 1)) + ' · ' + b(step.name) + '</span>' + b(step.ask) + '</p>' +
        artHTML(state.sample, state.step);
      parent.innerHTML = '<h3 class="wb-h"><span class="wb-step mono">2</span>' + B('家长的判断', 'The parent’s reading') + '</h3>' +
        '<p class="wb-break"><span class="wb-break-dot" aria-hidden="true"></span><span><small>' + B('断点', 'Break point') + '</small>' + b(s.breakName) + '</span></p>' +
        '<h4 class="wb-sub">' + B('依据', 'Evidence') + '</h4><ul class="dots dots-hot wb-list">' + s.evidence.map(function (e) { return '<li>' + b(e) + '</li>'; }).join('') + '</ul>' +
        '<h4 class="wb-sub">' + B('已排除', 'Ruled out') + '</h4><ul class="dots wb-list is-muted">' + s.ruledOut.map(function (e) { return '<li>' + b(e) + '</li>'; }).join('') + '</ul>' +
        '<p class="wb-nextstep"><small>' + B('下一步', 'Next') + '</small>' + b(s.next) + '</p>';
      var v = s.verify;
      next.innerHTML = '<h3 class="wb-h"><span class="wb-step mono">3</span>' + B('第二天的安排', 'The next day’s plan') + '</h3>' +
        '<div class="wb-material" role="group" aria-label="' + CP.pick('今天的材料', 'Today’s material') + '">' +
          '<span class="wb-material-label">' + B('今天的材料', 'Today’s material') + '</span>' +
          '<div class="seg"><button type="button" data-school="0" aria-pressed="' + !state.school + '">' + B('家庭材料', 'Home material') + '</button>' +
          '<button type="button" data-school="1" aria-pressed="' + state.school + '">' + B('学校布置了听力', 'School set a listening task') + '</button></div></div>' +
        planHTML(state.sample, state.school, true) +
        '<div class="wb-verify"><h4 class="wb-sub">' + B('判断的检验', 'Checking the judgment') + '</h4>' +
          '<p class="dc-when"><span class="tag">' + B('检验时机', 'When') + '</span><strong>' + b(v.when) + '</strong></p><p class="dc-look">' + b(v.look) + '</p>' +
          '<div class="wb-outcome"><span class="demo-flag">' + B('演示：选一个结果', 'Demo: choose a result') + '</span>' +
            '<div class="seg"><button type="button" data-outcome="yes" aria-pressed="' + (state.outcome === 'yes') + '">' + B('能', 'Yes') + '</button>' +
            '<button type="button" data-outcome="no" aria-pressed="' + (state.outcome === 'no') + '">' + B('还不能', 'Not yet') + '</button></div></div>' +
          (state.outcome ? '<p class="wb-outcome-text is-' + state.outcome + '">' + b(v[state.outcome]) + '</p>'
            : '<p class="wb-outcome-text is-none">' + B('结果出来之前，专项练习先按上面的安排做。', 'Until the result is in, the targeted practice follows the plan above.') + '</p>') +
        '</div>';
    }
    el.addEventListener('click', function (e) {
      var t = e.target.closest('button');
      if (!t || !el.contains(t)) return;
      if (t.hasAttribute('data-s')) {
        state.sample = t.getAttribute('data-s'); state.step = SAMPLES[state.sample].breakAt; state.outcome = null;
      } else if (t.hasAttribute('data-step')) {
        state.step = t.getAttribute('data-step');
      } else if (t.hasAttribute('data-school')) {
        state.school = t.getAttribute('data-school') === '1';
      } else if (t.hasAttribute('data-outcome')) {
        var o = t.getAttribute('data-outcome'); state.outcome = state.outcome === o ? null : o;
      } else return;
      var keep = t.getAttribute('data-step') || t.getAttribute('data-school') || t.getAttribute('data-outcome');
      var attr = t.hasAttribute('data-step') ? 'data-step' : t.hasAttribute('data-school') ? 'data-school' : t.hasAttribute('data-outcome') ? 'data-outcome' : null;
      render();
      if (attr) { var again = CP.qs('[' + attr + '="' + keep + '"]', el); if (again) again.focus({ preventScroll: true }); }
    });
    samples.forEach(function (o, i) {
      o.addEventListener('keydown', function (e) {
        var d = (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? 1 : (e.key === 'ArrowLeft' || e.key === 'ArrowUp') ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        var n = samples[(i + d + samples.length) % samples.length];
        n.click(); n.focus();
      });
    });
    document.addEventListener('cp:lang', render);
    render();
  };
  CP.ready(function () {
    CP.qsa('[data-english]').forEach(CP.mountEnglish);
  });
})();
