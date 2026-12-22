/* ==========================================================================
   DR. RENATO NAKAMURA — INTERAÇÕES DA LANDING PAGE
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initScrollReveal();
  initScrollDynamics();
  initFaqAccordion();
  initVideoGallery();
  initClinicGallerySlots();
  initCopyPhone();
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
 * Controle da grade de vídeos (#video): ativa controles e reprodução ao clicar
 * no banner e pausa automaticamente os demais players para evitar sobreposição.
 */
function initVideoGallery() {
  const frames = Array.from(document.querySelectorAll(".video-poster-frame"));
  if (!frames.length) return;

  const videos = frames
    .map((frame) => frame.querySelector(".vertical-video"))
    .filter(Boolean);

  frames.forEach((frame) => {
    const video = frame.querySelector(".vertical-video");
    const overlayBtn = frame.querySelector(".video-play-overlay");
    if (!video || !overlayBtn) return;

    const startVideo = () => {
      videos.forEach((otherVideo) => {
        if (otherVideo !== video && !otherVideo.paused) {
          otherVideo.pause();
        }
      });

      frame.classList.add("is-activated");
      video.controls = true;
      video.play().catch(() => {
        // Caso o navegador bloqueie autoplay programático, controles permanecem visíveis
      });
    };

    overlayBtn.addEventListener("click", startVideo);

    video.addEventListener("play", () => {
      frame.classList.add("is-activated");
      video.controls = true;
      videos.forEach((otherVideo) => {
        if (otherVideo !== video && !otherVideo.paused) {
          otherVideo.pause();
        }
      });
    });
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
      showToast("Imagem carregada na pré-visualização.", "success");
    });

    resetBtn.addEventListener("click", () => {
      clearSlot();
      showToast("Imagem removida do quadro.", "info");
    });
  });
}

/**
 * Exibe notificação flutuante discreta para feedbacks visuais de interação.
 */
let toastTimeoutId = null;

function showToast(message, variant = "info") {
  const toast = document.getElementById("ui-toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.remove("is-success", "is-info", "is-visible");
  toast.classList.add(variant === "success" ? "is-success" : "is-info");

  // Reinicia transição caso já esteja visível
  void toast.offsetWidth;
  toast.classList.add("is-visible");

  if (toastTimeoutId) {
    clearTimeout(toastTimeoutId);
  }

  toastTimeoutId = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 3400);
}

/**
 * Efeito Parallax suave em camadas, barra de progresso de leitura e link ativo na navbar.
 */
function initScrollDynamics() {
  const header = document.querySelector(".site-header");
  const progressBar = document.getElementById("scroll-progress-bar");
  const parallaxItems = Array.from(document.querySelectorAll("[data-parallax]"));
  const navLinks = Array.from(document.querySelectorAll(".nav-link[href^='#']"));
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute("href").slice(1);
      const target = document.getElementById(id);
      return target ? { link, target } : null;
    })
    .filter(Boolean);

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  let ticking = false;

  const updateOnScroll = () => {
    ticking = false;
    const scrollY = window.scrollY || window.pageYOffset;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    if (header) {
      header.classList.toggle("is-scrolled", scrollY > 18);
    }

    if (progressBar && docHeight > 0) {
      const progress = Math.min(1, Math.max(0, scrollY / docHeight));
      progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
    }

    if (sections.length) {
      const marker = scrollY + 140;
      let activeEntry = null;
      sections.forEach((entry) => {
        if (entry.target.offsetTop <= marker) {
          activeEntry = entry;
        }
      });
      sections.forEach((entry) => {
        entry.link.classList.toggle("is-active", entry === activeEntry);
      });
    }

    if (!prefersReducedMotion && parallaxItems.length) {
      const viewportCenter = window.innerHeight / 2;
      parallaxItems.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || "0");
        if (!speed) return;
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > window.innerHeight + 120) return;

        const elCenter = rect.top + rect.height / 2;
        const offsetFromCenter = elCenter - viewportCenter;
        const rawShift = -offsetFromCenter * speed;
        const clampedShift = Math.max(-42, Math.min(42, rawShift));
        el.style.setProperty("--parallax-y", `${clampedShift.toFixed(2)}px`);
      });
    }
  };

  const requestTick = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateOnScroll);
    }
  };

  updateOnScroll();
  window.addEventListener("scroll", requestTick, { passive: true });
  window.addEventListener("resize", requestTick, { passive: true });
}

/**
 * Botão de cópia rápida do telefone do consultório com feedback visual.
 */
function initCopyPhone() {
  const copyBtns = document.querySelectorAll("[data-copy-phone]");
  if (!copyBtns.length) return;

  copyBtns.forEach((btn) => {
    const labelSpan = btn.querySelector("span");
    const defaultLabel = labelSpan ? labelSpan.textContent : "Copiar";
    let resetTimer = null;

    btn.addEventListener("click", async () => {
      const phone = btn.getAttribute("data-copy-phone") || "";
      if (!phone) return;

      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(phone);
        } else {
          const tempInput = document.createElement("input");
          tempInput.value = phone;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand("copy");
          document.body.removeChild(tempInput);
        }

        btn.classList.add("is-copied");
        if (labelSpan) labelSpan.textContent = "Copiado ✓";
        showToast(`Telefone ${phone} copiado.`, "success");

        if (resetTimer) clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          btn.classList.remove("is-copied");
          if (labelSpan) labelSpan.textContent = defaultLabel;
        }, 2200);
      } catch {
        showToast(`Telefone do Instituto: ${phone}`, "info");
      }
    });
  });
}
