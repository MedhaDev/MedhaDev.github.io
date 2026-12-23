// Homepage pixel scene: the hiker climbs the five steps of a data pipeline.
// She climbs once on her own when the page opens; after that, each click moves her.
(function () {
  var scene = document.querySelector('.climb');
  if (!scene) return;
  var title = document.querySelector('.climb-step');
  var note = document.querySelector('.climb-note');
  var steps = [
    ['source', 'the data, as found'],
    ['ingest', 'get it all up here'],
    ['transform', 'the steep part'],
    ['serve', 'nearly there'],
    ['visualize', 'enjoy the view']
  ];
  var at = 0;
  var timer;

  function go(i) {
    at = i;
    scene.dataset.step = i;
    title.textContent = steps[i][0];
    note.textContent = steps[i][1];
  }
  function climb() {
    if (at === steps.length - 1) return;
    go(at + 1);
    timer = setTimeout(climb, 1300);
  }
  scene.addEventListener('click', function () {
    clearTimeout(timer);
    go((at + 1) % steps.length);
  });
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setTimeout(climb, 1600);
})();
