// Se o retrato nao carregar, some o <img> e fica o monograma "VK" por baixo.
export function iniciaRetrato() {
  document.querySelectorAll('.retrato__foto').forEach((img) => {
    const falhou = () => img.classList.add('sem-foto');
    if (img.complete && img.naturalWidth === 0 && img.currentSrc !== '') falhou();
    img.addEventListener('error', falhou, { once: true });
  });
}
