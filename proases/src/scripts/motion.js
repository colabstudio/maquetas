import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let lenis;
let ctx;
let cleanups = [];
const on = (el, ev, fn, opts) => {
  el.addEventListener(ev, fn, opts);
  cleanups.push(() => el.removeEventListener(ev, fn, opts));
};

/* ---------- Smooth scroll ---------- */
function initLenis() {
  if (reduce) return;
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  const raf = (t) => lenis?.raf(t * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  cleanups.push(() => gsap.ticker.remove(raf));
  // Anclas internas (#categoria)
  document.querySelectorAll('a[href*="#"]').forEach((a) => {
    on(a, 'click', (e) => {
      const url = new URL(a.href);
      if (url.pathname !== location.pathname || !url.hash) return;
      const target = document.querySelector(url.hash);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -170, duration: 1.4 });
      history.replaceState(null, '', url.hash);
    });
  });
}

/* ---------- Header ---------- */
function initHeader() {
  const header = document.querySelector('[data-header]');
  if (!header) return;
  let last = 0;
  const update = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 80);
    const open = document.documentElement.classList.contains('menu-open');
    header.classList.toggle('is-hidden', !open && y > 400 && y > last);
    last = y;
  };
  update();
  on(window, 'scroll', update, { passive: true });

  const burger = header.querySelector('[data-burger]');
  const menu = header.querySelector('[data-menu]');
  if (!burger || !menu) return;
  const items = menu.querySelectorAll('[data-menu-item]');
  const setOpen = (open) => {
    document.documentElement.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    menu.setAttribute('aria-hidden', String(!open));
    open ? lenis?.stop() : lenis?.start();
    if (open) gsap.fromTo(items, { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, duration: 0.7, delay: 0.2, ease: 'power3.out' });
  };
  on(burger, 'click', () => setOpen(!document.documentElement.classList.contains('menu-open')));
  on(window, 'keydown', (e) => e.key === 'Escape' && setOpen(false));
  cleanups.push(() => setOpen(false));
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
      } else if (n.nodeType === 1) walk(n);
    });
  };
  walk(el);
  el.dataset.splitDone = '1';
  el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
  return el.querySelectorAll('.w');
}

function initReveals() {
  document.querySelectorAll('[data-split]').forEach((el) => {
    const words = splitWords(el);
    gsap.to(words, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      stagger: 0.045,
      scrollTrigger: { trigger: el, start: 'top 88%' },
    });
  });

  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 90%',
    onEnter: (batch) =>
      gsap.to(batch, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.1, overwrite: true }),
  });
}

/* ---------- Parallax ---------- */
function initParallax() {
  if (reduce) return;
  document.querySelectorAll('[data-parallax]').forEach((img) => {
    const amt = parseFloat(img.dataset.parallax) || 0.08;
    const box = img.closest('.photo') ?? img.parentElement;
    gsap.set(img, { scale: 1 + amt * 2, transformOrigin: '50% 50%' });
    gsap.fromTo(
      img,
      { yPercent: -amt * 100 },
      { yPercent: amt * 100, ease: 'none', scrollTrigger: { trigger: box, start: 'top bottom', end: 'bottom top', scrub: true } }
    );
  });
  document.querySelectorAll('[data-parallax-bg]').forEach((el) => {
    gsap.to(el, { yPercent: 12, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top top', end: 'bottom top', scrub: true } });
  });
  document.querySelectorAll('[data-line]').forEach((el) => {
    gsap.fromTo(el, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 60%', scrub: true } });
  });
}

/* ---------- Sliders (proyecto Home + etapas de servicio) ---------- */
function initSliders() {
  document.querySelectorAll('[data-slider]').forEach((root) => {
    const slides = [...root.querySelectorAll('[data-slide]')];
    if (slides.length < 2) return;
    const count = root.querySelector('[data-count]');
    const caption = root.querySelector('[data-slider-caption]');
    let i = Math.max(0, slides.findIndex((s) => s.classList.contains('is-active')));
    const go = (n) => {
      slides[i].classList.remove('is-active');
      i = (n + slides.length) % slides.length;
      slides[i].classList.add('is-active');
      if (count) count.textContent = `${i + 1}/${slides.length}`;
      if (caption && slides[i].dataset.caption) {
        gsap.fromTo(caption, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5 });
        caption.textContent = slides[i].dataset.caption;
      }
    };
    const prev = root.querySelector('[data-prev]');
    const next = root.querySelector('[data-next]');
    prev && on(prev, 'click', () => { go(i - 1); stopAuto(); });
    next && on(next, 'click', () => { go(i + 1); stopAuto(); });
    // Swipe en mobile
    let x0 = null;
    on(root, 'touchstart', (e) => (x0 = e.touches[0].clientX), { passive: true });
    on(root, 'touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) { go(i + (dx < 0 ? 1 : -1)); stopAuto(); }
      x0 = null;
    });
    // Autoplay solo en el slider de proyectos
    let timer = caption && !reduce ? setInterval(() => go(i + 1), 5000) : null;
    const stopAuto = () => { clearInterval(timer); timer = null; };
    cleanups.push(stopAuto);
  });
}

/* ---------- Soluciones (Home): sección fijada que recorre categorías ---------- */
function initSolutions() {
  const sec = document.querySelector('[data-solutions]');
  if (!sec) return;
  const names = [...sec.querySelectorAll('[data-sol-name]')];
  const imgs = [...sec.querySelectorAll('[data-sol-img]')];
  const thumb = sec.querySelector('[data-sol-thumb]');
  const n = names.length;
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', () => {
    let current = 0;
    const set = (k) => {
      if (k === current) return;
      names[current].classList.remove('is-active');
      imgs[current].classList.remove('is-active');
      current = k;
      names[k].classList.add('is-active');
      imgs[k].classList.add('is-active');
    };
    const st = ScrollTrigger.create({
      trigger: sec.querySelector('.solutions-pin'),
      start: 'center center',
      end: `+=${n * 45}%`,
      pin: true,
      scrub: true,
      onUpdate: (self) => {
        const k = Math.min(n - 1, Math.floor(self.progress * n));
        set(k);
        if (thumb) gsap.set(thumb, { y: self.progress * 120 });
      },
    });
    return () => {
      st.kill();
      names.forEach((el, k) => el.classList.toggle('is-active', k === 0));
      imgs.forEach((el, k) => el.classList.toggle('is-active', k === 0));
    };
  });
  cleanups.push(() => mm.revert());
}

