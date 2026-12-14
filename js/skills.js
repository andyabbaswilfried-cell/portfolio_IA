// Le texte HTML reste lisible et à jour même si JavaScript est désactivé.
for (const level of document.querySelectorAll(".skills .level")) {
  const [score, maximum] = level.textContent.trim().replace(",", ".").split("/").map(Number);
  if (maximum !== 3 || !(score >= 0 && score <= maximum)) continue;

  const shields = document.createElement("span");
  shields.className = "shields";
  shields.setAttribute("aria-hidden", "true");
  shields.style.setProperty("--fill", `${100 * score / maximum}%`);
  level.append(shields);
}
