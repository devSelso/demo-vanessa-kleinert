// Interacoes da pagina: Lenis, GSAP + ScrollTrigger, cursor, botao magnetico, tilt, contadores.
// A cena 3D (Three.js) entra depois, com import dinamico, quando o navegador esta ocioso.
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const html = document.documentElement;
const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mouseFino = matchMedia('(hover: hover) and (pointer: fine)').matches;
const celular = matchMedia('(max-width: 1023px)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

gsap.registerPlugin(ScrollTrigger);

/* ---------- cabecalho, menu, barra de progresso ---------- */
const topo = $('[data-topo]');
const menuBtn = $('.menu-btn');
const menu = $('#menu');
function fechaMenu() {
  menu.classList.remove('is-aberto');
  topo.classList.remove('menu-aberto');
  menuBtn.setAttribute('aria-expanded', 'false');
}
menuBtn.addEventListener('click', () => {
  const abre = menuBtn.getAttribute('aria-expanded') !== 'true';
  menuBtn.setAttribute('aria-expanded', String(abre));
  menu.classList.toggle('is-aberto', abre);
  topo.classList.toggle('menu-aberto', abre);
});
document.addEventListener('keydown', (e) => e.key === 'Escape' && fechaMenu());

const barra = $('.progresso');
function aoRolar() {
  const y = window.scrollY;
  topo.classList.toggle('is-rolou', y > 24);
  const max = document.documentElement.scrollHeight - innerHeight;
  if (barra && max > 0) barra.style.transform = `scaleX(${Math.min(1, y / max)})`;
}
aoRolar();
addEventListener('scroll', aoRolar, { passive: true });

/* barra fixa do celular some quando um botao de agendar ja esta na tela */
const barraWa = $('.barra-wa');
if (barraWa && 'IntersectionObserver' in window) {
  const vis = new Set();
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => (e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)));
    barraWa.style.transition = 'transform .35s';
    barraWa.style.transform = vis.size ? 'translateY(110%)' : '';
  });
  $$('.heroi__acao, .cta .btn').forEach((el) => io.observe(el));
}

/* faixa: no celular para depois de 8 s */
if (celular) setTimeout(() => $('.faixa')?.classList.add('parada'), 8000);

/* ---------- rolagem suave ---------- */
let lenis = null;
if (!reduz) {
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
$$('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const alvo = a.getAttribute('href');
    const el = alvo.length > 1 ? $(alvo) : null;
    if (!el && alvo !== '#conteudo') return;
    e.preventDefault();
    fechaMenu();
    const dest = el || 0;
    if (lenis) lenis.scrollTo(dest, { offset: -70, duration: 1.3 });
    else (el || document.body).scrollIntoView({ behavior: 'auto' });
    if (el) el.setAttribute('tabindex', '-1'), el.focus({ preventScroll: true });
  });
});

/* ---------- carrega a cena 3D quando ocioso ---------- */
const economiza = navigator.connection && navigator.connection.saveData;
if (!reduz && !economiza) {
  const iniciar = () =>
    import('./scene.js')
      .then((m) => m.iniciar({ celular }))
      .then((ok) => {
        if (!ok) html.classList.add('no3d');
      })
      .catch(() => html.classList.add('no3d'));
  const agenda = () => ('requestIdleCallback' in window ? requestIdleCallback(iniciar, { timeout: 2500 }) : setTimeout(iniciar, 1200));
  if (document.readyState === 'complete') agenda();
  else addEventListener('load', agenda, { once: true });
} else {
  html.classList.add('no3d');
}

/* secao ativa avisa a cena para onde ir */
$$('[data-cena-secao]').forEach((sec) => {
  ScrollTrigger.create({
    trigger: sec,
    start: 'top 55%',
    end: 'bottom 55%',
    onToggle: (self) => {
      if (!self.isActive) return;
      const chave = sec.dataset.cenaSecao;
      window.__cenaModo = chave;
      dispatchEvent(new CustomEvent('cena:modo', { detail: chave }));
    },
  });
});

