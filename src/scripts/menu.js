// Menu do celular (folha de tela cheia). Usado na home e nas paginas internas.
const $ = (s, r = document) => r.querySelector(s);
const html = document.documentElement;
// o que fica atras da folha: fora do alcance de leitor de tela e de teclado enquanto o menu esta aberto
const atras = () => [...document.querySelectorAll('main, .rodape, .barra-wa')];
const avisa = (aberto) => {
  atras().forEach((el) => (aberto ? el.setAttribute('inert', '') : el.removeAttribute('inert')));
  document.dispatchEvent(new CustomEvent('menu', { detail: aberto })); // main.js para/volta o Lenis
};

export function fechaMenu(devolveFoco = false) {
  const topo = $('[data-topo]');
  const btn = $('.menu-btn');
  const menu = $('#menu');
  if (!menu || !btn) return;
  menu.classList.remove('is-aberto');
  topo.classList.remove('menu-aberto');
  html.classList.remove('menu-on');
  btn.setAttribute('aria-expanded', 'false');
  avisa(false);
  if (devolveFoco) btn.focus();
}

export function iniciaMenu() {
  const topo = $('[data-topo]');
  const btn = $('.menu-btn');
  const menu = $('#menu');
  if (!topo || !btn || !menu) return;
  btn.addEventListener('click', () => {
    const abre = btn.getAttribute('aria-expanded') !== 'true';
    if (!abre) return fechaMenu();
    topo.classList.remove('is-oculto');
    btn.setAttribute('aria-expanded', 'true');
    menu.classList.add('is-aberto');
    topo.classList.add('menu-aberto');
    html.classList.add('menu-on');
    avisa(true);
    menu.querySelector('a')?.focus();
  });
  document.addEventListener('keydown', (e) => {
    const aberto = btn.getAttribute('aria-expanded') === 'true';
    if (e.key === 'Escape' && aberto) return fechaMenu(true);
    if (e.key !== 'Tab' || !aberto) return;
    // foco preso dentro do cabecalho enquanto o menu esta aberto
    const itens = [...topo.querySelectorAll('a[href], button')].filter((el) => el.offsetParent !== null);
    if (!itens.length) return;
    const primeiro = itens[0];
    const ultimo = itens[itens.length - 1];
    if (e.shiftKey && document.activeElement === primeiro) { e.preventDefault(); ultimo.focus(); }
    else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro.focus(); }
  });
  // tocar fora dos links (area vazia da folha) fecha; escolher um link fecha
  menu.addEventListener('click', (e) => { if (e.target === menu || e.target.closest('a')) fechaMenu(); });
  addEventListener('resize', () => { if (innerWidth >= (Number(topo.dataset.desk) || 1440)) fechaMenu(); }, { passive: true });
}
