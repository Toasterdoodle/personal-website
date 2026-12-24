// Leave the illustrated lanterns in place if scripting is unavailable.
const lanternArt = document.getElementById('lit-lamp');
for (const placement of document.querySelectorAll('.shop-lanterns > use')) {
  const anchor = document.createElementNS(placement.namespaceURI, 'g');
  anchor.setAttribute('transform', placement.getAttribute('transform'));
  const lamp = lanternArt.cloneNode(true);
  lamp.removeAttribute('id');
  const halo = lamp.querySelector('circle');

  // The hit area stays still while the artwork swings about the cord.
  const target = document.createElementNS(placement.namespaceURI, 'rect');
  target.setAttribute('x', -24);
  target.setAttribute('y', 6);
  target.setAttribute('width', 48);
  target.setAttribute('height', 84);
  anchor.append(lamp, target);
  placement.replaceWith(anchor);

  target.addEventListener('pointerenter', () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || lamp.getAnimations().length) return;
    lamp.animate(
      [0, 20, -15, 10, -6, 3, -1, 0].map(angle => ({
        transform: `rotate(${angle}deg)`,
        easing: 'ease-in-out'
      })),
      { duration: 2300 }
    );
    halo.animate([
      { r: '56px' },
      { r: '88px', offset: .35 },
      { r: '56px' }
    ], { duration: 700, easing: 'ease-in-out' });
  });
}
