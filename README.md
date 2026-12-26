# Consultório Kleinert (clínica médica, Porto Alegre)

Modelo de site institucional da Splash Sistemas. Médica, clínica, CRM-RS 104385 e RQE 71204 são inventados; `noindex`.
Astro, sem tema, sem biblioteca de animação e sem CDN. Visual claro (branco, areia e verde-escuro) desde 26/12/2026.

## Como rodar
Node 20 ou mais novo.

```
npm install
npm run dev                  # http://localhost:4321
npm run build                # gera dist/
npm run preview              # http://localhost:4321 (build de produção)
```

## Como publicar
Só depois da aprovação do Selso: push na `main` publica na Vercel. O `vercel.json` traz a CSP (sem script
nem estilo inline) e o `X-Robots-Tag: noindex`; esses cabeçalhos não valem no `dev` nem no `preview`.

## Onde fica o quê
- `src/data/home.ts`: textos da página inicial e menu. `src/data/site.ts`: páginas, dúvidas, artigos, WhatsApp e JSON-LD.
- `src/layouts/Institucional.astro`: modelo de todas as páginas. `Interna.astro` acrescenta o estilo das internas.
- `src/components/home/`: topo, chamada de agendamento e rodapé, usados em todas as páginas.
- `src/styles/institucional.css` (base e home) e `src/styles/interna.css` (internas).
- `src/scripts/menu.js`: menu do celular, o único script do site.
- `public/medica-retrato.webp` e `medica-retrato-sm.webp`: retrato da médica, gerado por IA.

## Páginas (9 mais a política de privacidade)
`/`, `/quando-procurar`, `/consulta`, `/check-up`, `/medica`, `/exames-e-documentos`, `/conteudos`, `/duvidas`,
`/contato` e `/privacidade`.

## Licenças
Astro: MIT. Fontes Source Serif 4 e Source Sans 3: OFL.
