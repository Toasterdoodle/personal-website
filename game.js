const byId = id => document.getElementById(id);
const game = byId('game');
const land = byId('land');
const sky = byId('sky');
const player = byId('player');
const action = byId('action');
const hint = byId('hint');
const leave = byId('leave');
const locations = {
  town: { label: 'Lantern Festival', targets: ['west', 'east'] },
  hill: { label: 'Blossom Hill', targets: ['tree'] },
  sky: { label: 'Starry Sky', targets: [] }
};
const targets = {
  west: { x: .1, label: 'Experience' },
  east: { x: .9, label: 'Projects' },
  tree: { x: .3, label: 'Look up' }
};
const directions = { ArrowLeft: -1, ArrowRight: 1, a: -1, d: 1 };
let scene, x, direction, destination, pending, previousTime, frame;
let message = '';

for (const article of document.querySelectorAll('#experience article')) {
  byId('jobs').append(article.cloneNode(true));
}

function nearby() {
  return locations[scene].targets.find(id => Math.abs(targets[id].x - x) < .115);
}

function render() {
  player.style.left = x * 100 + '%';
  const moving = direction !== 0 || destination != null;
  player.classList.toggle('moving', moving);
  if (moving) player.classList.toggle('reverse', direction ? direction < 0 : destination < x);
  const id = nearby();
  action.hidden = !id || !!message;
  const prompt = message || (id ? '' : scene === 'hill'
    ? 'Walk to the cherry tree · Tap it or press E nearby'
    : 'Move with ← → or A / D · Tap a sign or press E nearby');
  if (hint.textContent !== prompt) hint.textContent = prompt;
  if (id) action.textContent = '[ E ] ' + targets[id].label;
}

function stop() {
  direction = 0;
  destination = pending = null;
}

function show(next, position) {
  stop();
  message = '';
  scene = next;
  x = position;
  game.dataset.scene = scene;
  land.inert = scene === 'sky';
  sky.inert = !land.inert;
  if (scene === 'sky') sky.scrollTop = 0;
  byId('place').textContent = locations[scene].label;
  leave.textContent = scene === 'town' ? '← Exit' : scene === 'hill' ? '← Town' : '↓ Hill';
  player.classList.toggle('reverse', scene === 'hill');
  render();
  (scene === "sky" ? sky : game).focus({preventScroll:true});
}

function back() {
  if (scene === 'sky') show('hill', .3);
  else if (scene === 'hill') show('town', .1);
  else game.close();
}

function interact(id) {
  if (id === 'west') show('hill', .69);
  if (id === 'tree') show('sky', .3);
  if (id === 'east') {
    message = 'The Projects path is coming soon.';
    render();
  }
}

function tick(time) {
  const dt = Math.min((time - previousTime) / 1000, .05);
  previousTime = time;
  if (direction || destination != null) {
    const step = dt * Math.max(.32, 230 / land.clientWidth);
    if (destination != null && Math.abs(destination - x) <= step) {
      x = destination;
      const target = pending;
      stop();
      interact(target);
    } else {
      const delta = direction || Math.sign(destination - x);
      x = Math.max(.09, Math.min(.91, x + delta * step));
      if (x === .09 || x === .91) stop();
    }
    render();
  }
  frame = requestAnimationFrame(tick);
}

byId('enter').onclick = () => {
  game.showModal();
  show('town', matchMedia('(max-aspect-ratio: 4/3)').matches ? .36 : .45);
  previousTime = performance.now();
  frame = requestAnimationFrame(tick);
};
game.onclose = () => cancelAnimationFrame(frame);
game.oncancel = event => { event.preventDefault(); back(); };
leave.onclick = back;
action.onclick = () => interact(nearby());
land.onclick = event => {
  stop();
  message = '';
  pending = event.target.closest('button')?.id;
  destination = pending ? targets[pending].x : Math.max(.09, Math.min(.91, event.clientX / land.clientWidth));
  (scene === "sky" ? sky : game).focus({preventScroll:true});
};
game.onkeydown = event => {
  if (scene === 'sky' || event.ctrlKey || event.metaKey || event.altKey) return;
  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  if (directions[key]) {
    event.preventDefault();
    stop();
    direction = directions[key];
    message = '';
  } else if (key === 'e' || (['Enter',' '].includes(key) && event.target === game)) {
    event.preventDefault();
    if (!event.repeat) interact(nearby());
  }
};
game.onkeyup = event => {
  if (direction === directions[event.key] || direction === directions[event.key.toLowerCase()]) {
    direction = 0;
    render();
  }
};
window.addEventListener('blur', () => {
  if (game.open) { stop(); render(); }
});
document.addEventListener('keydown', event => {
  if (!game.open && event.key === 'Enter' && event.target === document.body && !event.repeat) {
    byId('enter').click();
  }
});
