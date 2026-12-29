/* NEXORA DIGITAL STUDIO. JavaScript puro, sin dependencias ni almacenamiento de datos. */
(() => {
  "use strict";

  // Número de WhatsApp: código de país y número, solo dígitos.
  const WHATSAPP = "529514729128";
  const waUrl = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

  document.documentElement.classList.add("js");

  document.querySelectorAll("[data-wa]").forEach((link) => {
    link.href = waUrl(link.dataset.wa);
    link.target = "_blank";
    link.rel = "noopener";
  });

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  // Menú móvil
  const button = document.querySelector(".menu-btn");
  const nav = document.querySelector("#menu");
  if (button && nav) {
    const setMenu = (open) => {
      nav.classList.toggle("open", open);
      button.setAttribute("aria-expanded", String(open));
      button.textContent = open ? "Cerrar" : "Menú";
    };
    button.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); button.focus(); }
    });
  }

  // Formularios que preparan un mensaje de WhatsApp (sitio principal y demostraciones)
  document.querySelectorAll("form[id]").forEach((form) => {
    const status = form.querySelector("[role=status]");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fields = [...form.querySelectorAll("input, select, textarea")];
      fields.forEach((f) => {
        if (f.type !== "date") f.setCustomValidity(f.required && !f.value.trim() ? "Completa este campo." : "");
      });
      if (!form.reportValidity()) return;

      const lines = fields.map((f) => `${f.labels[0].textContent.trim()}: ${f.value.trim()}`);
      const intro = form.dataset.intro || "Hola NEXORA, quiero solicitar una cotización.";
      const url = waUrl([intro, ...lines].join("\n"));
      window.open(url, "_blank", "noopener");

      const link = document.createElement("a");
      Object.assign(link, { href: url, target: "_blank", rel: "noopener", textContent: "Si no se abrió, toca aquí." });
      status.replaceChildren("Mensaje preparado. Envíalo desde WhatsApp. ", link);
    });
    form.addEventListener("input", (e) => e.target.setCustomValidity(""));
  });

  // Filtros por categoría (demostraciones)
  const filters = document.querySelectorAll("[data-filter]");
  filters.forEach((b) => b.addEventListener("click", () => {
    filters.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    document.querySelectorAll("[data-cat]").forEach((item) => {
      item.hidden = b.dataset.filter !== "todo" && item.dataset.cat !== b.dataset.filter;
    });
  }));
})();
