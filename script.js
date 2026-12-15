/* ==========================================================================
   DR. RENATO NAKAMURA — INTERAÇÕES DA LANDING PAGE
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initScrollReveal();
  initFaqAccordion();
  initVideoPreview();
  initClinicGallerySlots();
});

/**
 * Navegação mobile responsiva com controle de acessibilidade (aria-expanded).
 */
function initMobileNav() {
  const toggleBtn = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");

  if (!toggleBtn || !nav) return;

  const closeMenu = () => {
    toggleBtn.setAttribute("aria-expanded", "false");
    toggleBtn.setAttribute("aria-label", "Abrir menu de navegação");
    nav.classList.remove("is-open");
  };

  toggleBtn.addEventListener("click", () => {
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    toggleBtn.setAttribute("aria-expanded", String(!isExpanded));
    toggleBtn.setAttribute(
      "aria-label",
      isExpanded ? "Abrir menu de navegação" : "Fechar menu de navegação"
    );
    nav.classList.toggle("is-open", !isExpanded);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      closeMenu();
      toggleBtn.focus();
    }
  });
}

/**
 * Micro-interações suaves ao rolar a página (Scroll Reveal).
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal");
  if (!revealElements.length) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -36px 0px",
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/**
 * Acordeão interativo para a seção de Principais Dúvidas (#faq).
 */
function initFaqAccordion() {
  const accordion = document.getElementById("faq-accordion");
  if (!accordion) return;

  const items = Array.from(accordion.querySelectorAll(".faq-item"));

  const setItemState = (item, open) => {
    const trigger = item.querySelector(".faq-trigger");
    if (!trigger) return;
    item.classList.toggle("is-open", open);
    trigger.setAttribute("aria-expanded", String(open));
  };

  items.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", () => {
      const willOpen = trigger.getAttribute("aria-expanded") !== "true";

      items.forEach((otherItem) => {
        if (otherItem !== item) {
          setItemState(otherItem, false);
        }
      });

      setItemState(item, willOpen);
    });
  });
}

/**
 * Controle do espaço de vídeo: detecta arquivo padrão local (video-apresentacao.mp4)
 * e permite testar qualquer vídeo selecionado pelo usuário via input discreto.
 */
function initVideoPreview() {
  const stage = document.getElementById("video-stage");
  const video = document.getElementById("presentation-video");
  const fileInput = document.getElementById("video-file-input");
  const statusEl = document.getElementById("video-status");
  const clearBtn = document.getElementById("video-clear-btn");

  if (!stage || !video || !fileInput || !statusEl || !clearBtn) return;

  let activeObjectUrl = null;
  const defaultSource = video.querySelector("source");
  const defaultSrcValue = defaultSource ? defaultSource.getAttribute("src") : "";

  const revokeActiveUrl = () => {
    if (activeObjectUrl) {
      URL.revokeObjectURL(activeObjectUrl);
      activeObjectUrl = null;
    }
  };

  const showEmptyOverlay = (message) => {
    stage.classList.remove("has-video");
    statusEl.textContent = message;
  };

  video.addEventListener("loadedmetadata", () => {
    stage.classList.add("has-video");
    if (!activeObjectUrl) {
      statusEl.textContent = "Reproduzindo vídeo padrão do consultório";
    }
  });

  if (defaultSource) {
    defaultSource.addEventListener("error", () => {
      if (!activeObjectUrl) {
        showEmptyOverlay("Aguardando arquivo de vídeo local");
      }
    });
  }

  fileInput.addEventListener("change", (event) => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    revokeActiveUrl();
    activeObjectUrl = URL.createObjectURL(file);

    video.src = activeObjectUrl;
    video.load();
    stage.classList.add("has-video");
    statusEl.textContent = `Pré-visualização: ${file.name}`;
    clearBtn.classList.remove("hidden");
  });

  clearBtn.addEventListener("click", () => {
    revokeActiveUrl();
    fileInput.value = "";
    video.pause();
    video.removeAttribute("src");

    if (defaultSource && defaultSrcValue) {
      defaultSource.setAttribute("src", defaultSrcValue);
    }

    video.load();
    clearBtn.classList.add("hidden");
    showEmptyOverlay("Nenhum vídeo local selecionado");
  });
}

/**
 * Pré-visualização local para os 3 slots vazios da galeria do consultório (#consultorio).
 */
function initClinicGallerySlots() {
  const slots = document.querySelectorAll(".media-slot");
  if (!slots.length) return;

  slots.forEach((slot) => {
    const input = slot.querySelector(".slot-file-input");
    const previewImg = slot.querySelector(".slot-preview");
    const resetBtn = slot.querySelector(".slot-reset-btn");

    if (!input || !previewImg || !resetBtn) return;

    let objectUrl = null;

    const clearSlot = () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
        objectUrl = null;
      }
      input.value = "";
      previewImg.removeAttribute("src");
      previewImg.classList.add("hidden");
      resetBtn.classList.add("hidden");
      slot.classList.remove("is-filled");
    };

    input.addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;

      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }

      objectUrl = URL.createObjectURL(file);
      previewImg.src = objectUrl;
      previewImg.classList.remove("hidden");
      resetBtn.classList.remove("hidden");
      slot.classList.add("is-filled");
    });

    resetBtn.addEventListener("click", clearSlot);
  });
}
