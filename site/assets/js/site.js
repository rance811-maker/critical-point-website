(function () {
  'use strict';
  var root = document.documentElement;
  var CP = (window.CP = window.CP || {});
  CP.qs = function (sel, el) { return (el || document).querySelector(sel); };
  CP.qsa = function (sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); };
  CP.esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  CP.B = function (zh, en) {
    return '<span class="zh" lang="zh-CN">' + zh + '</span><span class="en" lang="en">' + en + '</span>';
  };
  CP.T = function (zh, en) {
    return '<tspan class="zh">' + zh + '</tspan><tspan class="en">' + en + '</tspan>';
  };
  CP.lang = function () { return root.getAttribute('data-lang') === 'en' ? 'en' : 'zh'; };
  CP.pick = function (zh, en) { return CP.lang() === 'en' ? en : zh; };
  CP.reducedMotion = function () {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  };
  CP.MAIL = 'rance811@gmail.com';
  CP.copyText = function (text, ok, fail) {
    function legacy() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.top = '-999px';
      document.body.appendChild(ta); ta.select();
      var done = false;
      try { done = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      if (done) ok(); else fail();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, legacy);
    else legacy();
  };
  CP.scrollTo = function (el) {
    el.scrollIntoView({ block: 'start', behavior: CP.reducedMotion() ? 'auto' : 'smooth' });
  };
  function applyAttrs(scope) {
    var lang = CP.lang();
    CP.qsa('*', scope || document).forEach(function (el) {
      if (!el.attributes) return;
      for (var i = 0; i < el.attributes.length; i++) {
        var a = el.attributes[i];
        if (a.name.indexOf('data-i18n-') === 0) {
          var parts = a.value.split('||');
          el.setAttribute(a.name.slice(10), lang === 'en' ? (parts[1] || parts[0]) : parts[0]);
        }
      }
    });
  }
  CP.applyAttrs = applyAttrs;
  function decorateLinks(scope) {
    var lang = CP.lang();
    CP.qsa('a[href]', scope || document).forEach(function (a) {
      var href = a.getAttribute('href');
      if (!href || /^(https?:|mailto:|tel:|#|javascript:)/i.test(href)) return;
      var m = href.match(/^([^?#]*)(\?[^#]*)?(#.*)?$/);
      if (!m || !/\.html$|^\/[\w-]*$/.test(m[1])) return; // team.html；正式官网写作 /team
      var params = new URLSearchParams(m[2] || '');
      if (lang === 'en') params.set('lang', 'en'); else params.delete('lang');
      var q = params.toString();
      a.setAttribute('href', m[1] + (q ? '?' + q : '') + (m[3] || ''));
    });
  }
  CP.decorateLinks = decorateLinks;
  CP.url = {
    anchor: function () { return location.hash.slice(1); },
    setAnchor: function (id) {
      try { history.replaceState(history.state, '', location.pathname + location.search + '#' + id); } catch (e) {}
    },
    setLang: function (lang) {
      try {
        var url = new URL(location.href);
        if (lang === 'en') url.searchParams.set('lang', 'en'); else url.searchParams.delete('lang');
        history.replaceState(history.state, '', url.pathname + url.search + url.hash);
      } catch (e) {}
    },
    service: function () {
      try { return new URLSearchParams(location.search).get('service') || ''; } catch (e) { return ''; }
    }
  };
  CP.setLang = function (lang, silent) {
    lang = lang === 'en' ? 'en' : 'zh';
    root.setAttribute('data-lang', lang);
    root.lang = lang === 'en' ? 'en' : 'zh-CN';
    document.title = root.getAttribute(lang === 'en' ? 'data-title-en' : 'data-title-zh') || document.title;
    var desc = CP.qs('meta[name="description"]');
    if (desc) desc.setAttribute('content', root.getAttribute(lang === 'en' ? 'data-desc-en' : 'data-desc-zh') || '');
    try { localStorage.setItem('cp-lang', lang); } catch (e) {}
    CP.qsa('[data-set-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-set-lang') === lang));
    });
    applyAttrs();
    decorateLinks();
    CP.url.setLang(lang);
    if (!silent) document.dispatchEvent(new CustomEvent('cp:lang', { detail: { lang: lang } }));
  };
  CP.setZone = function (zone) {
    root.setAttribute('data-zone', zone);
    CP.qsa('[data-zone-tab]').forEach(function (a) {
      if (a.getAttribute('data-zone-tab') === zone) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };
  function stick() { return parseFloat(getComputedStyle(root).scrollPaddingTop) || 0; }
  function targetOf(a) {
    var go = a.getAttribute('data-go');                       // 在线预览版
    if (go) return document.getElementById('at-' + go);
    var m = (a.getAttribute('href') || '').match(/#([\w-]+)$/); // 分页版
    return m && document.getElementById(m[1]);
  }
  function spy(nav) {
    var links = CP.qsa('a', nav).map(function (a) { return { a: a, el: targetOf(a) }; })
      .filter(function (x) { return x.el; });
    if (!links.length) return;
    var box = CP.qs('.toc-in', nav), current = null, queued = false;
    function update() {
      queued = false;
      if (!nav.offsetParent && getComputedStyle(nav).position !== 'fixed') return;  // 没有显示出来
      var line = stick() + 8, hit = null;
      links.forEach(function (x) {
        var r = x.el.getBoundingClientRect();
        if (r.height && r.top <= line) hit = x;
      });
      if (hit && window.innerHeight + window.scrollY >= root.scrollHeight - 4) hit = links[links.length - 1];
      if (hit === current) return;
      if (current) current.a.removeAttribute('aria-current');
      current = hit;
      if (hit) hit.a.setAttribute('aria-current', 'location');
      if (box) {
        var left = hit ? hit.a.offsetLeft - (box.clientWidth - hit.a.offsetWidth) / 2 : 0;
        box.scrollTo({ left: Math.max(0, left), behavior: CP.reducedMotion() ? 'auto' : 'smooth' });
      }
    }
    function queue() { if (!queued) { queued = true; requestAnimationFrame(update); } }
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    document.addEventListener('cp:route', queue);
    document.addEventListener('cp:lang', queue);
    update();
  }
  function fold(el) {
    var btn = document.createElement('button');
    var name = CP.qs('h3, h4, dt, strong', el);
    function name1(sel) { var n = name && (CP.qs(sel, name) || name); return n ? n.textContent.trim() : ''; }
    function set(open) {
      el.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
      var zh = (open ? '收起：' : '展开：') + name1('.zh'), en = (open ? 'Hide: ' : 'Show: ') + name1('.en');
      btn.setAttribute('data-i18n-aria-label', zh + '||' + en);
      btn.setAttribute('aria-label', CP.pick(zh, en));
    }
    btn.type = 'button';
    btn.className = 'fold-btn';
    set(el.hasAttribute('data-fold-open'));
    el.appendChild(btn);
    el.addEventListener('click', function (e) {
      if (e.target.closest('.fold-btn')) return set(!el.classList.contains('is-open'));
      if (getComputedStyle(btn).display === 'none' || e.target.closest('a, button, .fold-body')) return;
      if (String(window.getSelection && window.getSelection())) return;
      set(!el.classList.contains('is-open'));
    });
  }
  function swipe(row) {
    var cards = Array.prototype.slice.call(row.children);
    if (cards.length < 2) return;
    var bar = document.createElement('div');
    bar.className = 'swipe-bar';
    bar.innerHTML =
      '<span class="swipe-dots" aria-hidden="true">' + cards.map(function () { return '<i></i>'; }).join('') + '</span>' +
      '<span class="swipe-count mono"><b></b> / ' + cards.length + '</span>' +
      '<button type="button" data-dir="-1" data-i18n-aria-label="上一张||Previous" aria-label="' + CP.pick('上一张', 'Previous') + '">←</button>' +
      '<button type="button" data-dir="1" data-i18n-aria-label="下一张||Next" aria-label="' + CP.pick('下一张', 'Next') + '">→</button>';
    var more = row.nextElementSibling;
    row.parentNode.insertBefore(bar, row.nextSibling);
    if (more && more.classList.contains('swipe-more')) { bar.classList.add('has-more'); bar.appendChild(more); }
    var dots = CP.qsa('i', bar), num = CP.qs('b', bar), btns = CP.qsa('button', bar), at = -1;
    function offset(i) { return cards[i].offsetLeft - cards[0].offsetLeft; }
    function room() { return row.scrollWidth - row.clientWidth; }
    function update() {
      var x = row.scrollLeft, end = room(), best = 0, first = x <= 2, last = row.clientWidth > 0 && x >= end - 2;
      cards.forEach(function (c, i) { if (Math.abs(offset(i) - x) < Math.abs(offset(best) - x)) best = i; });
      if (end > 2 && last) best = cards.length - 1;
      row.classList.toggle('at-start', first);
      row.classList.toggle('at-end', last);
      btns[0].disabled = first;
      btns[1].disabled = last;
      if (best === at) return;
      at = best;
      dots.forEach(function (d, i) { d.className = i === at ? 'is-on' : ''; });
      num.textContent = at + 1;
    }
    function next(x, dir) {
      var spots = cards.map(function (c, i) { return Math.min(offset(i), room()); });
      var ok = spots.filter(function (s) { return dir > 0 ? s > x + 4 : s < x - 4; });
      return ok.length ? ok[dir > 0 ? 0 : ok.length - 1] : (dir > 0 ? room() : 0);
    }
    function go(x) { row.scrollTo({ left: x, behavior: CP.reducedMotion() ? 'auto' : 'smooth' }); }
    row.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    if (window.ResizeObserver) new ResizeObserver(update).observe(row);
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (b) go(next(row.scrollLeft, Number(b.getAttribute('data-dir'))));
    });
    var drag = null, calm = 0;
    row.addEventListener('dragstart', function (e) { e.preventDefault(); });
    row.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button || room() <= 2 || e.target.closest('a, button, input, select, textarea')) return;
      clearTimeout(calm);
      drag = { x: e.clientX, left: row.scrollLeft, id: e.pointerId, on: false };
    });
    row.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dx = e.clientX - drag.x;
      if (!drag.on) {
        if (Math.abs(dx) < 5) return;
        drag.on = true;
        row.classList.add('is-drag');
        row.setPointerCapture(drag.id);
      }
      row.scrollLeft = drag.left - dx;
    });
    function drop(e) {
      if (!drag || e.pointerId !== drag.id) return;
      var was = drag, dir = e.clientX < was.x ? 1 : -1;
      drag = null;
      if (!was.on) return;
      go(next(row.scrollLeft - dir * 8, dir));
      calm = setTimeout(function () { row.classList.remove('is-drag'); }, 500);
    }
    row.addEventListener('pointerup', drop);
    row.addEventListener('pointercancel', drop);
    update();
  }
  CP.tabs = function (el, opts) {
    opts = opts || {};
    var tabs = CP.qsa('[role="tab"]', el).filter(function (t) { return t.closest('[data-tabs]') === el; });
    var panels = CP.qsa('[data-panel]', el).filter(function (p) { return p.closest('[data-tabs]') === el; });
    var useHash = el.hasAttribute('data-tabs-hash');
    var current = null;
    function select(id, o) {
      o = o || {};
      if (!tabs.some(function (t) { return t.getAttribute('data-tab') === id; })) return false;
      current = id;
      tabs.forEach(function (t) {
        var on = t.getAttribute('data-tab') === id;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
      });
      panels.forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== id; });
      if (useHash && !o.silent) CP.url.setAnchor(id, el);
      if (opts.onChange) opts.onChange(id);
      el.dispatchEvent(new CustomEvent('cp:tab', { detail: { id: id }, bubbles: true }));
      return true;
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () {
        select(t.getAttribute('data-tab'));
        if (el.hasAttribute('data-sticky-tabs') && el.getBoundingClientRect().top < stick() - 60) reveal();
      });
      t.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        var n = tabs[(i + d + tabs.length) % tabs.length];
        n.focus(); select(n.getAttribute('data-tab'));
      });
    });
    function reveal() {
      requestAnimationFrame(function () {
        CP.scrollTo(el);
      });
    }
    var fromHash = useHash && CP.url.anchor(el);
    var initial = fromHash || el.getAttribute('data-tabs-default') || (tabs[0] && tabs[0].getAttribute('data-tab'));
    if (!select(initial, { silent: true })) select(tabs[0].getAttribute('data-tab'), { silent: true });
    else if (fromHash) reveal();
    if (useHash) {
      window.addEventListener('hashchange', function () {
        var id = CP.url.anchor(el);
        if (id && id !== current && select(id, { silent: true })) reveal();
      });
    }
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-tab-go], [data-tab-link]');
      if (!b) return;
      var id = b.getAttribute('data-tab-go') || b.getAttribute('data-tab-link');
      if (!select(id)) return;
      e.preventDefault();
      reveal();
      var t = tabs.filter(function (x) { return x.getAttribute('data-tab') === current; })[0];
      if (t) t.focus({ preventScroll: true });
    });
    return (el.cpTabs = { select: select, current: function () { return current; } });
  };
  function init() {
    CP.qsa('[data-set-lang]').forEach(function (b) {
      b.addEventListener('click', function () { CP.setLang(b.getAttribute('data-set-lang')); });
    });
    CP.setLang(CP.lang(), true);
    if (!/^(https?|file):$/.test(location.protocol) && !root.hasAttribute('data-online')) {
      var main = CP.qs('main');
      var tip = document.createElement('p');
      tip.className = 'sandbox-note';
      tip.setAttribute('role', 'note');
      tip.innerHTML = CP.B(
        '这是应用内的单页预览，页面之间的链接打不开。看完整网站：用浏览器打开这个文件，或在 build.py 所在的目录运行 <code>python3 build.py --serve</code>。',
        'This is an in-app single-page preview, so links between pages won’t open. For the full site, open this file in a browser, or run <code>python3 build.py --serve</code> in the folder that contains build.py.');
      if (main && main.parentNode) main.parentNode.insertBefore(tip, main);
    }
    var header = CP.qs('.site-header');
    var onScroll = function () { header.classList.toggle('is-stuck', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    var btn = CP.qs('.menu-btn');
    var menu = CP.qs('#mobile-menu');
    function setMenu(open) {
      var lab = open ? ['关闭菜单', 'Close menu'] : ['打开菜单', 'Open menu'];
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('data-i18n-aria-label', lab[0] + '||' + lab[1]);
      btn.setAttribute('aria-label', CP.lang() === 'en' ? lab[1] : lab[0]);
      menu.hidden = !open;
      document.body.classList.toggle('menu-open', open);
    }
    if (btn && menu) {
      btn.addEventListener('click', function () { setMenu(btn.getAttribute('aria-expanded') !== 'true'); });
      menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
      var closeIfDesktop = function () {
        if (btn.getAttribute('aria-expanded') === 'true' && getComputedStyle(btn).display === 'none') setMenu(false);
      };
      window.addEventListener('resize', closeIfDesktop);
      document.addEventListener('cp:lang', closeIfDesktop);
    }
    var items = CP.qsa('.reveal');
    if ('IntersectionObserver' in window && !CP.reducedMotion() && document.visibilityState === 'visible') {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px 10% 0px', threshold: 0 });
      items.forEach(function (el) { io.observe(el); });
    } else {
      items.forEach(function (el) { el.classList.add('is-in'); });
    }
    CP.qsa('[data-fold]').forEach(fold);
    CP.qsa('[data-swipe]').forEach(swipe);
    CP.qsa('[data-tabs][data-tabs-auto]').forEach(function (el) { CP.tabs(el); });
    ready = true;
    queue.splice(0).forEach(function (fn) { fn(); });
    CP.qsa('[data-spy]').forEach(spy);
    if (!root.hasAttribute('data-online') && !CP.qs('[data-tabs-hash]')) {
      var to = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
      if (to) to.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }
  var ready = false, started = false, queue = [];
  CP.ready = function (fn) { if (ready) fn(); else queue.push(fn); };
  function start() { if (started) return; started = true; init(); }
  if (document.readyState === 'complete') start();
  else {
    document.addEventListener('DOMContentLoaded', start);
    window.addEventListener('load', start);
  }
})();
