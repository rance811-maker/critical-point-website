(function () {
  'use strict';
  var CP = window.CP;
  var SVG =
    '<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img">' +
      '<defs>' +
        '<radialGradient id="hs-glow" cx="50%" cy="46%" r="72%">' +
          '<stop offset="0" stop-color="#4B7BE0" stop-opacity=".42"/><stop offset="1" stop-color="#4B7BE0" stop-opacity="0"/>' +
        '</radialGradient>' +
        '<marker id="hs-head" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3.6" markerHeight="3.6" orient="auto">' +
          '<path d="M0 0 L10 5 L0 10 z" fill="#FFC08F"/></marker>' +
      '</defs>' +
      '<rect width="640" height="400" fill="url(#hs-glow)"/>' +
      '<rect x="34" y="26" width="168" height="28" rx="14" fill="#fff" opacity=".13"/>' +
      '<circle cx="52" cy="40" r="6" fill="#FF8A4C"/>' +
      '<rect x="68" y="36" width="112" height="8" rx="4" fill="#fff" opacity=".65"/>' +
      '<rect x="528" y="30" width="78" height="20" rx="10" fill="#fff" opacity=".13"/>' +
      '<rect x="52" y="300" width="536" height="52" rx="12" fill="#AFC2E8" opacity=".3"/>' +
      '<rect x="52" y="300" width="536" height="5" rx="2.5" fill="#D9E4FA"/>' +
      '<text x="320" y="337" text-anchor="middle" font-size="27" font-weight="700" fill="#E6EEFC" font-family="-apple-system,Helvetica,Arial,sans-serif">24°C</text>' +
      '<path d="M132 192 h116 v82 a26 26 0 0 1 -26 26 h-64 a26 26 0 0 1 -26 -26 z" fill="#FF7A3D" fill-opacity=".32" stroke="#FF9E68" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M132 212 h-12 a23 23 0 0 0 0 46 h12" fill="none" stroke="#FF9E68" stroke-width="5"/>' +
      '<text data-hot x="190" y="160" text-anchor="middle" font-size="46" font-weight="800" fill="#FFB27E" font-family="-apple-system,Helvetica,Arial,sans-serif">60°C</text>' +
      '<path d="M398 176 h104 l-11 124 h-82 z" fill="#8FD0FF" fill-opacity=".2" stroke="#9BD6FF" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M401 206 h98" stroke="#fff" stroke-opacity=".75" stroke-width="4" stroke-linecap="round"/>' +
      '<text data-cold x="450" y="146" text-anchor="middle" font-size="46" font-weight="800" fill="#A9DBFF" font-family="-apple-system,Helvetica,Arial,sans-serif">6°C</text>' +
      '<path class="hs-flow" d="M190 238 V326" fill="none" stroke="#FFC08F" stroke-width="9" stroke-linecap="round" stroke-dasharray="2 17" marker-end="url(#hs-head)"/>' +
      '<path class="hs-flow" d="M450 336 V246" fill="none" stroke="#FFC08F" stroke-width="9" stroke-linecap="round" stroke-dasharray="2 17" marker-end="url(#hs-head)"/>' +
    '</svg>';
  CP.ready(function () {
    var stage = CP.qs('[data-hero-stage]');
    var screen = stage && CP.qs('[data-hero-screen]', stage);
    if (!screen) return;
    screen.innerHTML = SVG;
    var hot = CP.qs('[data-hot]', screen), cold = CP.qs('[data-cold]', screen);
    function fit() {
      var w = stage.clientWidth;
      if (!w) return;
      stage.style.setProperty('--k', (w / 1536).toFixed(5));
      screen.classList.add('is-on');
    }
    fit();
    if ('ResizeObserver' in window) new ResizeObserver(fit).observe(stage);
    else window.addEventListener('resize', fit);
    if (CP.reducedMotion()) return;
    screen.classList.add('is-live');
    var visible = true, start = performance.now(), LOOP = 11000, TAU = 4200;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(stage);
    }
    setInterval(function () {
      if (!visible || document.hidden) return;
      var t = (performance.now() - start) % LOOP;
      var hold = 1200; // 开头停一下，让人先看到 60 和 6
      var k = t < hold ? 1 : Math.exp(-(t - hold) / TAU);
      hot.textContent = Math.round(24 + 36 * k) + '°C';
      cold.textContent = Math.round(24 - 18 * k) + '°C';
      screen.classList.toggle('is-resetting', t > LOOP - 500);
    }, 200);
  });
})();
