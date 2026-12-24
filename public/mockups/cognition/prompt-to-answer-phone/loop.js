// On the homepage the demo plays on a loop: when the answer has finished and the
// (hidden) Replay button appears, it presses it again after a pause.
(function () {
  var replay = document.getElementById('replay');
  if (!replay) return;
  new MutationObserver(function () {
    if (!replay.hidden) setTimeout(function () { replay.click(); }, 4000);
  }).observe(replay, { attributes: true, attributeFilter: ['hidden'] });
})();
