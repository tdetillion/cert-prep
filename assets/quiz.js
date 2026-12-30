import { el } from './common.js';

const same = (a, b) => a.length === b.length && a.every((v) => b.includes(v));

export function quiz(exam) {
  const root = el('div', { class: 'quiz' });
  const qs = exam.questions;
  let results = [];

  function show(i, focus = true) {
    const q = qs[i];
    const multi = q.answer.length > 1;
    const message = el('p', { class: 'hint', role: 'status' });
    const heading = el('h3', { tabindex: '-1' }, q.question);
    const options = q.options.map((text, n) => el('label', { class: 'option' },
      el('input', { type: multi ? 'checkbox' : 'radio', name: 'answer', value: n }),
      el('span', { class: 'bubble', 'aria-hidden': 'true' }, 'ABCDEFGH'[n]),
      el('span', {}, text)));
    const button = el('button', { class: 'button', type: 'submit' }, 'Check answer');

    const form = el('form', { onsubmit: (e) => {
      e.preventDefault();
      const picked = [...form.querySelectorAll('input:checked')].map((b) => Number(b.value));
      if (picked.length !== q.answer.length) {
        message.textContent = multi ? `Choose ${q.answer.length} answers.` : 'Choose an answer first.';
        return;
      }
      const right = same(picked, q.answer);
      results[i] = right;
      options.forEach((o, n) => {
        o.querySelector('input').disabled = true;
        if (q.answer.includes(n)) { o.classList.add('right'); o.append(el('b', {}, 'Correct answer')); }
        else if (picked.includes(n)) { o.classList.add('wrong'); o.append(el('b', {}, 'Your answer')); }
      });
      message.remove();
      button.remove();
      const next = el('button', { class: 'button', type: 'button',
        onclick: () => (i + 1 < qs.length ? show(i + 1) : finish()) },
        i + 1 < qs.length ? 'Next question' : 'See your score');
      const feedback = el('div', { class: 'feedback', tabindex: '-1' },
        el('p', {}, el('strong', {}, right ? 'Correct. ' : 'Not quite. '), q.explanation),
        q.source ? el('p', {}, el('a', { href: q.source, target: '_blank', rel: 'noopener' }, 'Docs (new tab)')) : null);
      form.append(feedback, next);
      feedback.focus();
    } },
    el('p', { class: 'progress' }, `Question ${i + 1} of ${qs.length} · ${exam.topics[q.topic].name}`),
    heading,
    multi ? el('p', { class: 'note' }, `Choose ${q.answer.length} answers.`) : null,
    el('div', { class: 'options', role: multi ? 'group' : 'radiogroup', 'aria-label': 'Answers' }, options),
    message, button);

    root.replaceChildren(form);
    if (focus) heading.focus();
  }

  function finish() {
    const score = results.filter(Boolean).length;
    const heading = el('h3', { tabindex: '-1', class: 'score' }, `You got ${score} of ${qs.length}`);
    const rows = exam.topics.map((t, n) => {
      const idx = qs.map((q, i) => (q.topic === n ? i : -1)).filter((i) => i >= 0);
      return idx.length ? el('li', {}, el('span', {}, t.name),
        el('span', {}, `${idx.filter((i) => results[i]).length} of ${idx.length}`)) : null;
    });
    root.replaceChildren(heading, el('ul', { class: 'breakdown' }, rows),
      el('p', { class: 'note' }, 'This score does not predict an exam result.'),
      el('button', { class: 'button', type: 'button', onclick: () => { results = []; show(0); } }, 'Start again'));
    heading.focus();
  }

  show(0, false);
  return root;
}
