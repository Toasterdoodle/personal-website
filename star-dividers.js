const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function pulseStar(event) {
  const glow = event.currentTarget.firstElementChild;
  if (reducedMotion.matches || glow.getAnimations().length) return;

  glow.animate([
    { transform: 'scale(1)', opacity: 0.45 },
    { transform: 'scale(1.6)', opacity: 1, offset: 0.35 },
    { transform: 'scale(1)', opacity: 0.45 }
  ], { duration: 700, easing: 'ease-in-out' });
}

for (const section of document.querySelectorAll('main section:not(:last-child)')) {
  const row = document.createElement('div');
  row.className = 'star-divider';
  row.setAttribute('aria-hidden', 'true');

  for (let i = 0; i < 9; i++) {
    const star = document.createElement('span');
    star.innerHTML = `
      <span class="star-glow"></span>
      <svg viewBox="-7 -7 14 14" shape-rendering="crispEdges">
        <use href="#sky-star"/>
      </svg>`;
    star.addEventListener('pointerenter', pulseStar);
    row.append(star);
  }
  section.append(row);
}
