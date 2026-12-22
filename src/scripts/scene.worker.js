// Worker da cena 3D: o contexto WebGL e todo o Three.js ficam fora da thread principal.
import { criaCena } from './scene-core.js';
import { criaRotulos } from './rotulos.js';

let cena = null;
let ultimo = null;
let agendado = false;
let primeiro = true;
const cede = () => new Promise((ok) => setTimeout(ok, 0));

self.onmessage = async (e) => {
  const d = e.data;
  if (d.t === 'init') {
    try {
      // a fonte da pagina nao existe no Worker: carrega o mesmo arquivo (ja em cache)
      try { const ff = new FontFace('Inter Variable', `url(${d.fonte})`, { weight: '100 900' }); await ff.load(); self.fonts.add(ff); } catch { /* usa a fonte de reserva */ }
      const rotulos = await criaRotulos(d.nRot, (w, h) => new OffscreenCanvas(w, h));
      await cede();
      cena = await criaCena({ canvas: d.canvas, celular: d.celular, w: d.w, h: d.h, dpr: d.dpr, rotulos, cede });
      postMessage({ t: 'pronto' });
    } catch (err) {
      postMessage({ t: 'erro', m: String(err) });
    }
  } else if (!cena) {
    return;
  } else if (d.t === 'q') {
    ultimo = d;
    if (!agendado) {
      agendado = true;
      setTimeout(() => {
        agendado = false;
        cena.quadro(ultimo);
        if (primeiro) { primeiro = false; postMessage({ t: 'quadro' }); }
      }, 0);
    }
  } else if (d.t === 'resize') cena.resize(d.w, d.h, d.dpr);
  else if (d.t === 'limpa') cena.limpa();
};
