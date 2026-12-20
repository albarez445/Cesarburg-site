# Cesarburg - site

Site da lanchonete, feito com [Astro](https://astro.build).

## Rodar no computador

```bash
npm install
npm run dev      # abre em http://localhost:4321
npm run build    # gera o site final em dist/
```

## Onde editar

- `src/data/site.ts`: nome, WhatsApp, endereço, Instagram, horários e mapa.
- `src/data/cardapio.ts`: categorias, itens e preços.
- `public/fotos/`: fotos dos lanches (depois use `imagem: '/fotos/x-bacon.jpg'` no item).
- `src/styles/global.css`: cores do site (variáveis no topo).

## Publicar

Conecte este repositório na Vercel ou Netlify (plano grátis). Elas detectam Astro
sozinhas e publicam a cada mudança na branch `main`.
