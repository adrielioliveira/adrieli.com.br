/* The readers: vitrine animada (lista infinita de nomes à esquerda, pilha de cards à direita).
   Monta a vitrine a partir da grade .leitores, que continua no DOM para leitores de tela.
   Com prefers-reduced-motion, a vitrine não é criada e a grade fica visível. */
(function () {
  var grade = document.querySelector('#secao-leitores .leitores');
  if (!grade || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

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
  vitrine.setAttribute('aria-hidden', 'true'); // a grade acessível continua no DOM
  var esq = el('div', 'vl-lista'), trilho = el('div', 'vl-trilho');
  for (var v = 0; v < VOLTAS; v++) dados.forEach(function (d, i) {
    var p = el('div', 'vl-pilula', '<img src="' + d.img + '" alt="" width="30" height="30"><span>' + esc(d.nome) + '</span>');
    p.dataset.i = i;
    trilho.appendChild(p);
  });
  esq.appendChild(trilho);
  var dir = el('div', 'vl-palco');
  var cards = dados.map(function (d) {
    var c = el('article', 'vl-card',
      '<span class="vl-condicao">&#9656; ' + esc(d.condicao) + '</span>' +
      '<img src="' + d.img + '" alt="" width="480" height="480">' +
      '<h3>' + esc(d.nome) + '</h3><p>' + esc(d.texto) + '</p>' +
      '<span class="vl-tag"><img src="' + d.img + '" alt="" width="20" height="20">' + esc(d.nome) + '</span>');
    c.style.setProperty('--assento', ASSENTO[d.nome] || '#D1D7F2');
    dir.appendChild(c);
    return c;
  });
  vitrine.appendChild(esq); vitrine.appendChild(dir);
  grade.parentNode.insertBefore(vitrine, grade);
  grade.classList.add('leitores-acessivel');

  var pilulas = trilho.children, k = N; // k percorre a volta do meio: N..2N-1
  function alturaLinha() { return pilulas[1].offsetTop - pilulas[0].offsetTop; }
  function posicionar(anima) {
    trilho.style.transition = anima ? '' : 'none';
    var meio = esq.clientHeight / 2 - pilulas[0].offsetHeight / 2;
    trilho.style.transform = 'translateY(' + (meio - k * alturaLinha()) + 'px)';
    [].forEach.call(pilulas, function (p, j) { p.classList.toggle('ativa', j === k); });
    var a = k % N;
    cards.forEach(function (c, j) {
      var rel = ((j - a) % N + N) % N; if (rel > N / 2) rel -= N;
      c.dataset.pos = rel === 0 ? 'frente' : rel === -1 ? 'esq' : rel === 1 ? 'dir' : 'fundo';
    });
  }
  trilho.addEventListener('transitionend', function () {
    if (k >= 2 * N) { k -= N; posicionar(false); }
  });
  function parado() { return document.documentElement.classList.contains('pausado') || vitrine.matches(':hover'); }
  function passo() { if (!parado() && document.visibilityState === 'visible') { k++; posicionar(true); } }
  [].forEach.call(pilulas, function (p) {
    p.addEventListener('click', function () { k = N + Number(p.dataset.i); posicionar(true); });
  });
  addEventListener('resize', function () { posicionar(false); });
  posicionar(false);
  setInterval(passo, 2800);
})();
