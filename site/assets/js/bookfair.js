(function () {
  'use strict';
  var CP = window.CP, B = CP.B;
  function b(p) { return B(p[0], p[1]); }
  var BOOKS = [
    { t: ['深海来信', 'Letters from the Deep'], g: ['科幻', 'Sci-fi'], p: 5, c: '#0E67BD' },
    { t: ['第 7 号实验室', 'Lab No. 7'], g: ['推理', 'Mystery'], p: 6, c: '#0B2038' },
    { t: ['慢慢长大的树', 'The Tree That Took Its Time'], g: ['散文', 'Essays'], p: 4, c: '#2F7D6B' },
    { t: ['猫的城市地图', 'A Cat’s Map of the City'], g: ['漫画', 'Comics'], p: 6, c: '#EC5B28' },
    { t: ['盐是怎么来的', 'Where Salt Comes From'], g: ['科普', 'Popular science'], p: 5, c: '#8A5A2B' },
    { t: ['操场尽头的秘密', 'The Secret Beyond the Field'], g: ['冒险', 'Adventure'], p: 5, c: '#6B4BA8' }
  ];
  var LIMIT = 20;
  var REASONS = [
    ['书名', 'The title'], ['价格', 'The price'], ['类型', 'The genre'], ['其实判断不了，随手拿的', 'I couldn’t really tell. I just grabbed one']
  ];
  var NOTES = [
    ['同学甲拿起三本，每本翻了不到十秒，放下走了。', 'Student A picked up three books, flipped each for under ten seconds, put them down and left.'],
    ['同学乙说“我喜欢科幻”，最后什么也没买。', 'Student B said “I like sci-fi”, then bought nothing.'],
    ['同学丙问了一句“这本好看吗？”，没人回答，走了。', 'Student C asked “Is this one any good?” Nobody answered, and they left.']
  ];
  var HYPS = [
    { h: ['同学不买，是因为书太贵', 'Classmates don’t buy because the books cost too much'], tone: 'mid',
      fb: ['能验证：把价格降一半，看买走的人是否变多。不过三条观察里没有人提到价格，依据偏弱。', 'Testable: halve the price and see whether more people buy. But none of the three observations mentions price, so the grounds are thin.'] },
    { h: ['七分钟里，同学判断不出一本书适不适合自己', 'In seven minutes, classmates can’t tell whether a book suits them'], tone: 'ok',
      fb: ['能验证，也有依据：三条观察都指向“来不及判断”。判断标准可以定为：加一张推荐卡后，拿起书的人里买走的比例是否变高。', 'Testable and grounded: all three observations point to “no time to judge”. A standard could be: with a recommendation card added, does a higher share of those who pick a book up buy it?'] },
    { h: ['同学其实不爱看书', 'Classmates just don’t like reading'], tone: 'no',
      fb: ['很难验证：“不爱看书”怎么量？况且他们已经走到书摊前了。换成一个能观察到的说法。', 'Hard to test: how would you measure “don’t like reading”? And they did walk up to the stall. Rephrase it as something you can observe.'] }
  ];
  var CLAIMS = [
    { t: ['荣获多项大奖', 'award-winning'], ok: false, why: ['事实卡上没有任何获奖信息。', 'The fact card says nothing about awards.'] },
    { t: ['科幻', 'sci-fi'], ok: true, why: ['事实卡写着“类型：科幻”。', 'The fact card says “Genre: sci-fi”.'] },
    { t: ['全校同学都爱不释手', 'loved by the whole school'], ok: false, why: ['没有人统计过。', 'Nobody has counted.'] },
    { t: ['只需两小时就能读完', 'a two-hour read'], ok: false, why: ['事实卡上只有页数，没有人测过读完要多久。', 'The fact card gives only the page count. Nobody has timed how long it takes to read.'] }
  ];
  var PLANS = {
    A: { name: ['一口价', 'One flat price'], desc: ['全场 5 币一本，不做推荐卡', '5 coins a book, no recommendation cards'],
      funnel: [40, 22, 15, 6], sold: 6, income: 30,
      quit: [[['看不出好不好看', 'Couldn’t tell if it was any good'], 7], [['没时间翻', 'No time to browse'], 2]] },
    B: { name: ['推荐卡 + 套装', 'Cards + bundle'], desc: ['每本配核实过的推荐卡，只卖三本套装 12 币', 'A fact-checked card on every book; sold only as 3 for 12 coins'],
      funnel: [40, 26, 20, 5], sold: 15, income: 60,
      quit: [[['只想买一本', 'Only wanted one book'], 10], [['卡片字太多', 'Too much text on the card'], 5]] }
  };
  var FUNNEL_LABELS = [['路过', 'Passed by'], ['停下', 'Stopped'], ['拿起', 'Picked one up'], ['购买', 'Bought']];
  var DECISIONS = [
    { d: ['保留推荐卡，允许单买', 'Keep the cards, allow single purchases'],
      fb: ['对应的观察：推荐卡让拿起书的人从 15 个变成 20 个；而放弃的人里有 10 个“只想买一本”。这一改，针对的是最大的那个放弃原因。下一轮要验证的是：单买放开后，购买率是否回升。', 'Evidence it answers: cards raised pick-ups from 15 to 20, while 10 of those who walked away “only wanted one”. This change targets the biggest reason for leaving. Next round tests whether the purchase rate recovers once single books are allowed.'] },
    { d: ['回到一口价，再降一点', 'Go back to one flat price, a little lower'],
      fb: ['对应的观察：一口价时购买率是 40%。但放弃的 9 个人里有 7 个“看不出好不好看”，降价回答不了这个问题，还会丢掉推荐卡带来的 5 个拿起。', 'Evidence it answers: at a flat price the purchase rate was 40%. But 7 of the 9 who left “couldn’t tell if it was good”; a lower price doesn’t answer that, and it gives up the 5 extra pick-ups the cards brought.'] },
    { d: ['套装不变，把卡片改短', 'Keep the bundle, shorten the cards'],
      fb: ['对应的观察：有 5 个人嫌卡片字多。值得改，但它只碰到第二大的放弃原因；“只想买一本”的 10 个人还是会走。', 'Evidence it answers: 5 people found the cards too wordy. Worth doing, but it only touches the second reason for leaving; the 10 who “only wanted one” still walk away.'] }
  ];
  CP.mountBookfair = function (el) {
    var st = { tab: 0, running: false, left: LIMIT, pick: null, out: false, used: 0, reason: null, hyp: null, facts: false, flags: {}, checked: false, cost: false, decision: null };
    var timer = 0;
    function tabsHTML() {
      var names = [['七分钟<wbr>选书', 'Seven minutes to choose'], ['核查<wbr> AI 推荐', 'Fact-check the AI blurb'], ['比较<wbr>两种卖法', 'Compare two ways to sell']];
      var subs = [['用户研究', 'User research'], ['科学实验与 AI 原理', 'Experiment & how AI works'], ['运营与模拟销售', 'Operations & simulated sales']];
      return '<div class="bf-tabs" role="tablist">' + names.map(function (n, i) {
        return '<button type="button" role="tab" aria-selected="' + (st.tab === i) + '" data-tab="' + i + '"><span class="mono">' + (i + 1) + '</span><span><b>' + b(n) + '</b><small>' + b(subs[i]) + '</small></span></button>';
      }).join('') + '</div>';
    }
    function step1() {
      var html = '';
      if (!st.running && st.pick === null && !st.out) {
        html += '<p class="bf-lead">' + B('午休只有七分钟。书摊上有六本旧书，每本只看得到书名、类型和价格。你是来逛的同学。', 'Lunch break is seven minutes. The stall has six second-hand books; all you can see is each title, genre and price. You are the classmate browsing.') + '</p>' +
          '<p><button type="button" class="btn btn-ink" data-act="start">' + B('开始逛', 'Start browsing') + '</button><span class="bf-aside">' + B('演示把七分钟压缩成 20 秒', 'The demo squeezes seven minutes into 20 seconds') + '</span></p>';
      }
      if (st.running || st.pick !== null || st.out) {
        html += '<div class="bf-timer' + (st.running ? ' is-run' : '') + '"><span class="bf-timer-bar"><i style="width:' + (st.left / LIMIT * 100) + '%"></i></span><span class="mono bf-timer-num">' + (st.running ? st.left + 's' : (st.out ? B('时间到', 'Time’s up') : st.used + 's')) + '</span></div>';
        html += '<div class="bf-books">' + BOOKS.map(function (bk, i) {
          return '<button type="button" class="bf-book' + (st.pick === i ? ' is-picked' : '') + '" data-book="' + i + '"' + (st.running ? '' : ' disabled') + ' style="--c:' + bk.c + '">' +
            '<span class="bf-spine" aria-hidden="true"></span><span class="bf-book-t">' + b(bk.t) + '</span><span class="bf-book-m">' + b(bk.g) + ' · ' + bk.p + ' ' + B('币', 'coins') + '</span></button>';
        }).join('') + '</div>';
      }
      if (st.pick !== null || st.out) {
        html += '<p class="bf-result">' + (st.out
          ? B('<b>时间到了，你没来得及选。</b>很多同学也是这样离开的。', '<b>Time ran out before you chose.</b> Plenty of classmates leave the same way.')
          : B('<b>你选了《' + BOOKS[st.pick].t[0] + '》，用了 ' + st.used + ' 秒。</b>', '<b>You chose “' + BOOKS[st.pick].t[1] + '” in ' + st.used + ' seconds.</b>')) + '</p>' +
          '<p class="bf-q">' + (st.out ? B('刚才最缺的是什么？', 'What was most lacking just now?') : B('你主要凭什么选的？', 'What did you mainly go by?')) + '</p>' +
          '<div class="bf-chips" role="radiogroup">' + REASONS.map(function (r, i) {
            return '<button type="button" role="radio" aria-checked="' + (st.reason === i) + '" data-reason="' + i + '">' + b(r) + '</button>';
          }).join('') + '</div>';
      }
      if (st.reason !== null) {
        html += '<div class="bf-notes"><p class="bf-notes-h"><span class="demo-flag">' + B('课堂示例', 'Class example') + '</span>' + B('同学们在书摊旁记下的三条观察', 'Three observations students noted at the stall') + '</p><ul>' +
          NOTES.map(function (n) { return '<li>' + b(n) + '</li>'; }).join('') + '</ul></div>' +
          '<p class="bf-q">' + B('根据你的体验和这三条观察，选一个<b>能验证</b>的假设：', 'From your own try and these three observations, choose a hypothesis you <b>can test</b>:') + '</p>' +
          '<div class="bf-hyps" role="radiogroup">' + HYPS.map(function (h, i) {
            return '<button type="button" role="radio" aria-checked="' + (st.hyp === i) + '" data-hyp="' + i + '">' + b(h.h) + '</button>';
          }).join('') + '</div>';
      }
      if (st.hyp !== null) {
        var h = HYPS[st.hyp];
        html += '<p class="bf-fb is-' + h.tone + '">' + b(h.fb) + '</p>' +
          '<div class="bf-out"><p class="bf-out-h">' + B('这一步的成果', 'What this session produces') + '</p><p>' + B('<b>需求依据</b>：一次自己的选书体验，加三条观察记录。<b>判断标准</b>：事先写下“看到什么结果，才算假设成立”。', '<b>Grounds for the need</b>: one first-hand try plus three observations. <b>A standard for judging</b>: written down in advance, “what result would count as the hypothesis holding”.') + '</p></div>' +
          '<p><button type="button" class="btn btn-ink" data-tab="1">' + B('下一段：核查 AI 写的推荐语', 'Next: fact-check the AI’s blurb') + '<span class="arr" aria-hidden="true">→</span></button>' +
          '<button type="button" class="btn btn-line btn-sm bf-again" data-act="again">' + B('再逛一次', 'Browse again') + '</button></p>';
      }
      return html;
    }
    function step2() {
      var html = '<p class="bf-lead">' + B('想在七分钟里帮同学判断，可以让 AI 写推荐卡。先弄清它在做什么：<b>模型是在预测接下来最可能出现的文字。</b>', 'To help classmates judge within seven minutes, you could have AI write recommendation cards. First, understand what it does: <b>a model predicts the words most likely to come next.</b>') + '</p>';
      html += '<div class="bf-exp"><div class="bf-exp-h"><span class="demo-flag">' + B('对照实验 · 模拟输出', 'Controlled test · simulated output') + '</span>' +
        '<div class="seg"><button type="button" data-facts="0" aria-pressed="' + !st.facts + '">' + B('不给事实卡', 'Without the fact card') + '</button><button type="button" data-facts="1" aria-pressed="' + st.facts + '">' + B('给事实卡', 'With the fact card') + '</button></div></div>' +
        '<div class="bf-exp-grid">' +
          '<div class="bf-io"><p class="bf-io-l">' + B('给模型的话', 'What the model is given') + '</p><p class="bf-prompt">' +
            (st.facts ? B('给《深海来信》写一句推荐语。<mark>已知：科幻；212 页；八成新；上一位读者留言“第三章开始停不下来”。只用这些信息。</mark>', 'Write one line recommending “Letters from the Deep”. <mark>Known: sci-fi; 212 pages; good condition; the last reader wrote “I couldn’t stop from chapter three”. Use only this.</mark>')
              : B('给《深海来信》写一句推荐语。', 'Write one line recommending “Letters from the Deep”.')) + '</p>' +
            '<p class="bf-io-l">' + B('模型续写出来的', 'What the model continues with') + '</p><p class="bf-output">' +
            (st.facts ? B('《深海来信》是一本 212 页的科幻小说，八成新。上一位读者说：“第三章开始停不下来。”', '“Letters from the Deep” is a 212-page sci-fi novel in good condition. The last reader says: “I couldn’t stop from chapter three.”')
              : CP.pick('《深海来信》是一部' + claimBtn(0) + '的' + claimBtn(1) + '杰作，' + claimBtn(2) + '，' + claimBtn(3) + '。', '“Letters from the Deep” is an ' + claimBtn(0) + ' ' + claimBtn(1) + ' masterpiece, ' + claimBtn(2) + ' and ' + claimBtn(3) + '.')) + '</p></div>' +
          '<div class="bf-fact"><p class="bf-io-l">' + B('事实卡 · 从这本书上查得到的', 'Fact card · what can be checked on the book itself') + '</p><dl>' +
            '<div><dt>' + B('类型', 'Genre') + '</dt><dd>' + B('科幻', 'Sci-fi') + '</dd></div><div><dt>' + B('页数', 'Pages') + '</dt><dd>212</dd></div>' +
            '<div><dt>' + B('品相', 'Condition') + '</dt><dd>' + B('八成新', 'Good') + '</dd></div><div><dt>' + B('读者留言', 'Reader’s note') + '</dt><dd>' + B('“第三章开始停不下来”', '“I couldn’t stop from chapter three”') + '</dd></div></dl></div>' +
        '</div></div>';
      if (!st.facts) {
        html += '<p class="bf-q">' + B('在上面那句推荐语里，点出<b>缺少依据</b>的细节，再核对。', 'In the blurb above, select the details that <b>lack evidence</b>, then check.') + '</p>' +
          '<p><button type="button" class="btn btn-ink btn-sm" data-act="verify">' + B('核对', 'Check') + '</button></p>';
        if (st.checked) {
          var hit = 0, wrong = 0;
          CLAIMS.forEach(function (c, i) { if (st.flags[i] && !c.ok) hit++; if (st.flags[i] && c.ok) wrong++; });
          html += '<ul class="bf-verify">' + CLAIMS.map(function (c, i) {
            return '<li class="' + (c.ok ? 'is-ok' : 'is-no') + '"><b>' + b(c.t) + '</b><span>' + (c.ok ? B('有依据', 'Supported') : B('缺依据', 'Unsupported')) + '</span><em>' + b(c.why) + '</em></li>';
          }).join('') + '</ul><p class="bf-fb is-ok">' + B('三处缺依据的细节，你标出了 <b>' + hit + '</b> 处' + (wrong ? '；“科幻”其实有依据' : '') + '。', 'Of the three unsupported details, you flagged <b>' + hit + '</b>' + (wrong ? '; “sci-fi” was in fact supported' : '') + '.') + '</p>';
        }
      } else {
        html += '<p class="bf-fb is-ok">' + B('给了事实卡，并要求只用这些信息，输出里的每一处都能在卡上找到出处。', 'Given the fact card and told to use only that, every detail in the output can be traced to the card.') + '</p>';
      }
      html += '<div class="bf-out"><p class="bf-out-h">' + B('这一步的成果', 'What this session produces') + '</p><p>' + B('<b>实验和核实记录</b>：没有事实时，模型会续写出“听起来像推荐语”的细节；每一条都要回到书上核实。', '<b>An experiment and verification record</b>: with no facts, the model continues with details that merely sound like a blurb; each one has to be checked against the book.') + '</p></div>' +
        '<p><button type="button" class="btn btn-ink" data-tab="2">' + B('下一段：比较两种卖法', 'Next: compare two ways to sell') + '<span class="arr" aria-hidden="true">→</span></button></p>';
      return html;
    }
    function claimBtn(i) {
      var c = CLAIMS[i], on = !!st.flags[i];
      var cls = 'bf-claim' + (on ? ' is-flag' : '') + (st.checked ? (c.ok ? ' is-ok' : ' is-no') : '');
      return '<button type="button" class="' + cls + '" data-claim="' + i + '" aria-pressed="' + on + '">' + CP.pick(c.t[0], c.t[1]) + '</button>';
    }
    function planCard(k) {
      var p = PLANS[k], max = p.funnel[0];
      var rate = Math.round(p.funnel[3] / p.funnel[2] * 100);
      var html = '<article class="bf-plan"><header><span class="bf-plan-k mono">' + k + '</span><div><h4>' + b(p.name) + '</h4><p>' + b(p.desc) + '</p></div></header>' +
        '<ol class="bf-funnel">' + p.funnel.map(function (v, i) {
          return '<li><span>' + b(FUNNEL_LABELS[i]) + '</span><i style="width:' + (v / max * 100) + '%"></i><b class="mono">' + v + '</b></li>';
        }).join('') + '</ol>' +
        '<dl class="bf-nums"><div><dt>' + B('卖出', 'Sold') + '</dt><dd class="mono">' + p.sold + ' ' + B('本', 'books') + '</dd></div><div><dt>' + B('收入', 'Income') + '</dt><dd class="mono">' + p.income + ' ' + B('币', 'coins') + '</dd></div>' +
        (st.cost ? '<div class="is-extra"><dt>' + B('购买率', 'Purchase rate') + '</dt><dd class="mono">' + rate + '%</dd></div><div class="is-extra"><dt>' + B('利润', 'Profit') + '</dt><dd class="mono">' + (p.income - p.sold * 2) + ' ' + B('币', 'coins') + '</dd></div><div class="is-extra"><dt>' + B('剩余库存', 'Stock left') + '</dt><dd class="mono">' + (30 - p.sold) + ' ' + B('本', 'books') + '</dd></div>' : '') + '</dl>' +
        '<p class="bf-quit-h">' + B('拿起后放下的人说', 'Those who put the book back said') + '</p><ul class="bf-quit">' + p.quit.map(function (q) { return '<li><b class="mono">' + q[1] + '</b>' + b(q[0]) + '</li>'; }).join('') + '</ul></article>';
      return html;
    }
    function step3() {
      var html = '<p class="bf-lead">' + B('同学说喜欢，为什么最后没买？摆两次摊，各试一种卖法，把看到的记下来。', 'Classmates say they like it, so why didn’t they buy? Run the stall twice, try one way each time, and record what you see.') + '</p>' +
        '<div class="bf-exp-h"><span class="demo-flag">' + B('模拟数据 · 每种卖法 40 位路过的同学', 'Simulated data · 40 passers-by for each') + '</span>' +
        '<label class="bf-toggle"><input type="checkbox" data-cost' + (st.cost ? ' checked' : '') + '><span>' + B('加入成本、库存和购买率（14–15 岁）', 'Add cost, stock and purchase rate (ages 14–15)') + '</span></label></div>' +
        (st.cost ? '<p class="bf-aside">' + B('每本收购成本 2 币，开摊时库存 30 本。购买率 = 购买人数 ÷ 拿起人数。', 'Each book cost 2 coins to acquire; the stall opens with 30 in stock. Purchase rate = buyers ÷ people who picked one up.') + '</p>' : '') +
        '<div class="bf-plans">' + planCard('A') + planCard('B') + '</div>' +
        '<p class="bf-q">' + B('下一轮，你会怎么改？', 'What would you change for the next round?') + '</p>' +
        '<div class="bf-hyps" role="radiogroup">' + DECISIONS.map(function (d, i) {
          return '<button type="button" role="radio" aria-checked="' + (st.decision === i) + '" data-decision="' + i + '">' + b(d.d) + '</button>';
        }).join('') + '</div>';
      if (st.decision !== null) {
        html += '<p class="bf-fb is-mid">' + b(DECISIONS[st.decision].fb) + '</p>' +
          '<div class="bf-out"><p class="bf-out-h">' + B('这一步的成果', 'What this session produces') + '</p><p>' + B('<b>销售提案、模拟数据和改版判断</b>。没有唯一的正确答案；要说得出每个决定对应哪一条观察，以及下一轮用什么来检验。', '<b>A sales proposal, simulated data and a decision on the next version.</b> There is no single right answer. What matters is saying which observation each decision answers, and what the next round will test.') + '</p></div>';
      }
      return html;
    }
    function render(focusSel) {
      el.innerHTML = '<header class="bf-head"><div><p class="bf-kicker"><span class="demo-flag">' + B('课堂示例 · 模拟', 'Class example · simulation') + '</span></p><h3>' + B('校园旧书市集', 'The campus second-hand book fair') + '</h3></div>' + tabsHTML() + '</header>' +
        '<div class="bf-body" role="tabpanel">' + [step1, step2, step3][st.tab]() + '</div>';
      if (focusSel) { var f = CP.qs(focusSel, el); if (f) f.focus({ preventScroll: true }); }
    }
    function stopTimer() { if (timer) { clearInterval(timer); timer = 0; } }
    function tick() {
      st.left -= 1;
      if (st.left <= 0) { st.left = 0; st.running = false; st.out = true; st.used = LIMIT; stopTimer(); return render('[data-reason="0"]'); }
      var bar = CP.qs('.bf-timer-bar i', el), num = CP.qs('.bf-timer-num', el);
      if (bar) bar.style.width = (st.left / LIMIT * 100) + '%';
      if (num) num.textContent = st.left + 's';
    }
    el.addEventListener('click', function (e) {
      var t = e.target.closest('button'); if (!t || !el.contains(t)) return;
      var act = t.getAttribute('data-act');
      if (t.hasAttribute('data-tab')) { stopTimer(); st.running = false; st.tab = +t.getAttribute('data-tab'); render('.bf-tabs [aria-selected="true"]'); var top = el.getBoundingClientRect().top; if (top < 0) CP.scrollTo(el); return; }
      if (act === 'start' || act === 'again') {
        stopTimer(); st.running = true; st.left = LIMIT; st.pick = null; st.out = false; st.reason = null; st.hyp = null; st.used = 0;
        render('[data-book="0"]'); timer = setInterval(tick, 1000); return;
      }
      if (t.hasAttribute('data-book')) { if (!st.running) return; stopTimer(); st.running = false; st.pick = +t.getAttribute('data-book'); st.used = LIMIT - st.left; return render('[data-reason="0"]'); }
      if (t.hasAttribute('data-reason')) { st.reason = +t.getAttribute('data-reason'); return render('[data-reason="' + st.reason + '"]'); }
      if (t.hasAttribute('data-hyp')) { st.hyp = +t.getAttribute('data-hyp'); return render('[data-hyp="' + st.hyp + '"]'); }
      if (t.hasAttribute('data-facts')) { st.facts = t.getAttribute('data-facts') === '1'; return render('[data-facts="' + (st.facts ? 1 : 0) + '"]'); }
      if (t.hasAttribute('data-claim')) { var i = +t.getAttribute('data-claim'); st.flags[i] = !st.flags[i]; st.checked = false; return render('[data-claim="' + i + '"]'); }
      if (act === 'verify') { st.checked = true; return render('[data-act="verify"]'); }
      if (t.hasAttribute('data-decision')) { st.decision = +t.getAttribute('data-decision'); return render('[data-decision="' + st.decision + '"]'); }
    });
    el.addEventListener('change', function (e) {
      if (e.target.hasAttribute('data-cost')) { st.cost = e.target.checked; render('[data-cost]'); }
    });
    document.addEventListener('cp:lang', function () { if (!st.running) render(); });
    render();
  };
  var AGES = [
    { k: '9–11', rows: [
      [['访谈三位同学，用现成的问题卡；数一数大家拿起的是哪类书', 'Interview three classmates with ready-made question cards; count which kinds of book get picked up'], ['一张访谈记录和一句“我猜是因为……”', 'One interview sheet and one sentence: “My guess is that…”']],
      [['玩续写小游戏；在一句推荐语里圈出“没人能证明”的地方', 'Play a continuation game; circle the part of a blurb that “nobody can prove”'], ['一张圈过的推荐语', 'One marked-up blurb']],
      [['画三种推荐卡，选一种做出来，请同伴试用', 'Sketch three recommendation cards, make one, and have a classmate try it'], ['一张能用的推荐卡，和一次修改', 'One usable card, and one revision']],
      [['摆摊展示，记下谁买了、谁没买', 'Run the stall; note who bought and who didn’t'], ['一张“买了 / 没买”的记录', 'A simple “bought / didn’t buy” record']]
    ] },
    { k: '12–13', rows: [
      [['自己写访谈提纲；提出一个能验证的假设和判断标准', 'Write their own interview guide; state a testable hypothesis and a standard for judging it'], ['需求依据和判断标准', 'Grounds for the need and a standard for judging']],
      [['做“有无事实卡”的对照实验；逐条核实推荐语', 'Run the with/without fact-card test; verify a blurb claim by claim'], ['实验和核实记录', 'An experiment and verification record']],
      [['画出三种解法，比较体验和成本，做原型并观察同伴试用', 'Sketch three solutions, compare experience and cost, build a prototype and watch classmates use it'], ['可操作原型与一次修改', 'A working prototype and one revision']],
      [['试两种定价和展示方式，记录购买与放弃的原因', 'Try two prices and two displays; record why people bought or walked away'], ['销售提案、模拟数据和改版判断', 'A sales proposal, simulated data and a next-version decision']]
    ] },
    { k: '14–15', rows: [
      [['访谈加观察，区分“说的”和“做的”；写清需求依据', 'Interview and observe; separate what people say from what they do; write up the grounds for the need'], ['一份带反例的需求依据', 'A needs brief that includes counter-examples']],
      [['自己设计对照实验的变量；解释模型为什么会续写出无依据的细节', 'Design the variables of the test themselves; explain why a model continues with unsupported details'], ['实验设计、结果和一段解释', 'Experiment design, results and a written explanation']],
      [['估算每种解法的成本；原型里加入库存记录', 'Estimate the cost of each solution; add stock tracking to the prototype'], ['带成本估算的原型', 'A prototype with a cost estimate']],
      [['加入成本、库存和购买率，算出每种方案的结果，再做改版判断', 'Add cost, stock and purchase rate; work out each plan’s result, then decide the next version'], ['一份用数字说明的改版提案', 'A next-version proposal argued with numbers']]
    ] }
  ];
  var EXP = [
    { k: ['第一次参加', 'First time'], t: ['导师提供模板和示例，分步带着做；每一步结束有一个检查点。', 'The mentor provides templates and examples and leads step by step; each step ends with a checkpoint.'] },
    { k: ['已有项目经验', 'Has project experience'], t: ['导师只给目标和约束；孩子自己定计划，在关键节点接受提问和质疑。', 'The mentor gives only the goal and the constraints; students plan for themselves and are questioned and challenged at key points.'] }
  ];
  var STAGES = [['用户研究与产品定义', 'User research & product definition'], ['科学实验与 AI 原理', 'Experiments & how AI works'], ['创意设计与技术实现', 'Design & build'], ['运营与模拟销售', 'Operations & simulated sales']];
  CP.mountAges = function (el) {
    var st = { age: 1, exp: 0 };
    function render(focusSel) {
      var a = AGES[st.age];
      el.innerHTML = '<div class="ages-ctl"><div><span class="ages-l">' + B('年龄参考', 'Age guide') + '</span><div class="seg" role="group">' + AGES.map(function (x, i) {
        return '<button type="button" data-age="' + i + '" aria-pressed="' + (st.age === i) + '">' + x.k + ' ' + B('岁', '') + '</button>';
      }).join('') + '</div></div><div><span class="ages-l">' + B('项目经验', 'Experience') + '</span><div class="seg" role="group">' + EXP.map(function (x, i) {
        return '<button type="button" data-exp="' + i + '" aria-pressed="' + (st.exp === i) + '">' + b(x.k) + '</button>';
      }).join('') + '</div></div></div>' +
      '<p class="ages-support"><b>' + B('支持方式', 'How they are supported') + '</b>' + b(EXP[st.exp].t) + '</p>' +
      '<ol class="ages-rows">' + a.rows.map(function (r, i) {
        return '<li><span class="ages-n mono">' + (i + 1) + '</span><div><h4>' + b(STAGES[i]) + '</h4><p>' + b(r[0]) + '</p><p class="ages-out"><small>' + B('可见成果', 'Visible outcome') + '</small>' + b(r[1]) + '</p></div></li>';
      }).join('') + '</ol>' +
      '<p class="ages-fine">' + B('同一个旧书市集项目。年龄只作参考，不是硬性的招生门槛；实际分组会结合孩子的项目经验。', 'The same book-fair project throughout. Age is a guide, not a hard entry requirement; actual grouping also considers each student’s project experience.') + '</p>';
      if (focusSel) { var f = CP.qs(focusSel, el); if (f) f.focus({ preventScroll: true }); }
    }
    el.addEventListener('click', function (e) {
      var t = e.target.closest('button'); if (!t) return;
      if (t.hasAttribute('data-age')) { st.age = +t.getAttribute('data-age'); render('[data-age="' + st.age + '"]'); }
      if (t.hasAttribute('data-exp')) { st.exp = +t.getAttribute('data-exp'); render('[data-exp="' + st.exp + '"]'); }
    });
    render();
  };
  CP.ready(function () {
    CP.qsa('[data-bookfair]').forEach(CP.mountBookfair);
    CP.qsa('[data-ages]').forEach(CP.mountAges);
  });
})();
