/* Mostrar la insignia oficial de It's Complicated solo cuando la persona la solicita. */
(function () {
  "use strict";
  function init() {
    document.querySelectorAll(".lb-official-badge[data-itscomplicated]").forEach(function (holder) {
      const button = holder.querySelector(".lb-badge-reveal");
      const slot = holder.querySelector(".itscomplicated-badge, .itscomplicated-card");
      if (!button || !slot) return;
      button.addEventListener("click", function () {
        button.disabled = true;
        const type = holder.getAttribute("data-itscomplicated") === "card" ? "card" : "badge";
        const script = document.createElement("script");
        script.async = true;
        script.src = "https://complicated.life/api/embed/psychologist-psychoanalyst-lucila-bruzzo/" + type;
        script.onload = function () {
          button.hidden = true;
          slot.hidden = false;
          // El proveedor administra la visualización final del embed.
        };
        script.onerror = function () {
          button.disabled = false;
          button.querySelector(".lb-badge-subtitle").textContent = "No se pudo cargar. Intentá nuevamente.";
        };
        slot.hidden = false;
        holder.appendChild(script);
      }, { once: false });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
