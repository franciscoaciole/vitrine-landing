# Vitrine

Vitrine é um template de landing page para vender um produto e levar o visitante direto para uma conversa no WhatsApp. Troque um arquivo de configuração e as fotos, e a página está pronta para vender outro produto.

**Demonstração:** [vitrine-fa.vercel.app](https://vitrine-fa.vercel.app)

A versão publicada usa um produto de exemplo com fotos do Unsplash, e o botão roda em modo demonstração.

## O problema

Anúncio de marketplace tem espaço curto, foto comprimida e texto sem formatação. Quem compra quer ver o produto de perto, conferir cada detalhe e entender o valor antes de chamar o vendedor. Montar uma página boa para cada produto, do zero, toma tempo.

## A solução

Uma página única, rápida e focada em uma ação: abrir o WhatsApp do vendedor. O conteúdo é organizado como um funil, e cada seção responde a uma dúvida do comprador antes do botão de contato. Todo o conteúdo vem de um único arquivo, então a mesma página serve para um notebook, uma bicicleta, um celular ou um PC.

| Etapa | Seção | Papel no funil |
| --- | --- | --- |
| 1 | **Hero** | Palco: o título no centro e o produto de exemplo embaixo, sob um holofote, com o preço marcado como exemplo |
| 2 | **Galeria** | Mostra o produto de perto, numa faixa que rola para o lado |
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

2. Edite `src/config/product.ts`. Ele concentra todo o conteúdo da página:

   | Campo | O que muda |
   | --- | --- |
   | `seo` | Título, descrição e palavras-chave para Google e redes sociais |
   | `hero` | Título (com um trecho em destaque), subtítulo, foto principal, linha do produto de exemplo, pontos curtos e link do código |
   | `gallery` | Fotos, textos alternativos e crédito (`credit`) quando a foto não é sua. Use `orientation: "portrait"` para a foto em pé |
   | `specs` | Grupos de especificações técnicas |
   | `highlights` | Números em destaque, com rótulo e detalhe |
   | `differentials` | Motivos para comprar |
   | `purchase` | Passos da compra e itens que vêm na caixa |
   | `faq` | Perguntas e respostas frequentes |
   | `price` | Preço e observação. Deixe `value` vazio para esconder |
   | `cta` | Título, texto e botão final, mensagem pré-preenchida do WhatsApp e aviso do modo demonstração |
   | `footer` | Linha do rodapé e nome do dono |

3. Coloque suas fotos em `public/images/` e troque os endereços em `gallery` (por exemplo `/images/produto-1.jpg`). Fotos suas não precisam de `credit`.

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
- **Momento-assinatura.** O topo é um palco escuro. O produto sobe para o centro, sob um holofote, e uma faixa de luz em champanhe passa uma vez por ele. Quem prefere menos movimento vê o produto parado.
- **Template à vista.** Logo no topo fica claro que a página é um template: o título fala da Vitrine, o produto é um exemplo fictício e o preço aparece marcado como exemplo.
- **Prova visual antes de texto.** A galeria vem logo após o hero, numa faixa horizontal com encaixe por foto.
- **Conteúdo separado do layout.** Os componentes só leem a configuração, então trocar de produto não exige mexer em JSX.
- **Paleta grafite e champanhe.** Fundo quase preto, texto em branco quente e um único tom de destaque, champanhe, usado com parcimônia.
- **Tipografia com hierarquia.** Inter Tight nos títulos e Inter no texto, numa escala fixa (título, subtítulo, texto, número) definida em `globals.css` (`.t-display`, `.t-h2`, `.t-h3`, `.t-lead`, `.t-label`, `.t-num`). Sem rótulos pequenos acima dos títulos: cada seção abre direto no título.

## Funcionalidades

- Layout responsivo, pensado primeiro para o celular
- Configuração única e tipada em TypeScript
- Preço opcional e modo demonstração automático
- Topo em palco com holofote e faixa de luz feitos só com CSS, sem biblioteca
- Galeria com `next/image` em faixa horizontal
- Títulos que sobem palavra por palavra ao entrar na tela, com um brilho que passa uma vez pelo destaque em champanhe (CSS e IntersectionObserver, sem biblioteca)
- Entradas suaves das seções ao rolar a página
- SEO gerado a partir da configuração: metadata, Open Graph, Twitter Card, URL canônica, `sitemap.xml`, `robots.txt` e dados estruturados `WebSite` (JSON-LD)
- Web App Manifest com ícone e cor de tema
- Headers de segurança: Content-Security-Policy (liberando só `wa.me` e os scripts da Vercel), X-Frame-Options, X-Content-Type-Options, Referrer-Policy e Permissions-Policy
- Vercel Analytics para as visitas e o evento `whatsapp_click` para os cliques no botão

## Stack

- [Next.js 16](https://nextjs.org) (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Vercel Analytics
- Deploy na Vercel

## Estrutura

```text
src/
  config/
    product.ts       # todo o conteúdo da página e o número via env
  app/
    layout.tsx       # metadata, fontes e Analytics
    page.tsx         # ordem das seções e JSON-LD
    manifest.ts
    robots.ts
    sitemap.ts
  components/
    Hero.tsx         # topo em palco com o produto de exemplo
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
  data/
    site.ts          # URL do site
public/
  images/            # coloque aqui as fotos do seu produto
next.config.ts       # headers de segurança e domínio de imagens do Unsplash
```

## Scripts

| Script | O que faz |
| --- | --- |
| `npm run dev` | Ambiente de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run start` | Sobe a build de produção localmente |
| `npm run lint` | Checagem de lint |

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
- [Andras Vas](https://unsplash.com/photos/Bd7gNnWJBkU): detalhe do teclado e do touchpad
- [Agung Raharja](https://unsplash.com/photos/urbSCgUxfQ0): notebook quase fechado

## Autor

Feito por **Francisco Aciole**.

[GitHub](https://github.com/franciscoaciole) · [LinkedIn](https://www.linkedin.com/in/franciscoaciole-)
