// Interacoes da home: visita guiada pela rolagem, linha do tempo que se arrasta e fotos que trocam.
const calmo = matchMedia('(prefers-reduced-motion: reduce)');
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const limita = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

const suave = (t) => { t = limita(t); return t * t * (3 - 2 * t); };

// Passeio continuo: a camera nunca para nem volta. Cada foto avanca em direcao a sua "porta" e a proxima se dissolve
// por cima dela, sempre cobrindo a tela inteira (escala >= 1), entao nenhuma borda de foto aparece.
// So transform e opacity mudam a cada quadro: e o que o celular anima sem travar.
function visita() {
  const sec = document.querySelector('[data-visita]');
  const palco = sec?.querySelector('.palco');
  if (!palco) return;
  const abre = sec.querySelector('[data-abre]'), luz = sec.querySelector('[data-luz]'), claro = sec.querySelector('[data-claro]'), mapa = sec.querySelector('[data-mapa]');
  const botoes = $$('[data-ir]', sec), barras = botoes.map((b) => b.querySelector('i'));
  const cenas = $$('[data-cena]', sec).map((el) => ({ el, img: el.querySelector('img'), texto: el.querySelector('figcaption > div'), porta: el.dataset.porta.split(',').map(Number) }));
  // os textos ficam em uma camada propria, acima da sombra e das fotos
  const textos = palco.insertBefore(Object.assign(document.createElement('div'), { className: 'textos' }), claro);
  cenas.forEach((c) => { if (c.texto) { const cap = c.texto.parentElement; textos.append(c.texto); cap.remove(); } });
  const n = cenas.length, toque = matchMedia('(pointer: coarse)').matches;
  let vw = 0, vh = 0, topo = 0, passo = 1, alvo = 0, atual = -1, antes = 0, rodando = false, ativa = -1;

  const mede = () => {
    vw = palco.clientWidth; vh = palco.clientHeight;
    topo = sec.getBoundingClientRect().top + scrollY;
    passo = (sec.offsetHeight - vh) / (n - 0.55); // o final da secao segura a ultima cena
    cenas.forEach((c, i) => {
      const iw = Number(c.img.getAttribute('width')), ih = Number(c.img.getAttribute('height'));
      const [px, py] = getComputedStyle(c.img).objectPosition.split(' ').map((v) => parseFloat(v) / 100);
      const r = Math.max(vw / iw, vh / ih), W = iw * r, H = ih * r, [x, y, w, h] = c.porta;
      c.S = i === n - 1 ? 1.12 : 2.5;
      c.cx = (vw - W) * px + (x + w / 2) * W; c.cy = (vh - H) * py + (y + h / 2) * H;
      // ponto fixo do zoom: leva a porta para o meio da tela sem descobrir as bordas
      c.fx = limita((c.S * c.cx - vw / 2) / (c.S - 1), 0, vw); c.fy = limita((c.S * c.cy - vh / 2) / (c.S - 1), 0, vh);
      if (i === n - 1) { c.fx = vw / 2; c.fy = vh / 2; }
    });
  };

  // q = distancia da cena: -0.5 ainda chegando, 0 em cena, 1 ja passou
  const escala = (c, q) => {
    const chega = Math.sin((limita((q + 0.5) / 0.8) * Math.PI) / 2), vai = limita((q - 0.16) / 0.8);
    return Math.exp(0.1 * chega + Math.log(c.S) * vai * vai);
  };

  const desenha = (p) => {
    cenas.forEach((c, i) => {
      const q = p - i, vis = i === 0 ? 1 : suave((q + 0.45) / 0.27), some = q >= 0.83 && i < n - 1;
      c.el.style.visibility = vis > 0 && !some ? 'visible' : 'hidden';
      if (c.texto) {
        const fica = i === n - 1, o = suave((q + 0.2) / 0.2) * (fica ? 1 : 1 - suave((q - 0.26) / 0.2));
        c.texto.style.visibility = o > 0.01 ? 'visible' : 'hidden';
        c.texto.style.opacity = o;
        c.texto.style.transform = `translate3d(0, ${(1 - suave((q + 0.2) / 0.24)) * 28 - (fica ? 0 : suave((q - 0.26) / 0.24) * 24)}px, 0)`;
      }
      if (vis <= 0 || some) return;
      const s = escala(c, q);
      c.el.style.opacity = vis;
      c.img.style.transform = `translate3d(${c.fx * (1 - s)}px, ${c.fy * (1 - s)}px, 0) scale(${s})`;
    });
    const k = Math.min(n - 1, Math.floor(p)), f = p - k;
    // a luz da proxima sala, que vem pela porta e disfarca a mistura das duas fotos
    const a = cenas[k], brilho = k === n - 1 ? 0 : Math.sin(limita((f - 0.4) / 0.56) * Math.PI);
    luz.style.opacity = brilho * brilho * 0.9;
    if (brilho > 0) {
      const s = escala(a, f), x = a.fx * (1 - s) + s * a.cx, y = a.fy * (1 - s) + s * a.cy;
      luz.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${0.3 + 1.5 * suave((f - 0.4) / 0.42)})`;
    }
    const ab = 1 - suave((p - 0.1) / 0.24);
    abre.style.opacity = ab; abre.style.visibility = ab > 0.01 ? 'visible' : 'hidden';
    abre.style.transform = `translate3d(0, ${-(1 - ab) * 34}px, 0)`;
    barras.forEach((b, i) => { b.style.transform = `scaleX(${i < n - 1 ? limita(p - i + 0.5) : limita((p - i + 0.5) * 2)})`; });
    const nova = Math.min(n - 1, Math.floor(p + 0.3));
    if (nova !== ativa) {
      ativa = nova;
      botoes.forEach((b, i) => (i === nova ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')));
    }
  };

  // saida: um branco sem borda sobe pela ultima sala antes de a proxima parte da pagina encostar nela
  const saida = () => {
    const t = limita((scrollY - topo - (sec.offsetHeight - vh) + vh * 0.3) / (vh * 0.78));
    claro.style.transform = `translate3d(0, ${-t * 99}%, 0)`;
    mapa.style.opacity = 1 - suave(t * 3.4);
    textos.style.opacity = 1 - suave((t - 0.08) / 0.34);
  };

  const quadro = (agora) => {
    const dt = limita(agora - antes, 1, 64);
    antes = agora;
    const falta = alvo - atual;
    atual = Math.abs(falta) < 0.0004 ? alvo : atual + falta * (1 - Math.exp(-dt / (toque ? 95 : 150)));
    desenha(atual);
    if (atual !== alvo) requestAnimationFrame(quadro); else rodando = false;
  };
  const aoRolar = () => {
    saida();
    const p = limita((scrollY - topo) / passo, 0, n - 1);
    if (p === alvo && atual !== -1) return;
    alvo = p;
    if (atual === -1) atual = p;
    if (!rodando) { rodando = true; antes = performance.now(); requestAnimationFrame(quadro); }
  };
  const refaz = () => { mede(); atual = -1; aoRolar(); desenha(atual); };
  addEventListener('scroll', aoRolar, { passive: true });
  let larg = innerWidth;
  // no celular a barra do navegador muda a altura a toda hora: so refaz quando a largura muda ou no computador
  addEventListener('resize', () => { if (innerWidth !== larg || innerWidth > 900) { larg = innerWidth; refaz(); } }, { passive: true });
  botoes.forEach((b, i) => b.addEventListener('click', () => scrollTo({ top: topo + i * passo + (i ? passo * 0.04 : 0), behavior: 'smooth' })));
  refaz();
  // deixa as proximas fotos carregadas e decodificadas antes de a camera chegar nelas
  const prepara = async () => { for (const c of cenas) { c.img.loading = 'eager'; try { await c.img.decode(); } catch {} } };
  if (document.readyState === 'complete') prepara(); else addEventListener('load', prepara, { once: true });
}

// O fundo da pagina muda de cor aos poucos, em vez de um bloco cortar o outro.
function fundos() {
  const html = document.documentElement, partes = $$('[data-fundo]');
  const troca = () => {
    let cor = 'branco';
    for (const s of partes) if (s.getBoundingClientRect().top < innerHeight * 0.58) cor = s.dataset.fundo;
    if (html.dataset.cor !== cor) html.dataset.cor = cor;
  };
  addEventListener('scroll', troca, { passive: true });
  troca();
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

// Paginas internas: a foto do topo comeca recuada e se abre ate as bordas conforme a pessoa rola.
function expande() {
  const el = document.querySelector('[data-expande]'), img = el?.querySelector('img');
  if (!el) return;
  let pedido = false;
  const f = () => {
    pedido = false;
    const t = suave((innerHeight - el.getBoundingClientRect().top) / (innerHeight * 0.85));
    el.style.setProperty('--recuo', `${(1 - t) * 4.4}vw`);
    img.style.transform = `scale(${1.12 - 0.12 * t})`;
  };
  addEventListener('scroll', () => { if (!pedido) { pedido = true; requestAnimationFrame(f); } }, { passive: true });
  f();
}

export function inicia() {
  const html = document.documentElement, topo = document.querySelector('[data-topo]'), sec = document.querySelector('[data-visita]');
  historia();
  especialidades();
  const cor = () => topo.classList.toggle('solido', !sec || sec.getBoundingClientRect().bottom < innerHeight * 0.84);
  addEventListener('scroll', cor, { passive: true });
  if (!calmo.matches) {
    html.classList.add('anda');
    visita();
    fundos();
    expande();
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('veio'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.sobre > *, .historia__cab > *, .passo, .esp__in > h2, .esp__lista > article > *, .equipe h2, .medicos > li, .visite__in > *, .visite__foto img, .duas > *, .faixa h2, .procs > div, .medico > *, .outras h2, .outras li, .perfil > *, .grupo > *, .chamada__in > *').forEach((el) => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('surge'); io.observe(el); } });
  }
  cor();
}
