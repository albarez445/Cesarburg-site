# Cesarburg - site

Site da lanchonete, feito com [Astro](https://astro.build).

## Rodar no computador

```bash
npm install
npm run dev      # abre em http://localhost:4321
npm run build    # gera o site final em dist/
```

## Onde editar

- `src/data/site.ts`: tudo sobre a lanchonete.
  - `nome`, `slogan`, `descricao`: nome e textos do topo.
  - `telefoneExibicao`: o telefone que aparece no site e nos botões "Ligar". Ex.: `'(35) 3622-3422'`.
  - `instagram`: usuário sem o @. Ex.: `'cesarburg'`. Deixe `''` se não tiver.
  - `ifood`: link da página no iFood. Deixe `''` para esconder os botões "Pedir no iFood".
  - `endereco` e `mapaEmbed`: endereço e link de incorporar mapa do Google Maps (deixe `''` para usar o botão "Ver no mapa").
  - `horarios`: uma linha por dia ou grupo de dias, com `dias` e `horas`. Se a lista ficar vazia, o site pede para confirmar o horário pelo telefone.
  - `avaliacao` (opcional): nota, total de avaliações e mês/ano, exibidos no topo. Ex.: `{ nota: '4,7', total: '2.106', data: 'dezembro de 2026' }`. Para esconder, apague a linha inteira.
  - `faixaPreco` (opcional): ex.: `'R$ 20–40 por pessoa'`. Para esconder, apague a linha.
- `src/data/cardapio.ts`: categorias, itens e preços.
  - Enquanto não houver itens, o site mostra só os títulos das categorias e o aviso "Consulte as opções e os preços com a gente".
  - Adicione itens dentro de `itens`: `nome`, `descricao` (opcional), `preco` (opcional; sem preço aparece "Consulte o preço") e `destaque` (opcional).
  - Categorias sem itens não aparecem nas abas.
- `public/fotos/`: fotos dos lanches (depois use `imagem: '/fotos/x-bacon.jpg'` no item).
- `src/styles/global.css`: cores do site (variáveis no topo).

## Publicar

Conecte este repositório na Netlify (plano grátis). Ela lê o `netlify.toml` e publica
a cada mudança na branch `main`. Os cabeçalhos de segurança ficam em `public/_headers`,
um formato da Netlify: em outra hospedagem eles precisam ser refeitos.
