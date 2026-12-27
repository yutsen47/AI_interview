// SHIKISO showcase interactions
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

// Reveal sections as they enter the viewport.
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Decorative voice waveform.
const waveform = document.querySelector('.waveform');
if (waveform) {
  const heights = [14,24,39,28,55,74,44,30,62,88,48,35,68,96,57,38,72,49,28,61,83,43,25,54,34,18];
  heights.forEach((height, index) => {
    const bar = document.createElement('i');
    bar.style.setProperty('--h', `${height}px`);
    bar.style.setProperty('--d', `${index * 35}ms`);
    waveform.appendChild(bar);
  });
}
document.querySelectorAll('.mini-wave').forEach(wave => {
  [18,28,38,25,46,32,19,39,49,27,18,35,43,23,32,16,26,40,20].forEach((height, index) => {
    const bar = document.createElement('i');
    bar.style.setProperty('--h', `${height}px`);
    wave.appendChild(bar);
  });
});

// Subtle pointer light on desktop.
const glow = document.querySelector('.cursor-glow');
if (glow && window.matchMedia('(pointer:fine)').matches) {
  window.addEventListener('pointermove', event => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }, { passive: true });
}
