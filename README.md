# Orquídeas Floridas — Quiz Adaptativo de Alta Conversão

Aplicação web completa: quiz adaptativo de pré-venda para o infoproduto
**Meu Plano Orquídeas Floridas** (Método RNF), inspirado na arquitetura de
conversão dos funis da BetterMe — personalização progressiva,
microcompromissos, telas intermediárias, revelação de perfil e oferta
personalizada.

Stack: **React 18 + TypeScript + Vite + Tailwind CSS 4** (mobile first,
largura máxima ~520px).

---

## Como executar

```bash
npm install          # instalar dependências
npm run dev          # desenvolvimento → http://localhost:5173
npm run build        # build de produção → dist/
npm run preview      # servir o build localmente
npm test             # testes unitários (vitest)
npm run test:e2e     # testes de navegação (playwright)
npm run images:placeholders  # regenera placeholders SVG em public/images/
```

> Nota: como é uma SPA, em produção estática configure fallback para
> `index.html` (ex.: Netlify `_redirects`, Vercel `rewrites`).

---

## Arquitetura

```
src/
  types/quiz.ts            Tipos centrais (nós, alternativas, perfil, estado)
  config/
    brand.ts               Nome, plano, duração, caminho do logotipo
    offer.ts               Produto, preço (R$ 37,90) e URL externa da oferta
    tracking.ts            Pixel ID, chaves de consentimento/sessão
  data/
    questions.ts           GRAFO COMPLETO do quiz (~60 nós)
    journeys.ts            Rótulos pt-BR dos valores semânticos
    educationalMessages.ts Copys adaptativas das telas intermediárias + objeções
    resultTemplates.ts     5 templates de resultado + dicas gratuitas
    images.json            Manifesto de imagens (chave → arquivo, alt, brief)
    imageManifest.ts       Helpers de acesso ao manifesto
  engine/
    quizEngine.ts          Estado, navegação, derivação de perfil, grafo
    branchingRules.ts      Resolução de `next` condicional e textos dinâmicos
    resultGenerator.ts     Montagem do resultado + URL da oferta
    progressCalculator.ts  Progresso real (perguntas respondidas / 13)
  hooks/
    useQuiz.ts             Máquina de estado do quiz
    useSession.ts          Captura de ?origem=/UTMs + restauração
    useTracking.ts         Marcos 25/50/75 e eventos
  services/
    sessionStorage.ts      Persistência da sessão (sessionStorage)
    metaPixel.ts           Wrapper fbq com consentimento
    analytics.ts           Eventos de funil + fila interna __ofAnalytics
  components/              Um componente por formato de tela
  pages/                   QuizPage, ResultPage, SalesPage, LegalPage
  tests/engine.test.ts     18 testes unitários
tests/e2e/quiz.spec.ts     9 testes e2e (Playwright, mobile)
docs/JOURNEYS.md           Mapa das jornadas
scripts/generate-placeholders.mjs
```

### Motor de ramificação

O quiz é um **grafo orientado a dados**. Cada nó (`QuizNode`) tem `type`
(visual/text/multi/educational/profile/timeline/method/transition), opções
com `id` estável, `effects` (efeitos no perfil) e `next` opcional.

`next` pode ser:
- uma string (destino fixo), ou
- `{ cases: [{ when, goto }], default }` — a primeira condição satisfeita
  vence. `when` testa campos do **perfil derivado** (`equals`/`in`, suporta
  lista = AND).

A **fonte da verdade é o caminho** (`state.path` + `state.answers`). O perfil
é sempre *derivado* por `deriveProfile()`, que reaplica os efeitos das
respostas na ordem — então voltar e mudar a pergunta 1 descarta
automaticamente respostas incompatíveis (nada de dados órfãos).

Deduplicação de clique: `applyAnswer` só aplica a resposta se o `nodeId`
informado ainda for o nó atual — cliques duplos são ignorados.

### Como adicionar/editar perguntas

