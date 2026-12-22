const menu = document.getElementById('menu');
const menuBtn = document.getElementById('menuBtn');

// Mobile menu
function setMenu(open) {
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
}
menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.tagName === 'A') setMenu(false); });

document.getElementById('year').textContent = new Date().getFullYear();

if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');

  // Fade sections in while scrolling
  const reveal = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('show'); reveal.unobserve(e.target); }
  }), { threshold: 0.1 });
  document.querySelectorAll('section:not(.hero)').forEach(s => { s.classList.add('reveal'); reveal.observe(s); });

  // Highlight the current section in the menu
  const spy = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    menu.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('section').forEach(s => spy.observe(s));
}
