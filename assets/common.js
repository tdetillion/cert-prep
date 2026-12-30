// The exams on the site, in display order: file name in /content, then the name on the card.
export const EXAMS = {
  'tableau-desktop-foundations': 'Tableau Desktop Foundations',
  'tableau-server-administrator': 'Tableau Server Administrator',
  'tableau-next-consultant': 'Tableau Next Consultant',
  'data-360-consultant': 'Data 360 Consultant',
  'slack-administrator': 'Slack Administrator',
  'slack-consultant': 'Slack Consultant',
};

export async function loadExam(id) {
  const res = await fetch(`content/${id}.json`);
  if (!res.ok) throw new Error(`Could not load content/${id}.json (${res.status})`);
  return { id, ...(await res.json()) };
}

// Small element builder. Text is always inserted as text, never as HTML.
export function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value === undefined || value === false) continue;
    if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else node.setAttribute(key, value === true ? '' : value);
  }
  node.append(...children.flat().filter((c) => c !== null && c !== undefined && c !== false));
  return node;
}

// Segmented strip: each segment is as wide as its share of the exam.
export function weightStrip(topics) {
  return el('div', { class: 'strip', 'aria-hidden': 'true' },
    topics.map((t, i) => el('span', { style: `flex-grow:${t.weight}`, class: `seg s${i % 4}` })));
}

export function footer() {
  document.getElementById('foot').append(
    el('p', {}, 'Independent study site. Not affiliated with or endorsed by Salesforce, Tableau, Slack or any other certification provider. All trademarks belong to their owners.'),
    el('p', {}, 'Practice questions are original, not real exam questions. Exam details change, so check the official guide before booking.'));
}
