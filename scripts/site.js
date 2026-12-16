'use strict';

const header = document.querySelector('.header');
const menu = document.querySelector('#menu');
const toggle = document.querySelector('.toggle');
const groups = [...menu.querySelectorAll('details')];
let wasOpen = false;
let scrolled = window.scrollY > 12;

function menuOpen() {
  return toggle.getAttribute('aria-expanded') === 'true' || groups.some(group => group.open);
}

function syncHeader() {
  const open = menuOpen();
  scrolled = window.scrollY > 12;
  header.classList.toggle('is-solid', scrolled || open);
  if (wasOpen !== open) {
    wasOpen = open;
    header.dispatchEvent(new Event('menuchange'));
  }
}

syncHeader();
window.addEventListener('scroll', () => {
  if ((window.scrollY > 12) !== scrolled) syncHeader();
}, {passive: true});
window.addEventListener('pageshow', syncHeader);

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Chiudi menu' : 'Apri menu');
  if (!open) groups.forEach(group => { group.open = false; });
  syncHeader();
}

toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
groups.forEach(group => {
  group.addEventListener('toggle', () => {
    if (group.open) groups.forEach(other => { if (other !== group) other.open = false; });
    syncHeader();
  });
});
function closeOutside(event) {
  if (!menuOpen()) return;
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
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    change(event.key === 'ArrowLeft' ? -1 : 1);
  });
  let origin;
  container.addEventListener('touchstart', event => {
    origin = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive: true});
  container.addEventListener('touchcancel', () => { origin = null; }, {passive: true});
  container.addEventListener('touchend', event => {
    if (!origin) return;
    const dx = event.changedTouches[0].clientX - origin.clientX;
    const dy = event.changedTouches[0].clientY - origin.clientY;
    if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.65)) change(dx < 0 ? 1 : -1);
    origin = null;
  }, {passive: true});
}

function setupCarousel(carousel) {
  const scenes = [...carousel.querySelectorAll('.scene')];
  if (scenes.length < 2) return;
  const controls = carousel.querySelector('.carousel-dots');
  const status = controls.querySelector('.sr');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const interval = 8000;
  const photos = scenes.map(scene => scene.querySelector('.scene-visual img'));
  let index = 0;
  let timer;
  let warmup;
  let request = 0;
  let visible = !('IntersectionObserver' in window);
  let pointing = false;
  let touching = false;
  let stopped = false;
  const dots = scenes.map((scene, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.addEventListener('click', () => {
      if (i !== index) move(i - index);
      else if (!reduce.matches) {
        request++;
        stopped = !stopped;
        updateDots();
        status.textContent = stopped ? 'Rotazione automatica sospesa' : 'Rotazione automatica attivata';
        schedule();
      }
    });
    controls.append(dot);
    return dot;
  });
  function updateDots() {
    dots.forEach((dot, i) => {
      const current = i === index;
      const label = scenes[i].getAttribute('aria-label');
      const action = stopped ? 'Riprendi la rotazione' : 'Ferma la rotazione';
      dot.setAttribute('aria-current', String(current));
      dot.setAttribute('aria-label', current && !reduce.matches ? label + '. ' + action : label);
      if (current && !reduce.matches) dot.title = action;
      else dot.removeAttribute('title');
    });
  }
  updateDots();
  controls.hidden = false;

  function schedule() {
    clearTimeout(timer);
    clearTimeout(warmup);
    const hold = stopped || reduce.matches || !visible || document.hidden || touching || pointing ||
      menuOpen() || scenes[index].contains(document.activeElement) || controls.querySelector(':focus-visible');
    carousel.classList.toggle('hold', hold);
    if (hold) return;
    // Durante il primo caricamento la banda resta disponibile per la scena visibile.
    if (!navigator.connection?.saveData) {
      warmup = setTimeout(() => {
        photos[(index + 1) % scenes.length].loading = 'eager';
      }, interval - 3200);
    }
    timer = setTimeout(() => move(1, false), interval);
  }

  async function move(step, manual = true) {
    const token = ++request;
    const target = (index + step + scenes.length) % scenes.length;
    const photo = photos[target];
    clearTimeout(timer);
    clearTimeout(warmup);
    photo.loading = 'eager';
    photo.fetchPriority = 'high';
    try { await photo.decode(); } catch { /* La risorsa può cambiare durante la rotazione del telefono. */ }
    if (token !== request) return;
    if (!photo.naturalWidth || (!manual && carousel.classList.contains('hold'))) {
      schedule();
      return;
    }
    const old = scenes[index];
    const focusedLink = [...old.querySelectorAll('a')].indexOf(document.activeElement);
    index = target;
    if (manual) stopped = true;
    carousel.classList.add('moved');
    scenes.forEach((scene, i) => {
      scene.classList.toggle('leaving', scene === old);
      scene.classList.toggle('active', i === index);
      scene.toggleAttribute('inert', i !== index);
      scene.setAttribute('aria-hidden', String(i !== index));
    });
    updateDots();
    if (manual) {
      status.textContent = scenes[index].getAttribute('aria-label');
      if (focusedLink !== -1) {
        const link = scenes[index].querySelectorAll('a')[focusedLink];
        (link || dots[index]).focus({preventScroll: true});
      } else if (controls.contains(document.activeElement)) {
        dots[index].focus({preventScroll: true});
      }
    }
    schedule();
  }

  bindPhotos(carousel, move);
  reduce.addEventListener('change', () => { updateDots(); schedule(); });
  document.addEventListener('visibilitychange', schedule);
  header.addEventListener('menuchange', schedule);
  carousel.addEventListener('focusin', schedule);
  carousel.addEventListener('focusout', () => queueMicrotask(schedule));
  carousel.addEventListener('touchstart', () => { touching = true; schedule(); }, {passive: true});
  for (const type of ['touchend', 'touchcancel']) {
    carousel.addEventListener(type, () => { touching = false; schedule(); }, {passive: true});
  }
  carousel.querySelectorAll('.actions').forEach(actions => {
    actions.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') { pointing = true; schedule(); }
    });
    actions.addEventListener('pointerleave', () => { pointing = false; schedule(); });
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .25;
      schedule();
    }, {threshold: .25});
    observer.observe(carousel);
  }
  schedule();
}

