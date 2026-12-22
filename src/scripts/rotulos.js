// Imagens das etiquetas de queixa (so palavras). Servem tanto a thread principal quanto o Worker.
export const QUEIXAS = ['cansaço', 'pressão', 'exames', 'receita', 'dor de cabeça'];
const FONTE = '600 30px "Inter Variable", Inter, system-ui, sans-serif';

// novo(w, h) devolve um canvas (DOM ou OffscreenCanvas)
export async function criaRotulos(n, novo) {
  const out = [];
  const medida = novo(8, 8).getContext('2d', { willReadFrequently: true });
  medida.font = FONTE;
  for (let i = 0; i < n; i++) {
    const w = Math.ceil(medida.measureText(QUEIXAS[i]).width) + 70;
    const c = novo(w, 72);
    const x = c.getContext('2d', { willReadFrequently: true });
    x.font = FONTE;
    x.fillStyle = 'rgba(246,248,250,0.96)';
    x.beginPath(); x.roundRect(2, 2, w - 4, 68, 34); x.fill();
    x.fillStyle = '#1FB5A6'; x.beginPath(); x.arc(30, 36, 8, 0, 7); x.fill();
    x.fillStyle = '#0F2A44'; x.textBaseline = 'middle'; x.fillText(QUEIXAS[i], 48, 38);
    out.push({ w, bitmap: await createImageBitmap(c, { imageOrientation: 'flipY' }) });
  }
  return out;
}
