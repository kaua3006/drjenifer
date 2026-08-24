/* ==========================================================================
   DRA. JENIFER ISIDORO — Interações
   Vanilla JS, sem dependências externas. Cada bloco é independente
   e só é ativado se os elementos correspondentes existirem na página.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initHeaderScroll();
  initMobileMenu();
  initScrollReveal();
  initResultsFilter();
  initTestimonialsCarousel();
  initFooterYear();
});

/* ---------- Header com sombra ao rolar ---------- */
function initHeaderScroll() {
  const header = document.getElementById("site-header");
  if (!header) return;

  const toggle = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
  toggle();
  window.addEventListener("scroll", toggle, { passive: true });
}

/* ---------- Menu lateral (drawer) mobile ---------- */
function initMobileMenu() {
  const toggleBtn = document.getElementById("menu-toggle");
  const nav = document.getElementById("main-nav");
  const backdrop = document.getElementById("nav-backdrop");
  if (!toggleBtn || !nav) return;

  const closeMenu = () => {
    nav.classList.remove("is-open");
    backdrop?.classList.remove("is-visible");
    document.body.classList.remove("nav-open");
    toggleBtn.setAttribute("aria-expanded", "false");
  };

  const openMenu = () => {
    nav.classList.add("is-open");
    backdrop?.classList.add("is-visible");
    document.body.classList.add("nav-open");
    toggleBtn.setAttribute("aria-expanded", "true");
  };

  toggleBtn.addEventListener("click", () => {
    nav.classList.contains("is-open") ? closeMenu() : openMenu();
  });

  backdrop?.addEventListener("click", closeMenu);
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });
}

/* ---------- Revelar elementos ao rolar (fade + slide up) ---------- */
function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );

  items.forEach((el) => observer.observe(el));
}

/* ---------- Filtro de categoria em Resultados ---------- */
function initResultsFilter() {
  const filterGroup = document.getElementById("results-filters");
  const grid = document.getElementById("results-grid");
  if (!filterGroup || !grid) return;

  const buttons = Array.from(filterGroup.querySelectorAll(".filter-tab"));
  const items = Array.from(grid.querySelectorAll(".result-card"));

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      buttons.forEach((b) => b.classList.toggle("is-active", b === button));
      button.setAttribute("aria-pressed", "true");
      buttons.filter((b) => b !== button).forEach((b) => b.setAttribute("aria-pressed", "false"));

      items.forEach((item) => {
        const matches = filter === "Todos" || item.dataset.category === filter;
        item.classList.toggle("is-hidden", !matches);
      });
    });
  });
}

/* ---------- Carrossel de depoimentos (fade entre citações) ---------- */
function initTestimonialsCarousel() {
  const viewport = document.getElementById("testimonial-viewport");
  const dotsWrap = document.getElementById("testi-dots");
  const prevBtn = document.getElementById("testi-prev");
  const nextBtn = document.getElementById("testi-next");
  if (!viewport || !dotsWrap) return;

  const slides = Array.from(viewport.querySelectorAll(".testimonial-slide"));
  let activeIndex = slides.findIndex((slide) => slide.classList.contains("is-active"));
  if (activeIndex < 0) activeIndex = 0;

  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Ver depoimento ${i + 1}`);
    if (i === activeIndex) dot.classList.add("is-active");
    dot.addEventListener("click", () => setActive(i));
    dotsWrap.appendChild(dot);
  });

  function setActive(index) {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("is-active", i === activeIndex));
    Array.from(dotsWrap.children).forEach((dot, i) => dot.classList.toggle("is-active", i === activeIndex));
  }

  prevBtn?.addEventListener("click", () => setActive(activeIndex - 1));
  nextBtn?.addEventListener("click", () => setActive(activeIndex + 1));
}

/* ---------- Ano atual no rodapé ---------- */
function initFooterYear() {
  const el = document.getElementById("ano-atual");
  if (el) el.textContent = new Date().getFullYear();
}
