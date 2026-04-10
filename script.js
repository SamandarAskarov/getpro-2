// Smooth scroll for in-page anchors
document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;

  const link =
    target.closest("a[href^='#']") || target.closest("button[data-scroll-target]");
  if (!link) return;

  const href = link.getAttribute("href");
  const scrollTargetId = link.getAttribute("data-scroll-target");
  const id = scrollTargetId || (href && href.startsWith("#") ? href.slice(1) : null);

  if (!id) return;
  const section = document.getElementById(id);
  if (!section) return;

  event.preventDefault();
  section.scrollIntoView({ behavior: "smooth", block: "start" });
});

// Scroll-triggered fade-in animations
const animated = document.querySelectorAll("[data-animate]");

if (animated.length && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("gp-in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -10% 0px",
    }
  );

  animated.forEach((el) => observer.observe(el));
} else {
  animated.forEach((el) => el.classList.add("gp-in-view"));
}

