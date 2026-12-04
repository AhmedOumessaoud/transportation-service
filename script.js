'use strict';
const phone = '212783752527';
const defaultMessage = 'السلام عليكم، بغيت نستافد من خدمة نقل البضائع بمكناس. ممكن نعرف الثمن والتفاصيل؟';
document.querySelectorAll('[data-whatsapp], [data-service]').forEach(link => {
  const service = link.dataset.service;
  const message = service ? `السلام عليكم، بغيت نستافد من خدمة ${service} بمكناس. ممكن نعرف الثمن والتفاصيل؟` : defaultMessage;
  link.href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
});
document.getElementById('year').textContent = new Date().getFullYear();
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('js-ready');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
}
