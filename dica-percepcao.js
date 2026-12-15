/* Dica única sobre a percepção de cor nas páginas de caso. Aparece depois de alguns segundos e
   não volta na mesma sessão. Clicar nela abre o painel de simulações, como o botão da barra. */
(function () {
  var CHAVE = "dica-percepcao";
  var visto = false;
  try { visto = sessionStorage.getItem(CHAVE) === "1"; } catch (e) {}
  if (visto) return;

  var dica = document.createElement("aside");
  dica.className = "dica-percepcao";
  dica.setAttribute("aria-label", "Color Perception tip");
  dica.hidden = true;
  dica.innerHTML =
    '<button type="button" class="dica-texto">See this page through other types of color vision. Try the color perception simulations.</button>' +
    '<button type="button" class="dica-fechar" aria-label="Close tip">&times;</button>';
  document.body.appendChild(dica);

  function fechar() {
    dica.hidden = true;
    try { sessionStorage.setItem(CHAVE, "1"); } catch (e) {}
  }

  function abrirPainel() {
    var botoes = [].slice.call(document.querySelectorAll(".sim-botao, #tcc-percepcao"));
    var visivel = botoes.filter(function (b) { return b.getBoundingClientRect().width > 0; })[0];
    fechar();
    if (visivel) visivel.click();
  }

  dica.querySelector(".dica-texto").addEventListener("click", abrirPainel);
  dica.querySelector(".dica-fechar").addEventListener("click", fechar);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !dica.hidden) fechar();
  });

  /* Some ao rolar a página (depois de 1,5 s visível), para não cobrir o conteúdo enquanto a pessoa lê */
  var desde = 0;
  document.addEventListener("scroll", function () {
    if (!dica.hidden && desde && Date.now() - desde > 1500) fechar();
  }, { capture: true, passive: true });

  setTimeout(function () { dica.hidden = false; desde = Date.now(); }, 6000);
})();
