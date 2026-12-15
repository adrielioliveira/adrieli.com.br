const root = document.documentElement;
const pauseButton = document.querySelector(".pause-button");
const topButton = document.querySelector(".top-button");
const projectCards = [...document.querySelectorAll(".research-card")];

function scrollToSection(sectionId) {
  document.getElementById(sectionId)?.scrollIntoView({
    behavior: root.classList.contains("motions-paused") ? "auto" : "smooth",
    block: "start",
  });
}

function selectProject(projectId) {
  projectCards.forEach((card) => {
    const selected = card.dataset.project === projectId;
    card.classList.toggle("is-selected", selected);
    if (card.tagName === "BUTTON") card.setAttribute("aria-pressed", String(selected));
  });
}

document.querySelectorAll("[data-scroll-to]").forEach((button) => {
  button.addEventListener("click", () => {
    scrollToSection(button.dataset.scrollTo);
  });
});

document.querySelectorAll("[data-project]").forEach((button) => {
  button.addEventListener("click", () => {
    selectProject(button.dataset.project);

    if (!button.classList.contains("research-card")) {
      scrollToSection("work");
    }
  });
});

pauseButton?.addEventListener("click", () => {
  const paused = root.classList.toggle("motions-paused");
  pauseButton.setAttribute("aria-pressed", String(paused));
  pauseButton.textContent = paused ? "Resume motions" : "Pause motions";
});

topButton?.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: root.classList.contains("motions-paused") ? "auto" : "smooth",
  });
});

/* Tela de carregamento: fica na tela até o site carregar por completo (página, imagens e fontes).
   Fica no mínimo 5 s e sai só depois disso. Aparece em toda visita. */
(function () {
  const raiz = document.documentElement;
  const loader = document.getElementById("loader");
  if (!loader) return;
  if (!raiz.classList.contains("carregando")) { loader.remove(); return; }
  // Enquanto o loader está na tela, o conteúdo por baixo é inerte: Tab e Enter não chegam aos links
  const fundo = [...document.body.children].filter((el) => el !== loader && el.tagName !== "SCRIPT");
  fundo.forEach((el) => { el.inert = true; });
  function sair() {
    loader.classList.add("saindo");
    const status = document.getElementById("loader-status");
    if (status) status.textContent = "";
    setTimeout(() => { raiz.classList.remove("carregando"); loader.remove(); fundo.forEach((el) => { el.inert = false; }); }, 950);
  }
  const paginaCarregada = document.readyState === "complete"
    ? Promise.resolve()
    : new Promise((ok) => addEventListener("load", ok, { once: true }));
  // Imagens lazy fora da tela só carregam ao rolar: esperar por elas travaria o loader
  const imagens = Promise.all([...document.images].filter((img) => img.loading !== "lazy").map((img) => img.complete ? null : new Promise((ok) => {
    img.addEventListener("load", ok, { once: true }); img.addEventListener("error", ok, { once: true });
  })));
  const fontes = document.fonts ? document.fonts.ready : Promise.resolve();
  const minimo = new Promise((ok) => setTimeout(ok, 5000));
  Promise.all([paginaCarregada, imagens, fontes, minimo]).then(sair);
})();

/* Olho do cartão de apresentação: a pupila acompanha o mouse, dentro da esclera */
(function () {
  const olho = document.querySelector(".eye-icon");
  const pupila = olho && olho.querySelector(".pupila");
  if (!pupila) return;
  const raio = 4.5; // unidades do SVG (raio da esclera menos o da pupila)
  const reduz = matchMedia("(prefers-reduced-motion: reduce)");
  let alvo = { x: 0, y: 0 }, atual = { x: 0, y: 0 }, quadro = 0;
  function mira(e) {
    const r = olho.getBoundingClientRect();
    const escala = r.width / 56;
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    const d = Math.hypot(dx, dy) || 1;
    const passo = raio * Math.min(1, d / 220) / escala;
    alvo = { x: (dx / d) * passo, y: (dy / d) * passo };
    if (!quadro) quadro = requestAnimationFrame(desenha);
  }
  function parado() { return reduz.matches || document.documentElement.classList.contains("motions-paused"); }
  function desenha() {
    quadro = 0;
    if (parado()) alvo = { x: 0, y: 0 };
    atual.x += (alvo.x - atual.x) * 0.25;
    atual.y += (alvo.y - atual.y) * 0.25;
    pupila.setAttribute("transform", "translate(" + atual.x.toFixed(2) + " " + atual.y.toFixed(2) + ")");
    if (Math.abs(alvo.x - atual.x) > 0.01 || Math.abs(alvo.y - atual.y) > 0.01) quadro = requestAnimationFrame(desenha);
  }
  addEventListener("pointermove", mira, { passive: true });
  document.addEventListener("mouseleave", () => { alvo = { x: 0, y: 0 }; if (!quadro) quadro = requestAnimationFrame(desenha); });
})();

