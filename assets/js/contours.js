/*
 * contours.js — animated topographic contour lines for hirt.it
 * No dependencies. Usage:
 *   <canvas data-contours data-seed="0" aria-hidden="true"></canvas>
 *   <script src="/assets/js/contours.js" defer></script>
 * The canvas fills its positioned parent (position:absolute; inset:0).
 * Pointer movement over the parent raises a "hill" under the cursor.
 * Optional: an element with [data-elevation] inside the same parent shows
 * a fake elevation ("408 m" … "868 m") that follows the cursor's height.
 * Respects prefers-reduced-motion (draws one still frame).
 */
(function () {
  'use strict';

  var STEP = 14;                 // grid cell size in px (lower = finer, slower)
  var LEVEL_MIN = -2, LEVEL_MAX = 2.8, LEVEL_STEP = 0.2;
  var INK = '19,32,28';          // #13201C
  var ACCENT = 'rgba(194,65,12,0.8)'; // #C2410C, used for the highest lines

  function init(canvas) {
    var host = canvas.parentElement;
    var ctx = canvas.getContext('2d');
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var t = parseFloat(canvas.getAttribute('data-seed') || '0') || 0;
    var W = 0, H = 0, amp = 0, raf = 0;
    var p = { x: 0, y: 0, on: false };
    var elevEl = host.querySelector('[data-elevation]');

    function size() {
      W = canvas.clientWidth; H = canvas.clientHeight;
      var d = window.devicePixelRatio || 1;
      canvas.width = Math.round(W * d); canvas.height = Math.round(H * d);
      ctx.setTransform(d, 0, 0, d, 0, 0);
      if (still) draw();
    }

    function field(x, y) {
      var v = Math.sin(x * 0.006 + t) * Math.cos(y * 0.008 - t * 0.7)
            + 0.6 * Math.sin((x + y) * 0.004 + t * 1.3)
            + 0.4 * Math.cos(x * 0.011 - y * 0.005 + t * 0.5);
      if (amp > 0.01) {
        var dx = x - p.x, dy = y - p.y;
        v += 1.6 * amp * Math.exp(-(dx * dx + dy * dy) / 26000);
      }
      return v;
    }

    function draw() {
      if (!W || !H) return;
      var cols = Math.ceil(W / STEP) + 1, rows = Math.ceil(H / STEP) + 1;
      var g = new Float32Array(cols * rows), i, j;
      for (j = 0; j < rows; j++) for (i = 0; i < cols; i++) g[j * cols + i] = field(i * STEP, j * STEP);
      ctx.clearRect(0, 0, W, H);
      for (var k = 0, L = LEVEL_MIN; L <= LEVEL_MAX; L += LEVEL_STEP, k++) {
        ctx.beginPath();
        if (L > 2.1) { ctx.strokeStyle = ACCENT; ctx.lineWidth = 1.5; }
        else if (k % 5 === 0) { ctx.strokeStyle = 'rgba(' + INK + ',0.5)'; ctx.lineWidth = 1.3; }
        else { ctx.strokeStyle = 'rgba(' + INK + ',0.16)'; ctx.lineWidth = 1; }
        for (j = 0; j < rows - 1; j++) for (i = 0; i < cols - 1; i++) {
          // marching squares: corners a (top-left), b (top-right), c (bottom-right), d (bottom-left)
          var a = g[j * cols + i], b = g[j * cols + i + 1], c = g[(j + 1) * cols + i + 1], dd = g[(j + 1) * cols + i];
          var x = i * STEP, y = j * STEP, pts = [];
          if ((a < L) !== (b < L)) pts.push(x + STEP * (L - a) / (b - a), y);
          if ((b < L) !== (c < L)) pts.push(x + STEP, y + STEP * (L - b) / (c - b));
          if ((dd < L) !== (c < L)) pts.push(x + STEP * (L - dd) / (c - dd), y + STEP);
          if ((a < L) !== (dd < L)) pts.push(x, y + STEP * (L - a) / (dd - a));
          if (pts.length >= 4) { ctx.moveTo(pts[0], pts[1]); ctx.lineTo(pts[2], pts[3]); }
          if (pts.length === 8) { ctx.moveTo(pts[4], pts[5]); ctx.lineTo(pts[6], pts[7]); }
        }
        ctx.stroke();
      }
    }

    function frame() {
      t += 0.0035;
      amp += ((p.on ? 1 : 0) - amp) * 0.06;
      draw();
      raf = requestAnimationFrame(frame);
    }

    host.addEventListener('pointermove', function (e) {
      var r = canvas.getBoundingClientRect();
      p.x = e.clientX - r.left; p.y = e.clientY - r.top; p.on = true;
      if (elevEl && H) elevEl.textContent = (408 + Math.round((1 - p.y / H) * 460)) + ' m';
      if (still) { amp = 1; draw(); }
    });
    host.addEventListener('pointerleave', function () { p.on = false; if (still) { amp = 0; draw(); } });

    // Pause when off-screen to save battery.
    if ('IntersectionObserver' in window && !still) {
      new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { if (!raf) raf = requestAnimationFrame(frame); }
        else { cancelAnimationFrame(raf); raf = 0; }
      }).observe(host);
    }

    new ResizeObserver(size).observe(canvas);
    size();
    if (still) draw(); else if (!('IntersectionObserver' in window)) raf = requestAnimationFrame(frame);
  }

  function boot() { document.querySelectorAll('canvas[data-contours]').forEach(init); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
