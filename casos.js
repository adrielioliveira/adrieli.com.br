/* Mecanismo do TCC nas páginas de caso:
   - grupos de diagnóstico (Problem, Decision, Evidence, Result) viram pílulas com seta e painel, como na paleta;
   - cartões de conteúdo expansível (ex.: as variáveis da pesquisa) abrem como as caixas do contexto, uma de cada vez. */
(function () {
  var MASCARA = { claro: 'assets/tcc/seta-paleta.svg', escuro: 'assets/tcc/seta-contexto-2.svg' };

  function seta(imagem, cor) {
    var s = document.createElement('span');
    s.className = 'tcc-seta-abre caso-seta';
    s.setAttribute('aria-hidden', 'true');
    var img = document.createElement('img');
    img.className = 'tcc-seta-pilula'; img.alt = ''; img.src = imagem;
    var setinha = document.createElement('span');
    setinha.className = 'tcc-seta-setinha';
    s.appendChild(img); s.appendChild(setinha);
    if (cor) s.style.setProperty('--seta-cor', cor);
    return s;
  }

  // 1) Diagnóstico: pílulas + painel
  document.querySelectorAll('.pder').forEach(function (grupo, gi) {
    var itens = Array.prototype.filter.call(grupo.children, function (c) { return c.classList.contains('pder-item'); });
    if (!itens.length) return;
    var linha = document.createElement('div'); linha.className = 'caso-pilulas';
    var painel = document.createElement('div'); painel.className = 'caso-painel'; painel.hidden = true;
    painel.id = 'caso-painel-' + gi;
    var botoes = [];
    itens.forEach(function (item, i) {
      var tag = item.querySelector('.pder-tag');
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'caso-pilula';
      b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', painel.id);
      b.appendChild(document.createTextNode(tag ? tag.textContent.trim() : 'Item ' + (i + 1)));
      b.appendChild(seta(MASCARA.claro));
      linha.appendChild(b); botoes.push(b);
      b.addEventListener('click', function () { abrir(i); });
    });
    function abrir(i) {
      if (!painel.hidden && painel.dataset.i === String(i)) {
        painel.hidden = true; botoes[i].setAttribute('aria-expanded', 'false'); return;
      }
      painel.innerHTML = itens[i].innerHTML;
      painel.dataset.i = String(i);
      painel.hidden = false;
      botoes[i].classList.add('animar');
      botoes.forEach(function (b, k) { b.setAttribute('aria-expanded', String(k === i)); });
    }
    grupo.parentNode.insertBefore(linha, grupo);
    grupo.parentNode.insertBefore(painel, grupo.nextSibling);
    grupo.hidden = true;
  });

  // 2) Conteúdo expansível: cartões com título e texto, uma caixa aberta por vez
  document.querySelectorAll('.variavel').forEach(function (cartao, i) {
    var h = cartao.querySelector('h3'), p = cartao.querySelector('p');
    if (!h || !p || cartao.dataset.caso) return;
    cartao.dataset.caso = '1';
    var id = 'caso-caixa-' + i;
    var escuro = cartao.classList.contains('bg-roxo');
    var bot = document.createElement('button');
    bot.type = 'button'; bot.className = 'caso-caixa-botao';
    bot.setAttribute('aria-expanded', 'false'); bot.setAttribute('aria-controls', id);
    var nome = document.createElement('span'); nome.textContent = h.textContent.trim();
    bot.appendChild(nome);
    bot.appendChild(seta(escuro ? 'assets/tcc/seta-contexto-2.svg' : 'assets/tcc/seta-paleta.svg', escuro ? '#d1d7f2' : '#26030a'));
    var novoH = document.createElement('h3'); novoH.className = 'caso-caixa-h'; novoH.appendChild(bot);
    var corpo = document.createElement('div'); corpo.className = 'caso-caixa-texto'; corpo.id = id;
    var dentro = document.createElement('div'); dentro.appendChild(p); corpo.appendChild(dentro);
    h.replaceWith(novoH);
    novoH.after(corpo);
    bot.addEventListener('click', function () {
      var grupo = cartao.parentElement;
      var abrindo = bot.getAttribute('aria-expanded') !== 'true';
      Array.prototype.forEach.call(grupo.querySelectorAll('.variavel'), function (outro) {
        outro.classList.remove('aberto');
        var b2 = outro.querySelector('.caso-caixa-botao');
        if (b2) b2.setAttribute('aria-expanded', 'false');
      });
      if (abrindo) { cartao.classList.add('aberto'); bot.setAttribute('aria-expanded', 'true'); }
      bot.classList.add('animar');
    });
  });
})();