// Mantiene visibile lo scatto corrente finché il successivo non è pronto.
function photoPreview(frame) {
  let pending;
  return source => {
    const key = source.dataset.img;
    const photo = frame.lastElementChild;
    if (photo.querySelector('img').classList.contains(key)) {
      pending = null;
      return;
    }
    if (pending?.classList.contains(key)) return;
    const picture = document.createElement('picture');
    const small = document.createElement('source');
    small.type = 'image/avif';
    small.media = '(max-width: 1024px)';
    small.srcset = 'assets/images/mobile/' + key + '.avif';
    const next = new Image();
    picture.append(small, next);
    pending = next;
    next.className = 'photo ' + key;
    next.alt = source.dataset.alt || '';
    next.onload = () => {
      if (pending !== next) return;
      pending = null;
      photo.setAttribute('aria-hidden', 'true');
      frame.replaceChildren(photo, picture);
    };
    next.onerror = () => { if (pending === next) pending = null; };
    next.src = 'assets/images/' + key + '.webp';
  };
}

document.querySelectorAll('.carousel').forEach(setupCarousel);

const packages = document.querySelector('.packages .feature-photo');
if (packages) {
  const previewEvent = photoPreview(packages);
  const eventGroups = [...document.querySelectorAll('.event')];
  eventGroups.forEach(group => {
    group.addEventListener('toggle', () => {
      if (!group.open) return;
      eventGroups.forEach(other => { if (other !== group) other.open = false; });
      previewEvent(group);
    });
  });
}

const servicePhoto = document.querySelector('.services .feature-photo');
if (servicePhoto) {
  const previewService = photoPreview(servicePhoto);
  const services = document.querySelector('.service-list');
  const links = services.querySelectorAll('a[data-img]');
  const initial = services.querySelector('[data-img="disco"]');
  const restore = () => previewService(services.querySelector('a:focus-visible, a:hover') || initial);
  links.forEach(link => {
    link.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') previewService(link);
    });
    link.addEventListener('focus', () => {
      if (link.matches(':focus-visible')) previewService(link);
    });
  });
  services.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse') restore();
  });
  services.addEventListener('focusout', () => queueMicrotask(restore));
}

const gallery = document.querySelector('.gallery');
if (gallery) {
  const filters = gallery.querySelectorAll('[data-filter]');
  const shots = [...gallery.querySelectorAll('.shot')];
  const modal = gallery.querySelector('dialog');
  const frame = modal.querySelector('.enlarged');
  const status = gallery.querySelector('#gallery-status');
  let current;
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(filter => filter.setAttribute('aria-pressed', String(filter === button)));
    const kind = button.dataset.filter;
    shots.forEach(shot => { shot.hidden = kind !== 'all' && kind !== shot.dataset.kind; });
    status.textContent = button.textContent + ', ' + shots.filter(shot => !shot.hidden).length + ' foto';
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
  const chat = document.querySelector('.chat-link');
  if (chat && 'IntersectionObserver' in window) {
    const formVisibility = new IntersectionObserver(([entry]) => {
      chat.classList.toggle('near-form', entry.isIntersecting);
    });
    formVisibility.observe(form);
  }
  const day = form.querySelector('#day');
  const hint = form.querySelector('#day-hint');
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
    if (hint.textContent !== message) hint.textContent = message;
    if (message) day.setAttribute('aria-invalid', 'true');
    else day.removeAttribute('aria-invalid');
  }
  form.addEventListener('input', () => {
    output.hidden = true;
    checkDay();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (form.querySelector('button[type="submit"]').disabled) return;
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
  document.querySelectorAll('.venue-grid a, .feature-photo').forEach(element => {
    if (element.getBoundingClientRect().top <= innerHeight) return;
    element.classList.add('reveal', 'wait');
    element.addEventListener('focusin', () => element.classList.remove('wait'));
    observer.observe(element);
  });
}
