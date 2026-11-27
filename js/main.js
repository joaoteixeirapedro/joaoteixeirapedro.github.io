(() => {
  "use strict";

  let i18n;

  function translate(key, fallback, values = {}) {
    return i18n?.t(key, values) || fallback.replace(/\{(\w+)\}/g, (match, name) => (
      Object.hasOwn(values, name) ? String(values[name]) : match
    ));
  }

  function initLanguage() {
    i18n?.init();
  }

  function initMobileMenu() {
    const button = document.querySelector("[data-menu-toggle]");
    const navigation = document.getElementById(button?.getAttribute("aria-controls"));
    const header = document.querySelector(".site-header");
    if (!button || !navigation || !header || !window.matchMedia) return;
    const mobile = window.matchMedia("(max-width: 47.999rem)");
    let open = false;

    function updateLabel() {
      const key = mobile.matches && open ? "nav.closeMenu" : "nav.openMenu";
      button.setAttribute("data-i18n-aria-label", key);
      button.setAttribute("aria-label", translate(key,
        open ? "Fechar menu de navegação" : "Abrir menu de navegação"));
    }

    function setOpen(requested, restoreFocus = false) {
      open = mobile.matches && requested;
      navigation.hidden = mobile.matches && !open;
      button.setAttribute("aria-expanded", String(!mobile.matches || open));
      updateLabel();
      if (restoreFocus) button.focus();
    }

    function syncLayout() {
      const focusWasInMenu = navigation.contains(document.activeElement);
      const focusWasOnButton = document.activeElement === button;
      setOpen(false, mobile.matches && focusWasInMenu);
      if (!mobile.matches && focusWasOnButton) {
        navigation.querySelector("a")?.focus();
      }
    }

    button.addEventListener("click", () => setOpen(!open));
    navigation.addEventListener("click", (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link || !mobile.matches) return;
      setOpen(false);
      const target = document.getElementById(link.hash.slice(1));
      if (target) {
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobile.matches && open) {
        setOpen(false, true);
      }
    });
    document.addEventListener("click", (event) => {
      if (mobile.matches && open && !header.contains(event.target)) {
        setOpen(false, navigation.contains(document.activeElement));
      }
    });
    mobile.addEventListener("change", syncLayout);
    document.addEventListener("portfolio:languagechange", updateLabel);
    button.disabled = false;
    document.documentElement.classList.add("js-menu-ready");
    syncLayout();
  }

  function initProjectFilters() {
    const buttons = Array.from(document.querySelectorAll("[data-filter]"));
    const cards = Array.from(document.querySelectorAll(".project-card[data-category]"));
    const status = document.querySelector("[data-project-status]");
    const empty = document.querySelector("[data-project-empty]");
    if (!buttons.length || !cards.length || !status) return;
    let selected = "all";

    function updateStatus() {
      const count = cards.filter((card) => !card.hidden).length;
      const key = count === 1 ? "projects.countOne" : "projects.countOther";
      status.textContent = translate(key,
        count === 1 ? "{count} projeto exibido." : "{count} projetos exibidos.", { count });
      if (empty) empty.hidden = count > 0;
    }

    function applyFilter(category) {
      if (!buttons.some((button) => button.dataset.filter === category)) return;
      selected = category;
      cards.forEach((card) => {
        card.hidden = selected !== "all" && card.dataset.category !== selected;
      });
      buttons.forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.filter === selected));
      });
      updateStatus();
      document.dispatchEvent(new Event("portfolio:filterchange"));
    }

    buttons.forEach((button) => {
      button.addEventListener("click", () => applyFilter(button.dataset.filter));
    });
    document.addEventListener("portfolio:languagechange", updateStatus);
    const note = document.getElementById("filter-note");
    if (note) note.hidden = true;
    document.querySelector("[data-project-filters]")?.setAttribute("aria-describedby", status.id);
    applyFilter("all");
    buttons.forEach((button) => { button.disabled = false; });
  }

  function initActiveNavigation() {
    const links = Array.from(document.querySelectorAll('.navigation-link[href^="#"]'));
    const sections = links.map((link) => document.getElementById(link.hash.slice(1))).filter(Boolean);
    const header = document.querySelector(".site-header");
    const footer = document.querySelector(".site-footer");
    if (!sections.length) return;
    let observer;
    let frame = 0;
    let activeId = null;
    let activationLine = 0;

    function setActive(id) {
      if (id === activeId) return;
      activeId = id;
      links.forEach((link) => {
        const active = link.hash === `#${id}`;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }

    function update() {
      frame = 0;
      const current = sections.filter((section) => (
        section.getBoundingClientRect().top <= activationLine + 1
      )).at(-1);
      const contact = sections.find((section) => section.id === "contact");
      const footerVisible = footer && footer.getBoundingClientRect().top < window.innerHeight;
      if (footerVisible && contact && contact.getBoundingClientRect().top < window.innerHeight) {
        setActive("contact");
      } else {
        setActive(current?.id || null);
      }
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    function observeSections() {
      // A minimized window or a capture/resize may briefly have no viewport.
      const viewportHeight = window.innerHeight;
      if (!Number.isFinite(viewportHeight) || viewportHeight < 2) {
        observer?.disconnect();
        return;
      }
      const sticky = header && getComputedStyle(header).position === "sticky";
      const headerHeight = sticky ? header.getBoundingClientRect().height : 0;
      activationLine = Math.max(0, Math.min(headerHeight + 160, viewportHeight - 2));
      observer?.disconnect();
      if ("IntersectionObserver" in window) {
        // A narrow band works for short sections and very tall project lists.
        const bottom = Math.max(0, viewportHeight - activationLine - 1);
        observer = new IntersectionObserver(scheduleUpdate, {
          rootMargin: `${-activationLine}px 0px ${-bottom}px 0px`, threshold: 0
        });
        sections.forEach((section) => observer.observe(section));
      }
      scheduleUpdate();
    }

    if (!("IntersectionObserver" in window)) {
      window.addEventListener("scroll", scheduleUpdate, { passive: true });
    } else if (footer) {
      // At page end a short contact section need not cross the activation band.
      new IntersectionObserver(scheduleUpdate).observe(footer);
    }
    links.forEach((link) => {
      link.addEventListener("click", () => setActive(link.hash.slice(1)));
    });
    window.addEventListener("resize", observeSections);
    document.addEventListener("portfolio:languagechange", observeSections);
    document.addEventListener("portfolio:filterchange", scheduleUpdate);
    if (header && "ResizeObserver" in window) {
      new ResizeObserver(observeSections).observe(header);
    }
    observeSections();
  }

  function initEmailCopy() {
    const button = document.querySelector("[data-copy-email]");
    const status = document.querySelector("[data-copy-status]");
    if (!button || !status) return;
    let state = "idle";
    let resetTimer;

    function render() {
      const keys = {
        idle: "contact.copyButton", pending: "contact.copyPending",
        success: "contact.copySuccessButton", error: "contact.copyButton"
      };
      const fallbacks = {
        idle: "Copiar endereço de e-mail", pending: "Copiando e-mail…",
        success: "E-mail copiado!", error: "Copiar endereço de e-mail"
      };
      button.dataset.i18n = keys[state];
      button.textContent = translate(keys[state], fallbacks[state]);
      // aria-disabled and the pending guard keep keyboard focus on the button.
      button.disabled = false;
      button.setAttribute("aria-disabled", String(state === "pending"));
      button.setAttribute("aria-busy", String(state === "pending"));
      status.dataset.state = state;
      if (state === "success" || state === "error") {
        const key = state === "success" ? "contact.copySuccess" : "contact.copyError";
        const fallback = state === "success" ? "Endereço de e-mail copiado." :
          "Não foi possível copiar o e-mail. Selecione o endereço e copie manualmente.";
        status.dataset.i18n = key;
        status.textContent = translate(key, fallback);
      } else {
        delete status.dataset.i18n;
        status.textContent = "";
      }
    }

    button.addEventListener("click", async () => {
      if (state === "pending") return;
      window.clearTimeout(resetTimer);
      state = "pending";
      render();
      try {
        if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
        await navigator.clipboard.writeText(button.dataset.copyEmail);
        state = "success";
      } catch {
        state = "error";
      }
      render();
      resetTimer = window.setTimeout(() => {
        state = "idle";
        render();
      }, 4000);
    });
    document.addEventListener("portfolio:languagechange", render);
    render();
  }

  function initScrollAnimations() {
    if (!("IntersectionObserver" in window) || !window.matchMedia) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;
    const targets = document.querySelectorAll('main > section[data-reveal], .project-card[data-reveal]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting || target.hidden) return;
        observer.unobserve(target);
        if (!reducedMotion.matches) target.classList.add("is-entering");
      });
    }, { threshold: 0.05 });
    targets.forEach((target) => {
      target.addEventListener("animationend", () => target.classList.remove("is-entering"), { once: true });
      observer.observe(target);
    });
    reducedMotion.addEventListener("change", () => {
      if (!reducedMotion.matches) return;
      observer.disconnect();
      targets.forEach((target) => target.classList.remove("is-entering"));
    });
  }

  function initCurrentYear() {
    const year = document.querySelector("[data-current-year]");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  // The parser-blocking script follows the header: initialize the menu before
  // main exists, avoiding an initial open-to-closed header layout shift.
  try {
    initMobileMenu();
  } catch (error) {
    console.error("Could not initialize initMobileMenu:", error);
  }

  function initPortfolio() {
    i18n = window.PortfolioI18n;
    [initLanguage, initProjectFilters, initActiveNavigation,
      initEmailCopy, initScrollAnimations, initCurrentYear].forEach((initialize) => {
      try {
        initialize();
      } catch (error) {
        console.error(`Could not initialize ${initialize.name}:`, error);
      }
    });
  }

  // The deferred dictionary is available when DOMContentLoaded fires.
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPortfolio, { once: true });
  } else {
    initPortfolio();
  }
})();
