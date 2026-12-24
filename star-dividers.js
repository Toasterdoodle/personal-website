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
    row.append(star);
  }
  section.append(row);
}
