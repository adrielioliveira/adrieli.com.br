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
    var d = document.documentElement, w = d.clientWidth;
    // telas ultrawide (mais largas que 2,2:1): limitado pela altura e centralizado; nunca abaixo de 1 no canvas
    var z = innerWidth < 1920 ? 1 : Math.min(w / 1920, Math.max(1, d.clientHeight * 2.2 / 1920));
    document.documentElement.style.setProperty('--z', z);
    var ms = Math.min(1, (innerHeight / z) / 1065);
    document.documentElement.style.setProperty('--ms', ms);
    document.documentElement.style.setProperty('--lat-bg', ms < 1 ? '#fff' : 'transparent');
  }
  // A barra de rolagem da galeria ocupa largura: o recuo da direita diminui na mesma medida, e o conteúdo mantém os 1250px do canvas
  function encaixeGaleria() {
    var g = document.querySelector('.tcc-galeria');
    if (!g) return;
    g.style.paddingRight = '';
    if (!window.matchMedia('(min-width: 1920px)').matches) return;
    var barra = g.offsetWidth - g.clientWidth;
    if (barra > 0) g.style.paddingRight = Math.max(0, 15 - barra) + 'px';
  }
  zoomCanvas();
  encaixeGaleria();
  window.addEventListener('resize', function () { zoomCanvas(); encaixeGaleria(); });
  if ('ResizeObserver' in window) new ResizeObserver(function () { zoomCanvas(); encaixeGaleria(); }).observe(document.documentElement);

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
  if (lista && atual && window.innerWidth < 1920) {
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

/* Color Perception do cabeçalho: espelha o estado do botão que abre o painel (.sim-botao), para o leitor de tela */
(function () {
  var pct = document.getElementById('tcc-percepcao');
  if (!pct) return;
  var espelhar = function () {
    var b = document.querySelector('.sim-botao');
    var v = b && b.getAttribute('aria-expanded') === 'true' ? 'true' : 'false';
    if (b && pct.getAttribute('aria-expanded') !== v) pct.setAttribute('aria-expanded', v); // só quando muda: evita laço no observer
  };
  espelhar();
  new MutationObserver(espelhar).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['aria-expanded'] });
})();

/* Pausar movimento nas páginas de caso (WCAG 2.2.2): botão fixo no canto inferior esquerdo, o mesmo estado da home.
   Só nos cinco projetos (os que têm BACK); About e 404 não têm animação em loop e ficam sem o botão. */
(function () {
  if (!document.querySelector('.tcc-voltar') || document.body.classList.contains('pagina-sobre')) return;
  var b = document.createElement('button');
  b.type = 'button';
  b.className = 'pausar-movimento';
  var aplicar = function (pausado) {
    document.documentElement.classList.toggle('pausado', pausado);
    b.setAttribute('aria-pressed', pausado ? 'true' : 'false');
    b.textContent = pausado ? 'Resume motions' : 'Pause motions';
    try { sessionStorage.setItem('pausado', pausado ? '1' : ''); } catch (e) {}
  };
  b.addEventListener('click', function () { aplicar(!document.documentElement.classList.contains('pausado')); });
  document.body.appendChild(b);
  var inicial = false;
  try { inicial = sessionStorage.getItem('pausado') === '1'; } catch (e) {}
  aplicar(inicial);
})();
