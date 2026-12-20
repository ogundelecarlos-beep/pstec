# PSTEC — Protótipo do site

Protótipo navegável de alta fidelidade do site da **PSTEC — Produtos e Serviços Técnicos** (Franco da Rocha — SP). Next.js 16 (App Router) + TypeScript + CSS por tokens/componentes. Sem banco de dados, sem serviço pago, sem credenciais.

> **Protótipo de apresentação.** Dados cadastrais, catálogo, imagens e referências comerciais estão em validação. Nada aqui é publicação aprovada pela PSTEC. Ver `PENDENCIAS-PRODUCAO.md`.

## Executar

Requisitos: Node.js 20.9+ (testado com Node 24.21 / npm 11.19).

```bash
npm install
```

```bash
npm run dev
```

Abra http://localhost:3000. Para a versão otimizada:

```bash
npm run build
```

```bash
npm run start
```

Outros scripts: `npm run typecheck` (TypeScript) e `npm run media` (refaz o tratamento das fotos em `public/media/fotos/`). A logo e o favicon são gerados por `node scripts/build-logo.mjs`.

## Rotas

| Rota | Conteúdo |
|---|---|
| `/` | Hero, quem somos, produtos, serviços, estrutura, referências, qualidade, Contato & Localização |
| `/empresa` | Apresentação, posicionamento, dados institucionais (pendentes indicados) |
| `/produtos` | Catálogo demonstrativo com busca, filtro por família, estado vazio; filtros refletidos na URL (`?q=&familia=`) |
| `/produtos/[slug]` | 12 fichas com especificações, mídia ou foto pendente, aviso de validação e CTA contextualizado |
| `/servicos` | Serviços em linguagem conservadora, escopo em validação |
| `/estrutura` | Galeria filtrável Equipamentos / Processos / Automações / Visão da estrutura, com modal |
| `/qualidade` | Área preparada para certificados, sem selos |
| `/contato` | Formulário de contato (modo demonstração, sem seleção de produto) + Contato & Localização. Aceita `?canal=whatsapp` |
| `/privacidade` | Aviso demonstrativo |
| qualquer outra | 404 com retorno ao início e ao catálogo |

Todas as páginas são pré-renderizadas (`next build` gera HTML estático), então navegação direta, voltar/avançar e atualização funcionam.

## Onde trocar o conteúdo

Nenhum telefone, e-mail ou endereço é repetido em páginas — tudo vem de `src/content/`:

| Arquivo | O que contém |
|---|---|
| `src/content/site.ts` | Dados da empresa (cada campo com `value`, `status`, `source`, `note`), flags e região do mapa |
| `src/content/products.ts` | Famílias e fichas de produto |
| `src/content/services.ts` | Serviços |
| `src/content/structure.ts` | Itens da galeria de estrutura e vídeos |
| `src/content/sectors.ts` | Setores da produção (nome, resumo, o que faz) — proposta |
| `src/content/clients.ts` | Candidatos a referência comercial com flags de aprovação |
| `src/content/types.ts` | Tipos (`Field<T>`, `ContentStatus`, `Product`, `Service`, `StructureItem`, `ClientReference`, `MediaAsset`) |

### Regra de status

`ContentStatus = 'briefing' | 'referencia_publica_nao_validada' | 'proposta' | 'pendente' | 'aprovado'`.

- Só `aprovado` vira **canal clicável** (`tel:`, `mailto:`, WhatsApp, rota). Formato válido ≠ canal autorizado.
- `referencia_publica_nao_validada` aparece com selo “a confirmar” enquanto `flags.showUnvalidatedReferences` for `true`.
- `pendente` com `value: null` mostra estado explicativo, nunca dado inventado.

### Configurar canais