/* Color perception: simulação de visão de cores, aberta pela aba do cabeçalho.
   O filtro vai no main, não no html, para o painel fixo não rolar com a página. */
(function () {
  const simulacoes = {
  typical: { nome: "Typical color vision", matriz: null },
  protanomaly: { nome: "Protanomaly", nota: "weak red", matriz: "0.576143 0.526292 -0.102434 0 0 0.057251 0.893141 0.049608 0 0 -0.001941 -0.024058 1.025999 0 0 0 0 0 1 0" },
  deuteranomaly: { nome: "Deuteranomaly", nota: "weak green", matriz: "0.683661 0.430323 -0.113984 0 0 0.140042 0.836251 0.023706 0 0 -0.005910 0.021470 0.984441 0 0 0 0 0 1 0" },
  tritanomaly: { nome: "Tritanomaly", nota: "weak blue", matriz: "1.127764 -0.038374 -0.089389 0 0 -0.039205 0.965404 0.073801 0 0 0.002367 0.345683 0.651950 0 0 0 0 0 1 0" },
  protanopia: { nome: "Protanopia", nota: "no red cones", matriz: "0.152286 1.052583 -0.204868 0 0 0.114503 0.786281 0.099216 0 0 -0.003882 -0.048116 1.051998 0 0 0 0 0 1 0" },
  deuteranopia: { nome: "Deuteranopia", nota: "no green cones", matriz: "0.367322 0.860646 -0.227968 0 0 0.280085 0.672501 0.047413 0 0 -0.011820 0.042940 0.968881 0 0 0 0 0 1 0" },
  tritanopia: { nome: "Tritanopia", nota: "no blue cones", matriz: "1.255528 -0.076749 -0.178779 0 0 -0.078411 0.930809 0.147602 0 0 0.004733 0.691367 0.303900 0 0 0 0 0 1 0" },
  achromatopsia: { nome: "Monochromacy", nota: "no color", matriz: "0.2126 0.7152 0.0722 0 0 0.2126 0.7152 0.0722 0 0 0.2126 0.7152 0.0722 0 0 0 0 0 1 0" },
  "blue-cone": { nome: "Blue cone monochromacy", nota: "approximation", matriz: "0.1 0.2 0.7 0 0 0.1 0.2 0.7 0 0 0.1 0.2 0.7 0 0 0 0 0 1 0" },
};
  const ns = "http://www.w3.org/2000/svg";
  const defs = document.createElementNS(ns, "svg");
  defs.setAttribute("aria-hidden", "true");
  defs.setAttribute("style", "position:absolute;width:0;height:0");
  Object.entries(simulacoes).forEach(([id, s]) => {
    if (!s.matriz) return;
    const f = document.createElementNS(ns, "filter");
    f.id = "sim-" + id;
    const mtx = document.createElementNS(ns, "feColorMatrix");
    mtx.setAttribute("type", "matrix");
    mtx.setAttribute("values", s.matriz);
    f.appendChild(mtx);
    defs.appendChild(f);
  });
  document.body.appendChild(defs);

  const pagina = document.querySelector("main.site-shell");
  // canvas de 1920px escalado à largura da janela (desktop), como nas páginas do TCC
  // Abaixo de 1920 não há zoom (layout fluido), então --z vale 1. Telas ultrawide (mais largas que 2,2:1, como 3440x1440): o zoom é limitado pela altura e o canvas fica centralizado; nunca abaixo de 1
  const zoomCanvas = () => {
    const d = document.documentElement;
    const w = d.clientWidth;
    // innerWidth decide como o media query (conta a barra de rolagem); o zoom usa a largura útil (clientWidth)
    d.style.setProperty("--z", innerWidth < 1920 ? 1 : Math.min(w / 1920, Math.max(1, d.clientHeight * 2.2 / 1920)));
  };
  zoomCanvas();
  window.addEventListener("resize", zoomCanvas);
  // a barra de rolagem vertical aparece quando o loader sai e não dispara resize: o ResizeObserver percebe a largura nova
  if ("ResizeObserver" in window) new ResizeObserver(zoomCanvas).observe(document.documentElement);
  const aba = document.querySelector(".tab-percepcao");
  const painel = document.createElement("div");
  painel.className = "sim-painel";
  painel.id = "sim-painel";
  painel.hidden = true;
  painel.innerHTML =
    '<fieldset><legend>See this page through a simulation</legend>' +
    '<p class="sim-ajuda">I use simulations to check my work. They are approximations and do not replace testing with individuals with color vision deficiency.</p>' +
    Object.entries(simulacoes)
      .map(([id, s]) => `<label><input type="radio" name="sim" value="${id}"${id === "typical" ? " checked" : ""}> ${s.nome}${s.nota ? ` <small>(${s.nota})</small>` : ""}</label>`)
      .join("") +
    "</fieldset>";
  document.body.append(painel);

  function aplicar(id) {
    const s = simulacoes[id] || simulacoes.typical;
    if (pagina) pagina.style.filter = s.matriz ? `url(#sim-${id})` : "";
    document.documentElement.classList.toggle("sim-ativo", !!s.matriz);
    const r = painel.querySelector(`input[value="${id}"]`);
    if (r) r.checked = true;
    try { sessionStorage.setItem("sim", id); } catch (e) {}
  }
  function abrirPainel(abrir) {
    painel.hidden = !abrir;
    if (aba) aba.setAttribute("aria-expanded", String(abrir));
  }
  if (aba) aba.addEventListener("click", () => abrirPainel(painel.hidden));
  painel.addEventListener("change", (e) => aplicar(e.target.value));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !painel.hidden) { abrirPainel(false); if (aba) aba.focus(); }
  });
  try { const salvo = sessionStorage.getItem("sim"); if (salvo) aplicar(salvo); } catch (e) {}

  /* Notificação ligada à aba: aparece uma vez por sessão */
  const aviso = document.querySelector(".convite");
  if (aviso) {
    let visto = false;
    try { visto = sessionStorage.getItem("convite") === "1"; } catch (e) {}
    const fechar = () => {
      aviso.hidden = true;
      try { sessionStorage.setItem("convite", "1"); } catch (e) {}
    };
    if (visto) aviso.hidden = true;
    else setTimeout(() => { aviso.hidden = false; }, 10000);
    aviso.querySelector(".convite-fechar").addEventListener("click", fechar);
    aviso.querySelector(".convite-texto").addEventListener("click", () => {
      fechar();
      abrirPainel(true);
      const primeiro = painel.querySelector('input[name="sim"]');
      if (primeiro) primeiro.focus();
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !aviso.hidden) fechar(); });
  }
})();

/* Alternador claro/escuro: troca data-tema, os ícones com versão escura e lembra a escolha */
(function () {
  const raiz = document.documentElement;
  const alternar = document.querySelector(".tema-alternar");
  if (!alternar) return;
  function aplicarTema(escuro) {
    raiz.dataset.tema = escuro ? "escuro" : "claro";
    alternar.setAttribute("aria-pressed", String(escuro));
    alternar.setAttribute("aria-label", escuro ? "Light theme" : "Dark theme");
    document.querySelectorAll("img[data-escuro]").forEach((img) => {
      if (!img.dataset.claro) img.dataset.claro = img.getAttribute("src");
      img.setAttribute("src", escuro ? img.dataset.escuro : img.dataset.claro);
    });
    try { localStorage.setItem("tema", escuro ? "escuro" : "claro"); } catch (e) {}
  }
  let escuro = false;
  try { escuro = localStorage.getItem("tema") === "escuro"; } catch (e) {}
  aplicarTema(escuro);
  alternar.addEventListener("click", () => aplicarTema(raiz.dataset.tema !== "escuro"));
})();
