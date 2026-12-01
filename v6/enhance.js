'use strict';
// Subtle entry motion leaves all content readable without JavaScript.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('arrived');
      observer.unobserve(entry.target);
    }
  }, { threshold: .08 });
  document.querySelectorAll('.section-heading,.floor-offer,.sber,.delivery,.installation').forEach(el => observer.observe(el));
}
// The original site has two navigation rows; both stay available on mobile.
document.querySelectorAll('#secondary-nav a').forEach(link => link.addEventListener('click', () => {
  document.querySelector('#secondary-nav').classList.remove('open');
  document.querySelector('#mobile-toggle').setAttribute('aria-expanded', 'false');
}));
