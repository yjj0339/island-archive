(() => {
  "use strict";
  const root = document.documentElement;
  root.classList.add("js");

  /* Header state */
  const head = document.querySelector("[data-head]");
  if (head) {
    const onScroll = () => head.classList.toggle("is-scrolled", window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* Project filter — interruptible fade + layout swap */
  const works = document.querySelector("[data-works]");
  if (works) {
    const buttons = [...works.querySelectorAll("[data-filter-btn]")];
    const cards = [...works.querySelectorAll(".card")];

    const applyFilter = (value) => {
      works.dataset.filter = value;
      cards.forEach((card) => {
        const match = value === "all" || card.dataset.kind === value;
        clearTimeout(card._filterTimer);
        if (match) {
          card.classList.remove("is-leaving");
          if (card.hidden) {
            card.hidden = false;
            card.classList.add("is-entering");
            void card.offsetWidth;
            requestAnimationFrame(() => card.classList.remove("is-entering"));
          }
        } else if (!card.hidden) {
          card.classList.add("is-leaving");
          card._filterTimer = setTimeout(() => {
            card.hidden = true;
            card.classList.remove("is-leaving");
          }, 170);
        }
      });
    };

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const value = btn.dataset.filterBtn;
        if (works.dataset.filter === value) return;
        applyFilter(value);
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
      });
    });
  }

  /* Reveal on scroll */
  const revealTargets = [
    ...document.querySelectorAll(
      ".lobby-card, .card, .section-head, .about-copy, .about-specs, .showcase-head, .note, .block, .next"
    ),
  ];
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealTargets.forEach((el, i) => {
      el.classList.add("reveal");
      el.style.transitionDelay = `${Math.min(i * 35, 150)}ms`;
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
          setTimeout(() => {
            entry.target.style.transitionDelay = "0ms";
          }, 480);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealTargets.forEach((el) => io.observe(el));
  }

  /* Lightbox */
  const triggers = [...document.querySelectorAll("[data-lightbox]")];
  if (!triggers.length) return;

  const overlay = document.createElement("div");
  overlay.className = "lightbox";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "图片预览");
  overlay.setAttribute("aria-hidden", "true");
  overlay.innerHTML = `
    <button class="lb-btn lb-close" type="button" aria-label="关闭预览">✕</button>
    <img alt="" />
    <div class="lightbox-bar">
      <button class="lb-btn lb-prev" type="button" aria-label="上一张">←</button>
      <span class="lb-count"></span>
      <button class="lb-btn lb-next" type="button" aria-label="下一张">→</button>
    </div>
    <p class="lb-caption"></p>`;
  document.body.appendChild(overlay);

  const img = overlay.querySelector("img");
  const count = overlay.querySelector(".lb-count");
  const caption = overlay.querySelector(".lb-caption");
  let index = 0;

  const show = (i, dir = 0) => {
    index = (i + triggers.length) % triggers.length;
    const el = triggers[index];
    const paint = () => {
      img.src = el.dataset.lightbox;
      img.alt = el.dataset.caption || "";
      caption.textContent = el.dataset.caption || "";
      count.textContent = `${String(index + 1).padStart(2, "0")} / ${String(triggers.length).padStart(2, "0")}`;
    };

    if (dir !== 0 && overlay.classList.contains("is-open")) {
      img.style.transition = "none";
      img.style.opacity = "0";
      img.style.transform = `translateX(${dir * 14}px)`;
      paint();
      void img.offsetWidth;
      requestAnimationFrame(() => {
        img.style.transition = "";
        img.style.opacity = "";
        img.style.transform = "";
      });
    } else {
      paint();
    }
  };

  const open = (i) => {
    show(i);
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    overlay.querySelector(".lb-close").focus();
  };

  const close = () => {
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    img.style.transition = "";
    img.style.opacity = "";
    img.style.transform = "";
  };

  triggers.forEach((el, i) => el.addEventListener("click", () => open(i)));
  overlay.querySelector(".lb-close").addEventListener("click", close);
  overlay.querySelector(".lb-prev").addEventListener("click", () => show(index - 1, -1));
  overlay.querySelector(".lb-next").addEventListener("click", () => show(index + 1, 1));
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) close();
  });
  document.addEventListener("keydown", (e) => {
    if (!overlay.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(index - 1, -1);
    if (e.key === "ArrowRight") show(index + 1, 1);
  });
})();
