// Host da cena 3D (thread principal). Cria o canvas, as imagens das etiquetas e decide onde a cena roda:
// num Worker com OffscreenCanvas (o contexto WebGL e o Three.js ficam fora da thread principal)
// ou, sem suporte, na propria thread. Envia a cada quadro so o estado (slot, modo, rolagem, mouse).
import interUrl from '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url';
import { criaRotulos } from './rotulos.js';
const prox = () => new Promise((ok) => requestAnimationFrame(() => setTimeout(ok, 0)));
function novoCanvas() {
  const c = document.createElement('canvas');
  c.className = 'cena';
  c.setAttribute('aria-hidden', 'true');
  document.body.prepend(c);
  return c;
}

export async function iniciar({ celular }) {

  const html = document.documentElement;
  const dprMax = celular ? 1.5 : 2;
  const dpr = () => Math.min(devicePixelRatio || 1, dprMax);
  const nRot = celular ? 3 : 5;

  let canvas = novoCanvas();

  let envia = null;       // (msg) => void
  let limpa = () => {};
  let redimensiona = () => {};
  let usouWorker = false;

  /* 1) Worker com OffscreenCanvas */
  if (typeof Worker !== 'undefined' && 'transferControlToOffscreen' in canvas) {
    let worker = null;
    try {
      worker = new Worker(new URL('./scene.worker.js', import.meta.url), { type: 'module' });

      const off = canvas.transferControlToOffscreen();

      const pronto = new Promise((ok, ko) => {
        worker.onmessage = (e) => {
          if (e.data.t === 'pronto') ok();
          else if (e.data.t === 'erro') ko(new Error(e.data.m));
          else if (e.data.t === 'quadro') html.classList.add('webgl');
        };
        worker.onerror = (e) => ko(e);
      });
      worker.postMessage({ t: 'init', canvas: off, celular, w: innerWidth, h: innerHeight, dpr: dpr(), nRot, fonte: new URL(interUrl, location.href).href }, [off]);

      // tempo limite de 8 s: se o Worker nao responder, cai no plano B
      await Promise.race([pronto, new Promise((_, ko) => setTimeout(() => ko(new Error('tempo esgotado')), 8000))]);

      envia = (m) => worker.postMessage(m);
      limpa = () => worker.postMessage({ t: 'limpa' });
      redimensiona = () => worker.postMessage({ t: 'resize', w: innerWidth, h: innerHeight, dpr: dpr() });
      usouWorker = true;
    } catch {
      if (worker) worker.terminate(); // encerra o Worker para ele nao segurar o contexto WebGL
      canvas.remove(); // o canvas transferido nao serve mais: cria outro para o plano B
      canvas = novoCanvas();
    }
  }

  /* 2) Plano B: mesma cena na thread principal, montada em fatias */
  if (!usouWorker) {
    try {
      const rotulos = await criaRotulos(nRot, (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h }));
      const { criaCena } = await import('./scene-core.js');
      const cena = await criaCena({ canvas, celular, w: innerWidth, h: innerHeight, dpr: dpr(), rotulos, cede: prox });
      let primeiro = true;
      envia = (m) => {
        if (m.t !== 'q') return;
        cena.quadro(m);
        if (primeiro) { primeiro = false; html.classList.add('webgl'); }
      };
      limpa = () => cena.limpa();
      redimensiona = () => cena.resize(innerWidth, innerHeight, dpr());
    } catch {
      canvas.remove();
      return false;
    }
  }

  /* estado vindo da pagina */
  let modo = window.__cenaModo || 'heroi';
  let passo = window.__cenaPasso || 0;
  let mx = 0, my = 0;
  addEventListener('cena:modo', (e) => { modo = e.detail; });
  addEventListener('cena:passo', (e) => { passo = e.detail; });
  addEventListener('pointermove', (e) => {
    mx = (e.clientX / innerWidth) * 2 - 1;
    my = -((e.clientY / innerHeight) * 2 - 1);
  }, { passive: true });
  let tmr;
  addEventListener('resize', () => { clearTimeout(tmr); tmr = setTimeout(redimensiona, 120); });

  const slots = {};
  const acha = (k) => (slots[k] && slots[k].isConnected ? slots[k] : (slots[k] = document.querySelector(`[data-slot="${k}"]`)));

  /* laco: so roda enquanto algum slot da cena esta na tela */
  let raf = 0, ult = 0;
  function frame(agora) {
    raf = requestAnimationFrame(frame);
    if (celular && agora - ult < 33) return; // 30 fps no celular
    ult = agora;
    const el = acha(modo);
    const r = el ? el.getBoundingClientRect() : null;
    envia({ t: 'q', agora, modo, passo, rect: r ? { l: r.left, t: r.top, w: r.width, h: r.height } : null, sy: window.scrollY, mx, my });
  }
  const inicia = () => { if (!raf && !document.hidden) raf = requestAnimationFrame(frame); };
  const para = () => { cancelAnimationFrame(raf); raf = 0; };
  const visiveis = new Set();
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => (e.isIntersecting ? visiveis.add(e.target) : visiveis.delete(e.target)));
    if (visiveis.size) inicia();
    else { para(); limpa(); }
  }, { rootMargin: '120px' });
  document.querySelectorAll('[data-slot]').forEach((el) => io.observe(el));
  document.addEventListener('visibilitychange', () => (document.hidden ? para() : visiveis.size && inicia()));
  return true;
}
