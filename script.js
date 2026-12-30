const productDetails = {
  kanso: { title: "Kanso", description: "A full mobile editor for building information. Kanso brings geometry, structured data and documentation together without separating the model from the moment it is being made.", specs: ["Full editor", "Mobile-first", "BIM workspace"] },
  lumen: { title: "Lumen", description: "A real-time visualizer for seeing the work while it is still moving. Lumen gives the model light, material and atmosphere controls that stay close to the design decision.", specs: ["Realtime", "Scene editor", "Visual feedback"] }
};

const capabilityData = {
  model: { label: "Model", title: "Make the building understandable.", description: "Kanso keeps geometry, data and documentation in one place, so every element carries enough context to be useful.", items: ["Native mobile modeling", "Structured building information", "Direct, editable geometry"] },
  visualize: { label: "Visualize", title: "See the idea before it settles.", description: "Lumen turns a working model into a live scene, where light, material and atmosphere can be adjusted while the design is still open.", items: ["Realtime scene editing", "Light and material control", "Immediate visual feedback"] },
  decide: { label: "Decide", title: "Keep the next move visible.", description: "When the model and the image stay connected, the team can move from a question to a confident decision without losing the thread.", items: ["Connected product loop", "Clear design context", "A faster path to alignment"] }
};

function initTheme() {
  let savedTheme = "light";
  try { savedTheme = localStorage.getItem("morph-theme") || "light"; } catch (_) {}
  const applyTheme = (theme) => {
    document.documentElement.dataset.theme = theme;
    document.querySelectorAll("[data-theme-toggle]").forEach((toggle) => {
      const nextTheme = theme === "dark" ? "light" : "dark";
      toggle.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
      const label = toggle.querySelector("[data-theme-label]");
      if (label) label.textContent = nextTheme === "dark" ? "Dark" : "Light";
    });
  };
  applyTheme(savedTheme);
  document.querySelectorAll("[data-theme-toggle]").forEach((toggle) => toggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    try { localStorage.setItem("morph-theme", nextTheme); } catch (_) {}
  }));
}

function initSite() {
  if (!document.querySelector(".site-header") || document.body.dataset.siteInitialized === "true") return;
  document.body.dataset.siteInitialized = "true";
  initTheme();

  const modalBackdrop = document.querySelector("[data-modal-backdrop]");
  const productModal = document.querySelector("[data-product-modal]");
  const contactModal = document.querySelector("[data-contact-modal]");
  const modalTitle = document.querySelector("[data-modal-title]");
  const modalDescription = document.querySelector("[data-modal-description]");
  const modalSpecs = document.querySelector("[data-modal-specs]");
  const contactForm = document.querySelector("[data-contact-form]");
  const formSuccess = document.querySelector("[data-form-success]");

  const closeModal = () => {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("is-open");
    document.body.classList.remove("modal-open");
    window.setTimeout(() => { modalBackdrop.hidden = true; }, 150);
  };
  const openModal = (view, productKey = "kanso") => {
    if (!modalBackdrop) return;
    productModal.hidden = view !== "product";
    contactModal.hidden = view !== "contact";
    if (view === "product") {
      const product = productDetails[productKey];
      modalTitle.textContent = product.title;
      modalDescription.textContent = product.description;
      modalSpecs.innerHTML = product.specs.map((spec, index) => `<div class="modal-spec"><span>0${index + 1}</span><strong>${spec}</strong></div>`).join("");
    }
    modalBackdrop.hidden = false;
    document.body.classList.add("modal-open");
    requestAnimationFrame(() => modalBackdrop.classList.add("is-open"));
    modalBackdrop.querySelector(".modal-close")?.focus();
  };

  document.querySelectorAll("[data-product-open]").forEach((button) => button.addEventListener("click", () => openModal("product", button.dataset.productOpen)));
  document.querySelectorAll("[data-open-contact]").forEach((button) => button.addEventListener("click", () => openModal("contact")));
  document.querySelectorAll("[data-close-modal]").forEach((button) => button.addEventListener("click", closeModal));
  modalBackdrop?.addEventListener("click", (event) => { if (event.target === modalBackdrop) closeModal(); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape" && modalBackdrop && !modalBackdrop.hidden) closeModal(); });
  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    formSuccess.hidden = false;
    contactForm.reset();
    window.setTimeout(() => { formSuccess.hidden = true; closeModal(); }, 2600);
  });

  const menuButton = document.querySelector(".menu-button");
  const mobileNav = document.querySelector(".mobile-nav");
  menuButton?.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
  mobileNav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    mobileNav.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
  }));

  const capabilityTabs = document.querySelectorAll("[data-capability]");
  const capabilityLabel = document.querySelector("[data-capability-label]");
  const capabilityTitle = document.querySelector("[data-capability-title]");
  const capabilityDescription = document.querySelector("[data-capability-description]");
  const capabilityList = document.querySelector("[data-capability-list]");
  const capabilityVisual = document.querySelector("[data-capability-visual]");
  const setCapability = (key) => {
    const data = capabilityData[key];
    capabilityTabs.forEach((tab) => {
      const active = tab.dataset.capability === key;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    capabilityLabel.textContent = data.label;
    capabilityTitle.textContent = data.title;
    capabilityDescription.textContent = data.description;
    capabilityList.innerHTML = data.items.map((item) => `<li>${item}</li>`).join("");
    capabilityVisual.dataset.capabilityVisual = key;
  };
  capabilityTabs.forEach((tab) => tab.addEventListener("click", () => setCapability(tab.dataset.capability)));

  document.querySelector("[data-year]")?.replaceChildren(String(new Date().getFullYear()));
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); revealObserver.unobserve(entry.target); }
    }), { threshold: .12 });
    revealElements.forEach((element) => revealObserver.observe(element));
  } else revealElements.forEach((element) => element.classList.add("is-visible"));
}

document.addEventListener("components:ready", initSite);
document.addEventListener("DOMContentLoaded", initSite);