- **WhatsApp:** em `site.ts`, `company.whatsapp = { value: '5511XXXXXXXXX', status: 'aprovado' }` (só dígitos, com DDI). O botão comercial, o flutuante e a ficha passam a gerar `https://wa.me/NUMERO?text=...` com mensagem codificada (na ficha, inclui nome e link do item). Sem número aprovado, todos levam ao formulário com o aviso “Canal de WhatsApp em configuração”.
- **Endereço/mapa/rota:** preencha `company.approvedAddress = { value: 'Av. ..., nº, bairro, Franco da Rocha - SP, CEP', status: 'aprovado' }`. O embed (Google Maps), “Abrir no Google Maps” e “Traçar rota” (`api=1&destination=`) passam a usar esse mesmo texto. Enquanto vazio: mapa regional OpenStreetMap **sem marcador**, rotulado “localização aproximada”, e rota desativada com explicação.
- **Telefone/e-mail/horário:** mude `status` para `aprovado` (e `value` do horário).
- **Clientes:** em `clients.ts`, `relationshipConfirmed: true` + `approvedLabel` mostra o nome; `logoAuthorized: true` + `assetPath` mostra o logo. O título “Clientes que confiam na PSTEC” só aparece quando ao menos um item estiver aprovado.
- **Vídeos:** em `structure.ts`, preencha `videoSrc`, `poster`, `captionsSrc` e `transcript`. Sem `videoSrc`, o modal mostra “Vídeo da estrutura em preparação”, sem botão de play.

### Variáveis de ambiente

Copie `.env.example` para `.env.local`:

| Variável | Padrão | Efeito |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | Base de canonical, sitemap e Open Graph |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `false` | `true` libera meta robots, `X-Robots-Tag`, `robots.txt` e JSON-LD |
| `NEXT_PUBLIC_DEMO_MODE` | `true` | Formulário em modo demonstração (“Testar solicitação”) |

O formulário não tem backend. Para envio real, crie uma rota de servidor (ex.: `src/app/api/orcamento/route.ts`) que valide de novo os dados e envie por um provedor configurado via variáveis **sem** prefixo `NEXT_PUBLIC_`; nunca exponha segredo no cliente.

## Estrutura do código

```
src/
  app/            rotas, metadata, robots.ts, sitemap.ts, icon.svg, not-found.tsx
  components/     Header (menu móvel), Footer, ui (SectionTitle, MediaFigure, Breadcrumb, PageHero, badges, Notice),
                  ProductCard, ProductCatalog, StructureGallery (modal), ContactForm, ContactLocation, MapEmbed,
                  CopyButton, FloatingWhatsApp, ClientsSection, Reveal, Icon
  content/        dados tipados (fonte única)
  lib/            channels.ts (WhatsApp/Maps), useFocusTrap.ts
  styles/         tokens.css, base.css, components.css
public/media/     logo, ilustrações SVG, fotos tratadas, fotos originais
scripts/          build-logo.mjs, process-photos.mjs
```

## Design system (proposta)

Tokens em `src/styles/tokens.css`: navy `#1B2A4A` e verde `#7AB929` lidos da logo enviada; `brand-blue #1455A3` para títulos/links; verde de ação `#3F7D1C` (escurecido para 5,0:1 com branco). Espaçamento 4–96 px, container 1200 px, raios 8–12 px, botões ≥ 44 px, movimento 160–280 ms com easing único e respeito a `prefers-reduced-motion`.

Componentes e estados documentados: botão (primário, secundário, ghost, link; hover, foco, ativo, carregando, desativado), chip de filtro (`aria-pressed`), card (hover/foco com zoom de imagem e borda), campos (padrão, foco, erro com mensagem textual), badges (pendente, info, ok), aviso, modal, mapa (placeholder → carregado → interação liberada no toque).

## Camada de experiência — “Precisão em movimento”

Direção: o site se comporta como uma prancheta técnica que ganha volume — navy profundo, linhas de desenho em verde, superfícies brancas levemente metalizadas e o cobre das peças como única cor quente. Um efeito principal por seção; seções de leitura (Quem somos, Serviços, Qualidade) permanecem calmas.