1. Adicione o nó em `src/data/questions.ts` via `node({...})`.
2. Aponte `next` (fixo ou resolver condicional) a partir das alternativas
   ou do nó anterior.
3. Use `effects` para gravar campos do perfil — nunca compare textos.
4. Se criar uma jornada com quantidade diferente de perguntas, ajuste
   `TOTAL_QUESTIONS` em `questions.ts` (barra de progresso).
5. Rode `npm test` — a suíte valida arestas quebradas, nós inalcançáveis
   e jornadas com exatamente 13 perguntas.

### Imagens

- Manifesto: `src/data/images.json` (chave → arquivo, `alt`, brief da foto).
- Placeholders SVG locais já gerados em `public/images/` (37 arquivos).
- Para fotos reais: substitua os arquivos mantendo os nomes, **ou** edite
  `images.json`. Não use URLs externas sem licença.
- Em produção, converta para **WebP/AVIF** e atualize a extensão no manifesto.

### Logotipo

Coloque o arquivo oficial em `public/images/logo.png` (ou ajuste
`logoPath` em `src/config/brand.ts`). Enquanto não existir, o componente
`Logo` exibe automaticamente o wordmark tipográfico.

### Meta Pixel

Defina `VITE_META_PIXEL_ID` no `.env` (veja `.env.example`). Sem o ID ou sem
consentimento, o tracking é no-op — o quiz funciona normalmente.

Eventos implementados (idempotentes por sessão):
`PageView`, `ViewContent`, `QuizStart`, `Quiz25/50/75`, `QuizComplete`,
`QuizResultView`, `QuizOfferClick`. `InitiateCheckout`/`Purchase` devem ser
disparados pela integração real de pagamento — nunca por clique de botão.

### URL da página de vendas

- Padrão: página demo interna `/oferta?perfil=<slug>` (já personalizada).
- Externa: defina `VITE_OFFER_URL` ou `externalUrl` em `src/config/offer.ts`.
  O CTA final anexa `?perfil=<slug>` — sem dados pessoais na URL.
- Preço: `price` em `src/config/offer.ts` (nunca exibido durante o quiz).

### Personalização por anúncio

`?origem=floracao|recuperacao|adubacao|mudas|iniciante|beleza` adapta a
headline inicial (a jornada real é sempre definida pelas respostas).
UTMs `utm_source/medium/campaign/content/term` são preservados na sessão.

---

## Resultados dos testes

- **Unitários (vitest): 18/18 passam** — integridade do grafo (sem arestas
  quebradas, todos os nós alcançáveis, 5 jornadas com exatamente 13
  perguntas), cenários de ramificação 1–14, progresso, invalidação de
  respostas, seleção do resultado e URL da oferta.
- **E2E (Playwright, emulando Pixel 7): 9/9 passam** — jornada completa
  floridas→manutenção até o resultado, jornada iniciante, voltar/recalcular,
  restauração de sessão, fallback de /resultado, multi-escolha exclusiva,
  funcionamento sem consentimento, personalização por anúncio e oferta
  personalizada com preço.

## Pendências de configuração

1. Logotipo oficial (`public/images/logo.png`).
2. Fotos reais licenciadas (substituir placeholders — ver `src/data/images.json`).
3. `VITE_META_PIXEL_ID` para ativar o Pixel.
4. URL real da oferta (`VITE_OFFER_URL`) e integração de checkout
   (`InitiateCheckout`/`Purchase` na plataforma de pagamento).
5. Textos jurídicos oficiais em `/privacidade` e `/termos`
   (páginas atuais marcadas como pendentes — LGPD).

## Decisões registradas

- `sessionStorage` (não `localStorage`) para as respostas: expira ao fechar
  a aba, minimizando retenção — alinhado à LGPD.
- Consentimento de cookies publicitários guardado em `localStorage`
  (`of_consent_v1`) e preservado ao reiniciar o quiz.
- Sem captura de nome/e-mail/telefone — o resultado é entregue sem cadastro.
- Placeholders de imagem são SVGs locais gerados, com descrição da foto
  necessária — nenhuma URL externa inventada.
