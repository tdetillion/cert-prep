import { EXAMS, el, footer } from './common.js';

footer();
const row = el('ul', { class: 'exams' }, Object.entries(EXAMS).map(([id, name]) => el('li', {},
  el('a', { class: id, href: `exam.html?exam=${id}` },
    el('span', { class: 'exam-name' }, name),
    el('img', { src: `assets/art/${id}.svg`, alt: '', width: 272, height: 200 })))));

// Arrows move the row by as many whole cards as fit on screen.
const move = (dir) => {
  const step = row.children[1].offsetLeft - row.children[0].offsetLeft;
  row.scrollBy({ left: dir * step * Math.max(1, Math.floor(row.clientWidth / step)) });
};
const arrow = (dir, label, path) => {
  const b = el('button', { class: 'arrow', type: 'button', 'aria-label': label, onclick: () => move(dir) });
  b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
  return b;
};
const back = arrow(-1, 'Previous exams', 'M15 5l-7 7 7 7');
const next = arrow(1, 'More exams', 'M9 5l7 7-7 7');
const update = () => {
  back.disabled = row.scrollLeft < 2;
  next.disabled = row.scrollLeft + row.clientWidth > row.scrollWidth - 2;
};
row.addEventListener('scroll', update, { passive: true });
document.getElementById('list').replaceChildren(el('div', { class: 'carousel' }, back, row, next));
new ResizeObserver(update).observe(row);
update();
