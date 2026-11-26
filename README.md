# Play Brinquedos — Catálogo e Orçamentos

Catálogo digital mobile-first da Play Brinquedos. O cliente escolhe os brinquedos,
preenche os dados do evento e envia a solicitação de orçamento pelo WhatsApp
(link `wa.me` com mensagem pronta). Sem backend, sem preços e sem pagamento online.

## Rodar localmente

Requisitos: Node.js 20.9+ (recomendado 22 LTS).

```bash
npm install
cp .env.example .env.local   # e preencha o número do WhatsApp
npm run dev                  # http://localhost:3000
```

Para ver no celular (mesma rede Wi-Fi), prefira a versão de produção, que é a mais leve:

```bash
npm run build
npm start -- -H 0.0.0.0      # acesse http://<IP-do-computador>:3000 no celular
```

O modo `npm run dev` também funciona pela rede local (`allowedDevOrigins` em
`next.config.ts`), mas é bem mais pesado por ser modo de desenvolvimento.

## Scripts

| Comando             | O que faz                                  |
| ------------------- | ------------------------------------------ |
| `npm run dev`       | Servidor de desenvolvimento                |
| `npm run build`     | Build de produção                          |
| `npm start`         | Serve o build de produção                  |
| `npm run lint`      | ESLint                                     |
| `npm run typecheck` | Checagem de tipos TypeScript               |
| `npm test`          | Testes unitários (Vitest)                  |
| `npm run check`     | typecheck + lint + testes + build          |
| `npm run format`    | Prettier (com ordenação de classes)        |

## WhatsApp comercial

Configure `NEXT_PUBLIC_WHATSAPP_ORCAMENTOS` em `.env.local` (local) ou nas variáveis de
ambiente da hospedagem. Formatos aceitos: `5581999999999`, `+55 (81) 99999-9999` ou
`81999999999` (sem código do país, assume Brasil). A leitura fica centralizada em
`src/config/site.ts`.

Sem número configurado, nenhum número é inventado: em desenvolvimento aparece um aviso
na tela do orçamento; em produção o botão informa que o envio está indisponível.

## Produtos e imagens

- Dados: `src/data/products.ts` (medidas em metros; campos ausentes não são exibidos).
- Faixa etária: preencha `ageRange` (ex.: `"3 a 10 anos"`). Enquanto `null`, aparece
  "Faixa etária: sob consulta".
- Fotos: salve o original em `imagens/` e rode `npm run imagens`. O script gera
  `public/produtos/<id>-400.webp` e `<id>-800.webp` (≈20 KB e ≈70 KB), servidos direto,
  sem processamento no servidor. Se o nome do arquivo não bater com o `id`, ajuste
  `ALIASES` em `scripts/optimize-images.mjs`.
- Se uma foto não existir, o card mostra um placeholder com o arquivo pendente.
- Tourinho Inflável: removido temporariamente; o bloco está comentado em
  `src/data/products.ts`. Para reativar, descomente e rode `npm run imagens`.

## Estrutura

```
src/
  app/            layout, página e estilos globais (tema da marca)
  components/     Header, CatalogToolbar, ProductGrid, ProductCard, ProductDetails,
                  FloatingCartButton, cart/ (CartFullscreen, SelectedProduct,
                  WhatsAppQuote) e form/ (EventForm, PaymentSelector, HoursStepper)
  config/site.ts  configuração centralizada (WhatsApp)
  data/           catálogo tipado
  hooks/          useCart (localStorage só com IDs) e useModalDialog
  lib/            formatação de medidas, telefone, datas, validação, mensagem e URL wa.me
```

## Privacidade

Somente os IDs dos itens do carrinho ficam salvos no navegador (`localStorage`).
Nome, telefone e dados do evento ficam apenas em memória enquanto a página está aberta.
