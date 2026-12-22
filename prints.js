// Homepage stack of prints: clicking sends the top photo to the back.
(function () {
  var stack = document.querySelector('.prints');
  if (!stack) return;
  var prints = Array.prototype.slice.call(stack.querySelectorAll('.print'));
  var count = document.querySelector('.prints-count');
  var total = prints.length;
  var shown = 1;
  var busy = false;
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');

  function place() {
    prints.forEach(function (print, i) { print.dataset.pos = Math.min(i, 3); });
  }
  function toBack() {
    prints.push(prints.shift());
    place();
    busy = false;
  }
  stack.addEventListener('click', function () {
    if (busy) return;
    shown = shown % total + 1;
    count.textContent = shown + '/' + total;
    if (calm.matches) { toBack(); return; }
    busy = true;
    prints[0].dataset.pos = 'out';
    setTimeout(toBack, 260);
  });
  place();
})();
