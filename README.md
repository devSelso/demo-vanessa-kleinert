# Demo: Consultório Kleinert (clínica médica, Porto Alegre)

Landing page de demonstração da Splash Sistemas. Dados fictícios (CRM e RQE `00000`), `noindex`.
Astro, sem tema. Three.js (cena 3D), GSAP + ScrollTrigger e Lenis. Tudo auto-hospedado, sem CDN.

## Como rodar
Node 20 ou mais novo.

```
npm install
npm run dev                  # http://localhost:4321
npm run build                # gera dist/
npm run preview              # http://localhost:4321 (build de produção)
```

## Como publicar
Quem publica é o Davi, depois da aprovação do Selso. O `dist/` é estático. Na Vercel, o `vercel.json`
traz a CSP (`'self'`, `worker-src 'self'`) e o `X-Robots-Tag: noindex`. Os cabeçalhos só valem na Vercel,
não no `dev` nem no `preview`.

## Onde fica o quê
- `src/components/` seções da página; `src/data/site.ts` textos e links (WhatsApp da Splash).
- `src/scripts/main.js` interações (GSAP, Lenis, cursor, tilt, contadores); carrega as bibliotecas depois do primeiro quadro.
- `src/scripts/scene.js` host da cena 3D (thread principal). `scene.worker.js` roda a cena num Worker com
  OffscreenCanvas. `scene-core.js` é a cena (Three.js + shader). `rotulos.js` desenha as etiquetas.
  Sem Worker/OffscreenCanvas, a mesma cena roda na thread principal.
- Sem WebGL, com economia de dados ou com `prefers-reduced-motion`: aparece `public/cena-estatica.svg`.
- `scene` só inicia com o slot do herói perto da tela, e o laço de render para quando nenhum slot está visível.

## Imagem estática da cena
`public/cena-estatica.svg` é um SVG escrito à mão (esfera, anéis, pontos e etiquetas nas 3 cores). Para mudar,
edite o arquivo; não há script de geração.

## Licenças
Three.js, Lenis e Astro: MIT. Fontes Sora e Inter: OFL. **GSAP: licença "no charge" da GSAP**
(https://gsap.com/standard-license), gratuita para uso comercial, mas não é MIT. O build mantém os avisos
de copyright (`legalComments`).

## Desempenho (Lighthouse móvel, build de produção)
Meta: 90 ou mais. Última medição do Caio: mediana 93 a 100, TBT abaixo de 300 ms.

## Versão institucional (7 páginas)

- Home (`/`) com a cena 3D. Internas: `/quando-procurar`, `/consulta`, `/exames-e-documentos`, `/medica`, `/duvidas`, `/contato`.
- As internas usam `src/layouts/Interna.astro`: sem Three.js, GSAP nem Lenis (só `interna.js` + `menu.js`, cerca de 1 KB gzip). A regra "3D só na home" vem da estrutura, não de `if`.
- Dados e textos: `src/data/site.ts` (páginas, mensagens de WhatsApp por página, fluxo "Próximo"). Estilos das internas: `src/styles/interna.css`.
- Entradas dos blocos nas internas: CSS puro (`animation-timeline: view()`); troca de página: View Transitions entre documentos (CSS). Ambos desligam em `prefers-reduced-motion`.
- JSON-LD `BreadcrumbList` usa caminhos relativos (a demo é `noindex`). Em projeto real, definir `site` no `astro.config.mjs` e trocar por URLs absolutas.
