/* Galerias de fotos: clicar numa foto abre a imagem ampliada sobre a própria página, com
   navegação entre as fotos da galeria. Sem JavaScript, o link da foto (nas páginas de caso)
   ainda abre a imagem numa nova aba. */
(function () {
  var celulas = [].slice.call(document.querySelectorAll('.foto-caixa > .foto-celula:not(:has(video))'));
  if (!celulas.length || !window.HTMLDialogElement) return;

  var dlg = document.createElement('dialog');
  dlg.className = 'foto-ampliada';
  dlg.innerHTML =
    '<button type="button" class="foto-ampliada-fechar" aria-label="Close">&times;</button>' +
    '<figure class="foto-ampliada-figura"><img alt="" decoding="async"><figcaption aria-hidden="true"></figcaption></figure>' +
    '<div class="foto-ampliada-barra">' +
      '<button type="button" class="foto-ampliada-botao" data-passo="-1">Previous</button>' +
      '<span class="foto-ampliada-contagem" aria-live="polite"></span>' +
      '<button type="button" class="foto-ampliada-botao" data-passo="1">Next</button>' +
    '</div>';
  document.body.appendChild(dlg);

  var img = dlg.querySelector('img');
  var legenda = dlg.querySelector('figcaption');
  var contagem = dlg.querySelector('.foto-ampliada-contagem');
  var atual = 0;

  function mostra(i) {
    atual = (i + celulas.length) % celulas.length;
    var original = celulas[atual].querySelector('img');
    img.src = original.getAttribute('src');
    img.alt = original.alt;
    legenda.textContent = original.alt;
    contagem.textContent = (atual + 1) + ' / ' + celulas.length;
  }

  function abre(i) {
    mostra(i);
    dlg.showModal();
    dlg.querySelector('.foto-ampliada-fechar').focus();
  }

  celulas.forEach(function (c, i) {
    if (c.tagName === 'A') {
      c.addEventListener('click', function (e) {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        abre(i);
      });
    } else {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'foto-ampliar';
      b.setAttribute('aria-label', 'Enlarge photo ' + (i + 1) + ' of ' + celulas.length);
      c.insertBefore(b, c.firstChild);
      b.addEventListener('click', function () { abre(i); });
    }
  });

  dlg.querySelectorAll('[data-passo]').forEach(function (b) {
    b.addEventListener('click', function () { mostra(atual + Number(b.getAttribute('data-passo'))); });
  });
  dlg.querySelector('.foto-ampliada-fechar').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); mostra(atual + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); mostra(atual - 1); }
  });
})();
