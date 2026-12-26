# Clínica Firenze (clínica com quatro especialidades, Porto Alegre)

Modelo de site institucional da Splash Sistemas. Clínica, médicos, CRM, RQE, história e endereço são inventados; fotos e retratos gerados por IA; `noindex`.
Astro, sem tema, sem biblioteca de animação e sem CDN. Aprovada pelo Selso em 26/12/2026 (página inicial).

## Como rodar
Node 20 ou mais novo: `npm install`, `npm run dev` (http://localhost:4321), `npm run build` (gera `dist/`).

## Como publicar
Só depois da aprovação do Selso: push na `main` publica na Vercel. O `vercel.json` traz a CSP (sem script nem estilo inline)
e o `X-Robots-Tag: noindex`; esses cabeçalhos não valem no `dev` nem no `preview`.

## Onde fica o quê
- `src/data/firenze.ts`: nome, contato, cenas da visita, história, especialidades, equipe, endereço e dúvidas da página inicial.
- `src/data/firenze-paginas.ts`: textos das páginas internas.
- `src/pages/index.astro`: página inicial. `[esp].astro` gera as quatro especialidades.
- `src/scripts/firenze.js`: visita pela rolagem, linha do tempo que arrasta, troca de fotos e cor do fundo.
- `src/assets/firenze/`: fotos. Em `cenas`, `porta` diz onde fica a passagem para a próxima sala.

Com "reduzir movimento" ligado no aparelho, ou sem JavaScript, a visita vira uma capa e uma grade de fotos.
