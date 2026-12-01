# F4 Partners — Multi Family Office Independente (Next.js 15 + Three.js + Framer Motion)

Versão moderna com **WebGL 3D (Three.js / React Three Fiber)**, **Motion Graphics (Framer Motion + Lenis)** e **Tailwind CSS v4**, pronta para deploy nativo na **Vercel**.

## Stack e Destaques Visuais
- **Next.js 15 (App Router) + TypeScript**: rotas estáticas pré-renderizadas (SSG), SEO técnico completo (`Metadata`, `JSON-LD`, `sitemap.xml` e `robots.txt` dinâmicos).
- **Globo 3D Interativo (`components/HeroScene.tsx`)**: malha esférica Fibonacci em Three.js conectando centros financeiros globais (São Paulo, Nova York, Londres, Zurique, Singapura, Dubai, Hong Kong e Jacarta) com arcos Bezier dourados, pulsos luminosos e inclinação reativa ao mouse.
- **Motion System (`components/ui.tsx` & `SmoothScroll.tsx`)**:
  - Rolagem suave com **Lenis** + barra superior de progresso com física de mola.
  - `SplitHeading` (palavras emergindo de máscaras) e `WordsLit` (texto acendendo progressivamente conforme a leitura).
  - Cards `Spot` com holofote radial dourado acompanhando o cursor, botões magnéticos (`Magnetic`), gráficos vetoriais animados (`Donut`, `Sparkline`, `Bars`), selo giratório e linha do tempo desenhada no scroll (`ProcessLine`).
  - **Simulador Interativo Fee-Only (`components/WealthSimulator.tsx`)**: comparativo visual em tempo real do efeito composto no longo prazo.
  - **Diagnóstico 360° (`components/Diagnostic.tsx`)**: quiz interativo em 5 etapas com Lead Gate (LGPD) e velocímetro circular animado.

## Como rodar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Configurações antes de publicar na Vercel
1. **`lib/site.ts`**:
   - Atualize `SITE` para o domínio oficial (ex.: `https://www.f4partners.com.br`).
   - Atualize `WHATSAPP` com o número oficial (DDI + DDD + número).
2. **Formulários (Web3Forms)**:
   - Defina a variável de ambiente `NEXT_PUBLIC_WEB3FORMS_KEY` no painel da Vercel (ou em `.env.local`).
3. **Deploy**:
   - Conecte o repositório na Vercel ou execute `npx vercel --prod`.
