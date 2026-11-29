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
    card.setAttribute("aria-pressed", String(selected));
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
  pauseButton.textContent = paused ? "Resume Motions" : "Pause Motions";
});

topButton?.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: root.classList.contains("motions-paused") ? "auto" : "smooth",
  });
});

/* Tela de carregamento: fica no mínimo 1,5 s, sai quando a página termina
   de carregar (no máximo 3,5 s) ou no primeiro clique/tecla. Marca a visita. */
(function () {
  const raiz = document.documentElement;
  const loader = document.getElementById("loader");
  if (!loader || !raiz.classList.contains("carregando")) return;
  try { sessionStorage.setItem("intro", "1"); } catch (e) {}
  const inicio = performance.now();
  let saiu = false;
  function sair() {
    if (saiu) return;
    saiu = true;
    loader.classList.add("saindo");
    const status = document.getElementById("loader-status");
    if (status) status.textContent = "";
    setTimeout(() => { raiz.classList.remove("carregando"); loader.remove(); }, 950);
  }
  const quandoPronto = () => setTimeout(sair, Math.max(0, 1700 - (performance.now() - inicio)));
  if (document.readyState === "complete") quandoPronto();
  else addEventListener("load", quandoPronto, { once: true });
  setTimeout(sair, 3500);
  loader.addEventListener("click", sair);
  addEventListener("keydown", sair, { once: true });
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
