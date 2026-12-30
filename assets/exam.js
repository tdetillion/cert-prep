import { EXAMS, loadExam, el, weightStrip, footer } from './common.js';
import { quiz } from './quiz.js';

footer();
const app = document.getElementById('app');
const id = new URLSearchParams(location.search).get('exam');

const link = (l) => el('li', {}, el('a', { href: l.url }, l.label));
const section = (anchor, title, ...body) => el('section', { id: anchor }, el('h2', {}, title), ...body);

function render(x) {
  document.title = `${x.name} | Cert Prep`;
  const f = x.facts;
  const fact = (k, v) => el('div', {}, el('dt', {}, k), el('dd', {}, v));

  const sections = [
    ['details', 'Details', [
      el('dl', { class: 'facts' },
        fact('Questions', String(f.questions)), fact('Time', `${f.minutes} min`),
        fact('To pass', f.passing), fact('Fee', f.fee), fact('Version tested', f.version)),
      el('p', { class: 'note' }, `From the official guide as of ${x.checked}. Up to five extra unscored questions.`)]],
    ['topics', 'Topics', [weightStrip(x.topics),
      el('ul', { class: 'topics' }, x.topics.map((t, i) => el('li', {},
        el('span', { class: `key s${i % 4}`, 'aria-hidden': 'true' }),
        el('div', {}, el('h3', {}, t.name), t.focus ? el('p', {}, t.focus) : null),
        el('span', { class: 'pct' }, `${t.weight}%`))))]],
    x.tips.length && ['tips', 'Tips', [el('ul', { class: 'tips' }, x.tips.map((t) => el('li', {}, t)))]],
    x.resources.length && ['resources', 'Resources', [el('ul', {}, x.resources.map(link))]],
    ['practice', 'Practice', [x.questions.length
      ? quiz(x)
      : el('p', {}, 'No practice questions yet. Start with the official guide.')]],
  ].filter(Boolean);

  app.classList.add('full');
  app.replaceChildren(
    el('div', { class: `band ${x.id}` }, el('div', { class: 'inner' },
      el('div', {},
        el('h1', {}, x.name),
        x.formerly ? el('p', { class: 'formerly' }, `Formerly ${x.formerly}`) : null,
        el('p', { class: 'lede' }, x.summary),
        el('p', { class: 'actions' },
          el('a', { class: 'button', href: x.guide }, 'Official exam guide'),
          x.questions.length ? el('a', { class: 'button quiet', href: '#practice' }, 'Practice questions') : null)),
      el('img', { src: `assets/art/${x.id}.svg`, alt: '', width: 272, height: 200 }))),
    el('div', { class: 'inner layout' },
      el('nav', { class: 'index', 'aria-label': 'On this page' },
        el('ul', {}, sections.map(([anchor, title]) => el('li', {}, el('a', { href: `#${anchor}` }, title))))),
      el('div', {}, sections.map(([anchor, title, body]) => section(anchor, title, ...body)))));
}

if (!Object.hasOwn(EXAMS, id)) {
  app.replaceChildren(el('h1', {}, 'Exam not found'), el('p', {}, el('a', { href: './' }, 'See all exams')));
} else {
  try {
    render(await loadExam(id));
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  } catch (err) {
    console.error(err);
    app.replaceChildren(el('h1', {}, 'This page did not load'), el('p', { class: 'error' }, 'Refresh the page to try again.'));
  }
}
