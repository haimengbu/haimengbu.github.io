const mapNotes = {
  a: document.querySelector("#map-note-a"),
  b: document.querySelector("#map-note-b"),
};

const defaultNotes = {
  a: "Hover or tap a citrus marker to read a short field note.",
  b: "Tap a glowing map point to inspect one paper.",
};

document.querySelectorAll(".map-pin").forEach((pin) => {
  const target = document.body.classList.contains("variant-b") ? mapNotes.b : mapNotes.a;
  const fallback = document.body.classList.contains("variant-b") ? defaultNotes.b : defaultNotes.a;
  const animateNote = () => {
    if (!window.gsap || prefersReducedMotion || !target) return;
    gsap.fromTo(
      target,
      { autoAlpha: 0.72, y: 3, filter: "blur(2px)" },
      { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.22, ease: "power3.out" }
    );
  };

  const setNote = () => {
    if (target) target.textContent = pin.dataset.note;
    animateNote();
  };

  const resetNote = () => {
    if (target) target.textContent = fallback;
    animateNote();
  };

  pin.addEventListener("mouseenter", setNote);
  pin.addEventListener("focus", setNote);
  pin.addEventListener("click", setNote);
  pin.addEventListener("mouseleave", resetNote);
  pin.addEventListener("blur", resetNote);
});

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!window.gsap || prefersReducedMotion) {
  document.documentElement.classList.add("no-gsap");
  document.querySelectorAll(".reveal").forEach((item) => item.classList.add("is-visible"));
} else {
  const isGame = document.body.classList.contains("variant-b");
  const easeOut = "power3.out";
  const heroTargets = gsap.utils.toArray(".hero-copy, .map-card, .quest-panel, .game-map-card");
  const copyTargets = gsap.utils.toArray(".hero-copy");

  gsap.set(heroTargets, {
    autoAlpha: 0,
    y: 14,
    filter: "blur(4px)",
  });

  const intro = gsap.timeline({ defaults: { ease: easeOut } });

  if (copyTargets.length) {
    intro.to(copyTargets, { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.58 });
    intro.to(gsap.utils.toArray(".map-card, .quest-panel, .game-map-card"), { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.62 }, "-=0.36");
  } else {
    intro.to(heroTargets, { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.62 });
  }

  intro
    .from(".keyword-row span", { autoAlpha: 0, y: 6, filter: "blur(2px)", duration: 0.24, stagger: 0.025 }, "-=0.18")
    .from(".map-pin", { autoAlpha: 0, scale: 0.92, filter: "blur(3px)", duration: 0.24, stagger: 0.05 }, "-=0.08");

  gsap.to(".mark", {
    y: -2,
    duration: 1.6,
    ease: "sine.inOut",
    repeat: 1,
    yoyo: true,
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        gsap.fromTo(
          entry.target,
          { autoAlpha: 0, y: 14, filter: "blur(4px)" },
          { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.52, ease: easeOut }
        );
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.16 }
  );

  document.querySelectorAll(".reveal").forEach((item) => observer.observe(item));
}
