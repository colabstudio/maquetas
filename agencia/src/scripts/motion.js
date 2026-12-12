import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = window.matchMedia('(pointer: fine)').matches;
let lenis;
let ctx;
let cleanups = [];
const on = (el, ev, fn, opts) => {
  el.addEventListener(ev, fn, opts);
  cleanups.push(() => el.removeEventListener(ev, fn, opts));
};
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- Scroll suave ---------- */
function initLenis() {
  if (reduce) return;
  lenis = new Lenis({ lerp: 0.1 });
  lenis.on('scroll', ScrollTrigger.update);
  const raf = (t) => lenis?.raf(t * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  cleanups.push(() => { gsap.ticker.remove(raf); lenis?.destroy(); lenis = null; });
  $$('a[href*="#"]').forEach((a) => {
    on(a, 'click', (e) => {
      const url = new URL(a.href);
      if (url.pathname !== location.pathname || !url.hash) return;
      const t = document.querySelector(url.hash);
      if (!t) return;
      e.preventDefault();
      setMenu(false);
      lenis.scrollTo(t, { offset: -40, duration: 1.4 });
    });
  });
}

/* ---------- Header, logo y menú ---------- */
function setMenu(open) {
  const menu = document.querySelector('[data-menu]');
  if (!menu) return;
  const was = document.documentElement.classList.contains('menu-open');
  if (was === open) return;
  document.documentElement.classList.toggle('menu-open', open);
  menu.setAttribute('aria-hidden', String(!open));
  $$('[data-burger]').forEach((b) => {
    b.setAttribute('aria-expanded', String(open));
    b.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
  open ? lenis?.stop() : lenis?.start();
  if (open) {
    gsap.fromTo(menu.querySelectorAll('[data-menu-item]'), { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, duration: 0.8, delay: 0.25, ease: 'power3.out' });
    gsap.fromTo(menu.querySelector('.display'), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, delay: 0.2, ease: 'power4.out' });
    menu.querySelector('[data-menu-close]')?.focus({ preventScroll: true });
  }
}

function initHeader() {
  const header = document.querySelector('[data-header]');
  if (!header) return;
  let last = 0;
  const rings = $$('[data-logo-ring]');
  const update = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 120);
    header.classList.toggle('is-hidden', y > 500 && y > last + 2);
    if (y < last - 2) header.classList.remove('is-hidden');
    last = y;
    if (!reduce) rings.forEach((r) => (r.style.transform = `rotate(${y * 0.12}deg)`));
  };
  update();
  on(window, 'scroll', update, { passive: true });
  $$('[data-burger]').forEach((b) => on(b, 'click', () => setMenu(!document.documentElement.classList.contains('menu-open'))));
  $$('[data-menu-close]').forEach((b) => on(b, 'click', () => setMenu(false)));
  $$('[data-menu] a').forEach((a) => on(a, 'click', () => setMenu(false)));
  on(window, 'keydown', (e) => e.key === 'Escape' && setMenu(false));
  cleanups.push(() => setMenu(false));
}

/* ---------- Texto palabra por palabra ---------- */
function splitWords(el) {
  if (el.dataset.splitDone) return el.querySelectorAll('.w');
  const walk = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.append(part);
          else {
            const s = document.createElement('span');
            s.className = 'w';
            s.textContent = part;
            frag.append(s);
          }
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && !n.matches('[data-nosplit]')) walk(n);
    });
  };
  walk(el);
  el.dataset.splitDone = '1';
  return el.querySelectorAll('.w');
}

