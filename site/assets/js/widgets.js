(function () {
  'use strict';
  var CP = window.CP, B = CP.B;
  function b(p) { return B(p[0], p[1]); }
  var WAYS = [
    {
      how: ['独立完成', 'Done alone'],
      means: ['孩子自己读题、自己选方法、自己做完。这次的“对”，说明这一类题现在能独立完成。', 'The child read the question, chose the method and finished it unaided. This “correct” shows that questions of this kind can now be done alone.'],
      next: ['降低这一类题的练习频率，把时间让给别的内容。隔一段时间，用一道新题确认还能独立做对。', 'Practise this kind of question less often and give the time to something else. After a gap, use a new question to confirm it can still be done alone.'],
      rec: 0,
      check: ['隔一段时间，新题复测', 'New question after a gap']
    },
    {
      how: ['得到提示后完成', 'Done after a hint'],
      means: ['孩子卡住过，一句提示之后做完了。离开提示还能不能做，这次看不出来。', 'The child got stuck, then finished after one hint. Whether it can be done without the hint, this attempt doesn’t show.'],
      next: ['先别记成“会了”。记下起作用的是哪一句提示；换一道同类的题，去掉提示再做。', 'Don’t log it as “knows it” yet. Note which hint did the work, then try a similar question without it.'],
      rec: 1,
      check: ['同类题，不给提示', 'Similar question, no hint']
    },
    {
      how: ['全班跟着老师完成', 'Done along with the whole class'],
      means: ['步骤是老师带着全班一起走的。这次的“对”，还说明不了孩子自己会不会。', 'The teacher led the whole class through the steps. This “correct” says nothing yet about whether the child can do it alone.'],
      next: ['先让孩子独立做一道同类的题，再决定需不需要讲解。', 'Have the child try a similar question alone first, then decide whether an explanation is needed.'],
      rec: 2,
      check: ['先独立做一道', 'One attempt alone first']
    }
  ];
  var MODES = [['独立完成', 'Alone'], ['提示后完成', 'After a hint'], ['成人带做', 'Adult-led']];
  CP.mountSame = function (el) {
    var cur = null;
    function render(focusSel) {
      var html = '<div class="same-q"><span class="same-tick" aria-hidden="true">✓</span><p>' +
        B('<b>同一道题，三次都答对。</b>区别在于完成方式。请选择一种查看。', '<b>The same question, answered correctly three times.</b> The difference is how it was done. Select one to view.') + '</p></div>' +
        '<div class="same-opts" role="radiogroup" aria-label="' + CP.pick('这道题是怎么做对的', 'How the question was answered correctly') + '">' +
        WAYS.map(function (w, i) {
          return '<button type="button" role="radio" aria-checked="' + (cur === i) + '" data-way="' + i + '"><span class="same-mark" aria-hidden="true">✓</span><span>' + b(w.how) + '</span></button>';
        }).join('') + '</div>';
      if (cur === null) {
        html += '<p class="same-empty">' + B('在作业本上，三次的结果相同：都是一个勾。', 'In the exercise book all three look the same: a tick.') + '</p>';
      } else {
        var w = WAYS[cur];
        html += '<div class="same-out" aria-live="polite">' +
          '<div class="same-col"><h4>' + B('这次答对说明的情况', 'What this “correct” shows') + '</h4><p>' + b(w.means) + '</p></div>' +
          '<div class="same-col is-next"><h4>' + B('下一次的练习', 'Next practice') + '</h4><p>' + b(w.next) + '</p></div>' +
          '<div class="same-col is-rec"><h4>' + B('记录内容', 'What is recorded') + '</h4>' +
            '<p class="same-chips">' + MODES.map(function (m, i) { return '<span class="chip' + (i === w.rec ? ' is-on' : '') + '">' + b(m) + '</span>'; }).join('') + '</p>' +
            '<p class="same-check"><small>' + B('下一次检查', 'Next check') + '</small>' + b(w.check) + '</p></div>' +
        '</div>';
      }
      el.innerHTML = html;
      if (focusSel) { var f = CP.qs(focusSel, el); if (f) f.focus({ preventScroll: true }); }
    }
    el.addEventListener('click', function (e) {
      var t = e.target.closest('[data-way]'); if (!t) return;
      cur = +t.getAttribute('data-way'); render('[data-way="' + cur + '"]');
    });
    el.addEventListener('keydown', function (e) {
      var d = (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? 1 : (e.key === 'ArrowLeft' || e.key === 'ArrowUp') ? -1 : 0;
      if (!d || !e.target.closest('[data-way]')) return;
      e.preventDefault();
      cur = ((cur === null ? (d > 0 ? -1 : 0) : cur) + d + WAYS.length) % WAYS.length;
      render('[data-way="' + cur + '"]');
    });
    document.addEventListener('cp:lang', function () { render(); });
    render();
  };
  CP.ready(function () { CP.qsa('[data-same]').forEach(CP.mountSame); });
})();
