'use strict';

// --- Mobile nav ---
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

menuBtn?.addEventListener('click', () => {
  const isOpen = menuBtn.classList.toggle('is-open');
  nav.classList.toggle('is-open', isOpen);
  menuBtn.setAttribute('aria-expanded', String(isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
});
nav?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    menuBtn.classList.remove('is-open');
    nav.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

// --- Header scroll ---
const header = document.getElementById('header');
const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// --- Bar chart animation ---
const barFills = document.querySelectorAll('.bar-fill');
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.style.getPropertyValue('--w') || '0%';
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

barFills.forEach(el => {
  const targetWidth = el.style.getPropertyValue('--w');
  el.style.setProperty('--w', '0%');
  barObserver.observe(el);
  // Restore target after next frame so transition fires
  requestAnimationFrame(() => requestAnimationFrame(() => {
    el.style.setProperty('--w', targetWidth);
  }));
});

// --- Scroll reveal ---
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -48px 0px' });
reveals.forEach(el => revealObserver.observe(el));

// --- Dummy form ---
function handleSubmit(e) {
  e.preventDefault();
  alert('このフォームはサンプルです。実際の送信機能はありません。');
}
