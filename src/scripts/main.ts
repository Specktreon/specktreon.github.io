import { initHeroGraph } from './hero-graph';

const root = document.documentElement;
root.classList.add('ready'); // tells the inline script that this file loaded
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const $$ = <T extends HTMLElement>(s: string, from: ParentNode = document) => [...from.querySelectorAll<T>(s)];

// Theme: dark unless the visitor chose light.
const themeButton = document.querySelector<HTMLButtonElement>('[data-theme-toggle]')!;
const applyTheme = (theme: string) => {
  root.dataset.theme = theme;
  themeButton.setAttribute('aria-pressed', String(theme === 'light'));
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', theme === 'light' ? '#f5f8f8' : '#0b1016');
  document.dispatchEvent(new Event('themechange'));
};
themeButton.setAttribute('aria-pressed', String(root.dataset.theme === 'light'));
themeButton.addEventListener('click', () => {
  const theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  applyTheme(theme);
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // storage blocked: the choice lasts for this page only
  }
});

// Mobile menu.
const menuButton = document.querySelector<HTMLButtonElement>('[data-menu]')!;
const nav = document.getElementById('nav')!;
const setMenu = (open: boolean) => {
  menuButton.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('is-open', open);
};
menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', (e) => (e.target as HTMLElement).closest('a') && setMenu(false));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});
document.addEventListener('click', (e) => {
  if (!(e.target as HTMLElement).closest('.header')) setMenu(false);
});

// Typed topic in the headline. The full list is in the page for screen readers.
const typed = document.querySelector<HTMLElement>('[data-typed]');
if (typed && !reduced.matches) {
  const topics = JSON.parse(typed.dataset.typed!) as string[];
  let topic = 0;
  let length = topics[0].length;
  let removing = true;
  const tick = () => {
    let delay = removing ? 35 : 65;
    if (!root.classList.contains('is-paused') && !document.hidden) {
      if (removing && length === 0) {
        topic = (topic + 1) % topics.length;
        removing = false;
      } else if (!removing && length === topics[topic].length) {
        removing = true;
        delay = 2600;
      } else {
        length += removing ? -1 : 1;
      }
      typed.textContent = topics[topic].slice(0, length);
    } else delay = 400;
    setTimeout(tick, delay);
  };
  setTimeout(tick, 2600);
}

// Reveal sections as they enter the screen.
const reveal = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      reveal.unobserve(e.target);
    }),
  { rootMargin: '0px 0px -8% 0px' },
);
$$('.reveal').forEach((el) => reveal.observe(el));

// Current section in the menu.
const navLinks = new Map($$<HTMLAnchorElement>('#nav a[href^="#"]').map((a) => [a.hash.slice(1), a]));
const spy = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      const link = navLinks.get(e.target.id);
      if (e.isIntersecting) link?.setAttribute('aria-current', 'true');
      else link?.removeAttribute('aria-current');
    }),
  { rootMargin: '-45% 0px -50% 0px' },
);
$$('main section[id]').forEach((s) => spy.observe(s));

// Project filters.
const filters = $$<HTMLButtonElement>('[data-filter]');
const cards = $$('[data-tags]');
const count = document.querySelector<HTMLElement>('[data-count]')!;
function layout() {
  // A lone card at the end of a row takes the full width.
  let open = false;
  let lone: HTMLElement | undefined;
  for (const card of cards.filter((c) => !c.hidden)) {
    card.classList.toggle('is-wide', 'featured' in card.dataset);
    if ('featured' in card.dataset) {
      if (open) lone?.classList.add('is-wide');
      open = false;
    } else {
      open = !open;
      lone = card;
    }
  }
  if (open) lone?.classList.add('is-wide');
}
filters.forEach((button) =>
  button.addEventListener('click', () => {
    const tag = button.dataset.filter!;
    filters.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    cards.forEach((card) => {
      card.hidden = tag !== 'all' && !card.dataset.tags!.split(' ').includes(tag);
      if (!card.hidden) card.classList.add('is-in');
      card.classList.remove('is-filtered');
      void card.offsetWidth; // restart the entrance animation
      card.classList.add('is-filtered');
    });
    layout();
    const n = cards.filter((c) => !c.hidden).length;
    count.textContent = n === 1 ? count.dataset.one! : count.dataset.many!.replace('{n}', String(n));
  }),
);

// Glow that follows the pointer on project cards.
if (matchMedia('(hover: hover)').matches) {
  cards.forEach((card) =>
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    }),
  );
}

// Copy the email address.
const copy = document.querySelector<HTMLButtonElement>('[data-copy]');
copy?.addEventListener('click', async () => {
  const label = copy.querySelector<HTMLElement>('[data-copy-label]')!;
  try {
    await navigator.clipboard.writeText(copy.dataset.copy!);
    label.textContent = copy.dataset.done!;
    setTimeout(() => (label.textContent = copy.dataset.label!), 2200);
  } catch {
    location.href = `mailto:${copy.dataset.copy}`;
  }
});

initHeroGraph(document.querySelector<HTMLElement>('.hero')!);
