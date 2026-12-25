# Vitrine

Vitrine é um template de landing page para vender um produto e levar o visitante direto para uma conversa no WhatsApp. Troque um arquivo de configuração e as fotos, e a página está pronta para vender outro produto.

**Demonstração:** [vitrine-fa.vercel.app](https://vitrine-fa.vercel.app)

A versão publicada usa um produto de exemplo com fotos do Unsplash, e o botão roda em modo demonstração.

[![CI](https://github.com/franciscoaciole/vitrine-landing/actions/workflows/ci.yml/badge.svg)](https://github.com/franciscoaciole/vitrine-landing/actions/workflows/ci.yml)

| Computador | Celular |
| --- | --- |
| ![Topo da Vitrine no computador, com a bicicleta de exemplo](docs/computador-topo.jpg) | ![Topo da Vitrine no celular, em inglês](docs/celular-topo.jpg) |
| ![Galeria em leque 3D, com legendas](docs/computador-galeria.jpg) | ![Imagem de compartilhamento da Vitrine](docs/compartilhamento.png) |

## O problema

Anúncio de marketplace tem espaço curto, foto comprimida e texto sem formatação. Quem compra quer ver o produto de perto, conferir cada detalhe e entender o valor antes de chamar o vendedor. Montar uma página boa para cada produto, do zero, toma tempo.

## A solução

Uma página única, rápida e focada em uma ação: abrir o WhatsApp do vendedor. O conteúdo é organizado como um funil, e cada seção responde a uma dúvida do comprador antes do botão de contato. Todo o conteúdo vem de um único arquivo, então a mesma página serve para um notebook, uma bicicleta, um celular ou um PC.

| Etapa | Seção | Papel no funil |
| --- | --- | --- |
| 1 | **Hero** | Troca de produto: o visitante escolhe notebook, bicicleta ou fone, e a foto, o título e o preço de exemplo mudam na hora |
| 2 | **Galeria** | Mostra o produto de perto, num leque 3D que troca de foto sozinho |
| 3 | **Especificações** | Organiza os detalhes técnicos em grupos |
| 4 | **Em números** | Destaca os 3 ou 4 dados que mais pesam na decisão |
| 5 | **Diferenciais** | Reforça os motivos para comprar e responde objeções |
| 6 | **Como comprar** | Explica a compra em 3 passos e mostra o que vem na caixa |
| 7 | **Dúvidas** | Responde as perguntas que sempre aparecem antes da compra |
| 8 | **CTA final** | Mostra o preço (opcional) e leva ao WhatsApp com a mensagem já escrita |

## Como usar para vender o seu produto

1. Clone o repositório e instale as dependências.

   ```bash
   npm install
   ```

2. Edite os textos em `src/config/textos/pt.ts` (português, a base) e, se for usar os outros idiomas, em `en.ts` e `es.ts`, que seguem a mesma ordem. As fotos ficam em `src/config/fotos.ts`, iguais nos três idiomas.

   Textos do site, que valem para qualquer produto:

   | Campo | O que muda |
   | --- | --- |
   | `seo` | Título, descrição e palavras-chave para Google e redes sociais |
   | `hero` | Resto do título do topo, subtítulo, pontos curtos e link do código |
   | `highlights`, `purchase`, `faq` | Títulos e textos de abertura dessas seções |
   | `priceNote` | Observação embaixo do preço |
   | `cta` | Título, texto e botão final, e aviso do modo demonstração |
   | `footer` | Linha do rodapé e nome do dono |
   | `ui` | Textos fixos da interface: menu, botões, títulos de seção e rótulos para leitor de tela |

   Produtos, em `catalog`. Cada item tem tudo o que muda de um produto para outro:

   | Campo | O que muda |
   | --- | --- |
   | `label`, `lead`, `example` | Nome do botão no topo, começo do título ("Sua bicicleta") e linha embaixo da foto |
   | `comFotos(...)` | Liga as fotos de `fotos.ts` aos textos alternativos do idioma |
   | `specs` | Grupos de especificações técnicas |
   | `highlights` | Números em destaque, com rótulo e detalhe |
   | `differentials` | Motivos para comprar |
   | `steps`, `inTheBox` | Passos da compra e itens que vêm na caixa |
   | `faq` | Perguntas e respostas frequentes |
   | `price` | Preço. Deixe vazio para esconder |
   | `whatsappMessage` | Mensagem que já vem escrita no WhatsApp |

   Os links do LinkedIn e do GitHub do menu e do rodapé ficam em `profiles`, em `src/config/product.ts`.

   Com mais de um item em `catalog`, o topo mostra botões para trocar de produto, e a página inteira muda junto. Para vender um produto só, deixe um item: os botões somem.

3. Coloque suas fotos em `public/images/` e troque os endereços em `src/config/fotos.ts` (por exemplo `/images/produto-1.jpg`). Fotos suas não precisam de `credit`.

4. Crie um arquivo `.env.local` com o número do WhatsApp no formato internacional, só com dígitos, e a URL do site:

   ```bash
   NEXT_PUBLIC_WHATSAPP_NUMBER=5500000000000
   NEXT_PUBLIC_SITE_URL=https://seu-dominio.com
   ```

5. Rode localmente e confira.

   ```bash
   npm run dev
   ```

   A página abre em `http://localhost:3000`.

## Como funciona a conversão pelo WhatsApp

- O número vem de `NEXT_PUBLIC_WHATSAPP_NUMBER` e nunca fica no código.
- Com a variável definida, o botão monta um link `wa.me` com o número e a mensagem pré-preenchida, codificada com `encodeURIComponent`. O comprador só precisa tocar em enviar.
- A mensagem diz de qual página a pessoa veio, então o vendedor já sabe o contexto do contato.
- O link abre em nova aba (`target="_blank"` com `rel="noopener noreferrer"`), e a página continua aberta no navegador.
- Sem a variável, o botão entra em **modo demonstração**: continua na página e mostra um aviso de que o contato está desativado. Assim dá para publicar a página como vitrine sem expor número nenhum.
- O botão tem foco visível e área de toque grande, e o aviso do modo demonstração é anunciado para leitores de tela.
- Cada clique no botão gera o evento `whatsapp_click` no Vercel Analytics (`track` de `@vercel/analytics`), com `modo: "real"` ou `modo: "demonstracao"`. O clique é medido também no modo demonstração, então dá para ver quantos visitantes chegaram até o fim da página e quiseram falar com o vendedor. Os eventos personalizados só aparecem no painel da Vercel a partir do plano Pro; no plano Hobby o código continua no lugar, pronto para quando o projeto mudar de plano.

## Decisões de UX

- **Um único objetivo.** O menu só leva a seções da própria página, e não há formulários. A única saída é o WhatsApp.
- **CTA no fim do funil.** O botão aparece depois das fotos, da ficha, dos passos da compra e das dúvidas, quando o visitante já tem o que precisa para decidir.
- **Uma história só.** Todas as seções falam do mesmo produto, na mesma ordem em que o comprador pensa: ver, conferir, entender a compra, tirar dúvidas, chamar.
- **Acessível.** Foco visível no teclado, conteúdo que aparece mesmo sem JavaScript, dúvidas em `details` nativo e versão sem animação para quem prefere menos movimento.
- **Momento-assinatura.** O topo troca de produto. Botões Notebook, Bicicleta e Fone mudam a página inteira na hora (foto, título, galeria, ficha, números, motivos, compra, dúvidas, preço e a mensagem do WhatsApp), mostrando sem texto que a página serve para qualquer produto. Sem interação, os produtos se revezam a cada 5 segundos enquanto o topo está na tela, com uma barra fina marcando o tempo; o mouse sobre o topo pausa, o revezamento para de vez quando a pessoa rola a página, e quem prefere menos movimento não vê o revezamento. As setas do teclado também trocam o produto.
- **Fotos tratadas.** As fotos do topo passam por um filtro que tira parte da cor e puxa para um tom quente, para conversar com a paleta grafite.
- **Template à vista.** Logo no topo fica claro que a página é um template: o título fala da Vitrine, o produto é um exemplo fictício e o preço aparece marcado como exemplo.
- **Prova visual antes de texto.** A galeria vem logo após o hero, num leque 3D no estilo Cover Flow: a foto da frente fica grande e reta, e as vizinhas viram de lado.
- **Conteúdo separado do layout.** Os componentes só leem a configuração, então trocar de produto não exige mexer em JSX.
- **Paleta grafite e champanhe.** Fundo quase preto, texto em branco quente e um único tom de destaque, champanhe, usado com parcimônia.
- **Tipografia com hierarquia.** Inter Tight nos títulos e Inter no texto, numa escala fixa (título, subtítulo, texto, número) definida em `globals.css` (`.t-display`, `.t-h2`, `.t-h3`, `.t-lead`, `.t-label`, `.t-num`). Sem rótulos pequenos acima dos títulos: cada seção abre direto no título.

## Funcionalidades

- Layout responsivo, pensado primeiro para o celular
- Configuração única e tipada em TypeScript
- Preço opcional e modo demonstração automático
- Topo com troca de produto (React e CSS, sem biblioteca), acessível por teclado como grupo de opções
- Três idiomas: português (base), inglês e espanhol. Cada um tem o próprio endereço (`/`, `/en` e `/es`), com título e descrição traduzidos para o Google. Trocar no menu não recarrega a página; na primeira visita, o site abre no idioma do navegador, e depois vale a última escolha
- Galeria em leque 3D (CSS e React, sem biblioteca) que abre ao entrar na tela e troca de foto sozinha; dá para clicar numa foto do lado, arrastar, usar os botões ou as setas do teclado, e pausar
- Ícones do LinkedIn e do GitHub do autor no menu e no rodapé
- Página 404 própria, nos três idiomas: um "404" no escuro, com um fone no lugar do zero, e uma luz que segue o mouse ou o dedo (CSS e React, sem biblioteca)
- Fotos com `next/image` no tamanho certo para cada tela, em WebP, com qualidade alta e folga para telas de alta densidade
- Títulos que sobem palavra por palavra ao entrar na tela, com um brilho que passa uma vez pelo destaque em champanhe (CSS e IntersectionObserver, sem biblioteca)
- Entradas suaves das seções ao rolar a página
- SEO gerado a partir da configuração: metadata, Open Graph com imagem própria gerada no build (`next/og`, com a fonte do site), Twitter Card, URL canônica, `sitemap.xml`, `robots.txt` e dados estruturados `WebSite` (JSON-LD)
- Título do topo com hierarquia no celular: o produto em destaque e a frase em duas linhas equilibradas
- Botões do topo do mesmo tamanho, o principal destacado só pela cor
- Ícone próprio da Vitrine (V champanhe sobre grafite) na aba e no Web App Manifest
- Headers de segurança: Content-Security-Policy (liberando só `wa.me` e os scripts da Vercel), X-Frame-Options, X-Content-Type-Options, Referrer-Policy e Permissions-Policy
- Vercel Analytics para as visitas e o evento `whatsapp_click` para os cliques no botão

## Qualidade

| Verificação | Resultado |
| --- | --- |
| Lighthouse, acessibilidade | 100 no celular e no computador |
| Lighthouse, SEO | 100 no celular e no computador |
| Testes automáticos | 28 testes com Vitest |
| Integração contínua | GitHub Actions roda lint, tipos, testes e build a cada push |

O Lighthouse foi rodado no build de produção (`npm run build` e `npm run start`).

Os testes cobrem o que mais quebra quando alguém edita o template:

- **Idiomas iguais:** inglês e espanhol têm exatamente a mesma estrutura do português, campo por campo, e usam as mesmas fotos.
- **Produtos completos:** cada produto tem pelo menos 3 fotos, ficha, dúvidas, texto alternativo e crédito em todas as fotos.
- **Privacidade:** nenhum texto do site traz número de telefone ou link direto do WhatsApp.
- **Idioma da primeira visita:** a escolha pelo endereço e pela língua do navegador (`src/lib/idioma.ts`), igual na página inicial e na 404.

## Stack

- [Next.js 16](https://nextjs.org) (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Vercel Analytics
- Vitest e GitHub Actions
- Deploy na Vercel

## Estrutura

```text
src/
  config/
    product.ts       # tipos, idiomas, perfis do autor e o número via env
    content.ts       # junta os três idiomas
    fotos.ts         # fotos dos produtos, iguais nos três idiomas
    textos/
      pt.ts          # português (base)
      en.ts          # inglês
      es.ts          # espanhol
  app/
    (pt)/            # português, em "/" (layout e página)
    en/              # inglês, com título e descrição traduzidos
    es/              # espanhol, com título e descrição traduzidos
    global-not-found.tsx # página 404, uma para os três idiomas
    opengraph-image.tsx # imagem de compartilhamento, gerada no build, uma por idioma
    manifest.ts
    robots.ts
    sitemap.ts
  components/
    Documento.tsx    # html, fontes, metadata comum e Analytics, usado pelos três layouts
    HomePage.tsx     # ordem das seções e JSON-LD, num dos três idiomas
    VitrineApagada.tsx # cena da página 404
    Hero.tsx         # topo com troca de produto
    LanguageSwitch.tsx # troca de idioma no menu
    Social.tsx       # ícones do LinkedIn e do GitHub
    ProductContext.tsx # idioma e produto escolhidos, lidos por todas as seções
    HeroActions.tsx  # botões do topo
    AnimatedTitle.tsx # títulos que sobem palavra por palavra
    WhatsAppButton.tsx # botão de contato e modo demonstração
    Gallery.tsx
    Specs.tsx
    Highlights.tsx
    Nav.tsx
    SectionTitle.tsx
    Reveal.tsx
    Differentials.tsx
    HowToBuy.tsx     # passos da compra e itens da caixa
    Faq.tsx          # dúvidas frequentes (details/summary, sem JavaScript)
    FinalCTA.tsx     # preço e botão de conversão para o WhatsApp
    Footer.tsx
  lib/
    idioma.ts        # regras do idioma (endereço e primeira visita), testadas
  data/
    site.ts          # URL do site
tests/               # testes com Vitest
docs/                # prints do README
public/
  images/            # coloque aqui as fotos do seu produto
next.config.ts       # headers de segurança e qualidade das imagens
```

## Scripts

| Script | O que faz |
| --- | --- |
| `npm run dev` | Ambiente de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run start` | Sobe a build de produção localmente |
| `npm run lint` | Checagem de lint |
| `npm run typecheck` | Checagem de tipos do TypeScript |
| `npm test` | Testes automáticos com Vitest |

## Deploy

A demonstração está publicada na Vercel. Para publicar a sua versão, importe o repositório na Vercel, cadastre `NEXT_PUBLIC_WHATSAPP_NUMBER` e `NEXT_PUBLIC_SITE_URL` nas variáveis de ambiente e faça o deploy. Também roda em qualquer serviço compatível com Next.js:

```bash
npm run build
npm run start
```

## Créditos das fotos

As fotos de exemplo são do [Unsplash](https://unsplash.com/license), de uso livre, e os créditos também aparecem na página, abaixo da galeria.

- [Jayasahan Hansana](https://unsplash.com/photos/_0y9JEOz_rg): notebook aberto sobre fundo escuro
- [Ján Vlačuha](https://unsplash.com/photos/7cSLfi5mWOA): notebook entreaberto com o teclado aceso (foto do topo)
- [Ales Nesetril](https://unsplash.com/photos/Im7lZjxeLhg): notebook entreaberto com a tela acesa
- [Mikkel Bech](https://unsplash.com/photos/yjAFnkLtKY0): bicicleta de estrada preta (topo)
- [Frank Septillion](https://unsplash.com/photos/Qrspubmx6kE): fone de ouvido prateado (topo)
- [Alessio Soggetti](https://unsplash.com/photos/JQGGf6OuIdQ): guidão da bicicleta
- [Fidel Fernando](https://unsplash.com/photos/ppe3kHC1RsE): corrente e cassete da bicicleta
- [Sebastian Banasiewcz](https://unsplash.com/photos/oXXc-s5nNy8): fone preto de frente
- [Jason Leung](https://unsplash.com/photos/xR4JHzr69Og): fone preto sem fio
- [Andras Vas](https://unsplash.com/photos/Bd7gNnWJBkU): detalhe do teclado e do touchpad
- [Agung Raharja](https://unsplash.com/photos/urbSCgUxfQ0): notebook quase fechado

## Autor

Feito por **Francisco Aciole**.

[GitHub](https://github.com/franciscoaciole) · [LinkedIn](https://www.linkedin.com/in/franciscoaciole-)