/* ---------- Filtro de servicios ---------- */
function initFilters() {
  const bar = document.querySelector('[data-filters]');
  if (!bar) return;
  const cats = [...document.querySelectorAll('[data-cat]')];
  bar.querySelectorAll('[data-filter]').forEach((btn) => {
    on(btn, 'click', () => {
      const f = btn.dataset.filter;
      bar.querySelectorAll('.chip').forEach((c) => c.classList.toggle('is-active', c === btn));
      const show = cats.filter((c) => f === 'all' || c.dataset.cat === f);
      gsap.to(cats, {
        opacity: 0,
        y: 20,
        duration: 0.25,
        onComplete: () => {
          cats.forEach((c) => c.classList.toggle('is-hidden', !show.includes(c)));
          gsap.fromTo(show, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out' });
          show.forEach((c) => c.querySelectorAll('[data-reveal]').forEach((r) => gsap.set(r, { opacity: 1, y: 0 })));
          ScrollTrigger.refresh();
          const top = document.querySelector('[data-cats]');
          lenis ? lenis.scrollTo(top, { offset: -190 }) : top.scrollIntoView({ behavior: 'smooth' });
        },
      });
    });
  });
}

/* ---------- Formulario ---------- */
function initForm() {
  const form = document.querySelector('[data-form]');
  if (!form) return;
  const status = form.querySelector('[data-status]');
  const ta = form.querySelector('[data-autogrow]');
  if (ta) on(ta, 'input', () => { ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 'px'; });

  const rules = {
    name: (v) => v.trim().length > 1,
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
    message: (v) => v.trim().length >= 10,
  };
  const check = (input) => {
    const rule = rules[input.name];
    if (!rule) return true;
    const ok = rule(input.value);
    input.closest('.field').classList.toggle('invalid', !ok);
    return ok;
  };
  Object.keys(rules).forEach((name) => {
    const input = form.elements[name];
    on(input, 'blur', () => input.value && check(input));
    on(input, 'input', () => input.closest('.field').classList.contains('invalid') && check(input));
  });

  on(form, 'submit', async (e) => {
    e.preventDefault();
    const fields = Object.keys(rules).map((k) => form.elements[k]);
    const valid = fields.map(check).every(Boolean);
    if (!valid) {
      gsap.fromTo(form, { x: -8 }, { x: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
      status.textContent = 'Revisa los campos marcados.';
      return;
    }
    form.classList.add('is-sending');
    status.textContent = 'Enviando…';
    const key = form.dataset.key;
    try {
      if (key) {
        const data = Object.fromEntries(new FormData(form));
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...data, access_key: key, subject: `Contacto web Proases: ${data.name}` }),
        });
        if (!res.ok) throw new Error('send');
      } else {
        await new Promise((r) => setTimeout(r, 900)); // modo maqueta
      }
      form.reset();
      status.textContent = '¡Gracias! Te contactaremos a la brevedad.';
    } catch {
      status.textContent = 'No pudimos enviar el mensaje. Escríbenos a contacto@proases.cl';
    } finally {
      form.classList.remove('is-sending');
    }
  });
}

/* ---------- Ciclo de vida con transiciones de página ---------- */
function init() {
  ctx = gsap.context(() => {
    initLenis();
    initHeader();
    initReveals();
    initParallax();
    initSliders();
    initSolutions();
    initFilters();
    initForm();
  });
  if (location.hash) {
    const t = document.querySelector(location.hash);
    if (t) setTimeout(() => (lenis ? lenis.scrollTo(t, { offset: -170, immediate: true }) : t.scrollIntoView()), 60);
  }
  // Recalcular cuando cargan fuentes e imágenes
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  on(window, 'load', () => ScrollTrigger.refresh());
}

function destroy() {
  cleanups.forEach((fn) => fn());
  cleanups = [];
  ctx?.revert();
  ScrollTrigger.getAll().forEach((t) => t.kill());
  lenis?.destroy();
  lenis = null;
}

document.addEventListener('astro:page-load', init);
document.addEventListener('astro:before-swap', destroy);
document.addEventListener('astro:after-swap', () => { document.documentElement.classList.add('js'); window.scrollTo(0, 0); });
