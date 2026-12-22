// Interacoes da pagina. O que e leve roda ja; GSAP, ScrollTrigger e Lenis entram por import()
// depois do primeiro quadro, em fatias, para nao criar tarefa longa. A cena 3D (Three.js) entra
// depois, quando o slot do heroi esta perto da tela e o navegador esta ocioso.
const html = document.documentElement;
const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mouseFino = matchMedia('(hover: hover) and (pointer: fine)').matches;
const celular = matchMedia('(max-width: 1023px)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// cede a thread principal entre as fatias
const cede = () =>
  globalThis.scheduler && scheduler.yield ? scheduler.yield() : new Promise((ok) => setTimeout(ok, 0));
const proxQuadro = () => new Promise((ok) => requestAnimationFrame(() => setTimeout(ok, 0)));

/* ---------- cabecalho, menu, barra de progresso (sem ler layout na rolagem) ---------- */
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
// fecha ao tocar num item, com ou sem animacoes (movimento reduzido, GSAP ainda nao carregado)
$$('#menu a').forEach((a) => a.addEventListener('click', fechaMenu));

const barra = $('.progresso');
let maxRolagem = 1; // scrollHeight - innerHeight, em cache: so muda no resize / ao fim do carregamento
let rolou = false;
let esperando = false;
const medeRolagem = () => {
  maxRolagem = Math.max(1, document.documentElement.scrollHeight - innerHeight);
};
function pintaRolagem() {
  esperando = false;
  const y = window.scrollY;
  const r = y > 24;
  if (r !== rolou) {
    rolou = r;
    topo.classList.toggle('is-rolou', r);
  }
  if (barra) barra.style.transform = `scaleX(${Math.min(1, y / maxRolagem)})`;
}
addEventListener(
  'scroll',
  () => {
    if (!esperando) {
      esperando = true;
      requestAnimationFrame(pintaRolagem); // so escreve; nenhuma leitura de layout aqui
    }
  },
  { passive: true },
);
addEventListener('resize', () => { medeRolagem(); }, { passive: true });
addEventListener('load', () => { medeRolagem(); pintaRolagem(); });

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

/* ---------- secao ativa e passo ativo avisam a cena (IntersectionObserver, sem layout) ---------- */
function avisaCena(sel, margem, aoAtivar) {
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && aoAtivar(e.target)), { rootMargin: margem });
  $$(sel).forEach((el) => io.observe(el));
}
avisaCena('[data-cena-secao]', '-45% 0px -55% 0px', (sec) => {
  const chave = sec.dataset.cenaSecao;
  window.__cenaModo = chave;
  dispatchEvent(new CustomEvent('cena:modo', { detail: chave }));
});
avisaCena('.passo', '-38% 0px -62% 0px', (p) => {
  const i = Number(p.dataset.passo);
  $$('.passo').forEach((q) => q.classList.toggle('is-ativo', q === p));
  window.__cenaPasso = i;
  dispatchEvent(new CustomEvent('cena:passo', { detail: i }));
});

/* ---------- cena 3D: so quando o slot do heroi esta perto da tela e o navegador esta ocioso ---------- */
const economiza = navigator.connection && navigator.connection.saveData;
if (!reduz && !economiza) {
  const iniciar = () =>
    import('./scene.js')
      .then((m) => m.iniciar({ celular }))
      .then((ok) => { if (!ok) html.classList.add('no3d'); })
      .catch(() => html.classList.add('no3d'));
  const quandoOcioso = () => ('requestIdleCallback' in window ? requestIdleCallback(iniciar, { timeout: 2500 }) : setTimeout(iniciar, 1200));
  const agenda = () => {
    const slot = $('[data-slot="heroi"]');
    if (slot && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver((es) => {
        if (es.some((e) => e.isIntersecting)) { io.disconnect(); quandoOcioso(); }
      }, { rootMargin: '300px' });
      io.observe(slot);
    } else quandoOcioso();
  };
  if (document.readyState === 'complete') agenda();
  else addEventListener('load', agenda, { once: true });
} else {
  html.classList.add('no3d');
}

