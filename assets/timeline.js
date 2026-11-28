// Stream filter chips for the timeline page. Without JS the chip bar stays hidden
// and every event is visible.
(function () {
  var bar = document.getElementById('tl-filter');
  if (!bar) return;
  bar.hidden = false;
  var chips = [].slice.call(bar.querySelectorAll('.tl-chip[data-stream]'));
  var items = [].slice.call(document.querySelectorAll('.timeline li[data-stream]'));
  var count = bar.querySelector('.tl-count');
  var off = {};

  function apply() {
    var shown = 0;
    items.forEach(function (li) {
      var hide = !!off[li.getAttribute('data-stream')];
      li.hidden = hide;
      if (!hide) shown++;
    });
    // Hide year headings (and their lists) that have no visible events.
    [].forEach.call(document.querySelectorAll('h3[id^="year-"]'), function (h) {
      var ul = h.nextElementSibling;
      var any = ul && ul.querySelector('li:not([hidden])');
      h.hidden = !any;
      if (ul) ul.hidden = !any;
    });
    chips.forEach(function (c) { c.setAttribute('aria-pressed', off[c.getAttribute('data-stream')] ? 'false' : 'true'); });
    count.textContent = shown === items.length ? '' : 'Showing ' + shown + ' of ' + items.length + ' events';
  }

  bar.addEventListener('click', function (ev) {
    var b = ev.target.closest('button');
    if (!b) return;
    if (b.hasAttribute('data-all')) off = {};
    else {
      var k = b.getAttribute('data-stream');
      // First click on a chip while everything is shown isolates that stream.
      if (!Object.keys(off).length) {
        chips.forEach(function (c) { off[c.getAttribute('data-stream')] = true; });
        delete off[k];
      } else if (off[k]) delete off[k]; else off[k] = true;
    }
    apply();
  });
})();
