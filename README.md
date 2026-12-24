# Setup Gamer Landing

Landing page de conversão para a venda de um setup gamer, que leva o visitante da primeira dobra até uma conversa no WhatsApp.

**Site no ar:** [setupstore-fa.vercel.app](https://setupstore-fa.vercel.app)

## O problema

Anúncio de marketplace tem espaço curto, foto comprimida e texto sem formatação. Quem compra um PC usado quer ver o equipamento de verdade, conferir cada peça e ter uma ideia de desempenho antes de chamar o vendedor. Sem isso, a conversa começa com as mesmas perguntas de sempre, ou nem começa.

## A solução

Uma página única, rápida e focada em uma ação: abrir o WhatsApp do vendedor. O conteúdo é organizado como um funil, em que cada seção responde a uma dúvida do comprador antes de apresentar o botão de contato.

| Etapa | Seção | Papel no funil |
| --- | --- | --- |
| 1 | **Hero** | Prende a atenção com a proposta de valor e o selo "Disponível para venda" |
| 2 | **Galeria** | Mostra fotos reais do equipamento, sem imagens de catálogo |
| 3 | **Especificações** | Lista as peças do PC e os periféricos, separados em dois grupos |
| 4 | **Performance em jogos** | Mostra FPS estimado em títulos populares, rotulado como estimativa |
| 5 | **Diferenciais** | Reforça os motivos para comprar e responde objeções |
| 6 | **CTA final** | Leva o visitante ao WhatsApp com a mensagem já escrita |

## Como funciona a conversão pelo WhatsApp

- O número do vendedor vem da variável de ambiente `NEXT_PUBLIC_WHATSAPP_NUMBER` e nunca fica no código.
- Com a variável definida, o botão monta um link `wa.me` com o número e uma mensagem pré-preenchida, codificada com `encodeURIComponent`. O comprador só precisa tocar em enviar.
- A mensagem diz que a pessoa viu o anúncio do setup, então o vendedor já sabe de onde veio o contato.
- O link abre em nova aba (`target="_blank"` com `rel="noopener noreferrer"`), e a página continua aberta no navegador.
- Sem a variável, o botão entra em **modo demonstração**: continua na página e mostra um aviso de que o contato está desativado. É assim que a versão publicada funciona hoje, como peça de portfólio.
- Mensagem e texto do botão ficam em `src/data/specs.ts`, então dá para trocar a abordagem sem mexer nos componentes.
- O botão tem foco visível e área de toque grande para uso no celular, e o aviso do modo demonstração é anunciado para leitores de tela.

## Decisões de UX

- **Um único objetivo.** A página não tem menu, links externos nem formulários. A única saída é o WhatsApp.
- **CTA no fim do funil.** O botão aparece depois de fotos, especificações e desempenho, quando o visitante já tem o que precisa para decidir.
- **Prova visual antes de texto.** A galeria vem logo após o hero, com layout próprio para celular e um mosaico no desktop.
- **Conteúdo separado do layout.** Especificações, FPS e diferenciais vêm de arquivos de dados tipados, o que permite reaproveitar a página para outro produto.
- **Estética escura com destaque em verde.** O verde conversa com a cor do WhatsApp e guia o olhar até o botão.

## Funcionalidades

- Layout responsivo, pensado primeiro para o celular
- Galeria com `next/image` e enquadramento ajustado por foto
- Dados do produto centralizados e tipados em TypeScript
- SEO: metadata, Open Graph, Twitter Card, URL canônica, `sitemap.xml`, `robots.txt` e dados estruturados `Product` (JSON-LD)
- Web App Manifest com ícone e cor de tema
- Headers de segurança: Content-Security-Policy (liberando só `wa.me` e os scripts da Vercel), X-Frame-Options, X-Content-Type-Options, Referrer-Policy e Permissions-Policy
- Vercel Analytics para acompanhar as visitas da página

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
  app/
    layout.tsx       # metadata, fontes e Analytics
    page.tsx         # ordem das seções e JSON-LD
    manifest.ts
    robots.ts
    sitemap.ts
  components/
    Hero.tsx
    Gallery.tsx
    Specs.tsx
    Performance.tsx
    Differentials.tsx
    FinalCTA.tsx     # botão de conversão para o WhatsApp
    Footer.tsx
  data/
    site.ts          # URL do site
    specs.ts         # produto, WhatsApp, especificações, FPS e diferenciais
public/
  images/            # fotos reais do setup
next.config.ts       # headers de segurança
```

## Como rodar

Requisitos: Node.js 20 ou superior.

```bash
npm install
npm run dev
```

Para ativar o WhatsApp, crie um arquivo `.env.local` com o número no formato internacional, só com dígitos:

```bash
NEXT_PUBLIC_WHATSAPP_NUMBER=5500000000000
```

Sem esse arquivo, a página roda em modo demonstração.

A página abre em `http://localhost:3000`.

| Script | O que faz |
| --- | --- |
| `npm run dev` | Ambiente de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run start` | Sobe a build de produção localmente |
| `npm run lint` | Checagem de lint |

## Como adaptar para outro produto

1. Defina `NEXT_PUBLIC_WHATSAPP_NUMBER` com o número do WhatsApp e ajuste a mensagem e o texto do botão em `productInfo`, no arquivo `src/data/specs.ts`.
2. Atualize `specGroups`, `gamePerformance` e `differentials` no mesmo arquivo.
3. Substitua as fotos em `public/images/` e ajuste a lista em `src/components/Gallery.tsx`.
4. Mude a URL em `src/data/site.ts` e os textos de SEO em `src/app/layout.tsx`.

## Deploy

O projeto está publicado na Vercel, em modo demonstração. Para ligar o WhatsApp em produção, basta cadastrar `NEXT_PUBLIC_WHATSAPP_NUMBER` nas variáveis de ambiente do projeto e fazer um novo deploy. Para rodar em outro serviço, basta um ambiente compatível com Next.js:

```bash
npm run build
npm run start
```

## Autor

Feito por **Francisco Aciole**.

[GitHub](https://github.com/franciscoaciole) · [LinkedIn](https://www.linkedin.com/in/franciscoaciole-)
