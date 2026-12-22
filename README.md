# Consultório Kleinert (clínica médica, Porto Alegre)

Modelo de site institucional da Splash Sistemas, com cena 3D na home. CRM-RS 104385 e RQE 71204 (inventados), `noindex`.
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

## Páginas (9 mais a política de privacidade)

- Home (`/`) com a cena 3D. Internas: `/quando-procurar`, `/consulta`, `/check-up`, `/medica`, `/exames-e-documentos`, `/conteudos`, `/duvidas`, `/contato` e `/privacidade` (só no rodapé).
- As internas usam `src/layouts/Interna.astro`: sem Three.js, GSAP nem Lenis (só `interna.js`, `menu.js` e `retrato.js`, poucos KB). A regra "3D só na home" vem da estrutura, não de `if`.
- Dados e textos: `src/data/site.ts` (páginas, 33 perguntas, artigos, mensagens de WhatsApp por página, fluxo "Próximo", JSON-LD de clínica e médica). Estilos das internas: `src/styles/interna.css`.
- Retrato: `public/medica-retrato.webp` (800x1000) e `public/medica-retrato-sm.webp` (480x600), no componente `Retrato.astro`. Se o arquivo falhar, aparece o monograma "VK".
- Menu completo (8 links) a partir de 1280 px; abaixo disso, folha de tela cheia.
- Entradas dos blocos nas internas: CSS puro (`animation-timeline: view()`); troca de página: View Transitions entre documentos (CSS). Ambos desligam em `prefers-reduced-motion`.
- JSON-LD: `MedicalClinic` e `Physician` (home e Contato), `FAQPage` (Dúvidas), `Article` (Conteúdos) e `BreadcrumbList` com caminhos relativos. Em produção, definir `site` no `astro.config.mjs` e usar URLs absolutas.