function initReveals() {
  $$('[data-split]').forEach((el) => {
    const words = splitWords(el);
    gsap.to(words, {
      opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.04,
      scrollTrigger: { trigger: el, start: 'top 88%' },
    });
  });
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 92%',
    onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.1, overwrite: true }),
  });
  // Titulares gigantes con degradado: suben como bloque
  $$('[data-rise]').forEach((el) => {
    gsap.from(el, { yPercent: 35, opacity: 0, duration: 1.4, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 95%' } });
  });
  // Letras grandes (Mas.mas)
  $$('[data-chars]').forEach((el) => {
    if (!el.dataset.charsDone) {
      const txt = el.textContent;
      el.setAttribute('aria-label', txt);
      el.innerHTML = [...txt].map((c) => `<span class="ch" aria-hidden="true">${c === ' ' ? '&nbsp;' : c}</span>`).join('');
      el.dataset.charsDone = '1';
    }
    gsap.from(el.querySelectorAll('.ch'), {
      yPercent: 110, opacity: 0, rotate: 6, duration: 1.2, ease: 'power4.out', stagger: 0.05, delay: 0.15,
    });
  });
}

/* ---------- Parallax, flotación, giro ---------- */
function initDepth() {
  if (reduce) return;
  $$('[data-parallax]').forEach((img) => {
    const amt = parseFloat(img.dataset.parallax) || 0.08;
    gsap.set(img, { scale: 1 + amt * 2 });
    gsap.fromTo(img, { yPercent: -amt * 100 }, {
      yPercent: amt * 100, ease: 'none',
      scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
  $$('[data-speed]').forEach((el) => {
    const s = parseFloat(el.dataset.speed);
    gsap.to(el, { yPercent: s * 100, ease: 'none', scrollTrigger: { trigger: el, start: 'clamp(top bottom)', end: 'clamp(bottom top)', scrub: true } });
  });
  $$('[data-float]').forEach((el, i) => {
    const amp = parseFloat(el.dataset.float) || 14;
    gsap.to(el, { y: `+=${amp}`, rotate: i % 2 ? 1.5 : -1.5, duration: 3 + (i % 3), ease: 'sine.inOut', yoyo: true, repeat: -1 });
  });
  $$('[data-spin]').forEach((el) => {
    const dur = parseFloat(el.dataset.spin) || 40;
    gsap.to(el, { rotate: 360, duration: dur, ease: 'none', repeat: -1 });
  });
  // Capas que siguen al mouse (composiciones de manos)
  if (fine) {
    $$('[data-tilt]').forEach((root) => {
      const layers = $$('[data-depth]', root);
      const move = (e) => {
        const r = root.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        layers.forEach((l) => {
          const d = parseFloat(l.dataset.depth) || 10;
          gsap.to(l, { x: x * d, y: y * d, duration: 1.2, ease: 'power3.out', overwrite: 'auto' });
        });
      };
      on(root, 'pointermove', move);
      on(root, 'pointerleave', () => gsap.to(layers, { x: 0, y: 0, duration: 1.2, ease: 'power3.out' }));
    });
  }
  // Titulares más anchos que la pantalla: se desplazan hacia el lado con el scroll
  $$('[data-hscroll]').forEach((el) => {
    const dist = () => Math.max(0, el.scrollWidth - el.parentElement.clientWidth + parseFloat(getComputedStyle(el).marginLeft) * 2);
    gsap.fromTo(el, { x: 0 }, {
      x: () => -dist(), ease: 'none', immediateRender: false,
      scrollTrigger: { trigger: el, start: 'clamp(top bottom)', end: 'clamp(bottom top)', scrub: 0.6, invalidateOnRefresh: true },
    });
  });
  // Bloques que tapan un titular: entran desplazados y suben, así el texto se alcanza a leer antes de quedar detrás
  $$('[data-cover]').forEach((el) => {
    const amt = () => (parseFloat(el.dataset.cover) || 200) * Math.min(1, window.innerWidth / 1900);
    gsap.fromTo(el, { y: () => amt() }, {
      y: 0, ease: 'none', immediateRender: true,
      scrollTrigger: { trigger: el, start: 'clamp(top bottom)', end: 'clamp(top 35%)', scrub: 0.6, invalidateOnRefresh: true },
    });
  });
  // Tachado ("Solo no sabes…")
  $$('[data-strike]').forEach((el) => {
    gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: 'power3.inOut', scrollTrigger: { trigger: el, start: 'top 80%' } });
  });
  // Elipses que rodean palabras
  $$('[data-draw]').forEach((el) => {
    gsap.fromTo(el, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.2, ease: 'power2.inOut', scrollTrigger: { trigger: el, start: 'top 85%' } });
  });
}

/* ---------- Carrusel de casos (Home) ---------- */
function initCarousel() {
  $$('[data-carousel]').forEach((root) => {
    const track = root.querySelector('[data-track]');
    const slides = $$('[data-slide]', root);
    const title = root.querySelector('[data-slide-title]');
    const link = root.querySelector('[data-slide-link]');
    let i = 0;
    const go = (n) => {
      i = (n + slides.length) % slides.length;
      const s = slides[i];
      gsap.to(track, { x: -s.offsetLeft + slides[0].offsetLeft, duration: 1.1, ease: 'power3.inOut' });
      slides.forEach((el, k) => el.classList.toggle('is-active', k === i));
      if (title) gsap.fromTo(title, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, delay: 0.3, onStart: () => (title.textContent = s.dataset.title) });
      if (link) link.href = s.dataset.href;
    };
    on(root.querySelector('[data-prev]'), 'click', () => go(i - 1));
    on(root.querySelector('[data-next]'), 'click', () => go(i + 1));
    // Arrastre / swipe
    let x0 = null;
    on(track, 'pointerdown', (e) => { x0 = e.clientX; });
    on(window, 'pointerup', (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0;
      if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1));
      x0 = null;
    });
    on(window, 'resize', () => gsap.set(track, { x: -slides[i].offsetLeft + slides[0].offsetLeft }));
    slides.forEach((s, k) => on(s, 'click', () => k !== i && go(k)));
  });
}

