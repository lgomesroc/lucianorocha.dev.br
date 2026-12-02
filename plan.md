# Plano de implementação — LucianoRocha.dev.br

## Objetivo

Construir um portal editorial profissional em português brasileiro sobre tecnologia, desenvolvimento de software, carreira em TI e inovação. O produto deve crescer continuamente por conteúdo, fortalecer a marca pessoal de Luciano Rocha e ficar preparado para publicidade, parcerias e migração independente.

## Implementação

A aplicação usa o starter `web-db-user` com React, TypeScript, Vite, Express, tRPC, Drizzle ORM e MySQL gerenciado. O servidor fica habilitado porque o portal precisa de autenticação administrativa, persistência editorial, formulários e futuras integrações. O banco armazena artigos, categorias, projetos, mensagens de contato, espaços de publicidade e configurações do site. O fluxo de autenticação preserva Manus OAuth e o cookie compatível com Preview (`webdev_app_session`), com autorização por papel `admin`.

A primeira entrega combina páginas públicas com conteúdo de demonstração editorial claramente identificável como conteúdo inicial, sem atribuir métricas, resultados, stack ou funcionalidades não fornecidas para os projetos. O conteúdo será estruturado para ser substituído pelo proprietário através do painel administrativo. A UI pública usa dados locais tipados inicialmente, enquanto a base de dados e os procedimentos tRPC são preparados para a evolução do CMS e já sustentam o painel de administração da primeira versão.

### Frontend e rotas

- `client/src/App.tsx`: rotas públicas, detalhe de artigo/projeto e área admin.
- `client/src/pages/`: páginas de Home, Blog, Categoria, Artigo, Projetos, Projeto, Sobre, Parcerias, Contato e páginas legais.
- `client/src/components/`: cabeçalho editorial, rodapé, cards, badges, estados vazios, formulários e navegação responsiva.
- `client/src/index.css`: tokens de marca, tipografia, layout editorial e responsive design.
- `client/public/manus-routes.json`: manifesto completo de rotas para o ambiente Manus.

### Backend e persistência

- `drizzle/schema.ts`: tabelas de artigos, categorias, projetos, mensagens, slots de publicidade e configurações.
- `server/db.ts`: consultas tipadas e operações CRUD, preservando o pool com timeout de conexão.
- `server/routers.ts`: procedimentos públicos e protegidos; mutações administrativas usam `adminProcedure`.
- `server/_core/index.ts`: health check, tRPC, OAuth e serving do frontend.

### SEO e migração

- HTML inicial conterá títulos, descrições, Open Graph, Twitter Card e canonical conforme a origem configurada.
- `sitemap.xml` e `robots.txt` serão servidos pelo Express, sem indexar `/admin` e `/api`.
- Schema.org JSON-LD será usado nas páginas de artigo, projeto e organização/pessoa.
- `Dockerfile`, scripts de build, `package.json`, migrations e documentação permanecem no repositório para exportação.
- A conexão com GitHub fica pendente de autorização explícita; o projeto permanece no repositório gerenciado pelo Manus até essa decisão.

## Escopo funcional

1. Página inicial editorial com matéria em destaque, artigos recentes, categorias, projetos e chamada comercial.
2. Blog, filtros por categoria, busca textual e páginas individuais de artigo.
3. Vitrine e detalhe dos projetos TI Vagas, MatchCV, BusTrack, Cloud Energy Monitor e Service Flow API.
4. Páginas Sobre, Parcerias, Contato e textos legais editáveis.
5. Painel admin protegido para criação, edição, exclusão, rascunhos, SEO, mídia, patrocínio e slots publicitários.
6. Formulários com validação e registro de mensagens sem expor dados no HTML público.
7. Espaços de anúncio responsivos sem anúncios simulados ou indução a cliques.

## Decisões de design

### Estilos considerados

- **Revista tech premium / Swiss editorial — 0,07:** hierarquia tipográfica forte, grid assimétrico e alto contraste para comunicar autoridade e leitura.
- **Terminal editorial minimalista — 0,06:** microdetalhes de código e monoespaçada, com risco de reduzir conforto de leitura.
- **Neo-brutalismo corporativo — 0,04:** blocos e bordas expressivas, com risco de parecer agressivo para uma publicação de longo prazo.