| Momento / recurso | Arquivo | Comportamento | Alternativa estática |
|---|---|---|---|
| **Hero** | `components/HeroStage.tsx`, `ProductSlider.tsx`, `YearsSeal.tsx` | Ver “Rodada 4” abaixo | — |
| **Narrativa da estrutura** (momento 3) | `components/StructureStory.tsx` | ≥ 1024 px: mídia `sticky` acompanha 4 capítulos (trecho curto, rolagem nativa) e troca o esquema ativo por `IntersectionObserver`; < 1024 px: cada capítulo é um bloco vertical com a própria mídia | Troca sem transição |
| Vitrines + visualização rápida | `ProductCard.tsx`, `ProductCatalog.tsx`, `QuickView.tsx` | Hover/foco elevam o card, destacam a família e revelam “Visualização rápida” (sempre visível no toque); filtros reorganizam via View Transitions API quando suportada; painel `<dialog>` com foto maior, zoom limitado a 250% e CTA de contato | Reorganização instantânea; sem elevação |
| Galeria | `StructureGallery.tsx` | Filtros Estrutura/Equipamentos/Processos/Automações; miniatura indica estado (“Vídeo pendente”); duração só aparece se `duration` estiver preenchido; modal com poster e controles reais quando houver `videoSrc` | — |
| Sistema de movimento | `styles/experience.css`, `components/Motion.tsx`, `app/template.tsx` | Progresso de leitura; traçado técnico entre seções (desenha uma vez); sublinhado animado no menu; menu móvel com itens em sequência; brilho único na borda/face do CTA ao passar o mouse; transição de página de 240 ms (não atrasa o link); confirmações com microanimação (copiar, “Filtros limpos”, check desenhado no formulário) | `prefers-reduced-motion` zera durações, remove brilho, magnetismo e entradas |
| Contato (encerramento) | `ContactLocation.tsx` | Superfície escura, canais em blocos hierarquizados com copiar, ações imediatas, mapa emoldurado com cantos técnicos; mapa continua sob demanda | — |
| Clientes | `ClientsSection.tsx` | Grade com divisórias; nomes em texto dos clientes informados pela PSTEC; pendentes ficam fora da grade; sem contadores | — |

### Assinatura interativa (rodada 3)

| Recurso | Onde | Arquivo | Como funciona | Estático / fallback |
|---|---|---|---|---|
| **Estrutura explorável** | `/estrutura` | `components/FacilityExplorer.tsx`, `components/art/FacilityArt.tsx`, `content/facility.ts` | Ilustração conceitual 1400 × 700 com 5 pontos (botões numerados). Marcadores e lista/acordeão controlam o mesmo estado (um ponto por vez); ativo muda de forma (círculo → quadrado), cor e anel; pulsação 3× e para; Escape fecha e devolve o foco; mídia real abre em modal quando `media` existir | Imagem nunca recortada (mesma proporção), então os pontos não se deslocam; movimento reduzido remove pulsação |

### Rodada 4 — pedido de melhorias da PSTEC (28/10/2026)

| Pedido | O que mudou | Arquivos |
|---|---|---|
| Slogan “Componentes e soluções técnicas para transmissão de energia” | Título do hero, metadata da home | `HeroStage.tsx`, `content/site.ts` (`company.tagline`) |
| Mais um botão “Explorar serviços” | Terceiro CTA no hero; botão da seção Serviços vira “Explorar serviços” | `HeroStage.tsx`, `app/page.tsx` |
| 30 anos de trabalho | Eyebrow “Há 30 anos no mercado”, selo no hero, seção “30 anos de trabalho” no lugar do antigo “Quem somos”. Sem ano de fundação (não informado) | `content/site.ts` (`company.yearsInMarket`), `YearsSeal.tsx`, `app/page.tsx` |
| “Não compensa a imagem de linhas e real” | Removidos o comparador linhas × volume e o hero “Do traçado ao volume” (`CompareSlider`, `TechnicalReveal`, `ShuntArt`, máscara e `verify-assinatura.mjs`) | — |
| Fotos reais | A imagem principal de cada produto é a foto real recebida (tratada); ilustração só na família sem foto (seccionadoras). Visualização rápida sem alternância | `content/products.ts`, `QuickView.tsx`, `app/produtos/[slug]/page.tsx` |
| Sem pedir pelo site / sem item selecionado | Formulário vira pedido de contato: sem campo de produto, sem cartão “Item selecionado”, sem `?produto=`. CTAs “Solicitar orçamento” → “Fale com a PSTEC” | `ContactForm.tsx`, `app/contato/page.tsx`, Header, Footer, ficha, QuickView |
| Setores no estilo dos desenhos | Seção “Nossos setores” na home: 5 cartões, cada um com o recorte do seu desenho e o que o setor faz. Rotulada “a confirmar” | `SectorsSection.tsx`, `content/sectors.ts`, `art/FacilityArt.tsx` (prop `sector`) |
| Selos da empresa | Seção “Selos da PSTEC”: selo de 30 anos + 3 espaços para selos/certificados oficiais | `SealsSection.tsx` |
| Clientes da PSTEC | GE, Siemens, Voith, WEG, Maurizio, GTMS e Hubbell com nome em texto; “Ginterca” fica fora até confirmar a grafia | `content/clients.ts`, `ClientsSection.tsx` |
| Slider na home, devagar, interativo, clique leva à peça | `ProductSlider`: faixa contínua (28 px/s), desacelera a 25% sob o mouse, arrasto com inércia, clique abre a ficha (arrasto não abre), Tab percorre as peças e para a faixa, botão Pausar/Iniciar | `ProductSlider.tsx` |

