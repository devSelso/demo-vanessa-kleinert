// Interacoes da home: visita guiada pela rolagem, linha do tempo que se arrasta e fotos que trocam.
const calmo = matchMedia('(prefers-reduced-motion: reduce)');
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const limita = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

// Cada foto tem uma "porta". A camera avanca ate a porta tomar a tela, e a proxima cena aparece por dentro dela.
function visita() {
  const sec = document.querySelector('[data-visita]');
  const palco = sec?.querySelector('.palco');
  if (!palco) return;
  const abre = sec.querySelector('[data-abre]');
  const botoes = $$('[data-ir]', sec);
  const cenas = $$('[data-cena]', sec).map((el) => ({ el, img: el.querySelector('img'), porta: el.dataset.porta.split(',').map(Number) }));
  const n = cenas.length;
  const ABRE = 2.1; // a porta tambem se abre enquanto a camera chega: menos ampliacao, foto mais nitida
  let vw = 0, vh = 0, topo = 0, passo = 1, alvo = 0, atual = -1, rodando = false, ativa = -1;

  const mede = () => {
    vw = palco.clientWidth; vh = palco.clientHeight;
    topo = sec.getBoundingClientRect().top + scrollY;
    passo = (sec.offsetHeight - vh) / (n - 0.65); // o final da secao segura a ultima cena
    for (const c of cenas) {
      const iw = Number(c.img.getAttribute('width')), ih = Number(c.img.getAttribute('height'));
      const [px, py] = getComputedStyle(c.img).objectPosition.split(' ').map((v) => parseFloat(v) / 100);
      const r = Math.max(vw / iw, vh / ih), W = iw * r, H = ih * r;
      const [x, y, w, h] = c.porta;
      c.w = w * W; c.h = h * H;
      c.cx = (vw - W) * px + (x + w / 2) * W;
      c.cy = (vh - H) * py + (y + h / 2) * H;
      c.S = Math.max(1.6, (Math.max(vw / c.w, vh / c.h) * 1.02) / ABRE);
    }
  };

  const desenha = (p) => {
    const k = Math.min(n - 1, Math.floor(p));
    const t = k === n - 1 ? 0 : limita((p - k - 0.34) / 0.66);
    cenas.forEach((c, i) => {
      const vista = i === k || (i === k + 1 && t > 0);
      c.el.classList.toggle('fora', !vista);
      if (i === k) { c.el.style.clipPath = 'none'; c.el.style.opacity = 1; c.img.style.transform = 'none'; }
    });
    if (t > 0) {
      const a = cenas[k], b = cenas[k + 1];
      const e = t * t * (3 - 2 * t);
      const s = a.S ** e, peso = (s - 1) / (a.S - 1);
      // a foto nunca descobre a borda da tela
      const tx = limita(a.cx + (vw / 2 - a.cx) * peso - s * a.cx, vw - s * vw, 0), ty = limita(a.cy + (vh / 2 - a.cy) * peso - s * a.cy, vh - s * vh, 0);
      a.img.style.transform = `translate(${tx}px, ${ty}px) scale(${s})`;
      const g = 1 + (ABRE - 1) * peso;
      const cx = tx + s * a.cx + (vw / 2 - tx - s * a.cx) * peso, cy = ty + s * a.cy + (vh / 2 - ty - s * a.cy) * peso;
      const mw = Math.max((a.w * s * g) / 2, (vw / 2) * peso * 1.001), mh = Math.max((a.h * s * g) / 2, (vh / 2) * peso * 1.001);
      const L = Math.max(0, cx - mw), R = Math.min(vw, cx + mw), T = Math.max(0, cy - mh), B = Math.min(vh, cy + mh);
      b.el.style.clipPath = `inset(${T}px ${vw - R}px ${vh - B}px ${L}px)`;
      b.el.style.opacity = limita(e / 0.12);
      // a sala cresce junto com a porta e termina no tamanho certo, sem passar dele
      const m = Math.max((R - L) / vw, (B - T) / vh, 0.42 + 0.58 * peso);
      const bx = limita(cx - (m * vw) / 2, R - m * vw, L), by = limita(cy - (m * vh) / 2, B - m * vh, T);
      b.img.style.transform = `translate(${bx}px, ${by}px) scale(${m})`;
    }
    const nova = p - k > 0.7 ? Math.min(k + 1, n - 1) : k;
    const legenda = p - k > 0.965 ? k + 1 : p - k < 0.44 || k === n - 1 ? k : -1;
    cenas.forEach((c, i) => c.el.classList.toggle('fala', i === legenda));
    abre.classList.toggle('some', legenda !== 0);
    if (nova !== ativa) {
      ativa = nova;
      botoes.forEach((b, i) => (i === nova ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')));
    }
  };

  const quadro = () => {
    const falta = alvo - atual;
    atual = Math.abs(falta) < 0.0008 ? alvo : atual + falta * 0.16;
    desenha(atual);
    if (atual !== alvo) requestAnimationFrame(quadro); else rodando = false;
  };
  const aoRolar = () => {
    const p = limita((scrollY - topo) / passo, 0, n - 1);
    if (p === alvo && atual !== -1) return;
    alvo = p;
    if (atual === -1) atual = p;
    if (!rodando) { rodando = true; requestAnimationFrame(quadro); }
  };
  const refaz = () => { mede(); atual = -1; aoRolar(); };
  addEventListener('scroll', aoRolar, { passive: true });
  let larg = innerWidth;
  // no celular a barra do navegador muda a altura a toda hora: so refaz quando a largura muda ou no computador
  addEventListener('resize', () => { if (innerWidth !== larg || innerWidth > 900) { larg = innerWidth; refaz(); } }, { passive: true });
  botoes.forEach((b, i) => b.addEventListener('click', () => scrollTo({ top: topo + i * passo + (i ? passo * 0.04 : 0), behavior: 'smooth' })));
  refaz();
}

function historia() {
  const trilho = document.querySelector('[data-trilho]');
  if (!trilho) return;
  const passos = $$('.passo', trilho), anos = $$('[data-ano]');
  const pos = (i) => passos[i].offsetLeft - passos[0].offsetLeft;
  const marca = () => {
    const fim = trilho.scrollLeft >= trilho.scrollWidth - trilho.clientWidth - 4;
    let k = 0;
    passos.forEach((_, i) => { if (trilho.scrollLeft >= pos(i) - trilho.clientWidth * 0.3) k = i; });
    if (fim) k = passos.length - 1;
    anos.forEach((b, i) => b.setAttribute('aria-pressed', String(i === k)));
  };
  trilho.addEventListener('scroll', marca, { passive: true });
  anos.forEach((b, i) => b.addEventListener('click', () => trilho.scrollTo({ left: pos(i), behavior: calmo.matches ? 'auto' : 'smooth' })));
  // arrastar com o mouse (no toque, o navegador ja arrasta)
  let x0 = 0, l0 = 0, pega = false;
  trilho.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button) return;
    pega = true; x0 = e.clientX; l0 = trilho.scrollLeft;
    trilho.setPointerCapture(e.pointerId); trilho.classList.add('pega');
  });
  trilho.addEventListener('pointermove', (e) => { if (pega) trilho.scrollLeft = l0 - (e.clientX - x0); });
  const solta = (e) => {
    if (!pega) return;
    pega = false;
    const anda = trilho.scrollLeft - l0;
    let i = passos.reduce((m, _, j) => (Math.abs(pos(j) - trilho.scrollLeft) < Math.abs(pos(m) - trilho.scrollLeft) ? j : m), 0);
    if (Math.abs(anda) > 60 && Math.abs(pos(i) - l0) < 4) i = limita(i + Math.sign(anda), 0, passos.length - 1);
    trilho.scrollTo({ left: pos(i), behavior: 'smooth' });
    setTimeout(() => trilho.classList.remove('pega'), 450);
    if (e.type === 'pointerup') trilho.releasePointerCapture?.(e.pointerId);
  };
  trilho.addEventListener('pointerup', solta);
  trilho.addEventListener('pointercancel', solta);
}

function especialidades() {
  const fotos = $$('[data-foto]');
  const itens = $$('[data-esp]');
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    const k = Number(e.target.dataset.esp);
    fotos.forEach((f, i) => f.classList.toggle('on', i <= k));
    itens.forEach((a, i) => a.classList.toggle('lido', i === k));
  }), { rootMargin: innerWidth < 900 ? '-62% 0px -30% 0px' : '-48% 0px -48% 0px' });
  itens.forEach((a) => io.observe(a));
}

export function inicia() {
  const html = document.documentElement, topo = document.querySelector('[data-topo]'), sec = document.querySelector('[data-visita]');
  historia();
  especialidades();
  const cor = () => topo.classList.toggle('solido', !sec || sec.getBoundingClientRect().bottom < innerHeight * 0.55);
  addEventListener('scroll', cor, { passive: true });
  if (!calmo.matches) {
    html.classList.add('anda');
    visita();
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('veio'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
    $$('.sobre > *, .medicos > li, .passo, .visite__in > *').forEach((el) => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('surge'); io.observe(el); } });
  }
  cor();
}
