// Réserver la place du menu avant le premier affichage sur mobile.
document.documentElement.classList.add("with-menu");

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".toggle");
  const navigation = document.getElementById(toggle.getAttribute("aria-controls"));
  const header = toggle.closest("header");
  let compact;

  function setExpanded(open) {
    toggle.setAttribute("aria-expanded", String(open));
  }

  // Le CSS décide de la disposition. Conserver le focus si sa cible disparaît.
  function syncMenu() {
    const next = getComputedStyle(header).getPropertyValue("--compact").trim() === "1";
    if (next === compact) return;
    compact = next;
    const active = document.activeElement;
    header.classList.toggle("compact", compact);
    if (compact && navigation.contains(active)) {
      toggle.focus();
    } else if (!compact && active === toggle) {
      navigation.querySelector("a").focus();
    }
    setExpanded(false);
  }

  syncMenu();
  document.documentElement.classList.add("menu-ready");
  window.addEventListener("resize", syncMenu);

  toggle.addEventListener("click", () => {
    setExpanded(toggle.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setExpanded(false);
      toggle.focus();
    }
  });

  document.addEventListener("click", event => {
    if (!toggle.contains(event.target)) setExpanded(false);
  });
});
