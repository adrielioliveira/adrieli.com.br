/* Consentimento do Google Analytics. O gtag.js só é baixado depois do Accept (ver o <head> de cada página,
   carregarAnalytics); este banner só aparece enquanto não há escolha salva. */
(function () {
  var CHAVE = "consentimento";
  var salvo = null;
  try { salvo = localStorage.getItem(CHAVE); } catch (e) {}
  if (salvo === "aceito" || salvo === "recusado") return;

  var css = document.createElement("style");
  css.textContent =
    ".consentimento{position:fixed;right:16px;bottom:16px;z-index:950;max-width:340px;box-sizing:border-box;" +
    "padding:16px 18px;border-radius:20px;background:#26030A;color:#FFFFFF;border:1px solid rgba(255,255,255,.35);" +
    "font:400 15px/1.45 Urbanist,system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.25)}" +
    ".consentimento p{margin:0 0 12px}" +
    ".consentimento-botoes{display:flex;gap:8px;flex-wrap:wrap}" +
    ".consentimento button{min-height:44px;padding:0 18px;border-radius:999px;font:500 14px/1 'Space Mono',monospace;cursor:pointer}" +
    ".consentimento .aceitar{background:#CBEE2F;color:#26030A;border:1.5px solid #CBEE2F}" +
    ".consentimento .recusar{background:transparent;color:#FFFFFF;border:1.5px solid #FFFFFF}" +
    ".consentimento button:focus-visible{outline:3px solid #FFD283;outline-offset:3px}" +
    // Abaixo de 1100 o banner entra no fluxo, no topo: não cobre a barra de dica nem o botão de pausa, que ficam embaixo
    "@media (max-width:1099px){.consentimento{position:relative;right:auto;bottom:auto;max-width:none;margin:12px;box-shadow:none}}" +
    // No canvas (1920+) acompanha o zoom, como o botão de pausa e a dica
    "@media (min-width:1920px){.consentimento{zoom:var(--z,1)}}" +
    "@media print{.consentimento{display:none}}";
  document.head.appendChild(css);

  var caixa = document.createElement("div");
  caixa.className = "consentimento";
  caixa.setAttribute("role", "region");
  caixa.setAttribute("aria-label", "Analytics cookies");
  caixa.innerHTML =
    "<p>This site uses Google Analytics cookies to count visits. Do you allow them?</p>" +
    '<div class="consentimento-botoes"><button type="button" class="aceitar">Accept</button>' +
    '<button type="button" class="recusar">Decline</button></div>';

  function escolher(valor) {
    try { localStorage.setItem(CHAVE, valor); } catch (e) {}
    if (valor === "aceito") {
      if (typeof gtag === "function") gtag("consent", "update", { analytics_storage: "granted" });
      if (typeof window.carregarAnalytics === "function") window.carregarAnalytics();
    }
    var foco = caixa.contains(document.activeElement);
    caixa.remove();
    // Devolve o foco ao conteúdo para o teclado não ficar perdido
    if (foco) { var alvo = document.getElementById("conteudo"); if (alvo) { alvo.setAttribute("tabindex", "-1"); alvo.focus({ preventScroll: true }); } }
  }
  caixa.querySelector(".aceitar").addEventListener("click", function () { escolher("aceito"); });
  caixa.querySelector(".recusar").addEventListener("click", function () { escolher("recusado"); });

  // Logo depois do link "Skip to content", para o teclado alcançar o banner cedo
  var pular = document.querySelector(".pular");
  if (pular) pular.after(caixa); else document.body.prepend(caixa);
})();
