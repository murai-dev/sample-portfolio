'use strict';

/* --- Mobile nav --- */
const menuBtn = document.getElementById('menuBtn');
const nav     = document.getElementById('nav');

menuBtn?.addEventListener('click', () => {
  const open = menuBtn.classList.toggle('is-open');
  nav.classList.toggle('is-open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  nav.setAttribute('aria-hidden', String(!open));
  document.body.style.overflow = open ? 'hidden' : '';
});

nav?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    menuBtn.classList.remove('is-open');
    nav.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    nav.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  });
});

/* --- Header scroll --- */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header?.classList.toggle('is-scrolled', window.scrollY > 40);
}, { passive: true });

/* --- Scroll reveal --- */
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -48px 0px' });

document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* --- Dummy form --- */
function handleSubmit(e) {
  e.preventDefault();
  alert('※ これはサンプルサイトです。実際には送信されません。');
}
