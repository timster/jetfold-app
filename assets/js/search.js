// Search for the guide: the header's Search button, ⌘K or / opens Pagefind's search box in a
// dialog over the page, loading Pagefind the first time so pages that never search don't pay for it.
const dialog = document.createElement('dialog')
dialog.className = 'search-dialog'
dialog.setAttribute('aria-label', document.querySelector('.search-open')?.getAttribute('aria-label') ?? 'Search the guide')
dialog.innerHTML = '<div id="search"></div>'
document.body.append(dialog)

let ui = null
function load() {
  ui ??= new Promise((resolve, reject) => {
    const css = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: '/pagefind/pagefind-ui.css' })
    const js = Object.assign(document.createElement('script'), { src: '/pagefind/pagefind-ui.js', onload: resolve, onerror: reject })
    document.head.append(css, js)
  }).then(() => new PagefindUI({
    element: '#search', showSubResults: true, showImages: false,
    // Pagefind words its own text in the page's language; English is worded for the guide.
    translations: document.documentElement.lang === 'en'
      ? { placeholder: 'Search the guide', one_result: 'Found in 1 chapter', many_results: 'Found in [COUNT] chapters' } : {},
  })).catch(error => { ui = null; throw error })
  return ui
}

async function open() {
  if (dialog.open) return
  dialog.showModal()
  await load()
  const input = dialog.querySelector('input')
  input?.focus()
  input?.select()
}

document.querySelectorAll('.search-open').forEach(button => button.addEventListener('click', open))

// Clicking outside the box (on the backdrop) or following a result closes the dialog.
dialog.addEventListener('click', event => {
  if (event.target === dialog || event.target.closest('a')) dialog.close()
})

addEventListener('keydown', event => {
  if ((event.metaKey || event.ctrlKey) && event.key === 'k') {
    event.preventDefault()
    dialog.open ? dialog.close() : open()
  } else if (event.key === '/' && !dialog.open && !event.target.closest('input, textarea, [contenteditable]')) {
    event.preventDefault()
    open()
  }
})
