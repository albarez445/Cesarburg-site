// Cardápio de exemplo. Edite nomes, descrições e preços aqui.
// "imagem" é opcional: coloque a foto em public/fotos/ e use '/fotos/nome.jpg'.
export type Item = {
  nome: string;
  descricao?: string;
  preco: number;
  imagem?: string;
  destaque?: boolean;
};

export type Categoria = {
  id: string;
  titulo: string;
  itens: Item[];
};

export const cardapio: Categoria[] = [
  {
    id: 'lanches',
    titulo: 'Lanches',
    itens: [
      { nome: 'X-Burger', descricao: 'Pão, hambúrguer 150g, queijo e maionese da casa', preco: 22, destaque: true },
      { nome: 'X-Salada', descricao: 'Pão, hambúrguer 150g, queijo, alface, tomate e maionese', preco: 25 },
      { nome: 'X-Bacon', descricao: 'Pão, hambúrguer 150g, queijo, bacon crocante e maionese', preco: 28, destaque: true },
      { nome: 'X-Tudo', descricao: 'Hambúrguer, queijo, presunto, ovo, bacon, salada e maionese', preco: 32 },
    ],
  },
  {
    id: 'porcoes',
    titulo: 'Porções',
    itens: [
      { nome: 'Batata frita', descricao: '400g', preco: 20 },
      { nome: 'Batata com cheddar e bacon', descricao: '400g', preco: 28, destaque: true },
      { nome: 'Anéis de cebola', descricao: '300g', preco: 22 },
    ],
  },
  {
    id: 'bebidas',
    titulo: 'Bebidas',
    itens: [
      { nome: 'Refrigerante lata', descricao: '350ml', preco: 6 },
      { nome: 'Suco natural', descricao: '500ml', preco: 10 },
      { nome: 'Água mineral', descricao: '500ml', preco: 4 },
    ],
  },
];
