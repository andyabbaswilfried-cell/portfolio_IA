// La valeur affichée et la valeur copiée proviennent de la même variable CSS.
const feedback = document.querySelector(".feedback");

for (const swatch of document.querySelectorAll(".swatches li")) {
  const hex = getComputedStyle(swatch).getPropertyValue("--color").trim();
  const label = document.createElement("code");
  label.textContent = hex;
  swatch.append(label);

  if (!navigator.clipboard?.writeText) continue;

  const button = document.createElement("button");
  button.type = "button";
  button.setAttribute("aria-label", `Copier ${hex}`);
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(hex);
      feedback.textContent = `${hex} copié dans le presse-papiers.`;
    } catch {
      feedback.textContent = `Copie automatique indisponible. Code à copier manuellement : ${hex}`;
    }
  });
  swatch.append(button);
}
