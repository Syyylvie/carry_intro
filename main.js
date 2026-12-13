const root = document.documentElement
const theme = document.querySelector('#theme')
function setTheme(dark) {
  root.classList.toggle('dark', dark)
  theme.setAttribute('aria-label', dark ? '切换到浅色模式' : '切换到深色模式')
}
try { setTheme(localStorage.getItem('theme') === 'dark') } catch {}
theme.onclick = () => {
  setTheme(!root.classList.contains('dark'))
  try { localStorage.setItem('theme', root.className) } catch {}
}

function renderPage() {
  const page = location.hash === '#about' ? 'about' : 'home'
  document.querySelectorAll('section').forEach(section => section.hidden = section.id !== page)
  document.querySelectorAll('nav a').forEach(link => {
    if (link.hash === '#' + page) link.setAttribute('aria-current', 'page')
    else link.removeAttribute('aria-current')
  })
  window.scrollTo(0, 0)
}
window.addEventListener('hashchange', renderPage)
renderPage()

const dialog = document.querySelector('dialog')
const copy = document.querySelector('#copy')
document.querySelector('#contact').onclick = () => {
  copy.textContent = '复制邮箱'
  dialog.showModal()
}
document.querySelector('#close').onclick = () => dialog.close()
dialog.onclick = event => {
  if (event.target === dialog && !dialog.matches(':hover')) dialog.close()
}
copy.onclick = async () => {
  const email = dialog.querySelector('a').href.slice(7)
  try {
    await navigator.clipboard.writeText(email)
    copy.textContent = '已复制'
  } catch {
    const range = document.createRange()
    range.setStart(dialog.querySelector('a').firstChild, 0)
    range.setEnd(dialog.querySelector('a').firstChild, email.length)
    window.getSelection().removeAllRanges()
    window.getSelection().addRange(range)
    copy.textContent = '已选中，请手动复制'
  }
}
