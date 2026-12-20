# Pendências para transformar o protótipo em site público

Itens que dependem da **PSTEC** (dados, ativos, autorizações) — não são defeitos do protótipo. Os defeitos e limitações do protótipo estão em `VALIDACAO.md`.

Todos os dados abaixo são editados em um único lugar: `src/content/` (ver README).

## 1. Dados cadastrais e canais

| Item | Situação atual | O que é preciso | Onde alterar |
|---|---|---|---|
| Endereço — número do imóvel | **Conflito:** página pública indica 383; cadastro externo indica 441 | Número correto confirmado por escrito | `company.number`, `company.approvedAddress` (status `aprovado`) em `src/content/site.ts` |
| Bairro e CEP | Sítio Borda da Mata, 07810-000 — referência pública | Confirmação | `company.district`, `company.zip` |
| Mapa, “Abrir no Maps” e rota | Mapa regional sem pin; rota desativada | Endereço aprovado (ou Place ID do Google validado) | `company.approvedAddress` — mapa, link e rota passam a usar o mesmo destino automaticamente |
| Telefone | (11) 4780-9783 — referência pública, exibido com selo “a confirmar” e sem link `tel:` | Confirmação do número e se pode ser divulgado | `company.phone` → status `aprovado` ativa o link |
| E-mail | vendas@brpstec.com.br — referência pública, sem `mailto:` | Confirmação | `company.email` |
| WhatsApp | Não confirmado; botões levam ao formulário | Número comercial em formato internacional (só dígitos) e autorização | `company.whatsapp` (`value: '55119…'`, `status: 'aprovado'`) |
| Horário de atendimento | “8h às 17h” era apenas exemplo do assistente; exibido como pendente | Horário real | `company.hours` |
| Razão social e CNPJ | Não exibidos | Dados oficiais para rodapé e aviso de privacidade | `company.legalName` + `Footer.tsx` |

## 2. Marca

- Arquivo vetorial oficial da logo (SVG/AI/PDF) e manual de marca com cores oficiais. A logo atual é uma **vetorização aproximada** feita a partir da imagem enviada.
- Validar se o navy `#1B2A4A` e o verde `#7AB929` (lidos da imagem) correspondem às cores oficiais; o verde de botões `#3F7D1C` foi escurecido para contraste.
- Favicon e imagem de compartilhamento a partir do arquivo oficial.

## 3. Catálogo técnico

- Catálogo atual: as 12 peças enviadas pela PSTEC em dez/2026 (ver seção 13). Os 6 itens demonstrativos anteriores foram removidos.
- Para cada item: nome comercial, material/liga, aplicação, processo, dimensões ou faixa, acabamento, documento técnico — **validados por responsável técnico**.
- **Seccionadoras:** a página pública traz uma faixa numérica com unidade “KW”. Não foi reproduzida. Validar grandeza, unidade, faixa e aplicação antes de qualquer publicação.
- Catálogo em PDF, se existir (hoje o download é omitido e informado como indisponível).
- Confirmar se a PSTEC quer publicar fotos das peças de clientes (confidencialidade de desenho).

## 4. Serviços

- Escopo real de cada serviço. Hoje: 1 item como proposta e 3 marcados “Escopo de serviço em validação”.
- Confirmar explicitamente se a empresa oferece (ou não) usinagem, estamparia, dobra, tratamento superficial, manutenção, ensaios — nada disso está anunciado.

## 5. Fotos e vídeos

- Sessão fotográfica profissional das peças (fundo neutro, boa luz) — substitui ilustrações e fotos tratadas.
- Fotos reais de fachada, área produtiva, equipamentos e expedição.
- Vídeos de automações internas e apresentação da estrutura, com poster, legendas (WebVTT) e transcrição quando houver fala.
- Autorização de uso de imagem de pessoas que apareçam nos registros.
- Confirmar autoria das 4 fotos enviadas e se podem ser publicadas (estão em `public/media/fotos-originais/`).

## 6. Clientes e referências

Candidatos do briefing: GE, Siemens, Voith, WEG, Maurizio, GTMS, Hubbell e “GInterca/Ginterca” (grafia a confirmar).

Para cada um: confirmação da relação comercial atual, autorização **por escrito** de uso de nome e/ou logo, arquivo oficial do logo e redação aprovada do título da seção. Configurar em `src/content/clients.ts` (`relationshipConfirmed`, `logoAuthorized`, `approvedLabel`, `assetPath`).

## 7. Qualidade e certificações

- Certificados vigentes (escopo, número, validade, organismo). Nenhum selo é exibido hoje.
- Texto institucional sobre controle de qualidade, se houver procedimento formal.

## 8. Privacidade e jurídico

