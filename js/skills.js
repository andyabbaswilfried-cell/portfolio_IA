// Charger le décor un peu avant l'arrivée sur la fiche, puis arrêter l'observation.
const club = document.querySelector(".club");
if (club && "IntersectionObserver" in window) {
  const field = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    club.classList.add("field-ready");
    field.disconnect();
  }, { rootMargin: "160px 0px" });
  field.observe(club);
} else {
  club?.classList.add("field-ready");
}

// Le texte HTML reste lisible et à jour même si JavaScript est désactivé.
for (const level of document.querySelectorAll(".skills .level")) {
  const match = level.textContent.trim().match(/^(\d+(?:[.,]\d+)?)\s*\/\s*3\s+PV$/i);
  if (!match) continue;
  const score = Number(match[1].replace(",", "."));
  if (score > 3) continue;

  const bar = document.createElement("span");
  bar.className = "health-bar";
  bar.setAttribute("aria-hidden", "true");
  bar.style.setProperty("--fill", `${100 * score / 3}%`);
  level.after(bar);
}
