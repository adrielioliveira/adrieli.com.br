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