- Revisão do aviso de privacidade (`/privacidade`) com identificação do controlador, encarregado, base legal e retenção (LGPD).
- Definir destino do formulário (e-mail transacional, CRM etc.), retenção e quem acessa os dados.

## 9. Publicação

- Domínio de produção (`NEXT_PUBLIC_SITE_URL`). Nenhum domínio foi presumido.
- Liberar indexação apenas na versão aprovada (`NEXT_PUBLIC_ALLOW_INDEXING=true`).
- Proteção de acesso no ambiente de demonstração (ex.: senha/Deployment Protection na hospedagem) — `noindex` não impede acesso.
- Integração real do formulário (`NEXT_PUBLIC_DEMO_MODE=false` + endpoint no servidor; nenhum segredo no cliente).
- Referência DG Soccer: enviar URL ou capturas para comparar as interações; as atuais são interpretação provisória.

## 10. Ativos para a camada de experiência

- **Hero:** foto recortada em alta resolução (fundo neutro) ou modelo 3D leve (glTF, < 1 MB) de uma peça real aprovada, para substituir a representação conceitual. Sem isso, a ilustração SVG continua rotulada.
- **Comparador:** um par aprovado do **mesmo** item — desenho técnico (pode ser simplificado, sem cotas confidenciais) e foto real.
- **Narrativa:** para cada capítulo (Equipamentos, Processos, Automações, Estrutura), 1 foto ou vídeo real; vídeos com poster, duração (`duration` em `structure.ts`) e legendas.
- **Anotações do hero:** confirmar se os termos “Lâminas sobrepostas”, “Curva de flexão” e “Terminal com furação” são adequados tecnicamente.

## 11. Assinatura interativa — materiais reais

- **Do traçado ao volume:** um par aprovado da mesma peça — desenho técnico simplificado (sem cotas confidenciais) e foto recortada em alta resolução ou modelo 3D leve. Até lá, a representação continua conceitual e rotulada.
- **Estrutura explorável:** uma foto ampla e real de uma área da PSTEC (paisagem, ~2:1, ≥ 2400 px de largura), lista dos equipamentos/etapas visíveis e textos aprovados para cada ponto; fotos ou vídeos curtos por ponto (vídeos com poster e legendas). Ao trocar a imagem, atualizar `facilityImage` e as posições `x`/`y`.
- **WhatsApp contextual:** só será exibido com número aprovado (`company.whatsapp`).

## 12. Rodada 4 (pedido de melhorias de 28/10/2026) — o que falta da PSTEC

- **Fotos reais de verdade:** as 5 fotos atuais vêm de imagens de baixa resolução (≈160–330 px na origem) e foram ampliadas digitalmente. Para o slider e as fichas ficarem nítidos: fotos das peças em alta resolução (≥ 1600 px no lado maior, fundo neutro, boa luz). Seccionadoras/disjuntores ainda não têm foto (usa ilustração rotulada). Cada foto nova entra em `src/content/products.ts` e aparece sozinha no slider.
- **Setores:** confirmar quais setores a PSTEC tem, os nomes e o que cada um faz. Os 5 atuais (Matéria-prima, Conformação, Montagem, Inspeção, Expedição) e as descrições são **proposta** e aparecem com o selo “a confirmar”. Editar em `src/content/sectors.ts`.
- **Selos:** enviar os arquivos oficiais dos selos/certificados (SVG ou PNG em alta), com nome, número e validade quando forem certificações. Hoje só existe o selo “30 anos no mercado”, desenhado no protótipo a partir do tempo de mercado informado.
- **30 anos:** se quiserem citar o ano de fundação, informar o ano. O texto atual diz só “há 30 anos no mercado”.
- **Clientes:** confirmar a lista exibida (GE, Siemens, Voith, WEG, Maurizio, GTMS, Hubbell), a grafia de “Ginterca/GInterca” (fora da grade até confirmar) e, para trocar o nome em texto pelo logo, enviar os logos oficiais. O uso de marcas de terceiros é responsabilidade da PSTEC (autorização das empresas).
- **Formulário:** confirmar o destino das mensagens de contato (e-mail que recebe). O formulário não tem mais seleção de produto, conforme pedido.

## 13. Peças enviadas em dez/2026 — o que falta confirmar

As 12 peças (fotos, descrições e 3 vistas explodidas) estão em `src/content/products.ts` e `public/media/fotos/pecas/`. Todos os campos ficam com o selo “A validar”, como a própria PSTEC indicou (“sujeitos à confirmação”).

