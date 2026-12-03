// The home page's headline: the cursor walks through it once, showing each phrase's Markdown
// markers the way the editor does. With Reduce Motion the cursor stays at the end.
(function () {
  var h1 = document.getElementById('headline')
  var spans = h1.querySelectorAll('.f')
  var caret = document.createElement('span')
  caret.className = 'caret'
  caret.setAttribute('aria-hidden', 'true')
  function at(span) {
    spans.forEach(function (s) { s.classList.toggle('on', s === span) })
    if (span) span.insertBefore(caret, span.lastElementChild)
    else h1.appendChild(caret)
  }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) at(null)
  else {
    setTimeout(function () { at(spans[0]) }, 700)
    setTimeout(function () { at(spans[1]) }, 2300)
    setTimeout(function () { at(null) }, 3900)
  }
})()
