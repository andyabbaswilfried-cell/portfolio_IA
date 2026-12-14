// Le texte HTML reste lisible et à jour même si JavaScript est désactivé.
for (const level of document.querySelectorAll(".skills .level")) {
  const match = level.textContent.trim().match(/^(\d+(?:[.,]\d+)?)\/3 PV$/);
  if (!match) continue;
  const score = Number(match[1].replace(",", "."));
  if (score > 3) continue;

  const bar = document.createElement("span");
  bar.className = "health-bar";
  bar.setAttribute("aria-hidden", "true");
  bar.style.setProperty("--fill", `${100 * score / 3}%`);
  level.after(bar);
}