- **Peça 04 (malha trançada):** a descrição chegou cortada (“…terminais planos prensados e dois”) e sem aplicação. Decisão de 08/12/2026: publicar assim — descrição até “terminais planos prensados” e aplicação como “não informada”.
- **Composição e materiais (05, 06, 07) — decisão de 08/12/2026:** como as vistas explodidas não batem com as fotos, a composição publicada segue o que se vê na foto de cada peça (título “Composição (conforme a foto da peça)”), e a vista explodida fica só como imagem ilustrativa. Materiais escolhidos pela aparência: 05 alumínio; 06 aço inoxidável; 07 garra em cobre e base roscada em aço usinado. Tudo segue com o selo “A validar” até a PSTEC confirmar.
- **Peça 02 (jumper):** os códigos 620.712736 e 5-02-00799 estão publicados. Confirmar que não são códigos confidenciais de cliente; se forem, retirar do campo `marking`.
- **Nomes de família:** as 6 famílias (Conexões e condutores, Barramentos, Contatos, Acionamento, Campo elétrico, Estruturais) foram montadas a partir das “Categorias” enviadas. As peças 04, 09 e 12 vieram com a categoria “Conexões e condutores elétricos”; a 08 (“contato e acionamento eletromecânico”) foi posta em Contatos.
- **Para todas:** dimensões, acabamento, capacidade de corrente/classe de tensão e documento técnico não foram informados.
- **Imagens:** confirmar se são fotos das peças reais ou imagens tratadas/geradas a partir delas (o rótulo no site diz “Imagem enviada pela PSTEC”).

## 14. Versão final — sem cara de protótipo (08/12/2026)

Decisão do usuário: validar o conteúdo e tirar os avisos de protótipo. O que mudou:

- Removidos: faixa “Protótipo de apresentação”, rodapé de protótipo, selos “A validar / a confirmar / em validação”, avisos “em configuração”, painel “Status do conteúdo”, observações da PSTEC nas fichas e espaços vazios de selos.
- Aprovados como estão: endereço (Avenida Pacaembu, Sítio Borda da Mata, Franco da Rocha — SP, CEP 07810-000), telefone (11) 4780-9783, e-mail vendas@brpstec.com.br, textos das 12 peças, serviços e setores.
- Campos sem dado (dimensões, acabamento, documento técnico, horário) simplesmente não aparecem.
- Formulário: sem servidor de envio — abre o e-mail do visitante com a mensagem pronta para vendas@brpstec.com.br.
- Indexação liberada por padrão (\`NEXT_PUBLIC_ALLOW_INDEXING=false\` bloqueia). URL do site vem de \`NEXT_PUBLIC_SITE_URL\` ou, na Vercel, do domínio de produção.
- Páginas **Estrutura** e **Qualidade** ocultas (sem fotos, vídeos nem documentos reais). Guardadas em \`rascunhos/paginas-ocultas/\`; para voltar, mover a pasta para \`src/app/\` e recolocar os links (navegação, rodapé, sitemap).

**Ainda falta receber da PSTEC para completar:**
- ~~Número do imóvel~~ — recebido em 08/12/2026: Av. Pacaembu, 383 (endereço, rota, mapa e rodapé atualizados).
- WhatsApp — sem número, os botões de WhatsApp ficam ocultos.
- Horário de atendimento.
- Fotos/vídeos da estrutura e documentos/certificados de qualidade (para reabrir as duas páginas) e selos oficiais.
- Razão social e CNPJ (rodapé e aviso de privacidade).
- Logos oficiais dos clientes; logo vetorial oficial da PSTEC.
- Se quiserem envio do formulário direto pelo site (sem abrir o e-mail do visitante), contratar um serviço de envio (ex.: Resend) e configurar a chave na Vercel.

## 15. Catálogo consolidado — 20/12/2026 (prevalece sobre a seção 13)

- **01–04:** enviar as fotos atuais para substituir os placeholders. A peça 04 mantém “e dois” com sinalização de descrição incompleta; completar o texto e informar a aplicação.
- **05–07:** validar os materiais, encaixes e componentes principais da ficha e das vistas explodidas ilustrativas. Confirmar as imagens principais pré-existentes (apoio) ou enviar novas fotos. A vista 06 imprime “aço carbono (usinado)”; o texto consolidado informa aço usinado na vista e aço ou aço inoxidável na ficha. Confirmar a liga real. A vista 07 usa “alta corrente” sem capacidade declarada; não usar a ilustração como especificação nominal.
- **08, 10 e 11:** confirmar se as imagens de apoio representam exatamente as peças descritas. **09 e 12:** confirmar materiais, acabamento, dimensões e capacidade.
- **02 e 03:** confirmar autorização para divulgar os códigos 620.712736 / 5-02-00799 e a marcação ES-240.
- **Todas:** validar nomes técnicos, materiais, aplicações, dados nominais e autorização das imagens antes da publicação comercial definitiva. Não foram inventadas dimensões, capacidades nem classes de tensão.
- As ressalvas específicas voltaram a aparecer na ficha e na visualização rápida; o restante do site mantém a versão sem avisos gerais de protótipo.
