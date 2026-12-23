(function () {
  'use strict';
  var CP = window.CP, B = CP.B, T = CP.T;
  function b(p) { return B(p[0], p[1]); }
  var NS = 'http://www.w3.org/2000/svg';
  function makerHTML(items, open) {
    if (window.matchMedia && window.matchMedia('(max-width: 759px)').matches) open = false;  // 手机上先看动画，步骤按需展开
    return '<details class="maker"' + (open ? ' open' : '') + '><summary><span>' + B('这段动画的制作步骤', 'How this animation was made') + '</span><small>' + B('家长实操课的五步', 'The five steps from the Parent Workshop') + '</small></summary><ol>' +
      items.map(function (it, i) { return '<li><b>' + b(it[0]) + '</b><span>' + b(it[1]) + '</span></li>'; }).join('') +
      '</ol><p class="maker-fine">' + B('官网只公开成品。所用工具与配置方法，在实操课和定制沟通中说明。', 'The site shows finished pieces only. Which tools and how they are configured is covered in the workshop and in custom-build conversations.') + '</p></details>';
  }
  var HOT0 = 60, COLD0 = 6, ROOM = 24, TAU = 4, T_END = 12;
  var Q1 = { q: ['热饮和桌面接触的地方，热量往哪边走？', 'Where the hot drink touches the table, which way does heat flow?'],
    opts: [['热饮 → 桌面', 'Drink → table'], ['桌面 → 热饮', 'Table → drink'], ['不流动', 'No flow']], ok: 0 };
  var Q2 = { q: ['冷牛奶慢慢变暖。多出来的能量从哪里来？', 'The cold milk slowly warms up. Where does the extra energy come from?'],
    opts: [['牛奶自己产生的', 'The milk produces it'], ['从更暖的桌面传进来', 'It flows in from the warmer table'], ['从热饮隔空传过来', 'It jumps across from the hot drink']], ok: 1 };
  function seeded(n) { var x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); }
  CP.mountHeat = function (el) {
    var state = { a1: null, a2: null, phase: 1, playing: false, t: 0, done: false, sel: ['', '', '', ''], checked: false, right: false };
    var uid = 'h' + Math.random().toString(36).slice(2, 7);
    var makerOpen = el.getAttribute('data-maker') === 'open';
    var groups = [
      { id: 'hot', n: 14, x0: 168, x1: 262, y0: 204, y1: 286, color: '#fff' },
      { id: 'cold', n: 14, x0: 478, x1: 544, y0: 206, y1: 290, color: '#fff' },
      { id: 'table', n: 26, x0: 60, x1: 660, y0: 314, y1: 352, color: '#fff' }
    ];
    var parts = [];
    groups.forEach(function (g, gi) {
      for (var i = 0; i < g.n; i++) {
        parts.push({ g: g.id, bx: g.x0 + seeded(gi * 100 + i * 3 + 1) * (g.x1 - g.x0), by: g.y0 + seeded(gi * 100 + i * 3 + 2) * (g.y1 - g.y0),
          ph: seeded(gi * 100 + i * 3 + 3) * 6.283, ph2: seeded(gi * 77 + i * 5 + 4) * 6.283, el: null });
      }
    });
    var stageSVG =
      '<svg viewBox="24 86 672 322" xmlns="' + NS + '" role="img" aria-labelledby="' + uid + 't">' +
      '<title id="' + uid + 't">' + CP.pick('热饮、冷牛奶放在桌面上的接触传热示意', 'Contact heat transfer between a hot drink, cold milk and a table') + '</title>' +
      '<defs><marker id="' + uid + 'm" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3" markerHeight="3" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#EC5B28"/></marker></defs>' +
      '<rect x="40" y="300" width="640" height="66" rx="12" fill="#E6D9BF"/><rect x="40" y="300" width="640" height="6" rx="3" fill="#CDBB98"/>' +
      '<g class="ht-parts" data-g="table"></g>' +
      '<text x="360" y="394" text-anchor="middle" class="ht-lab">' + T('桌面', 'Table') + ' <tspan class="ht-num" fill="#7A6A4A">24°C</tspan></text>' +
      '<path d="M150 190 h130 v82 a28 28 0 0 1 -28 28 h-74 a28 28 0 0 1 -28 -28 z" fill="#fff" stroke="#0B2038" stroke-width="4" stroke-linejoin="round"/>' +
      '<path data-liquid="hot" d="M157 204 h116 v67 a22 22 0 0 1 -22 22 h-72 a22 22 0 0 1 -22 -22 z" fill="#EC5B28"/>' +
      '<path d="M150 208 h-13 a25 25 0 0 0 0 50 h13" fill="none" stroke="#0B2038" stroke-width="4"/>' +
      '<g class="ht-parts" data-g="hot"></g>' +
      '<text x="215" y="138" text-anchor="middle" class="ht-lab">' + T('热饮', 'Hot drink') + '</text>' +
      '<text x="215" y="172" text-anchor="middle" class="ht-temp" data-temp="hot" fill="#C2410C">60°C</text>' +
      '<path d="M452 160 h116 l-12 140 h-92 z" fill="#fff" stroke="#0B2038" stroke-width="4" stroke-linejoin="round"/>' +
      '<path data-liquid="cold" d="M459 196 h102 l-9 99 h-84 z" fill="#9CC7EC"/>' +
      '<g class="ht-parts" data-g="cold"></g>' +
      '<text x="510" y="108" text-anchor="middle" class="ht-lab">' + T('冷牛奶', 'Cold milk') + '</text>' +
      '<text x="510" y="142" text-anchor="middle" class="ht-temp" data-temp="cold" fill="#0E67BD">6°C</text>' +
      '<g class="ht-arrows" data-arrows>' +
        '<path data-arrow="hot" d="M215 262 V338" fill="none" stroke="#EC5B28" stroke-width="12" stroke-linecap="round" marker-end="url(#' + uid + 'm)"/>' +
        '<path data-arrow="cold" d="M510 344 V268" fill="none" stroke="#EC5B28" stroke-width="7" stroke-linecap="round" marker-end="url(#' + uid + 'm)"/>' +
        '<text x="244" y="330" class="ht-flowlab">' + T('热量', 'heat') + '</text><text x="536" y="330" class="ht-flowlab">' + T('热量', 'heat') + '</text>' +
      '</g>' +
      '</svg>';
    el.innerHTML =
      '<div class="sci-main">' +
        '<figure class="sci-stage">' + stageSVG +
          '<figcaption>' + B('只画杯底与桌面的接触传热，不画空气和杯壁；桌面足够大，温度近似保持 24°C。小圆点表示粒子，抖得越快表示动能越大。', 'Only contact transfer between the vessel bases and the table is drawn, not air or the vessel walls; the table is large enough to stay near 24°C. The dots stand for particles: the faster they jiggle, the greater their kinetic energy.') + '</figcaption>' +
        '</figure>' +
        '<div class="sci-side"></div>' +
      '</div>' + makerHTML([
        [['选难点', 'Choose the difficulty'], ['孩子说得出“粒子”“动能”，解释牛奶变暖时却说热能“产生”了。', 'The child can say “particles” and “kinetic energy”, but explains the milk warming by saying heat was “produced”.']],
        [['定起止画面与不变的量', 'Fix the first frame, the last frame and what stays constant'], ['起：60°C、6°C、24°C。止：两杯都接近 24°C。不变：能量只是从一处转移到另一处，不会凭空出现。', 'Start: 60°C, 6°C, 24°C. End: both near 24°C. Constant: energy only moves from one place to another; it never appears from nowhere.']],
        [['借 AI 做出过程', 'Use AI to build the process'], ['把起止画面和规则讲清楚，让 AI 生成中间的变化。', 'Describe the two frames and the rule clearly, and have AI generate the change in between.']],
        [['核对方向、比例和数量', 'Check direction, proportion and quantity'], ['箭头是否总从高温指向低温；温差越大箭头越粗；两个温度是否都朝 24°C 走。', 'Do the arrows always point from hotter to colder? Is the arrow thicker when the difference is larger? Do both temperatures move towards 24°C?']],
        [['在关键位置停下，请孩子预测', 'Pause at the key moment and ask for a prediction'], ['箭头出现之前先问：热量往哪边走？牛奶多出来的能量从哪里来？', 'Before the arrows appear, ask: which way does heat flow? Where does the milk’s extra energy come from?']]
      ], makerOpen);
    var svg = CP.qs('svg', el), side = CP.qs('.sci-side', el);
    var tempHot = CP.qs('[data-temp="hot"]', svg), tempCold = CP.qs('[data-temp="cold"]', svg);
    var liqHot = CP.qs('[data-liquid="hot"]', svg), liqCold = CP.qs('[data-liquid="cold"]', svg);
    var arrows = CP.qs('[data-arrows]', svg), arHot = CP.qs('[data-arrow="hot"]', svg), arCold = CP.qs('[data-arrow="cold"]', svg);
    parts.forEach(function (p) {
      var c = document.createElementNS(NS, 'circle');
      c.setAttribute('r', p.g === 'table' ? 3 : 3.4);
      c.setAttribute('cx', p.bx); c.setAttribute('cy', p.by);
      c.setAttribute('fill', p.g === 'table' ? '#A8936A' : '#fff');
      c.setAttribute('fill-opacity', p.g === 'table' ? .7 : .85);
      CP.qs('[data-g="' + p.g + '"]', svg).appendChild(c);
      p.el = c;
    });
    function temps() {
      var k = Math.exp(-state.t / TAU);
      return { hot: ROOM + (HOT0 - ROOM) * k, cold: ROOM - (ROOM - COLD0) * k };
    }
    function mix(c1, c2, f) {
      var o = []; for (var i = 0; i < 3; i++) o.push(Math.round(c1[i] + (c2[i] - c1[i]) * f));
      return 'rgb(' + o.join(',') + ')';
    }
    function draw() {
      var t = temps();
      tempHot.textContent = Math.round(t.hot) + '°C';
      tempCold.textContent = Math.round(t.cold) + '°C';
      liqHot.setAttribute('fill', mix([236, 91, 40], [215, 160, 120], 1 - (t.hot - ROOM) / (HOT0 - ROOM)));
      liqCold.setAttribute('fill', mix([156, 199, 236], [226, 222, 205], 1 - (ROOM - t.cold) / (ROOM - COLD0)));
      var show = state.phase >= 2;
      arrows.style.opacity = show ? 1 : 0;
      arHot.setAttribute('stroke-width', (1.5 + (t.hot - ROOM) / 36 * 11).toFixed(2));
      arCold.setAttribute('stroke-width', (1.5 + (ROOM - t.cold) / 36 * 11).toFixed(2));
    }
    function optsHTML(q, key, val, locked) {
      return '<p class="sci-q">' + b(q.q) + '</p><div class="sci-opts" role="radiogroup">' + q.opts.map(function (o, i) {
        var cls = 'sci-opt' + (locked && i === q.ok ? ' is-right' : '') + (locked && val === i && i !== q.ok ? ' is-wrong' : '');
        return '<button type="button" role="radio" class="' + cls + '" aria-checked="' + (val === i) + '" data-' + key + '="' + i + '"' + (locked ? ' disabled' : '') + '>' + b(o) + '</button>';
      }).join('') + '</div>';
    }
    function selHTML(i, options) {
      return '<select data-sel="' + i + '" aria-label="' + CP.pick('选择一个词', 'Choose a word') + '"><option value="">…</option>' + options.map(function (o) {
        return '<option value="' + o + '"' + (state.sel[i] === o ? ' selected' : '') + '>' + o + '</option>';
      }).join('') + '</select>';
    }
    function renderSide(focusSel) {
      var locked = state.phase >= 2, html = '';
      html += '<section class="sci-step' + (state.phase === 1 ? ' is-on' : ' is-done') + '"><h4><span class="mono">1</span>' + B('先预测', 'Predict first') + '</h4>' +
        optsHTML(Q1, 'a1', state.a1, locked) + optsHTML(Q2, 'a2', state.a2, locked) +
        (state.phase === 1 ? '<p class="sci-actions"><button type="button" class="btn btn-blue btn-sm" data-act="play"' + (state.a1 === null || state.a2 === null ? ' disabled' : '') + '>' + B('播放，看看对不对', 'Play and check') + '</button>' +
          (state.a1 === null || state.a2 === null ? '<span class="small muted">' + B('两题都选了再播放', 'Answer both, then play') + '</span>' : '') + '</p>' : '') + '</section>';
      html += '<section class="sci-step' + (state.phase === 2 ? ' is-on' : state.phase > 2 ? ' is-done' : '') + '"><h4><span class="mono">2</span>' + B('播放，对照预测', 'Play, and compare with the prediction') + '</h4>';
      if (state.phase >= 2) {
        var ok1 = state.a1 === Q1.ok, ok2 = state.a2 === Q2.ok;
        html += '<p class="sci-actions"><button type="button" class="btn btn-line btn-sm" data-act="toggle"' + (state.done ? ' disabled' : '') + '>' + (state.playing ? B('暂停', 'Pause') : B('继续', 'Resume')) + '</button>' +
          '<button type="button" class="btn btn-line btn-sm" data-act="replay">' + B('重播', 'Replay') + '</button></p>' +
          '<p class="sci-fb">' + (ok1 && ok2 ? B('<b>两题都预测对了。</b>', '<b>Both predictions were right.</b>') : B('<b>和你的预测对照一下：</b>', '<b>Compare with your prediction:</b>')) +
          B('热量总是从温度高的一方传向温度低的一方。热饮（60°C）把能量传给桌面（24°C）；桌面再把能量传给牛奶（6°C）。牛奶没有“产生”热能，它多出来的能量是桌面给的。', 'Heat always flows from the hotter side to the colder side. The drink (60°C) passes energy to the table (24°C); the table passes energy to the milk (6°C). The milk does not “produce” heat: its extra energy comes from the table.') + '</p>' +
          (state.done && state.phase === 2 ? '<p class="sci-actions"><button type="button" class="btn btn-blue btn-sm" data-act="transfer">' + B('换个情境，自己解释', 'New situation: explain it yourself') + '</button></p>' : '');
      } else html += '<p class="small muted">' + B('箭头在预测之后才出现。', 'The arrows appear only after the prediction.') + '</p>';
      html += '</section>';
      html += '<section class="sci-step' + (state.phase === 3 ? ' is-on' : '') + '"><h4><span class="mono">3</span>' + B('换成勺子和热汤，自己解释', 'Now a spoon in hot soup: explain it yourself') + '</h4>';
      if (state.phase === 3) {
        html += '<div class="spoon"><svg viewBox="0 0 260 120" aria-hidden="true"><path d="M30 50 h150 a0 0 0 0 1 0 0 q-4 54 -75 54 q-71 0 -75 -54 z" fill="#fff" stroke="#0B2038" stroke-width="3.5"/><path d="M38 56 h134 q-6 40 -67 40 q-61 0 -67 -40 z" fill="#EC5B28" fill-opacity=".85"/>' +
          '<path d="M118 78 L236 18" stroke="#8A97AB" stroke-width="9" stroke-linecap="round"/><ellipse cx="112" cy="82" rx="17" ry="9" transform="rotate(-27 112 82)" fill="#8A97AB"/>' +
          '<path class="spoon-flow' + (state.right ? ' is-on' : '') + '" d="M136 80 L222 36" stroke="#EC5B28" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 9" fill="none"/></svg></div>' +
          '<p class="sci-q">' + B('过了一会儿，勺柄变烫了。用学校要求的英文句式解释：', 'After a while the spoon handle is hot. Explain it in the English sentence pattern the school asks for:') + '</p>' +
          '<p class="sci-sentence" lang="en">Heat is transferred from the ' + selHTML(0, ['soup', 'spoon']) + ' to the ' + selHTML(1, ['soup', 'spoon']) + ' because the ' + selHTML(2, ['soup', 'spoon']) + ' is at a ' + selHTML(3, ['higher', 'lower']) + ' temperature.</p>' +
          '<p class="sci-actions"><button type="button" class="btn btn-blue btn-sm" data-act="check">' + B('检查这句话', 'Check the sentence') + '</button></p>';
        if (state.checked) {
          html += state.right
            ? '<p class="sci-fb is-ok"><b>' + B('成立。', 'That holds.') + '</b>' + B('方向、原因都说对了。同一条规则，从桌面换到了勺子上。', 'Direction and reason are both right. The same rule, moved from the table to the spoon.') + '</p>'
            : '<p class="sci-fb is-no"><b>' + B('再想一步。', 'One more step.') + '</b>' + B('谁的温度更高？热量从温度高的一方传向温度低的一方。', 'Which one is hotter? Heat flows from the hotter side to the colder side.') + '</p>';
        }
      } else html += '<p class="small muted">' + B('看完播放之后解锁。', 'Unlocks after the animation.') + '</p>';
      html += '</section>';
      side.innerHTML = html;
      if (focusSel) { var f = CP.qs(focusSel, side); if (f) f.focus({ preventScroll: true }); }
    }
    var last = 0, raf = 0, phaseAcc = 0;
    function frame(now) {
      raf = requestAnimationFrame(frame);
      var dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
      if (state.playing) {
        state.t = Math.min(T_END, state.t + dt);
        if (state.t >= T_END) { state.playing = false; state.done = true; renderSide(); }
      }
      phaseAcc += dt;
      var t = temps();
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i], temp = p.g === 'hot' ? t.hot : p.g === 'cold' ? t.cold : ROOM;
        var amp = 1 + temp / 60 * 5.2, w = 2.5 + temp / 60 * 9;
        p.ph += w * dt; p.ph2 += w * 1.31 * dt;
        p.el.setAttribute('cx', (p.bx + Math.sin(p.ph) * amp).toFixed(1));
        p.el.setAttribute('cy', (p.by + Math.cos(p.ph2) * amp).toFixed(1));
      }
      draw();
    }
    var still = CP.reducedMotion();
    function startLoop() { if (!raf && !still) { last = performance.now(); raf = requestAnimationFrame(frame); } }
    function stopLoop() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { es[0].isIntersecting ? startLoop() : stopLoop(); }, { threshold: .05 }).observe(el);
    } else startLoop();
    function play() {
      state.phase = Math.max(state.phase, 2); state.t = 0; state.done = false; state.playing = true;
      if (still) { state.t = T_END; state.playing = false; state.done = true; }
      draw(); renderSide('[data-act="toggle"]');
    }
    side.addEventListener('click', function (e) {
      var t = e.target.closest('button'); if (!t) return;
      if (t.hasAttribute('data-a1')) { state.a1 = +t.getAttribute('data-a1'); return renderSide('[data-a1="' + state.a1 + '"]'); }
      if (t.hasAttribute('data-a2')) { state.a2 = +t.getAttribute('data-a2'); return renderSide('[data-a2="' + state.a2 + '"]'); }
      var act = t.getAttribute('data-act');
      if (act === 'play' || act === 'replay') return play();
      if (act === 'toggle') { state.playing = !state.playing; return renderSide('[data-act="toggle"]'); }
      if (act === 'transfer') { state.phase = 3; return renderSide('[data-sel="0"]'); }
      if (act === 'check') {
        var s = state.sel;
        state.checked = true;
        state.right = s[0] === 'soup' && s[1] === 'spoon' && ((s[2] === 'soup' && s[3] === 'higher') || (s[2] === 'spoon' && s[3] === 'lower'));
        return renderSide('[data-act="check"]');
      }
    });
    side.addEventListener('change', function (e) {
      var t = e.target.closest('select'); if (!t) return;
      state.sel[+t.getAttribute('data-sel')] = t.value; state.checked = false; state.right = false;
    });
    document.addEventListener('cp:lang', function () { CP.qs('title', svg).textContent = CP.pick('热饮、冷牛奶放在桌面上的接触传热示意', 'Contact heat transfer between a hot drink, cold milk and a table'); renderSide(); });
    draw(); renderSide();
  };
  var CM = 40, OX = 40, OY = 240;            // 1 cm = 40 px；原点在左下
  function px(x) { return OX + x * CM; }
  function py(y) { return OY - y * CM; }
  var P_CUT = .22, P_MOVE_END = .86;
  var GQ = { q: ['把切下的三角形平移到右边。拼成的长方形，长和宽各是多少？', 'Slide the cut-off triangle to the right. What are the length and width of the rectangle it makes?'],
    opts: [['8 cm × 4 cm', '8 cm × 4 cm'], ['8 cm × 5 cm', '8 cm × 5 cm'], ['11 cm × 4 cm', '11 cm × 4 cm']], ok: 0,
    fb: [
      ['对。长是原来的底 8 cm，宽是原来的高 4 cm。', 'Yes. The length is the original base, 8 cm; the width is the original height, 4 cm.'],
      ['5 cm 是斜边。继续播放看一看：长方形的宽是 4 cm 的高，斜边没有参与。', '5 cm is the slanted side. Play on and look: the rectangle’s width is the 4 cm height; the slanted side plays no part.'],
      ['11 cm 是原图从最左到最右的跨度。三角形移走后，左边空出了 3 cm。', '11 cm is the span of the original shape from far left to far right. Once the triangle moves, 3 cm on the left is left empty.']
    ] };
  CP.mountGeo = function (el) {
    var state = { p: 0, playing: false, pred: null, asked: false, sel: ['', '', '', ''], checked: false, right: false };
    var uid = 'g' + Math.random().toString(36).slice(2, 7);
    var makerOpen = el.getAttribute('data-maker') === 'open';
    var grid = '';
    for (var x = 0; x <= 12; x++) grid += '<path d="M' + px(x) + ' ' + py(0) + ' V' + py(5) + '"/>';
    for (var y = 0; y <= 5; y++) grid += '<path d="M' + px(0) + ' ' + py(y) + ' H' + px(12) + '"/>';
    var svgHTML =
      '<svg viewBox="0 0 560 300" xmlns="' + NS + '" role="img" aria-labelledby="' + uid + 't">' +
      '<title id="' + uid + 't">' + CP.pick('平行四边形沿高切开后平移拼成长方形', 'A parallelogram cut along its height and rearranged into a rectangle') + '</title>' +
      '<g class="geo-grid">' + grid + '</g>' +
      '<path class="geo-ghost" d="M' + px(0) + ' ' + py(0) + ' L' + px(8) + ' ' + py(0) + ' L' + px(11) + ' ' + py(4) + ' L' + px(3) + ' ' + py(4) + ' Z"/>' +
      '<path class="geo-trap" d="M' + px(3) + ' ' + py(0) + ' L' + px(8) + ' ' + py(0) + ' L' + px(11) + ' ' + py(4) + ' L' + px(3) + ' ' + py(4) + ' Z"/>' +
      '<g data-tri><path class="geo-tri" d="M' + px(0) + ' ' + py(0) + ' L' + px(3) + ' ' + py(0) + ' L' + px(3) + ' ' + py(4) + ' Z"/></g>' +
      '<path class="geo-rect" data-rect d="M' + px(3) + ' ' + py(0) + ' H' + px(11) + ' V' + py(4) + ' H' + px(3) + ' Z"/>' +
      '<path class="geo-cut" data-cut d="M' + px(3) + ' ' + py(4) + ' V' + py(0) + '" pathLength="100"/>' +
      '<path class="geo-right" data-right d="M' + px(3) + ' ' + (py(0) - 12) + ' h12 v12"/>' +
      '<g class="geo-lab" data-lab-slant><text x="' + (px(1.5) - 16) + '" y="' + (py(2) - 4) + '" text-anchor="end">5 cm</text></g>' +
      '<g class="geo-lab is-key" data-lab-h><text x="' + (px(3) + 10) + '" y="' + (py(2) + 5) + '">' + T('高 4 cm', 'height 4 cm') + '</text></g>' +
      '<g class="geo-lab is-key" data-lab-base><path d="M' + px(0) + ' ' + (py(0) + 16) + ' H' + px(8) + '" class="geo-dim"/><text x="' + px(4) + '" y="' + (py(0) + 36) + '" text-anchor="middle">' + T('底 8 cm', 'base 8 cm') + '</text></g>' +
      '<g class="geo-lab is-key" data-lab-len><path d="M' + px(3) + ' ' + (py(0) + 16) + ' H' + px(11) + '" class="geo-dim"/><text x="' + px(7) + '" y="' + (py(0) + 36) + '" text-anchor="middle">' + T('长 8 cm = 底', 'length 8 cm = base') + '</text></g>' +
      '</svg>';
    el.innerHTML =
      '<div class="sci-main">' +
        '<figure class="sci-stage geo-stage">' + svgHTML +
          '<div class="geo-bar">' +
            '<button type="button" class="btn btn-blue btn-sm" data-act="play">' + B('播放', 'Play') + '</button>' +
            '<button type="button" class="btn btn-line btn-sm" data-act="reset">' + B('还原', 'Reset') + '</button>' +
            '<input type="range" min="0" max="100" value="0" step="1" data-scrub aria-label="' + CP.pick('动画进度', 'Animation progress') + '">' +
            '<span class="geo-area"><small>' + B('面积', 'Area') + '</small><b class="mono">32 cm²</b><i>' + B('不变', 'unchanged') + '</i></span>' +
          '</div>' +
          '<figcaption>' + B('每个方格边长 1 cm。底 8 cm、高 4 cm、斜边 5 cm 的平行四边形。', 'Each square is 1 cm wide. A parallelogram with base 8 cm, height 4 cm and slanted side 5 cm.') + '</figcaption>' +
        '</figure>' +
        '<div class="sci-side"></div>' +
      '</div>' + makerHTML([
        [['选难点', 'Choose the difficulty'], ['孩子容易把斜边当成高，算成 8 × 5。', 'Children easily take the slanted side for the height and compute 8 × 5.']],
        [['定起止画面与不变的量', 'Fix the first frame, the last frame and what stays constant'], ['起：平行四边形。止：长方形。不变：面积 32 cm²，方格数一个不多、一个不少。', 'Start: the parallelogram. End: the rectangle. Constant: the area of 32 cm², not one square more or fewer.']],
        [['借 AI 做出过程', 'Use AI to build the process'], ['沿高切开，三角形只平移、不旋转不缩放。', 'Cut along the height; the triangle only slides, with no rotation and no scaling.']],
        [['核对方向、比例和数量', 'Check direction, proportion and quantity'], ['方格是否按 8 : 4 画；平移距离是否正好等于底 8 cm；三角形是否恰好补上右边的缺口。', 'Is the grid drawn at 8 : 4? Is the slide exactly the base, 8 cm? Does the triangle fill the gap on the right exactly?']],
        [['在关键位置停下，请孩子预测', 'Pause at the key moment and ask for a prediction'], ['切开之后、平移之前停下：拼成的长方形，长和宽各是多少？', 'Stop after the cut and before the slide: what will the rectangle’s length and width be?']]
      ], makerOpen);
    var svg = CP.qs('svg', el), side = CP.qs('.sci-side', el);
    var tri = CP.qs('[data-tri]', svg), cut = CP.qs('[data-cut]', svg), rect = CP.qs('[data-rect]', svg), right = CP.qs('[data-right]', svg);
    var labSlant = CP.qs('[data-lab-slant]', svg), labH = CP.qs('[data-lab-h]', svg), labBase = CP.qs('[data-lab-base]', svg), labLen = CP.qs('[data-lab-len]', svg);
    var scrub = CP.qs('[data-scrub]', el), playBtn = CP.qs('[data-act="play"]', el), ghost = CP.qs('.geo-ghost', svg);
    function ease(u) { u = Math.max(0, Math.min(1, u)); return u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; }
    function clamp01(u) { return Math.max(0, Math.min(1, u)); }
    function draw() {
      var p = state.p;
      var cutK = clamp01(p / P_CUT), moveK = ease((p - P_CUT) / (P_MOVE_END - P_CUT)), endK = clamp01((p - P_MOVE_END) / (1 - P_MOVE_END));
      cut.style.strokeDashoffset = String(100 - cutK * 100);
      cut.style.opacity = cutK > 0 ? String(1 - endK * .6) : '0';
      right.style.opacity = String(cutK >= 1 ? 1 : 0);
      tri.setAttribute('transform', 'translate(' + (moveK * 8 * CM).toFixed(2) + ' 0)');
      tri.classList.toggle('is-lift', cutK >= 1 && moveK < 1);
      ghost.style.opacity = String(moveK > 0 ? .9 : 0);
      rect.style.opacity = String(endK);
      labSlant.style.opacity = String(1 - clamp01(moveK * 3));
      labH.style.opacity = String(cutK);
      labBase.style.opacity = String(1 - clamp01(moveK * 2.5));
      labLen.style.opacity = String(endK);
      scrub.value = String(Math.round(p * 100));
      scrub.style.setProperty('--p', Math.round(p * 100) + '%');
      playBtn.innerHTML = state.playing ? B('暂停', 'Pause') : (p >= 1 ? B('重播', 'Replay') : (p > 0 ? B('继续', 'Resume') : B('播放', 'Play')));
    }
    function selHTML(i, options) {
      return '<select data-sel="' + i + '" aria-label="' + CP.pick('选择一个词', 'Choose') + '"><option value="">…</option>' + options.map(function (o, j) {
        return '<option value="' + j + '"' + (state.sel[i] === String(j) ? ' selected' : '') + '>' + CP.pick(o[0], o[1]) + '</option>';
      }).join('') + '</select>';
    }
    function renderSide(focusSel) {
      var html = '', stepNow = state.p >= 1 ? 3 : (state.asked ? 2 : 1);
      html += '<section class="sci-step' + (stepNow === 1 ? ' is-on' : ' is-done') + '"><h4><span class="mono">1</span>' + B('沿高切开', 'Cut along the height') + '</h4>' +
        '<p class="small">' + B('点“播放”。从顶点垂直向下切一刀，切下一个直角三角形。', 'Press Play. A cut goes straight down from the top corner and takes off a right-angled triangle.') + '</p></section>';
      html += '<section class="sci-step' + (stepNow === 2 ? ' is-on' : stepNow > 2 ? ' is-done' : '') + '"><h4><span class="mono">2</span>' + B('停一下，先预测', 'Pause: predict first') + '</h4>';
      if (state.asked) {
        html += '<p class="sci-q">' + b(GQ.q) + '</p><div class="sci-opts" role="radiogroup">' + GQ.opts.map(function (o, i) {
          var locked = state.pred !== null;
          var cls = 'sci-opt' + (locked && i === GQ.ok ? ' is-right' : '') + (locked && state.pred === i && i !== GQ.ok ? ' is-wrong' : '');
          return '<button type="button" role="radio" class="' + cls + '" aria-checked="' + (state.pred === i) + '" data-pred="' + i + '"' + (locked ? ' disabled' : '') + '>' + b(o) + '</button>';
        }).join('') + '</div>';
        if (state.pred !== null) {
          html += '<p class="sci-fb' + (state.pred === GQ.ok ? ' is-ok' : ' is-no') + '">' + b(GQ.fb[state.pred]) + '</p>';
          if (state.p < 1 && !state.playing) html += '<p class="sci-actions"><button type="button" class="btn btn-blue btn-sm" data-act="resume">' + B('继续播放', 'Play on') + '</button></p>';
        }
      } else html += '<p class="small muted">' + B('切开之后，动画会停在这里。', 'After the cut, the animation stops here.') + '</p>';
      html += '</section>';
      html += '<section class="sci-step' + (stepNow === 3 ? ' is-on' : '') + '"><h4><span class="mono">3</span>' + B('说出为什么是“底 × 高”', 'Say why it is “base × height”') + '</h4>';
      if (state.p >= 1) {
        html += '<p class="sci-sentence">' +
          B('切下的三角形只是', 'The cut-off triangle has only ') + '<span class="nowrap">' + selHTML(0, [['换了位置', 'changed position'], ['变大了', 'got bigger'], ['变小了', 'got smaller']]) + B('，', ',') + '</span> ' +
          B('所以面积', 'so the area ') + '<span class="nowrap">' + selHTML(1, [['不变', 'stays the same'], ['变了', 'changes']]) + B('。', '.') + '</span> ' +
          B('长方形的长等于原来的', 'The rectangle’s length equals the original ') + '<span class="nowrap">' + selHTML(2, [['底', 'base'], ['斜边', 'slanted side'], ['高', 'height']]) + B('，', ',') + '</span> ' +
          B('宽等于原来的', 'and its width equals the original ') + '<span class="nowrap">' + selHTML(3, [['高', 'height'], ['斜边', 'slanted side'], ['底', 'base']]) + B('。', '.') + '</span></p>' +
          '<p class="sci-actions"><button type="button" class="btn btn-blue btn-sm" data-act="check">' + B('检查这段话', 'Check the explanation') + '</button></p>';
        if (state.checked) {
          html += state.right
            ? '<p class="sci-fb is-ok"><b>' + B('成立。', 'That holds.') + '</b>' + B('所以平行四边形的面积 = 底 × 高 = 8 × 4 = 32 cm²。', 'So the area of the parallelogram = base × height = 8 × 4 = 32 cm².') + '</p>'
            : '<p class="sci-fb is-no"><b>' + B('再看一遍动画。', 'Watch the animation once more.') + '</b>' + B('三角形移动时有没有变形？长方形的两条边，分别对着原图的哪两条线？', 'Did the triangle change shape as it moved? Which two lines of the original do the rectangle’s sides match?') + '</p>';
        }
      } else html += '<p class="small muted">' + B('拼成长方形之后解锁。', 'Unlocks once the rectangle is formed.') + '</p>';
      html += '</section>';
      side.innerHTML = html;
      if (focusSel) { var f = CP.qs(focusSel, side); if (f) f.focus({ preventScroll: true }); }
    }
    var raf = 0, last = 0, DURATION = 6.5;
    function stepNowKey() { return (state.p >= 1 ? 3 : (state.asked ? 2 : 1)) + ':' + state.pred + ':' + state.playing; }
    function frame(now) {
      if (!state.playing) { raf = 0; return; }
      var dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
      var before = state.p;
      state.p = Math.min(1, state.p + dt / DURATION);
      if (before < P_CUT && state.p >= P_CUT && state.pred === null) {
        state.p = P_CUT; state.playing = false; state.asked = true; draw(); renderSide('[data-pred="0"]'); raf = 0; return;
      }
      if (state.p >= 1) { state.playing = false; draw(); renderSide(); raf = 0; return; }
      draw();
      raf = requestAnimationFrame(frame);
    }
    function play() {
      if (state.p >= 1) state.p = 0;
      if (CP.reducedMotion()) {           // 减少动态效果：分两步直接跳到关键画面
        if (state.pred === null && state.p < P_CUT) { state.p = P_CUT; state.asked = true; draw(); return renderSide('[data-pred="0"]'); }
        state.p = 1; state.asked = true; draw(); return renderSide();
      }
      state.playing = true; last = performance.now(); draw(); renderSide();
      if (!raf) raf = requestAnimationFrame(frame);
    }
    function pause() { state.playing = false; draw(); renderSide(); }
    el.addEventListener('click', function (e) {
      var t = e.target.closest('button'); if (!t || !el.contains(t)) return;
      var act = t.getAttribute('data-act');
      if (act === 'play') return state.playing ? pause() : play();
      if (act === 'resume') return play();
      if (act === 'reset') {
        state.p = 0; state.playing = false; state.pred = null; state.asked = false; state.sel = ['', '', '', '']; state.checked = false; state.right = false;
        draw(); return renderSide();
      }
      if (t.hasAttribute('data-pred')) { state.pred = +t.getAttribute('data-pred'); return renderSide('[data-act="resume"]'); }
      if (act === 'check') {
        var s = state.sel;
        state.checked = true; state.right = s[0] === '0' && s[1] === '0' && s[2] === '0' && s[3] === '0';
        return renderSide('[data-act="check"]');
      }
    });
    el.addEventListener('change', function (e) {
      var t = e.target.closest('select'); if (!t) return;
      state.sel[+t.getAttribute('data-sel')] = t.value; state.checked = false; state.right = false;
    });
    scrub.addEventListener('input', function () {
      var was = stepNowKey();
      state.playing = false; state.p = (+scrub.value) / 100;
      if (state.p >= P_CUT) state.asked = true;
      draw();
      if (stepNowKey() !== was) renderSide();
    });
    document.addEventListener('cp:lang', function () {
      CP.qs('title', svg).textContent = CP.pick('平行四边形沿高切开后平移拼成长方形', 'A parallelogram cut along its height and rearranged into a rectangle');
      scrub.setAttribute('aria-label', CP.pick('动画进度', 'Animation progress'));
      renderSide();
    });
    draw(); renderSide();
  };
  CP.ready(function () {
    CP.qsa('[data-heat]').forEach(CP.mountHeat);
    CP.qsa('[data-geo]').forEach(CP.mountGeo);
  });
})();
