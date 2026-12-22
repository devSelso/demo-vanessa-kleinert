// Paginas internas: so o essencial (menu, cabecalho ao rolar, barra fixa do celular).
// Sem Three.js, GSAP nem Lenis. As entradas dos blocos sao CSS puro (animation-timeline).
import { iniciaMenu } from './menu.js';
import { iniciaRetrato } from './retrato.js';
const $ = (s, r = document) => r.querySelector(s);
const topo = $('[data-topo]');
iniciaMenu();
iniciaRetrato();

/* cabecalho: fundo ao rolar; no celular some ao descer e volta ao subir */
let ultimo = 0;
let espera = false;
const celular = matchMedia('(max-width: 1279px)');
function pinta() {
  espera = false;
  const y = scrollY;
  topo.classList.toggle('is-rolou', y > 24);
  const aberto = topo.classList.contains('menu-aberto');
  topo.classList.toggle('is-oculto', celular.matches && !aberto && y > 120 && y > ultimo + 4);
  if (y < ultimo - 4 || y <= 120) topo.classList.remove('is-oculto');
  ultimo = y;
}
addEventListener('scroll', () => { if (!espera) { espera = true; requestAnimationFrame(pinta); } }, { passive: true });
pinta();

/* barra fixa "Agendar pelo WhatsApp" some quando um botao de agendar ja esta na tela */
const barra = $('.barra-wa');
if (barra && 'IntersectionObserver' in window) {
  const vis = new Set();
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => (e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)));
    barra.classList.toggle('is-escondida', vis.size > 0);
  });
  document.querySelectorAll('.cta-int .btn, .rodape .btn').forEach((el) => io.observe(el));
}