**Movimento reduzido:** a faixa começa parada e o botão “Iniciar movimento” a liga (o Windows com “Efeitos de animação” desligado ativa essa preferência).

Verificação automatizada (sem dependências): `node scripts/capture.mjs jobs.json` gera capturas com emulação de celular e de movimento reduzido. Requer o site rodando (`npm run start`).

**Por que não há WebGL/Three.js:** a peça é bem representada em SVG vetorial com camadas e CSS 3D; WebGL acrescentaria uma dependência pesada sem ganho visual proporcional para um objeto conceitual. Nenhuma biblioteca de animação foi adicionada.

### Catálogo consolidado (20/12/2026)

- 12 peças em `src/content/products.ts`: categoria técnica, família de filtro, código/marcação, material provável, função, descrição, aplicações prováveis e aviso de validação. Os slugs foram preservados.
- Os oito PNGs identificados estão em `public/media/fotos-originais/`. `npm run media` converte para WebP em `public/media/fotos/pecas/` sem recortar as novas mídias. A duplicata `Suporte de Cobre Usinado em Estúdio (1).png` não foi importada (mesmo SHA-256).
- Peças 01–04: fotos pendentes com placeholder sem URL de imagem; a peça 04 mantém o trecho “e dois”, explicitamente incompleto.
- Peças 05–07: WebP principais pré-existentes mantidos como apoio a confirmar, com novas vistas explodidas ilustrativas e seus blocos de especificações. Peças 08, 10 e 11: imagens de apoio a confirmar; peças 09 e 12: imagens recebidas.
- A fonte Inter variável (subset latino) é servida localmente a partir do build anterior, sem baixar do Google durante a compilação. Licença SIL OFL em `public/media/fonts/OFL-Inter.txt`.
- A pasta antiga aninhada `pstec-site/` não faz parte do projeto e não deve subir para o GitHub.

### Versão final (08/12/2026)

- Sem faixa de protótipo geral; na atualização de 20/12/2026, as fichas de produto retomam os avisos específicos de validação técnica conforme as ressalvas recebidas.
- Formulário abre o e-mail do visitante (mailto) para vendas@brpstec.com.br.
- Páginas Estrutura e Qualidade guardadas em `rascunhos/paginas-ocultas/` até haver material real.
- Na Vercel, defina `NEXT_PUBLIC_SITE_URL` com o domínio final (opcional; sem ela usa o domínio de produção da Vercel).

## Referência DG Soccer

A URL e as capturas da referência DG Soccer **não estavam disponíveis**; nenhum site com nome parecido foi consultado. As interações implementadas (cabeçalho que ganha superfície ao rolar, menu em painel, entrada discreta de seções uma vez por sessão, cards com zoom sutil, galeria com filtros e modal) são uma **interpretação provisória da intenção de interação**, conforme seção 4 do briefing. Envie o link ou capturas para comparação.

## Documentação

- `MEDIA-INVENTORY.md` — origem, direitos e substituição de cada mídia.
- `PENDENCIAS-PRODUCAO.md` — o que depende da PSTEC.
- `VALIDACAO.md` — critérios de aceitação, verificações executadas e limitações.
- `docs/capturas/` — capturas de tela desktop e celular.
