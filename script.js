document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector("header");
  const cards = document.querySelectorAll(".course");
  const buttons = document.querySelectorAll(".btn, button");

  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY || window.pageYOffset;
      const intensity = Math.min(y / 200, 1);
      if (!header) return;

      header.style.transform = `translateY(${intensity * -4}px)`;
      header.style.boxShadow = intensity
        ? "0 20px 40px rgba(0,0,0,0.55)"
        : "0 18px 45px rgba(0,0,0,0.45)";
    },
    { passive: true }
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("course-visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.2 }
    );

    cards.forEach(card => {
      card.classList.add("course-hidden");
      observer.observe(card);
    });
  }

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      button.classList.add("btn-pressed");
      window.setTimeout(() => button.classList.remove("btn-pressed"), 150);
    });
  });
});

