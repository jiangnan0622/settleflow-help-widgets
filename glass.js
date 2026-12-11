'use strict';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
for (const surface of document.querySelectorAll('.glass')) {
  let frame = 0;
  function reset() {
    cancelAnimationFrame(frame);
    for (const property of ['--x','--y','--dx','--dy']) surface.style.removeProperty(property);
  }
  surface.addEventListener('pointermove', event => {
    if (reducedMotion.matches || event.pointerType === 'touch') return;
    const { clientX, clientY } = event;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const rect = surface.getBoundingClientRect();
      const x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const y = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
      surface.style.setProperty('--x', (x * 100) + '%');
      surface.style.setProperty('--y', (y * 100) + '%');
      surface.style.setProperty('--dx', ((x - .5) * 6) + 'px');
      surface.style.setProperty('--dy', ((y - .5) * 5) + 'px');
    });
  });
  surface.addEventListener('pointerleave', reset);
  reducedMotion.addEventListener('change', reset);
}

for (const link of document.querySelectorAll('a[href]')) {
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
}
const form = document.querySelector('form');
if (form) {
  const field = form.querySelector('input');
  form.addEventListener('submit', event => {
    field.value = field.value.trim();
    if (!field.value) {
      event.preventDefault();
      field.focus();
      field.reportValidity();
    }
  });
}