/* ---------- Marquesina de logos ---------- */
function initMarquee() {
  $$('[data-marquee]').forEach((root) => {
    const row = root.firstElementChild;
    if (!row || root.dataset.ready) return;
    root.append(row.cloneNode(true));
    root.lastElementChild.setAttribute('aria-hidden', 'true');
    root.dataset.ready = '1';
    if (reduce) return;
    const tw = gsap.to(root.children, { xPercent: -100, duration: parseFloat(root.dataset.marquee) || 30, ease: 'none', repeat: -1 });
    on(root, 'mouseenter', () => gsap.to(tw, { timeScale: 0.2, duration: 0.6 }));
    on(root, 'mouseleave', () => gsap.to(tw, { timeScale: 1, duration: 0.6 }));
  });
}

/* ---------- Carriles horizontales con arrastre (testimonios, otros proyectos) ---------- */
function initDrag() {
  $$('[data-drag]').forEach((el) => {
    let down = false, x0 = 0, s0 = 0, moved = false;
    on(el, 'pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = true; moved = false; x0 = e.clientX; s0 = el.scrollLeft; el.classList.add('is-dragging'); });
    on(window, 'pointermove', (e) => { if (!down) return; const dx = e.clientX - x0; if (Math.abs(dx) > 4) moved = true; el.scrollLeft = s0 - dx; });
    on(window, 'pointerup', () => { down = false; el.classList.remove('is-dragging'); });
    on(el, 'click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
    // Rueda vertical → horizontal solo si el carril tiene foco de mouse
    on(el, 'wheel', (e) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) e.stopPropagation();
    }, { passive: true });
    el.setAttribute('data-lenis-prevent-horizontal', '');
  });
}

/* ---------- Video (sin archivo en el Figma: el botón deja listo el estado) ---------- */
function initVideo() {
  $$('[data-video]').forEach((root) => {
    const btn = root.querySelector('button');
    const vid = root.querySelector('video');
    on(btn, 'click', () => {
      if (vid && vid.querySelector('source')) {
        root.classList.add('is-playing');
        vid.play();
      } else {
        root.classList.toggle('is-playing');
      }
    });
  });
}

