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

  /* Project filter */
  const works = document.querySelector("[data-works]");
  if (works) {
    const buttons = [...works.querySelectorAll("[data-filter-btn]")];
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const value = btn.dataset.filterBtn;
        works.dataset.filter = value;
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
    ...document.querySelectorAll(".card, .section-head, .about-copy, .about-specs, .showcase-head, .note, .block, .next"),
  ];
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealTargets.forEach((el, i) => {
      el.classList.add("reveal");
      el.style.transitionDelay = `${Math.min(i * 45, 220)}ms`;
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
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

  const show = (i) => {
    index = (i + triggers.length) % triggers.length;
    const el = triggers[index];
    img.src = el.dataset.lightbox;
    img.alt = el.dataset.caption || "";
    caption.textContent = el.dataset.caption || "";
    count.textContent = `${String(index + 1).padStart(2, "0")} / ${String(triggers.length).padStart(2, "0")}`;
  };

  const open = (i) => {
    show(i);
    overlay.classList.add("is-open");
    document.body.style.overflow = "hidden";
    overlay.querySelector(".lb-close").focus();
  };

  const close = () => {
    overlay.classList.remove("is-open");
    document.body.style.overflow = "";
    img.src = "";
  };

  triggers.forEach((el, i) => el.addEventListener("click", () => open(i)));
  overlay.querySelector(".lb-close").addEventListener("click", close);
  overlay.querySelector(".lb-prev").addEventListener("click", () => show(index - 1));
  overlay.querySelector(".lb-next").addEventListener("click", () => show(index + 1));
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) close();
  });
  document.addEventListener("keydown", (e) => {
    if (!overlay.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });
})();
