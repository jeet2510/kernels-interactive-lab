import { CFG } from './config.js';
const el = (t, x) => Object.assign(document.createElement(t), { textContent: x });
if (!CFG.siteOn) {
  document.querySelector('header').hidden = true;
  const m = document.querySelector('main');
  m.replaceChildren(el('h2', 'This exhibition is currently offline'), Object.assign(el('p', 'Please check back later.'), { className: 'say' }));
} else {
  document.body.classList.toggle('noq', !CFG.showQuizzes);
  document.body.classList.toggle('nonar', !CFG.showNarration);
  const c = document.getElementById('cred'), P = CFG.profile;
  c.hidden = !CFG.showCredentials;
  c.replaceChildren(el('b', P.name), el('div', P.programme), el('div', 'Enrolment No. ' + P.enrolment), el('div', P.course), el('div', 'Faculty: ' + P.faculty), el('div', P.university));
  await import('./app.js');
}
