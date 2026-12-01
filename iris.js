/* Transição "iris" a partir do clique: ao escolher um projeto na barra lateral, uma cobertura
   laranja cresce a partir do ponteiro, a página troca, e a íris se fecha no novo destino.
   Carregado no <head> para a cobertura existir antes da primeira pintura. Sem movimento
   reduzido: navegação direta. */
(function () {
  var ORANGE = '#FF6533';
  var DURATION = 700;
  var EASE = 'cubic-bezier(.6, 0, .2, 1)';
  var reduz = false;
  try { reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  var cobertura = document.createElement('div');
  cobertura.className = 'iris-cobertura';
  cobertura.setAttribute('aria-hidden', 'true');
  cobertura.style.cssText = 'position:fixed;inset:0;background:' + ORANGE + ';z-index:10000;pointer-events:none;display:none;';
  document.documentElement.appendChild(cobertura);

  function raio(x, y) {
    return Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  }
  function forma(x, y, r) {
    return 'circle(' + Math.max(0, r) + 'px at ' + x + 'px ' + y + 'px)';
  }

  // Ao chegar numa página vinda de um clique: começa cobrindo tudo e a íris se abre no ponto do clique.
  var guardado = null;
  try { guardado = JSON.parse(sessionStorage.getItem('iris') || 'null'); sessionStorage.removeItem('iris'); } catch (e) {}
  if (guardado && !reduz) {
    var x0 = guardado.x, y0 = guardado.y, r0 = raio(x0, y0);
    cobertura.style.display = 'block';
    cobertura.style.clipPath = forma(x0, y0, r0);
    var entrada = function () {
      cobertura.animate(
        [{ clipPath: forma(x0, y0, r0) }, { clipPath: forma(x0, y0, 0) }],
        { duration: DURATION, easing: EASE, fill: 'forwards' }
      ).finished.then(function () { cobertura.style.display = 'none'; });
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { requestAnimationFrame(entrada); });
    else requestAnimationFrame(entrada);
  }

  // Ao clicar num projeto da barra lateral: a íris cresce a partir do ponteiro e depois troca a página.
  document.addEventListener('click', function (e) {
    if (reduz || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('.tcc-lateral a[href]');
    if (!a) return;
    var href = a.getAttribute('href');
    if (!href || href.charAt(0) === '#' || /^(https?:|mailto:|tel:)/.test(href)) return;
    e.preventDefault();
    var x = e.clientX || innerWidth / 2, y = e.clientY || innerHeight / 2;
    try { sessionStorage.setItem('iris', JSON.stringify({ x: x, y: y })); } catch (err) {}
    cobertura.style.display = 'block';
    cobertura.style.pointerEvents = 'auto';
    var r = raio(x, y);
    cobertura.animate(
      [{ clipPath: forma(x, y, 0) }, { clipPath: forma(x, y, r) }],
      { duration: DURATION, easing: EASE, fill: 'forwards' }
    ).finished.then(function () { window.location.href = href; });
  });
})();