/* ---------- animacoes (GSAP, ScrollTrigger, Lenis) carregadas em fatias ---------- */
async function iniciaAnimacoes() {
  await proxQuadro(); // primeiro quadro pintado antes de baixar/avaliar as bibliotecas
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  await cede();

  /* Lenis so com mouse (nunca em tela de toque) */
  let lenis = null;
  if (mouseFino) {
    const { default: Lenis } = await import('lenis');
    lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    await cede();
  }
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const alvo = a.getAttribute('href');
      const el = alvo.length > 1 ? $(alvo) : null;
      if (!el && alvo !== '#conteudo') return;
      e.preventDefault();
      fechaMenu();
      if (lenis) lenis.scrollTo(el || 0, { offset: -70, duration: 1.3 });
      else if (el) el.scrollIntoView({ behavior: 'auto' });
      else scrollTo(0, 0);
      if (el) { el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); }
    });
  });

  /* ---------- titulos por linha: divide so quando chegam perto da tela ---------- */
  const titulos = $$('[data-linhas]').map((el) => ({ el, html: el.innerHTML, dividido: false, revelado: false }));
  const divide = (t) => {
    const el = t.el;
    el.innerHTML = t.html;
    const ws = [];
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
            ws.push(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) cria(n);
      });
    };
    cria(el);
    // le tudo depois de escrever tudo (um unico layout)
    let topoAnt = null;
    let linha = -1;
    ws.forEach((w) => {
      const top = w.offsetTop;
      if (topoAnt === null || Math.abs(top - topoAnt) > 4) { linha++; topoAnt = top; }
      w.dataset.l = linha;
    });
    t.dividido = true;
    gsap.set($$('.sw-i', el), { yPercent: t.revelado ? 0 : 115 });
  };
  const revela = (t) => {
    t.revelado = true;
    if (!t.dividido) divide(t);
    gsap.to($$('.sw-i', t.el), {
      yPercent: 0, duration: 1, ease: 'power4.out',
      delay: (i, alvo) => Number(alvo.parentNode.dataset.l) * 0.12, stagger: 0.035,
    });
  };
  titulos.forEach((t) => {
    ScrollTrigger.create({ trigger: t.el, start: 'top 170%', once: true, onEnter: () => !t.dividido && divide(t) });
    ScrollTrigger.create({ trigger: t.el, start: 'top 88%', once: true, onEnter: () => revela(t) });
  });
  let larg = innerWidth;
  let tmr;
  addEventListener('resize', () => {
    clearTimeout(tmr);
    tmr = setTimeout(() => {
      if (innerWidth !== larg) { larg = innerWidth; titulos.forEach((t) => t.dividido && divide(t)); }
    }, 250);
  });
  await cede();

  /* ---------- cartoes, contadores, passos ---------- */
  ScrollTrigger.batch('[data-revela]', {
    start: 'top 90%',
    once: true,
    onEnter: (els) => gsap.from(els, { y: 46, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.09, clearProps: 'opacity' }),
  });
  $$('.num').forEach((el) => {
    const ate = Number(el.dataset.ate);
    const o = { v: 0 };
    el.textContent = '0';
    ScrollTrigger.create({
      trigger: el, start: 'top 92%', once: true,
      onEnter: () => gsap.to(o, { v: ate, duration: 1.4, ease: 'power2.out', onUpdate: () => (el.textContent = String(Math.round(o.v))), onComplete: () => (el.textContent = String(ate)) }),
    });
  });
  const lista = $('.lista-wrap');
  const trilha = $('.trilha');
  if (lista && trilha) {
    gsap.to(trilha, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: lista, start: 'top 60%', end: 'bottom 60%', scrub: 0.4 } });
  }
  await cede();

  /* faq animado */
  $$('details').forEach((d) => {
    const resp = $('.faq__r', d);
    $('summary', d).addEventListener('click', (e) => {
      e.preventDefault();
      if (d.dataset.anim) return;
      d.dataset.anim = '1';
      const fim = () => { delete d.dataset.anim; gsap.set(resp, { clearProps: 'height' }); };
      if (d.open) gsap.to(resp, { height: 0, duration: 0.35, ease: 'power2.inOut', onComplete: () => { d.open = false; fim(); } });
      else { d.open = true; gsap.fromTo(resp, { height: 0 }, { height: 'auto', duration: 0.45, ease: 'power3.out', onComplete: fim }); }
    });
  });

  /* ---------- so desktop com mouse: tilt, botao magnetico, cursor ---------- */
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
    const pt = $('.cursor__pt');
    const anel = $('.cursor__anel');
    const rot = $('.cursor__anel i');
    const ptx = gsap.quickTo(pt, 'x', { duration: 0.08 });
    const pty = gsap.quickTo(pt, 'y', { duration: 0.08 });
    const ax = gsap.quickTo(anel, 'x', { duration: 0.35, ease: 'power3.out' });
    const ay = gsap.quickTo(anel, 'y', { duration: 0.35, ease: 'power3.out' });
    addEventListener('pointermove', (e) => { ptx(e.clientX); pty(e.clientY); ax(e.clientX); ay(e.clientY); }, { passive: true });
    document.addEventListener('pointerover', (e) => {
      cur.classList.toggle('is-link', !!e.target.closest('a, button, summary, [data-cursor]'));
      const r = e.target.closest('[data-cursor]');
      cur.classList.toggle('is-rotulo', !!r);
      rot.textContent = r ? r.dataset.cursor : '';
    });
    html.classList.add('cursor-on');
    // leve afastamento do texto do heroi na rolagem (so desktop)
    gsap.to('.heroi__texto', { yPercent: -8, ease: 'none', scrollTrigger: { trigger: '.heroi', start: 'top top', end: 'bottom top', scrub: true } });
  }
}

if (!reduz) {
  // fora do caminho critico: depois do primeiro quadro
  iniciaAnimacoes();
}
