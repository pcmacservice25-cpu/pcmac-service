const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

const waLink = (message) =>
  `https://wa.me/${SITE.phoneIntl}?text=${encodeURIComponent(message)}`;

const money = (n) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
  }).format(n);

const escapeAttr = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

/* ---------- Datos del sitio ---------- */
$$("[data-site]").forEach((el) => {
  const key = el.dataset.site;
  if (key === "wa") el.href = waLink("Hola PC Mac Service, quiero cotizar una reparación.");
  if (key === "maps") el.href = SITE.mapsUrl;
  if (key === "instagram") el.href = SITE.instagram;
  if (key === "email") {
    el.href = `mailto:${SITE.email}`;
    el.textContent = SITE.email;
  }
  if (key === "phone") el.textContent = SITE.phoneDisplay;
  if (key === "address") el.textContent = SITE.address;
  if (key === "hours") el.textContent = SITE.hours;
  if (key === "city") el.textContent = SITE.city;
});

/* ---------- Catálogo ---------- */
const tabsEl = $("#catalogTabs");
const gridEl = $("#catalogGrid");
let activeCategory = CATALOG[0].id;

function renderTabs() {
  tabsEl.innerHTML = CATALOG.map(
    (cat) => `
      <button class="tab ${cat.id === activeCategory ? "active" : ""}"
        data-tab="${cat.id}" role="tab" aria-selected="${cat.id === activeCategory}">
        ${cat.label}
      </button>`
  ).join("");
}

function renderCatalog() {
  const cat = CATALOG.find((c) => c.id === activeCategory);
  if (!cat) return;

  gridEl.innerHTML = cat.items.map((item) => {
    const hasPrice = typeof item.price === "number" && item.price > 0;
    const price = hasPrice
      ? `<div class="price">${money(item.price)} <small>COP</small></div>`
      : `<div class="price consult">Consultar precio</div>`;
    const msg = `Hola PC Mac Service, quiero cotizar: ${item.name} (${item.note}). ¿Me confirman precio y disponibilidad?`;

    return `
      <article class="part reveal visible">
        <h3>${item.name}</h3>
        <p class="note">${item.note}</p>
        ${price}
        <button class="part-cta" data-wa="${escapeAttr(msg)}">
          Cotizar
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </button>
      </article>`;
  }).join("");
}

if (tabsEl && gridEl) {
  renderTabs();
  renderCatalog();

  tabsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-tab]");
    if (!btn) return;
    activeCategory = btn.dataset.tab;
    renderTabs();
    renderCatalog();
  });
}

/* ---------- WhatsApp: cualquier elemento con data-wa ---------- */
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-wa]");
  if (!el) return;
  e.preventDefault();
  window.open(waLink(el.dataset.wa), "_blank", "noopener");
});

/* ---------- Formulario de modelo ---------- */
const modelForm = $("#modelForm");
if (modelForm) {
  modelForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const model = $("#modelInput").value.trim();
    const service = $("#serviceSelect").value;
    const name = $("#nameInput").value.trim();
    const error = $("#modelError");

    if (!model) {
      error.textContent = "Escribe el modelo de tu equipo.";
      $("#modelInput").focus();
      return;
    }
    if (!/^m/i.test(model)) {
      error.textContent = "El modelo debe empezar con M. Está en la parte inferior del equipo.";
      $("#modelInput").focus();
      return;
    }

    error.textContent = "";
    let msg = "Hola PC Mac Service, quiero cotizar:\n\n";
    msg += `Modelo: ${model}\n`;
    msg += `Servicio: ${service}\n`;
    if (name) msg += `Nombre: ${name}\n`;
    msg += "\n¿Me confirman precio y disponibilidad?";
    window.open(waLink(msg), "_blank", "noopener");
  });
}

/* ---------- Nav con fondo al hacer scroll ---------- */
const nav = $("#nav");
if (nav) {
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 10);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ---------- Animaciones de entrada ---------- */
const revealEls = $$(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}

/* ---------- Año ---------- */
const yearEl = $("#year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