Escolha: **Revista tech premium / Swiss editorial**.

### Design Movement

Editorial suíço contemporâneo aplicado a uma publicação independente de tecnologia, equilibrando a precisão de uma revista de engenharia com o calor de uma marca pessoal.

### Core Principles

1. O conteúdo é o herói; decoração só entra quando cria ritmo ou contexto.
2. Contraste alto e densidade controlada para leitura longa em telas pequenas.
3. Sinais editoriais consistentes: categoria, tempo de leitura, data e status patrocinado.
4. Componentes modulares para permitir crescimento de conteúdo sem virar dashboard.

### Color Philosophy

Azul-marinho profundo cria confiança e reforça a competência técnica. Branco levemente quente reduz a sensação clínica do branco puro em artigos longos. Laranja queimado funciona como assinatura proprietária e direciona ações importantes sem transformar a página em um painel de alertas.

Paleta principal: `#0B1F33` (marinho), `#F7F7F2` (marfim), `#F06428` (laranja assinatura), `#D9E4EA` (azul névoa), `#566675` (texto secundário).

### Layout Paradigm

Uma coluna editorial central com bordas laterais informativas: manchete principal em composição assimétrica, listas com marcadores verticais e módulos de projetos que quebram a repetição de cards. No mobile, o layout vira um fluxo linear, preservando manchete, resumo e CTA antes de qualquer módulo secundário.

### Signature Elements

- Filete laranja vertical em manchetes e cards destacados.
- Rótulos editoriais em caixa alta com espaçamento generoso.
- Detalhes de linha e pontos inspirados em diagramas de sistemas, usados como textura e não como ícone funcional.

### Interaction Philosophy

Interações são discretas e informativas: links ganham filete ou sublinhado laranja, cards sobem poucos pixels no hover, e filtros exibem estado selecionado com borda. Nada deve competir com a leitura ou depender de animações para comunicar função.

### Animation

Usar transições de 160–220ms em cor, sombra e deslocamento de 2–4px. Entrada de conteúdo pode usar fade/translate curto apenas no primeiro carregamento; respeitar `prefers-reduced-motion`. Não usar carrosséis automáticos nem parallax.

### Typography System

Usar `Manrope` para títulos, navegação e interface; `Inter` para corpo e metadados. H1 de 56–76px em desktop e 40–48px em mobile; H2 de 34–44px; corpo de 17–19px com line-height entre 1.65 e 1.8. Labels e metadados em 11–12px, uppercase e tracking amplo.

### Brand Essence

Uma publicação independente que traduz tecnologia, carreira e construção de software em ideias práticas para quem quer evoluir com consistência. Personalidade: **precisa, curiosa, confiável**.

### Brand Voice

Headlines são específicas e orientadas a consequência. CTAs são convites objetivos, sem urgência artificial. Exemplos: “Como pensar melhor antes de escrever código” e “Explorar a trilha de desenvolvimento”.

### Wordmark & Logo

Wordmark com `LucianoRocha` em peso forte e `.dev.br` em peso regular/laranja. O símbolo de apoio é um colchete aberto contendo um ponto, remetendo a código, publicação e ponto de vista.

### Signature Brand Color

Laranja queimado `#F06428`.

## Estrutura de arquivos

```text
client/
  public/manus-routes.json
  src/
    components/portal/
    pages/
    App.tsx
    index.css
server/
  db.ts
  routers.ts
  _core/index.ts
drizzle/
  schema.ts
  migrations/
shared/
  const.ts
plan.md
TODO.md
```

## Material e dados

Não há fotos, bio, métricas ou copy proprietária fornecidas no briefing. A primeira versão usa copy editorial de apresentação e placeholders honestos para campos que exigem dados do proprietário. Não serão inventadas tecnologias, resultados, funcionalidades, clientes ou métricas dos cinco projetos.

## Servindo e publicação

O desenvolvimento roda com `pnpm dev` na porta 3000. O build de publicação usa `pnpm build` e o Dockerfile existente, com `/api/health` como health path. A publicação automática permanece desligada. O domínio `lucianorocha.dev.br`, Google Analytics, Search Console, AdSense e GitHub serão configurados somente quando o proprietário fornecer os dados/autorizações correspondentes.
