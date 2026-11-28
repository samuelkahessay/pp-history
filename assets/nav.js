// Below the sidebar breakpoint the article list is a closed-by-default disclosure;
// above it the list is always open (the summary is hidden by CSS).
(function () {
  var d = document.querySelector('.nav-disclosure');
  if (!d || !window.matchMedia) return;
  var mq = window.matchMedia('(max-width: 60rem)');
  function sync() { d.open = !mq.matches; }
  sync();
  if (mq.addEventListener) mq.addEventListener('change', sync); else mq.addListener(sync);
})();
