/* Mecanismo do TCC nas páginas de caso:
   - grupos de diagnóstico (Problem, Decision, Evidence, Result) abrem no próprio cartão, como o Objective do TCC;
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

  // 1) Diagnóstico: cada cartão abre no próprio lugar, como o Objective do TCC (uma caixa aberta por vez)
  // .pder-aberta: as colunas ficam abertas, sem botão (Sensa, Rudauana, Territories)
  document.querySelectorAll(".pder:not(.pder-aberta)").forEach(function (grupo, gi) {
    var itens = Array.prototype.filter.call(grupo.children, function (c) { return c.classList.contains("pder-item"); });
    var caixas = [];
    itens.forEach(function (item, i) {
      var tag = item.querySelector(".pder-tag"), paragrafos = Array.prototype.filter.call(item.children, function (c) { return c.tagName === "P"; });
      if (!tag || !paragrafos.length) return;
      var id = "pder-" + gi + "-" + i;
      var texto = document.createElement("div"); texto.className = "pder-texto";
      var dentro = document.createElement("div"); dentro.className = "pder-texto-dentro";
      paragrafos[0].id = id; paragrafos[0].parentNode.insertBefore(texto, paragrafos[0]);
      paragrafos.forEach(function (pg) { dentro.appendChild(pg); }); texto.appendChild(dentro);
      var b = document.createElement("button");
      b.type = "button"; b.className = "pder-tag pder-cabeca";
      b.setAttribute("aria-expanded", "false"); b.setAttribute("aria-controls", id);
      b.appendChild(document.createTextNode(tag.textContent.trim()));
      b.appendChild(seta(MASCARA.claro));
      tag.replaceWith(b);
      caixas.push({ item: item, botao: b });
      b.addEventListener("click", function () {
        var abrir = item.classList.contains("aberto") === false;
        caixas.forEach(function (c) { c.item.classList.remove("aberto"); c.botao.setAttribute("aria-expanded", "false"); });
        b.classList.add("animar");
        if (abrir) { item.classList.add("aberto"); b.setAttribute("aria-expanded", "true"); }
      });
    });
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
