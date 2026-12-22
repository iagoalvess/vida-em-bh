// Tema antes da primeira pintura: a escolha salva ou a do sistema, acompanhada ao vivo no automático.
;(function () {
  var m = matchMedia('(prefers-color-scheme: light)')
  function aplicar() {
    var t = null
    try {
      t = localStorage.getItem('tema')
    } catch (e) {}
    document.documentElement.dataset.tema =
      t === 'claro' || t === 'escuro' ? t : m.matches ? 'claro' : 'escuro'
  }
  aplicar()
  m.addEventListener('change', aplicar)
  window.aplicarTema = aplicar
})()
