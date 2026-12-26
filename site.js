// The page is complete without this file. It adds motion, the section marker, the calculator and sending the contact form without leaving the page.
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Blocks come into focus as they enter the screen
if (!calm) {
  const seen = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('section > *, .split section .list > *, .qs > *, .steps > *, .list > *, ol.lessons > *')
    .filter(el => !el.matches('.list, .qs, .steps, ol.lessons'))
    .forEach(el => { el.classList.add('reveal'); seen.observe(el); });
}

// The section in the middle of the screen sets the marker in the side menu
const links = $$('.toc a');
const middle = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  links.forEach(a => a.hash === '#' + e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
}), { rootMargin: '-45% 0px -54% 0px' });
$$('section').forEach(s => middle.observe(s));

// 1,000 pound calculator
const calc = document.querySelector('.calc');
if (calc) {
  const LB = 2.20462, inputs = $$('input[type=number]', calc);
  const fmt = n => Math.round(n).toLocaleString('en');
  let unit = 'kg';
  const show = () => {
    const sum = inputs.reduce((t, i) => t + Math.max(0, +i.value || 0), 0);
    const lb = unit === 'kg' ? sum * LB : sum, left = 1000 - lb;
    calc.querySelector('.meter i').style.width = Math.min(100, lb / 10) + '%';
    calc.querySelector('output').textContent =
      `${fmt(lb)} lb (${fmt(lb / LB)} kg) in total. ` +
      (left > 0 ? `${fmt(Math.ceil(left))} lb (${fmt(Math.ceil(left / LB))} kg) to go.` : 'That is the club.');
  };
  calc.addEventListener('input', e => {
    if (e.target.name === 'u') {
      unit = e.target.value;
      inputs.forEach(i => { i.max = unit === 'kg' ? 600 : 1300; i.value = Math.round(unit === 'kg' ? i.value / LB : i.value * LB); });
    }
    show();
  });
  calc.addEventListener('submit', e => e.preventDefault());
  calc.hidden = false;
  show();
}

// Contact form: FormSubmit passes the message on by email. Without this script the form still works, through their page.
const form = document.querySelector('.write');
if (form) form.addEventListener('submit', async e => {
  e.preventDefault();
  const button = form.querySelector('button'), status = form.querySelector('[role=status]');
  button.disabled = true;
  status.textContent = 'Sending...';
  try {
    const r = await fetch(form.action.replace('.co/', '.co/ajax/'), { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
    const answer = await r.json();
    if (!r.ok || String(answer.success) !== 'true') throw new Error(answer.message);
    form.reset();
    status.textContent = 'Thank you. Your message is on its way.';
  } catch {
    status.textContent = "That didn't go through. Please write to writeme33right@gmail.com instead.";
  }
  button.disabled = false;
});
