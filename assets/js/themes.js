// The themes page's picker (layouts/_shortcodes/theme-picker.html): shows the screenshot of the picked
// theme and appearance, and remembers the choice. Hugo renders the buttons with each screenshot's URL
// and alt text; this only switches between them.
document.querySelectorAll('.theme-picker').forEach(function (picker) {
  var shot = picker.querySelector('img')
  var modes = picker.querySelectorAll('button[data-mode]')
  var themes = picker.querySelectorAll('button[data-light]')
  var pick = { theme: 0, mode: matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light' }
  try {
    var saved = JSON.parse(localStorage.getItem('jetfold-theme') || 'null')
    if (saved && themes[saved.theme] && /^(light|dark)$/.test(saved.mode)) pick = saved
  } catch (e) {}

  function show() {
    var theme = themes[pick.theme]
    picker.dataset.mode = pick.mode
    shot.src = theme.dataset[pick.mode]
    shot.alt = theme.dataset['alt' + (pick.mode === 'dark' ? 'Dark' : 'Light')]
    themes.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === pick.theme)) })
    modes.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.mode === pick.mode)) })
    try { localStorage.setItem('jetfold-theme', JSON.stringify(pick)) } catch (e) {}
  }

  themes.forEach(function (b, i) { b.addEventListener('click', function () { pick.theme = i; show() }) })
  modes.forEach(function (b) { b.addEventListener('click', function () { pick.mode = b.dataset.mode; show() }) })
  show()

  // The other screenshots load once the page has, so switching is instant.
  addEventListener('load', function () {
    themes.forEach(function (b) { new Image().src = b.dataset.light; new Image().src = b.dataset.dark })
  })
})
