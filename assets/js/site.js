/* site.js: small progressive enhancements. Without JS, all content stays visible. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  function setPressed(buttons, active) {
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', b === active ? 'true' : 'false'); });
  }

  // Projects: filter chips. Articles carry data-tags="active side" etc.
  var filter = document.querySelector('[data-filter]');
  if (filter) {
    var chips = Array.prototype.slice.call(filter.querySelectorAll('[data-filter-value]'));
    var articles = Array.prototype.slice.call(document.querySelectorAll('.pj[data-tags]'));
    filter.hidden = false;
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var v = chip.getAttribute('data-filter-value');
        setPressed(chips, chip);
        articles.forEach(function (a) {
          var tags = (a.getAttribute('data-tags') || '').split(/\s+/);
          a.hidden = !(v === 'all' || tags.indexOf(v) !== -1);
        });
      });
    });
  }

  // Studies: MSc / BSc toggle.
  var toggle = document.querySelector('[data-degree-toggle]');
  if (toggle) {
    var buttons = Array.prototype.slice.call(toggle.querySelectorAll('[data-degree]'));
    var panels = Array.prototype.slice.call(document.querySelectorAll('[data-degree-panel]'));
    var show = function (id) {
      panels.forEach(function (p) { p.hidden = p.getAttribute('data-degree-panel') !== id; });
    };
    toggle.hidden = false;
    buttons.forEach(function (b) {
      b.addEventListener('click', function () { setPressed(buttons, b); show(b.getAttribute('data-degree')); });
    });
    if (buttons.length) show(buttons[0].getAttribute('data-degree'));
  }
})();