/* ---------- Filtros (Proyectos) ---------- */
function initFilters() {
  $$('[data-filters]').forEach((bar) => {
    const btns = $$('[data-filter]', bar);
    const items = $$(bar.dataset.filters);
    const empty = document.querySelector('[data-empty]');
    const apply = (f) => {
      btns.forEach((b) => b.classList.toggle('is-active', b.dataset.filter === f));
      let n = 0;
      items.forEach((it) => {
        const show = f === 'all' || it.dataset.tags.split('|').includes(f);
        if (show) n++;
        if (show && it.hidden) { it.hidden = false; gsap.fromTo(it, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }); }
        else if (!show) it.hidden = true;
      });
      if (empty) empty.hidden = n > 0;
      ScrollTrigger.refresh();
    };
    btns.forEach((b) => on(b, 'click', () => apply(b.classList.contains('is-active') ? 'all' : b.dataset.filter)));
  });
}

/* ---------- Blog: categorías y búsqueda ---------- */
function initBlog() {
  const list = $$('[data-post]');
  const searchForms = $$('[data-search-form]');
  const params = new URLSearchParams(location.search);
  const input = document.querySelector('[data-search]');
  if (input && params.get('q')) input.value = params.get('q');
  $$('[data-cat-link]').forEach((a) => a.classList.toggle('is-active', a.dataset.catLink === params.get('cat')));
  if (!list.length) return;
  const status = document.querySelector('[data-blog-status]');
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const apply = () => {
    const q = norm(input?.value || '');
    const cat = params.get('cat');
    let n = 0;
    list.forEach((p) => {
      const ok = (!cat || norm(p.dataset.cat) === norm(cat)) && (!q || norm(p.dataset.text).includes(q));
      p.hidden = !ok;
      if (ok) n++;
    });
    document.body.classList.toggle('is-filtering', Boolean(q || cat));
    if (status) status.textContent = q || cat ? `${n} ${n === 1 ? 'artículo' : 'artículos'}${cat ? ` en ${cat}` : ''}${q ? ` para “${input.value}”` : ''}` : '';
    ScrollTrigger.refresh();
  };
  if (input) on(input, 'input', apply);
  searchForms.forEach((f) => on(f, 'submit', (e) => { e.preventDefault(); apply(); }));
  $$('[data-cat-link]').forEach((a) => on(a, 'click', (e) => {
    e.preventDefault();
    const c = a.dataset.catLink;
    if (params.get('cat') === c) params.delete('cat'); else params.set('cat', c);
    history.replaceState(null, '', `${location.pathname}${params.toString() ? `?${params}` : ''}`);
    $$('[data-cat-link]').forEach((x) => x.classList.toggle('is-active', x.dataset.catLink === params.get('cat')));
    apply();
    document.querySelector('[data-blog-results]')?.scrollIntoView({ behavior: 'smooth' });
  }));
  apply();
}

/* ---------- Guardar post y compartir ---------- */
function initPost() {
  const save = document.querySelector('[data-save]');
  if (save) {
    const key = `agencia:save:${location.pathname}`;
    let saved = false;
    try { saved = localStorage.getItem(key) === '1'; } catch {}
    const paint = () => { save.classList.toggle('is-saved', saved); save.querySelector('span').textContent = saved ? 'Guardado' : 'Guardar para después'; save.setAttribute('aria-pressed', String(saved)); };
    paint();
    on(save, 'click', () => { saved = !saved; try { localStorage.setItem(key, saved ? '1' : '0'); } catch {} paint(); });
  }
  $$('[data-copy]').forEach((b) => on(b, 'click', async () => {
    try { await navigator.clipboard.writeText(location.href); b.classList.add('is-copied'); setTimeout(() => b.classList.remove('is-copied'), 1600); } catch {}
  }));
}

