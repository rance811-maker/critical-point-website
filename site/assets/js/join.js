(function () {
  'use strict';
  var CP = window.CP;
  function mount(root) {
    var els = {
      subject: CP.qs('[data-subject]', root), body: CP.qs('[data-body]', root),
      mailto: CP.qs('[data-mailto]', root), copy: CP.qs('[data-copy]', root), after: CP.qs('[data-after]', root)
    };
    var seats = CP.qsa('.seat');
    var draft = { subject: '', body: '' };
    function picked(name) { return CP.qsa('input[name="' + name + '"]:checked', root); }
    function nameOf(input) { return CP.qs(CP.pick('.zh', '.en'), input.parentNode).textContent; }
    function names(name) { return picked(name).map(nameOf); }
    function build() {
      var en = CP.lang() === 'en', sep = en ? ': ' : '：';
      var track = names('track')[0] || '', field = names('field')[0] || '';
      var tail = [track, field].filter(Boolean).join(' · ');
      var ask = en
        ? ['Work history (company, level, years)', 'A representative project and what I led', 'Degree and field', 'Where I can teach (Hangzhou, Singapore or online) and in which language', 'Time I can commit', 'How to reach me']
        : ['工作经历（公司、级别、年限）', '代表项目与我负责的部分', '学校与专业', '授课地点（杭州、新加坡或线上）与授课语言', '可投入的时间', '联系方式'];
      return {
        subject: (en ? 'Instructor / advisor application' : '讲师与顾问申请') + (tail ? (en ? ' | ' : '｜') + tail : ''),
        body: [
          en ? 'Hello,' : '你好，', '',
          en ? 'I would like to join Critical Point.' : '我想申请加入临界创新。', '',
          (en ? 'Role' : '意向岗位') + sep + names('role').join(en ? ', ' : '、'),
          (en ? 'Track' : '方向') + sep + track,
          (en ? 'Experience' : '业务经验') + sep + field, '',
          en ? 'My background (CV attached):' : '我的履历（简历见附件）：'
        ].concat(ask.map(function (q, i) { return (i + 1) + '. ' + q + sep; })).join('\n')
      };
    }
    function render() {
      draft = build();
      els.subject.textContent = draft.subject;
      els.body.textContent = draft.body;
      els.mailto.setAttribute('href', 'mailto:' + CP.MAIL + '?subject=' + encodeURIComponent(draft.subject) +
        '&body=' + encodeURIComponent(draft.body.replace(/\n/g, '\r\n')));   // 邮件地址规范要求换行写成 CRLF
      els.after.hidden = true;
      var t = picked('track')[0], f = picked('field')[0];
      seats.forEach(function (s) {
        var on = !!t && !!f && s.getAttribute('data-track') === t.value && s.getAttribute('data-field') === f.value;
        s.classList.toggle('is-picked', on);
        if (on) s.setAttribute('aria-current', 'true'); else s.removeAttribute('aria-current');
      });
    }
    function say(zh, en) { els.after.innerHTML = CP.B(zh, en); els.after.hidden = false; }
    root.addEventListener('change', render);
    document.addEventListener('cp:lang', render);
    seats.forEach(function (s) {
      s.addEventListener('click', function () {          // 链接本身会带到“申请方式”，这里只负责选好
        ['track', 'field'].forEach(function (name) {
          CP.qs('input[name="' + name + '"][value="' + s.getAttribute('data-' + name) + '"]', root).checked = true;
        });
        render();
      });
    });
    els.mailto.addEventListener('click', function () {   // 网页无法得知邮件程序是否真的打开了，所以只说“已尝试”
      say('已尝试打开你设备上的邮件程序。邮件尚未发送：补充履历、附上简历后，由你发出。如果没有反应，请用“复制全文”。',
          'Tried to open the mail app on your device. Nothing has been sent: add your background and CV, then send it yourself. If nothing opened, use “Copy the whole draft”.');
    });
    els.copy.addEventListener('click', function () {
      var en = CP.lang() === 'en';
      CP.copyText((en ? 'To: ' : '收件人：') + CP.MAIL + '\n' + (en ? 'Subject: ' : '主题：') + draft.subject + '\n\n' + draft.body,
        function () { say('已复制到剪贴板。邮件尚未发送：请粘贴到你的邮箱里，补充履历后发出。', 'Copied to your clipboard. Nothing has been sent: paste it into your mailbox, add your background and send it yourself.'); },
        function () { say('没能自动复制。请手动选中上面的内容复制。', 'Automatic copying didn’t work. Please select the text above and copy it by hand.'); });
    });
    render();
  }
  CP.ready(function () { CP.qsa('[data-apply]').forEach(mount); });
})();
