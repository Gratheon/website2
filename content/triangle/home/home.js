// Homepage behaviour. It lives in content/triangle/ because the engine copies that folder as is,
// while other .js files are bundled into main.js on every page.
const all = (s) => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// WHY: there is no iOS app, so iPhones get the browser version instead of Google Play
if (/iPhone|iPad|iPod/.test(navigator.userAgent)) {
  document.documentElement.classList.add('ios');
  all('[data-web]').forEach((a) => { a.href = a.dataset.web; });
}

const film = document.querySelector('.film');
const pause = document.querySelector('.pause');
const mark = () => {
  pause.classList.toggle('off', film.paused);
  pause.setAttribute('aria-label', film.paused ? pause.dataset.play : pause.dataset.pause);
};
film.addEventListener('play', mark);
film.addEventListener('pause', mark);
pause.addEventListener('click', () => { if (film.paused) film.play(); else film.pause(); });
pause.hidden = false;
if (!calm) film.play().catch(() => {});

// menus close on Escape and on a click elsewhere
const menus = all('.bar details');
document.addEventListener('click', (e) => menus.forEach((d) => { if (!d.contains(e.target)) d.open = false; }));
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  menus.filter((d) => d.open).forEach((d) => { d.open = false; d.querySelector('summary').focus(); });
});

all('.compare').forEach((c) => c.querySelector('input').addEventListener('input', (e) => c.style.setProperty('--at', `${e.target.value}%`)));

// the 3D hive is about 1.9 MB with its models, so it loads only when the reader gets close to it
const hive = document.querySelector('.hive');
const views = all('.pick button');
let show = null;
views.forEach((b) => b.addEventListener('click', () => {
  views.forEach((x) => x.setAttribute('aria-pressed', x === b));
  show?.(b.dataset.view);
}));
new IntersectionObserver((seen, watcher) => {
  if (!seen.some((s) => s.isIntersecting)) return;
  watcher.disconnect();
  import('./hive.js').then(async (m) => {
    show = await m.start(hive.querySelector('canvas'));
    show(document.querySelector('.pick [aria-pressed=true]').dataset.view);
    document.documentElement.classList.add('ready3d');
  }).catch((e) => console.warn('3D hive is not available, the picture stays', e));
}, { rootMargin: '600px' }).observe(hive);

const slider = document.getElementById('hives');
const count = document.getElementById('count');
const offers = all('.offer [data-max]');
function plan() {
  // squared, so that small apiaries get most of the slider
  const n = Math.max(1, Math.round((slider.value / 100) ** 2 * 245));
  count.textContent = n === 1 && count.dataset.one ? count.dataset.one : count.dataset.many.replace('{n}', n > 240 ? '240+' : n);
  slider.setAttribute('aria-valuetext', count.textContent);
  const current = offers.find((o) => n <= +o.dataset.max) || offers.at(-1);
  offers.forEach((o) => { o.hidden = o !== current; });
}
slider.addEventListener('input', plan);
plan();
