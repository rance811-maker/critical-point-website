(function () {
  'use strict';
  var CP = window.CP, B = CP.B;
  var TO = CP.MAIL;
  var SERVICES = {
    custom:   ['一对一定制', '1-on-1 custom build'],
    'class':  ['家长实操课', 'Parent Workshop'],
    followup: ['后续咨询与陪伴', 'Follow-up session'],
    teen:     ['少年产品实战派', 'Young Product Builders'],
    unsure:   ['还不确定，想先了解', 'Not sure yet, would like to find out more']
  };
  var MODES = {
    online:    ['线上', 'Online'],
    hangzhou:  ['杭州线下', 'In person, Hangzhou'],
    singapore: ['新加坡线下', 'In person, Singapore']
  };
  var EMPTY = ['（未填写）', '(not filled in)'];
  var LABELS = {
    grade:   ['年级', 'Year group'],
    subject: ['科目', 'Subject'],
    goal:    ['目标', 'Goal'],
    pain:    ['当前困难', 'Current difficulty']
  };
  function mount(root) {
    var $ = function (sel) { return CP.qs(sel, root); };
    var form = $('.consult-form');
    var els = {
      grade: $('#cf-grade'), subject: $('#cf-subject'), goal: $('#cf-goal'), pain: $('#cf-pain'), name: $('#cf-name'),
      make: $('[data-make]'), note: $('[data-note]'), status: $('[data-status]'),
      empty: $('[data-empty]'), mail: $('[data-mail]'), subj: $('[data-subject]'), body: $('[data-body]'),
      mailto: $('[data-mailto]'), copy: $('[data-copy]'), after: $('[data-after]'), longNote: $('[data-long]'),
      teenHint: $('[data-teen-hint]')
    };
    var st = { made: false, stale: false, langStale: false, edited: false };
    function radio(name) {
      var r = CP.qs('input[name="' + name + '"]:checked', form);
      return r ? r.value : '';
    }
    function val(el) { return (el && el.value || '').replace(/\s+$/g, '').replace(/^\s+/g, ''); }
    function en() { return CP.lang() === 'en'; }
    function t(pair) { return en() ? pair[1] : pair[0]; }
    function missing() {
      var keys = ['grade', 'subject', 'goal', 'pain'];
      if (radio('service') === 'teen') keys.splice(1, 1);
      return keys.filter(function (k) { return !val(els[k]); });
    }
    function build() {
      var service = radio('service') || 'unsure', mode = radio('mode');
      var v = { grade: val(els.grade), subject: val(els.subject), goal: val(els.goal), pain: val(els.pain), name: val(els.name) };
      var sep = en() ? ': ' : '：';
      var lines = [];
      lines.push(en() ? 'Hello,' : '你好，');
      lines.push('');
      lines.push((en() ? 'I would like to ask about' : '我想咨询') + sep + t(SERVICES[service]));
      lines.push('');
      lines.push(t(LABELS.grade) + sep + (v.grade || t(EMPTY)));
      if (service !== 'teen' || v.subject) lines.push(t(LABELS.subject) + sep + (v.subject || t(EMPTY)));
      lines.push(t(LABELS.goal) + sep + (v.goal || t(EMPTY)));
      lines.push(t(LABELS.pain) + sep + (v.pain || t(EMPTY)));
      if (mode && MODES[mode]) lines.push((en() ? 'Preferred format' : '希望的方式') + sep + t(MODES[mode]));
      lines.push('');
      lines.push(en() ? 'I look forward to your reply.' : '期待你们的回复。');
      if (v.name) lines.push(v.name);
      var tail = [v.grade, v.subject].filter(Boolean).join(en() ? ', ' : ' ');
      var subject = (en() ? 'Enquiry | ' : '咨询｜') + t(SERVICES[service]).split(/[，,]/)[0] + (tail ? (en() ? ' | ' : '｜') + tail : '');
      return { subject: subject, body: lines.join('\n') };
    }
    function href() {
      return 'mailto:' + TO + '?subject=' + encodeURIComponent(oneLine(els.subj.value)) +
        '&body=' + encodeURIComponent(els.body.value.replace(/\r?\n/g, '\r\n'));
    }
    function syncLink() {
      var h = href();
      els.mailto.setAttribute('href', h);
      if (els.longNote) els.longNote.hidden = h.length < 1900;
    }
    function setStatus() {
      els.status.className = 'cd-status' + (st.made ? ' is-made' : '');
      els.status.innerHTML = st.made ? B('草稿已生成 · 尚未发送', 'Draft ready · not sent') : B('尚未生成', 'Not generated yet');
      els.make.innerHTML = (st.made ? B('更新草稿', 'Update the draft') : B('生成邮件草稿', 'Generate the email draft')) + '<span class="arr" aria-hidden="true">→</span>';
    }
    function oneLine(s) { return String(s).replace(/\s*[\r\n]+\s*/g, ' '); }
    function fitOne(t, min, max) {
      t.style.height = '0px';
      var border = t.offsetHeight - t.clientHeight;
      t.style.height = Math.min(Math.max(t.scrollHeight + border, min), max) + 'px';
    }
    function fit() {
      if (els.mail.hidden) return;
      fitOne(els.subj, 0, 220);
      fitOne(els.body, 220, 680);
    }
    function note() {
      var m = missing(), html = '';
      if (st.made && st.langStale && !st.stale) {
        html = B('界面语言已切换，草稿还是之前的语言。点“更新草稿”可用当前语言重新整理' + (st.edited ? '；你在草稿里手动改过的文字会被覆盖' : '') + '。',
                 'The page language has changed, and the draft is still in the earlier language. Choose “Update the draft” to rebuild it in this one' + (st.edited ? '; edits you made by hand in the draft will be overwritten' : '') + '.');
      } else if (st.made && st.stale) {
        html = B('你填写的内容有改动，草稿还是之前的。点“更新草稿”重新整理' + (st.edited ? '；你在草稿里手动改过的文字会被覆盖' : '') + '。',
                 'The form has changed, and the draft still shows the earlier version. Choose “Update the draft” to rebuild it' + (st.edited ? '; edits you made by hand in the draft will be overwritten' : '') + '.');
      } else if (st.made && m.length) {
        html = B('还没填：' + m.map(function (k) { return LABELS[k][0]; }).join('、') + '。可以现在补上再更新草稿，也可以直接在草稿里写。',
                 'Not filled in yet: ' + m.map(function (k) { return LABELS[k][1].toLowerCase(); }).join(', ') + '. Add them and update the draft, or write them straight into the draft.');
      }
      els.note.innerHTML = html;
      els.note.hidden = !html;
    }
    function make() {
      var d = build();
      els.subj.value = d.subject;
      els.body.value = d.body;
      st.made = true; st.stale = false; st.langStale = false; st.edited = false;
      els.empty.hidden = true; els.mail.hidden = false;
      fit();
      els.after.innerHTML = ''; els.after.hidden = true;
      syncLink(); setStatus(); note();
      root.classList.add('has-draft');
      var r = root.querySelector('.consult-draft').getBoundingClientRect();
      if (r.top < 0 || r.top > window.innerHeight * 0.55) {
        CP.scrollTo(root.querySelector('.consult-draft'));
      }
    }
    function after(zh, enText) { els.after.innerHTML = B(zh, enText); els.after.hidden = false; }
    function copyAll() {
      var text = (en() ? 'To: ' : '收件人：') + TO + '\n' + (en() ? 'Subject: ' : '主题：') + oneLine(els.subj.value) + '\n\n' + els.body.value;
      function ok() { after('已复制到剪贴板。邮件尚未发送：请粘贴到你的邮箱里，由你发出。', 'Copied to your clipboard. Nothing has been sent: paste it into your mailbox and send it yourself.'); }
      function fail() { after('没能自动复制。请手动选中上面的正文复制。', 'Automatic copying didn’t work. Please select the text above and copy it by hand.'); }
      CP.copyText(text, ok, fail);
    }
    function syncZone() {
      if (document.documentElement.getAttribute('data-page') === 'contact') CP.setZone(radio('service') === 'teen' ? 'teen' : 'parent');
    }
    function onFormChange() {
      els.teenHint.hidden = radio('service') !== 'teen';
      syncZone();
      if (st.made) { st.stale = true; note(); }
    }
    els.make.addEventListener('click', make);
    form.addEventListener('input', onFormChange);
    form.addEventListener('change', onFormChange);
    form.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.target.tagName === 'INPUT' && e.target.type === 'text') { e.preventDefault(); make(); }
    });
    [els.subj, els.body].forEach(function (el) {
      el.addEventListener('input', function () { st.edited = true; syncLink(); if (st.stale || st.langStale) note(); });
    });
    els.subj.addEventListener('keydown', function (e) { if (e.key === 'Enter') e.preventDefault(); });
    els.subj.addEventListener('input', function () {
      var v = oneLine(els.subj.value);
      if (v !== els.subj.value) els.subj.value = v;
    });
    els.subj.addEventListener('input', fit);
    els.body.addEventListener('input', fit);
    window.addEventListener('resize', fit);
    els.copy.addEventListener('click', copyAll);
    els.mailto.addEventListener('click', function () {
      syncLink();
      after('已尝试用你设备上的邮件程序打开草稿。邮件尚未发送：是否发出，由你在那里决定。如果没有反应，请用“复制全文”。',
            'Tried to open the draft in the mail app on your device. Nothing has been sent: whether it goes out is up to you there. If nothing opened, use “Copy the whole draft”.');
    });
    document.addEventListener('cp:lang', function () {
      setStatus();
      if (st.made) { st.langStale = true; }
      note();
    });
    function preselect(s) {
      if (!s || !Object.prototype.hasOwnProperty.call(SERVICES, s)) return;
      var r = CP.qs('input[name="service"][value="' + s + '"]', form);
      if (r && !r.checked) { r.checked = true; onFormChange(); }
    }
    preselect(CP.url.service());
    function reset() {
      ['grade', 'subject', 'goal', 'pain', 'name'].forEach(function (k) { if (els[k]) els[k].value = ''; });
      CP.qsa('input[type="radio"]', form).forEach(function (r) { r.checked = r.defaultChecked; });
      els.subj.value = ''; els.body.value = '';
      els.mail.hidden = true; els.empty.hidden = false;
      els.after.innerHTML = ''; els.after.hidden = true;
      if (els.longNote) els.longNote.hidden = true;
      els.mailto.setAttribute('href', '#');
      root.classList.remove('has-draft');
      st.made = st.stale = st.langStale = st.edited = false;
      els.teenHint.hidden = radio('service') !== 'teen';
      setStatus(); note();
    }
    document.addEventListener('cp:route', function (e) {
      if (e.detail.page === 'contact') { preselect(e.detail.anchor); syncZone(); } else reset();
    });
    els.teenHint.hidden = radio('service') !== 'teen';
    syncZone();
    setStatus(); note();
  }
  CP.ready(function () { CP.qsa('[data-consult]').forEach(mount); });
})();
