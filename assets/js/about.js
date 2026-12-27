(() => {
  const root = document.querySelector('.about-story') || document.querySelector('.about-hook');
  if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const reveals = [...root.querySelectorAll('[data-about-reveal]')];
  if (!reveals.length) return;

  if (!('IntersectionObserver' in window)) {
    reveals.forEach((item) => item.classList.add('is-about-visible'));
    return;
  }

  document.documentElement.classList.add('about-motion');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-about-visible');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  reveals.forEach((item) => observer.observe(item));
})();
