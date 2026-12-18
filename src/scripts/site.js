// Behaviour shared by every page: the small-screen menu and the fade-in as you scroll.
const burger = document.querySelector('.burger');
if (burger) {
  const setMenu = (open) => { burger.setAttribute('aria-expanded', open); burger.parentNode.classList.toggle('open', open); };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  document.getElementById('menu').addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') { setMenu(false); burger.focus(); }
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('header.top')) setMenu(false); });
}

const io = 'IntersectionObserver' in window && new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
}, { threshold: 0.08 });
document.querySelectorAll('.rv').forEach((e, i) => {
  if (!io) return e.classList.add('in');
  e.style.transitionDelay = (i % 4) * 80 + 'ms';
  io.observe(e);
});
