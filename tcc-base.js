/* Base compartilhada das páginas com a lateral e o cabeçalho do TCC.
   Faz o mesmo que o script embutido em color-first.html: zoom do canvas, deslize dos projetos
   na lateral, botão Color Perception do cabeçalho e alternância de tema. */
(function () {
  var pct = document.getElementById('tcc-percepcao');
  if (pct) pct.addEventListener('click', function () {
    var b = document.querySelector('.sim-botao');
    if (b) b.click();
  });

  function zoomCanvas() {
    var z = document.documentElement.clientWidth / 1920;
    document.documentElement.style.setProperty('--z', z);
    var ms = Math.min(1, (innerHeight / z) / 1065);
    document.documentElement.style.setProperty('--ms', ms);
    document.documentElement.style.setProperty('--lat-bg', ms < 1 ? '#fff' : 'transparent');
  }
  zoomCanvas();
  window.addEventListener('resize', zoomCanvas);

  function corteDosProjetos() {
    document.querySelectorAll('.tcc-item').forEach(function (item) {
      var janela = item.querySelector('.tcc-titulo'), t = item.querySelector('.tcc-texto');
      if (!janela || !t) return;
      var corte = Math.min(0, janela.clientWidth - t.scrollWidth);
      item.style.setProperty('--corte', corte + 'px');
      item.style.setProperty('--dur', Math.max(1.6, Math.abs(corte) / 80) + 's');
    });
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(corteDosProjetos);
  else corteDosProjetos();
  window.addEventListener('resize', corteDosProjetos);

  // celular: a faixa de projetos abre com a página atual à vista, com um pedaço do item anterior à esquerda
  var lista = document.querySelector('.tcc-lista'), atual = document.querySelector('.tcc-item[aria-current]');
  if (lista && atual && window.innerWidth < 1100) {
    lista.scrollLeft += atual.getBoundingClientRect().left - lista.getBoundingClientRect().left - 56;
  }

  var tema = document.querySelector('.tcc-barra-tema');
  function aplicaTema(escuro) {
    var e = document.documentElement;
    e.dataset.tema = escuro ? 'escuro' : 'claro';
    if (tema) tema.setAttribute('aria-pressed', String(escuro));
    document.querySelectorAll('.tcc-barra-tema img[data-escuro]').forEach(function (im) {
      if (!im.dataset.claro) im.dataset.claro = im.getAttribute('src');
      im.setAttribute('src', escuro ? im.dataset.escuro : im.dataset.claro);
    });
    try { localStorage.setItem('tema', e.dataset.tema); } catch (x) {}
  }
  if (tema) {
    aplicaTema(document.documentElement.dataset.tema === 'escuro');
    tema.addEventListener('click', function () {
      aplicaTema(document.documentElement.dataset.tema !== 'escuro');
    });
  }
})();
