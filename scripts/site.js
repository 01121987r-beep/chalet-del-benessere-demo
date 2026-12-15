'use strict';

const menu = document.querySelector('#menu');
const toggle = document.querySelector('.toggle');
const groups = [...menu.querySelectorAll('details')];

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Chiudi menu' : 'Apri menu');
  if (!open) groups.forEach(group => { group.open = false; });
}

toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
groups.forEach(group => {
  group.addEventListener('toggle', () => {
    if (!group.open) return;
    groups.forEach(other => { if (other !== group) other.open = false; });
  });
});
function closeOutside(event) {
  if (!menu.contains(event.target) && !toggle.contains(event.target)) setMenu(false);
  else groups.forEach(group => {
    if (!group.contains(event.target)) group.open = false;
  });
}
document.addEventListener('click', closeOutside);
document.addEventListener('focusin', closeOutside);
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const active = groups.find(group => group.open);
  if (active) {
    active.open = false;
    active.querySelector('summary').focus();
  } else if (toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});
matchMedia('(min-width: 1130px)').addEventListener('change', () => setMenu(false));

function bindPhotos(container, change) {
  container.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => change(Number(button.dataset.step)));
  });
  container.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') change(-1);
    if (event.key === 'ArrowRight') change(1);
  });
  let origin;
  container.addEventListener('touchstart', event => {
    origin = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive: true});
  container.addEventListener('touchend', event => {
    if (!origin) return;
    const dx = event.changedTouches[0].clientX - origin.clientX;
    const dy = event.changedTouches[0].clientY - origin.clientY;
    if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.65)) change(dx < 0 ? 1 : -1);
    origin = null;
  }, {passive: true});
}

const hero = document.querySelector('.hero');
if (hero) {
  const slides = [...hero.querySelectorAll('.slides img')];
  let index = 0;
  function paint() {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', index === i);
      slide.setAttribute('aria-hidden', String(index !== i));
    });
    hero.querySelector('.current').textContent = String(index + 1).padStart(2, '0');
    hero.querySelector('.track').style.setProperty('--offset', index * 100 + '%');
  }
  paint();
  bindPhotos(hero, step => {
    index = (index + step + slides.length) % slides.length;
    paint();
    hero.querySelector('.controls .sr').textContent = (index + 1) + ' di ' + slides.length + '. ' + slides[index].alt;
  });

  const print = document.querySelector('.event-print');
  const snapshot = print.querySelector('img');
  const eventGroups = [...document.querySelectorAll('.event')];
  eventGroups.forEach(group => {
    group.addEventListener('toggle', () => {
      if (!group.open) return;
      eventGroups.forEach(other => { if (other !== group) other.open = false; });
      const photo = group.dataset.img;
      if (snapshot.classList.contains(photo)) return;
      snapshot.loading = 'eager';
      snapshot.src = 'assets/images/' + photo + '.webp';
      snapshot.className = 'photo ' + photo;
      snapshot.alt = '';
      print.classList.remove('changed');
      requestAnimationFrame(() => requestAnimationFrame(() => print.classList.add('changed')));
    });
  });
}

const gallery = document.querySelector('.gallery');
if (gallery) {
  const filters = gallery.querySelectorAll('[data-filter]');
  const shots = [...gallery.querySelectorAll('.shot')];
  const modal = gallery.querySelector('dialog');
  const frame = modal.querySelector('.enlarged');
  let current;
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(filter => filter.setAttribute('aria-pressed', String(filter === button)));
    const kind = button.dataset.filter;
    shots.forEach(shot => { shot.hidden = kind !== 'all' && kind !== shot.dataset.kind; });
  }));
  function show(shot) {
    current = shot;
    const image = shot.querySelector('img');
    const full = new Image();
    full.src = image.src;
    full.alt = image.alt;
    frame.replaceChildren(full);
    modal.querySelector('p').textContent = full.alt;
  }
  shots.forEach(shot => shot.addEventListener('click', () => {
    show(shot);
    modal.showModal();
  }));
  modal.querySelector('.dismiss').addEventListener('click', () => modal.close());
  modal.addEventListener('click', event => {
    if (event.target === modal) modal.close();
  });
  bindPhotos(modal, step => {
    const visible = shots.filter(shot => !shot.hidden);
    show(visible[(visible.indexOf(current) + step + visible.length) % visible.length]);
  });
}

const form = document.querySelector('#request');
if (form) {
  const day = form.querySelector('#day');
  const place = form.querySelector('#place');
  const occasion = form.querySelector('#event');
  const people = form.querySelector('#people');
  const output = form.querySelector('.output');
  const now = new Date();
  day.min = [now.getFullYear(), String(now.getMonth()+1).padStart(2,'0'), String(now.getDate()).padStart(2,'0')].join('-');
  const selection = new URLSearchParams(location.search).get('scelta');
  if (selection && /^([12]|[4-9]|1[0-3])$/.test(selection)) {
    (Number(selection) < 3 ? place : occasion).value = selection;
  }
  function checkDay() {
    const weekday = day.valueAsDate?.getUTCDay();
    const weekend = weekday === 0 || weekday === 6;
    let message = '';
    if (day.value && occasion.value === '4' && weekend) message = 'Scegli un giorno dal lunedì al venerdì o il pacchetto del weekend.';
    if (day.value && occasion.value === '5' && !weekend) message = 'Scegli sabato o domenica oppure il pacchetto in settimana.';
    day.setCustomValidity(message);
  }
  form.addEventListener('input', () => {
    output.hidden = true;
    checkDay();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    checkDay();
    if (!form.reportValidity()) return;
    const date = day.valueAsDate.toLocaleDateString('it-IT', {dateStyle:'long', timeZone:'UTC'});
    const where = place.value ? ' Location preferita: ' + place.selectedOptions[0].text + '.' : '';
    output.querySelector('p').textContent = 'Buongiorno, vorrei sapere se avete disponibilità per il ' + date +
      '. Evento: ' + occasion.selectedOptions[0].text + '. Invitati: ' + people.value + '.' + where;
    output.hidden = false;
    output.focus();
  });
}

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove('wait');
      observer.unobserve(entry.target);
    }
  }, {rootMargin:'0px 0px 40px'});
  document.querySelectorAll('.venue-grid a, .services .photo, .triptych, .event-print').forEach(element => {
    if (element.getBoundingClientRect().top <= innerHeight) return;
    element.classList.add('reveal', 'wait');
    element.addEventListener('focusin', () => element.classList.remove('wait'));
    observer.observe(element);
  });
}