if (!reduz) {
  /* ---------- titulos revelados por linha ---------- */
  const titulos = $$('[data-linhas]').map((el) => ({ el, html: el.innerHTML }));
  function divide({ el, html: original }) {
    el.innerHTML = original;
    const cria = (no) => {
      [...no.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((parte) => {
            if (!parte) return;
            if (/^\s+$/.test(parte)) return frag.append(parte);
            const w = document.createElement('span');
            w.className = 'sw';
            const i = document.createElement('span');
            i.className = 'sw-i';
            i.textContent = parte;
            w.append(i);
            frag.append(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) cria(n);
      });
    };
    cria(el);
    let topoAnt = null;
    let linha = -1;
    $$('.sw', el).forEach((w) => {
      if (topoAnt === null || Math.abs(w.offsetTop - topoAnt) > 4) {
        linha++;
        topoAnt = w.offsetTop;
      }
      w.dataset.l = linha;
    });
  }
  const revelaTitulo = (el) => {
    gsap.to($$('.sw-i', el), {
      yPercent: 0,
      duration: 1,
      ease: 'power4.out',
      delay: (i, t) => Number(t.parentNode.dataset.l) * 0.12,
      stagger: 0.035,
    });
  };
  const preparaTitulos = () => {
    titulos.forEach((t) => {
      divide(t);
      if (t.revelado) gsap.set($$('.sw-i', t.el), { yPercent: 0 });
      else gsap.set($$('.sw-i', t.el), { yPercent: 115 });
    });
  };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
    preparaTitulos();
    titulos.forEach((t) =>
      ScrollTrigger.create({
        trigger: t.el,
        start: 'top 88%',
        once: true,
        onEnter: () => {
          t.revelado = true;
          revelaTitulo(t.el);
        },
      }),
    );
    ScrollTrigger.refresh();
  });
  let larg = innerWidth;
  let tmr;
  addEventListener('resize', () => {
    clearTimeout(tmr);
    tmr = setTimeout(() => {
      if (innerWidth !== larg) {
        larg = innerWidth;
        preparaTitulos();
      }
    }, 250);
  });

  /* ---------- revela cartoes e blocos ---------- */
  ScrollTrigger.batch('[data-revela]', {
    start: 'top 90%',
    once: true,
    onEnter: (els) => gsap.from(els, { y: 46, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.09, clearProps: 'opacity' }),
  });

  /* ---------- contadores ---------- */
  $$('.num').forEach((el) => {
    const ate = Number(el.dataset.ate);
    const o = { v: 0 };
    el.textContent = '0';
    ScrollTrigger.create({
      trigger: el,
      start: 'top 92%',
      once: true,
      onEnter: () => gsap.to(o, { v: ate, duration: 1.4, ease: 'power2.out', onUpdate: () => (el.textContent = String(Math.round(o.v))), onComplete: () => (el.textContent = String(ate)) }),
    });
  });

  /* ---------- passos: trilha e passo ativo ---------- */
  const lista = $('.lista-passos');
  if (lista) {
    const trilha = document.createElement('span');
    trilha.className = 'trilha';
    lista.prepend(trilha);
    gsap.to(trilha, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: lista, start: 'top 60%', end: 'bottom 60%', scrub: 0.4 } });
    const passos = $$('.passo', lista);
    passos.forEach((p, i) =>
      ScrollTrigger.create({
        trigger: p,
        start: 'top 62%',
        end: 'bottom 62%',
        onToggle: (s) => {
          if (!s.isActive) return;
          passos.forEach((q, j) => q.classList.toggle('is-ativo', j <= i && j === i));
          window.__cenaPasso = i;
          dispatchEvent(new CustomEvent('cena:passo', { detail: i }));
        },
      }),
    );
  }

  /* ---------- faq animado ---------- */
  $$('details').forEach((d) => {
    const resp = $('.faq__r', d);
    $('summary', d).addEventListener('click', (e) => {
      e.preventDefault();
      if (d.dataset.anim) return;
      d.dataset.anim = '1';
      const fim = () => delete d.dataset.anim;
      if (d.open) {
        gsap.to(resp, { height: 0, duration: 0.35, ease: 'power2.inOut', onComplete: () => { d.open = false; gsap.set(resp, { clearProps: 'height' }); fim(); } });
      } else {
        d.open = true;
        gsap.fromTo(resp, { height: 0 }, { height: 'auto', duration: 0.45, ease: 'power3.out', onComplete: () => { gsap.set(resp, { clearProps: 'height' }); fim(); } });
      }
    });
  });

  /* ---------- desktop: tilt, botao magnetico, cursor ---------- */
  if (mouseFino) {
    $$('.tilt').forEach((el) => {
      const rx = gsap.quickTo(el, 'rotationX', { duration: 0.5, ease: 'power3.out' });
      const ry = gsap.quickTo(el, 'rotationY', { duration: 0.5, ease: 'power3.out' });
      gsap.set(el, { transformPerspective: 900 });
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        ry((px - 0.5) * 14);
        rx((py - 0.5) * -12);
        el.style.setProperty('--mx', px * 100 + '%');
        el.style.setProperty('--my', py * 100 + '%');
      });
      el.addEventListener('pointerleave', () => { rx(0); ry(0); });
    });

    $$('[data-magnetico]').forEach((el) => {
      const x = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.5)' });
      const y = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.5)' });
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        x((e.clientX - (r.left + r.width / 2)) * 0.32);
        y((e.clientY - (r.top + r.height / 2)) * 0.45);
      });
      el.addEventListener('pointerleave', () => { x(0); y(0); });
    });

    const cur = $('.cursor');
    html.classList.add('cursor-on');
    const pt = $('.cursor__pt');
    const anel = $('.cursor__anel');
    const rot = $('.cursor__anel i');
    const ptx = gsap.quickTo(pt, 'x', { duration: 0.08 });
    const pty = gsap.quickTo(pt, 'y', { duration: 0.08 });
    const ax = gsap.quickTo(anel, 'x', { duration: 0.35, ease: 'power3.out' });
    const ay = gsap.quickTo(anel, 'y', { duration: 0.35, ease: 'power3.out' });
    addEventListener('pointermove', (e) => { ptx(e.clientX); pty(e.clientY); ax(e.clientX); ay(e.clientY); }, { passive: true });
    document.addEventListener('pointerover', (e) => {
      const alvo = e.target.closest('a, button, summary, [data-cursor]');
      cur.classList.toggle('is-link', !!alvo);
      const r = e.target.closest('[data-cursor]');
      cur.classList.toggle('is-rotulo', !!r);
      rot.textContent = r ? r.dataset.cursor : '';
    });
    document.addEventListener('pointerleave', () => cur.classList.remove('is-link', 'is-rotulo'));
  }

  /* heroi: leve afastamento do texto na rolagem */
  gsap.to('.heroi__texto', { yPercent: -8, ease: 'none', scrollTrigger: { trigger: '.heroi', start: 'top top', end: 'bottom top', scrub: true } });
}

addEventListener('load', () => ScrollTrigger.refresh());
