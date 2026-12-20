/* The readers: vitrine (lista infinita de nomes à esquerda, pilha de cards à direita).
   A pessoa escolhe o personagem clicando no nome. Enquanto ela não escolher, rolar a página
   troca o card para chamar atenção; depois do primeiro clique, só a escolha dela muda o card.
   Com prefers-reduced-motion ou "Pause motions", nada muda sozinho. */
(function () {
  var grade = document.querySelector('#secao-leitores .leitores');
  if (!grade) return;
  var reduz = matchMedia('(prefers-reduced-motion: reduce)');

  var ASSENTO = { Horizon: '#FFD283', Buzz: '#D1D7F2', Echo: '#FEB3D2', Dash: '#FFD1C2', Dusk: '#CBEE2F', Mo: '#FFD283' };
  var dados = [].map.call(grade.querySelectorAll('.leitor'), function (li) {
    return {
      img: li.querySelector('img').getAttribute('src'),
      condicao: li.querySelector('.leitor-condicao').textContent,
      nome: li.querySelector('h3').textContent,
      texto: li.querySelector('p').textContent
    };
  });
  var N = dados.length, VOLTAS = 3;

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var vitrine = el('div', 'vitrine-leitores');
  vitrine.setAttribute('role', 'group');
  vitrine.setAttribute('aria-label', 'The readers: choose a name to see its card');
  var esq = el('div', 'vl-lista'), trilho = el('div', 'vl-trilho');
  for (var v = 0; v < VOLTAS; v++) dados.forEach(function (d, i) {
    var p = el('button', 'vl-pilula', esc(d.nome));
    p.type = 'button';
    p.dataset.i = i;
    if (v !== 1) { p.tabIndex = -1; p.setAttribute('aria-hidden', 'true'); } // só a volta do meio é navegável
    trilho.appendChild(p);
  });
  esq.appendChild(trilho);
  var dir = el('div', 'vl-palco');
  var cards = dados.map(function (d) {
    var c = el('article', 'vl-card',
      '<span class="vl-condicao">&#9656; ' + esc(d.condicao) + '</span>' +
      '<img src="' + d.img + '" alt="" width="480" height="480" loading="lazy" decoding="async">' +
      '<h3>' + esc(d.nome) + '</h3><p>' + esc(d.texto) + '</p>');
    c.style.setProperty('--assento', ASSENTO[d.nome] || '#D1D7F2');
    dir.appendChild(c);
    return c;
  });
  vitrine.appendChild(esq); vitrine.appendChild(dir);
  grade.parentNode.insertBefore(vitrine, grade);
  grade.hidden = true; // a vitrine passa a ser o conteúdo, também para leitores de tela

  var pilulas = trilho.children, k = N; // k percorre a volta do meio: N..2N-1
  var escolheu = false;
  function alturaLinha() { return pilulas[1].offsetTop - pilulas[0].offsetTop; }
  function posicionar(anima) {
    trilho.style.transition = anima ? '' : 'none';
    var meio = esq.clientHeight / 2 - pilulas[0].offsetHeight / 2;
    trilho.style.transform = 'translateY(' + (meio - k * alturaLinha()) + 'px)';
    var a = k % N;
    [].forEach.call(pilulas, function (p, j) {
      p.classList.toggle('ativa', j === k);
      if (j >= N && j < 2 * N) p.setAttribute('aria-pressed', String(j - N === a));
    });
    cards.forEach(function (c, j) {
      var rel = ((j - a) % N + N) % N; if (rel > N / 2) rel -= N;
      c.dataset.pos = rel === 0 ? 'frente' : rel === -1 ? 'esq' : rel === 1 ? 'dir' : 'fundo';
      c.setAttribute('aria-hidden', String(rel !== 0));
    });
  }
  trilho.addEventListener('transitionend', function () {
    if (k >= 2 * N) { k -= N; posicionar(false); }
  });
  [].forEach.call(pilulas, function (p) {
    p.addEventListener('click', function () {
      if (!escolheu) { escolheu = true; dir.setAttribute('aria-live', 'polite'); }
      k = N + Number(p.dataset.i); posicionar(true);
    });
  });

  // Rolagem sem escolha: a cada ~240 px rolados com a vitrine na tela, o próximo card entra.
  // Em 1920 a página rola dentro de main.tcc-galeria, não na janela: o evento é ouvido na captura
  // (pega a rolagem de qualquer elemento) e a distância vem da posição da própria vitrine.
  var acumulado = 0, ultimoTopo = vitrine.getBoundingClientRect().top, ultimoPasso = 0;
  function parado() { return escolheu || reduz.matches || document.documentElement.classList.contains('pausado'); }
  function naTela(r) { return r.bottom > 0 && r.top < innerHeight; }
  document.addEventListener('scroll', function () {
    var r = vitrine.getBoundingClientRect();
    acumulado += Math.abs(r.top - ultimoTopo); ultimoTopo = r.top;
    if (parado() || !naTela(r)) { acumulado = 0; return; }
    var agora = Date.now();
    if (acumulado >= 240 && agora - ultimoPasso > 650) { acumulado = 0; ultimoPasso = agora; k++; posicionar(true); }
  }, { passive: true, capture: true });

  addEventListener('resize', function () { posicionar(false); });
  posicionar(false);
})();
