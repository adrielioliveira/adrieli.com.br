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
