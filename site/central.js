const $$ = (s, el = document) => [...el.querySelectorAll(s)]
const menu = document.getElementById('menu')

/* Menu: uma tela de links e uma para cada texto */
function abrirMenu(tela = 'links') {
  $$('[data-tela]', menu).forEach((el) => (el.hidden = el.dataset.tela !== tela))
  if (!menu.open) menu.showModal()
  menu.querySelector('.menu-x').focus()
}
$$('[data-abrir]').forEach((b) => (b.onclick = () => abrirMenu(b.dataset.abrir)))
$$('[data-ir]', menu).forEach((a) => a.addEventListener('click', () => menu.close()))
menu.querySelector('.menu-x').onclick = () => menu.close()
menu.onclick = (e) => {
  if (e.target === menu) menu.close()
}

/* Tema */
function marcarTema() {
  let t = null
  try {
    t = localStorage.getItem('tema')
  } catch {}
  $$('[data-tema]', menu).forEach((b) => b.setAttribute('aria-pressed', b.dataset.tema === (t ?? 'auto')))
}
$$('[data-tema]', menu).forEach((b) => {
  b.onclick = () => {
    try {
      if (b.dataset.tema === 'auto') localStorage.removeItem('tema')
      else localStorage.setItem('tema', b.dataset.tema)
    } catch {}
    window.aplicarTema()
    marcarTema()
  }
})
marcarTema()

/* Crédito da foto: abre no toque e fecha ao tocar fora */
const credito = (el, aberto) => {
  el.classList.toggle('shown', aberto)
  el.querySelector('.info').setAttribute('aria-expanded', aberto)
}
$$('.attr').forEach((el) => {
  el.querySelector('.info').onclick = () => credito(el, !el.classList.contains('shown'))
})
addEventListener('pointerdown', (e) => {
  $$('.attr.shown').forEach((el) => !el.contains(e.target) && credito(el, false))
})

/* Marca na cápsula o projeto que está na tela */
const links = $$('.seg a')
const projetos = $$('.projeto')
function marcarAtual() {
  const n = projetos.findLastIndex((p) => p.getBoundingClientRect().top < innerHeight / 2)
  links.forEach((a, i) =>
    i === Math.max(n, 0) ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'),
  )
}
addEventListener('scroll', marcarAtual, { passive: true })
marcarAtual()