/* ---------- Formularios ---------- */
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
function shake(el) { gsap.fromTo(el, { x: -8 }, { x: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' }); }

function initSubscribe() {
  $$('[data-subscribe]').forEach((form) => {
    const status = form.querySelector('[data-status]');
    on(form, 'submit', async (e) => {
      e.preventDefault();
      const input = form.elements.email;
      if (!emailOk(input.value)) { shake(form.querySelector('label')); status.textContent = 'Revisa el formato del correo.'; input.focus(); return; }
      status.textContent = 'Inscribiendo…';
      await new Promise((r) => setTimeout(r, 700)); // modo maqueta
      form.reset();
      status.textContent = '¡Listo! Te llegará el próximo envío de The Growth Formula.';
    });
  });
}

function initContact() {
  const form = document.querySelector('[data-form]');
  if (!form) return;
  const status = form.querySelector('[data-status]');
  const ta = form.querySelector('textarea');
  if (ta) on(ta, 'input', () => { ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 'px'; });
  const rules = { name: (v) => v.trim().length > 1, email: emailOk, message: (v) => v.trim().length >= 10 };
  const check = (input) => {
    const ok = rules[input.name](input.value);
    input.closest('.field').classList.toggle('invalid', !ok);
    return ok;
  };
  Object.keys(rules).forEach((n) => {
    const input = form.elements[n];
    on(input, 'blur', () => input.value && check(input));
    on(input, 'input', () => input.closest('.field').classList.contains('invalid') && check(input));
  });
  on(form, 'submit', async (e) => {
    e.preventDefault();
    const valid = Object.keys(rules).map((k) => check(form.elements[k])).every(Boolean);
    if (!valid) { shake(form); status.textContent = 'Revisa los campos marcados.'; return; }
    const btn = form.querySelector('button[type=submit]');
    btn.classList.add('is-sending');
    status.textContent = 'Enviando…';
    const key = form.dataset.key;
    try {
      if (key) {
        const data = Object.fromEntries(new FormData(form));
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...data, access_key: key, subject: `Contacto desde el portafolio: ${data.name}` }),
        });
        if (!res.ok) throw new Error('send');
        form.reset();
        status.textContent = '¡Gracias! Te escribo a la brevedad.';
      } else {
        // Sin servicio de envío: abre el correo con el mensaje listo para iso@colabstudio.cl
        const d = Object.fromEntries(new FormData(form));
        const body = `${d.message}\n\n${d.name}${d.company ? ` · ${d.company}` : ''}\n${d.email}`;
        location.href = `mailto:iso@colabstudio.cl?subject=${encodeURIComponent(`Contacto desde el portafolio: ${d.name}`)}&body=${encodeURIComponent(body)}`;
        status.textContent = 'Se abrió tu correo con el mensaje listo para enviar.';
      }
    } catch {
      status.textContent = 'No pudimos enviar el mensaje. Escríbenos a iso@colabstudio.cl';
    } finally {
      btn.classList.remove('is-sending');
    }
  });
}

/* ---------- Ciclo de vida con transiciones de página ---------- */
function init() {
  ctx = gsap.context(() => {
    initLenis();
    initHeader();
    initReveals();
    initDepth();
    initCarousel();
    initMarquee();
    initDrag();
    initVideo();
    initFilters();
    initBlog();
    initPost();
    initSubscribe();
    initContact();
  });
  if (location.hash) {
    const t = document.querySelector(location.hash);
    if (t) setTimeout(() => (lenis ? lenis.scrollTo(t, { offset: -40, immediate: true }) : t.scrollIntoView()), 80);
  }
  const refresh = () => ScrollTrigger.refresh();
  document.fonts?.ready.then(refresh);
  on(window, 'load', refresh);
}

function destroy() {
  cleanups.forEach((fn) => fn());
  cleanups = [];
  ctx?.revert();
  ScrollTrigger.getAll().forEach((t) => t.kill());
}

document.addEventListener('astro:page-load', init);
document.addEventListener('astro:before-swap', destroy);
document.addEventListener('astro:after-swap', () => { document.documentElement.classList.add('js'); window.scrollTo(0, 0); });
