// Cardápio da lanchonete (itens e descrições da página da Cesar Burg no iFood, dezembro de 2026).
// Os preços do iFood são diferentes dos do balcão, por isso não aparecem aqui.
// "preco" é opcional: se um dia quiser mostrar, acrescente. Ex.: { nome: 'X salada', preco: 10 }
// "imagem" também é opcional: coloque a foto em public/fotos/ e use '/fotos/nome.jpg'.
export type Item = {
  nome: string;
  descricao?: string;
  preco?: number;
  imagem?: string;
  destaque?: boolean;
};

export type Figura = 'sanduiches' | 'salgados' | 'panquecas' | 'cafes' | 'bebidas';

export type Categoria = {
  id: string;
  titulo: string;
  // Ícone ao lado do título
  figura: Figura;
  itens: Item[];
};

export const cardapio: Categoria[] = [
  {
    id: 'queridinhos',
    titulo: 'Queridinhos do Cesar',
    figura: 'salgados',
    itens: [
      { nome: 'Esfirra de frango', descricao: 'Esfirra de frango com Catupiry, a mais querida de Itajubá!' },
      { nome: 'Coxinha de frango', descricao: 'A melhor coxinha que você vai experimentar, sequinha por fora e super recheada por dentro' },
      { nome: 'Coxinha de frango com Catupiry', descricao: 'Sequinha por fora e super recheada por dentro' },
    ],
  },
  {
    id: 'tradicionais',
    titulo: 'Os tradicionais',
    figura: 'sanduiches',
    itens: [
      { nome: 'Americano', descricao: 'Pão, queijo, presunto, ovo, alface e tomate' },
      { nome: 'Bauru', descricao: 'Pão, queijo, presunto, alface e tomate' },
      { nome: 'Misto quente', descricao: 'Pão, queijo e presunto' },
    ],
  },
  {
    id: 'hamburguer',
    titulo: 'Lanches de hambúrguer',
    figura: 'sanduiches',
    itens: [
      { nome: 'Hambúrguer', descricao: 'Pão, hambúrguer e batata palha' },
      { nome: 'X burguer', descricao: 'Pão, hambúrguer, queijo e batata palha' },
      { nome: 'X salada', descricao: 'Pão, hambúrguer, queijo, alface, tomate e batata palha' },
      { nome: 'X bacon', descricao: 'Pão, hambúrguer, queijo, bacon, alface, tomate e batata palha' },
      { nome: 'X egg', descricao: 'Pão, hambúrguer, queijo, ovo, alface, tomate e batata palha' },
      { nome: 'X bacon egg', descricao: 'Pão, hambúrguer, queijo, bacon, ovo, alface, tomate e batata palha' },
      { nome: 'X rango', descricao: 'Pão, hambúrguer, queijo, presunto, ovo, bacon, batata palha e Catupiry' },
      { nome: 'X tudo', descricao: 'Pão, hambúrguer, queijo, presunto, ovo, bacon, alface, tomate, milho, batata palha e Catupiry' },
    ],
  },
  {
    id: 'frango',
    titulo: 'Lanches de frango',
    figura: 'sanduiches',
    itens: [
      { nome: 'Filézinho', descricao: 'Pão, filé de frango, queijo e batata palha' },
      { nome: 'X filé salada', descricao: 'Pão, filé de frango, queijo, alface, tomate e batata palha' },
      { nome: 'X filé bacon', descricao: 'Pão, filé de frango, queijo, bacon, alface, tomate e batata palha' },
      { nome: 'X filé egg', descricao: 'Pão, filé de frango, queijo, ovo, alface, tomate e batata palha' },
      { nome: 'X filé bacon egg', descricao: 'Pão, filé de frango, queijo, bacon, ovo, alface, tomate e batata palha' },
      { nome: 'Filé à moda', descricao: 'Pão, filé de frango, queijo, ovo, presunto, bacon, alface, tomate, milho, batata palha e Catupiry' },
    ],
  },
  {
    id: 'lombo',
    titulo: 'Lanches de lombo',
    figura: 'sanduiches',
    itens: [
      { nome: 'Lombinho', descricao: 'Pão, lombo, queijo e batata palha' },
      { nome: 'Lombo salada', descricao: 'Pão, lombo, queijo, alface, tomate e batata palha' },
      { nome: 'Lombo bacon', descricao: 'Pão, lombo, queijo, bacon, alface, tomate e batata palha' },
      { nome: 'Lombo especial', descricao: 'Pão, lombo, queijo, presunto, bacon, ovo, alface, tomate, cebola, milho, batata palha e Catupiry' },
    ],
  },
  {
    id: 'matar-a-fome',
    titulo: 'Pra matar a fome',
    figura: 'sanduiches',
    itens: [
      { nome: 'Cesar Free', descricao: 'Pão, filé de frango ou hambúrguer, queijo, ovo, presunto, bacon, calabresa, alface, tomate, milho, batata palha e Catupiry' },
      { nome: 'Cesar super', descricao: 'Pão, filé de frango, hambúrguer, lombo, queijo, presunto, bacon, ovo, calabresa, alface, tomate, milho e batata palha' },
      { nome: 'Cesar double burg', descricao: 'Pão, 2 hambúrgueres, queijo, presunto, bacon, calabresa, ovo, cheddar, alface, tomate, milho e batata palha' },
    ],
  },
  {
    id: 'irresistiveis',
    titulo: 'Os irresistíveis',
    figura: 'sanduiches',
    itens: [
      { nome: 'Cesar bacon burg', descricao: 'Esse não tem erro! Hambúrguer de 150g, cheddar, fatias generosas de bacon, cebola, alface, tomate, maionese da casa e pão francês especial' },
      { nome: 'Cheeky chicken', descricao: 'Você pode se apaixonar por esse frango atrevido! Suculento filé de frango empanado, servido com nossa salada coleslaw e maionese da casa, no pão de hambúrguer com gergelim super macio' },
      { nome: 'Crazy pork', descricao: 'Suculenta carne de porco temperada com diversas especiarias, assada lentamente, desfiada e servida no pão francês especial com uma generosa porção da nossa salada coleslaw e maionese da casa' },
      { nome: 'Low carb', descricao: 'Para os adeptos de uma alimentação low carb. Suculento hambúrguer de 150g, com cheddar, bacon, cebola roxa, tomate e maionese da casa, envolto em crocantes folhas de alface americana' },
      { nome: 'Onion triple', descricao: 'Se prepare para uma explosão de sabores! Hambúrguer de 150g, coberto por uma deliciosa geleia de cebola suavemente picante, cheddar, cebola roxa, generosas fatias de bacon e crispy de cebola, servido no pão australiano' },
      { nome: 'Schnitzel', descricao: 'Pão de hambúrguer com gergelim, recheado com delicioso Schnitzel (empanado de lombo suíno frito, extremamente fino e crocante, prato símbolo da culinária austríaca e também muito popular no sul da Alemanha), coberto com mussarela cremosa derretida, fatias de bacon, alface e tomate, com toque de maionese' },
      { nome: 'Smash burg', descricao: 'Pão brioche, 1 hambúrguer de 100g prensado na chapa, cheddar, cebola roxa e maionese da casa' },
      { nome: 'Smash double burg', descricao: 'Pão brioche, 2 hambúrgueres de 100g prensados na chapa, 4 fatias de cheddar, generosas fatias de bacon e maionese da casa' },
      { nome: 'Texano', descricao: 'Delicioso hambúrguer da casa de 150g no pão brioche, cheddar, cebola, picles de pepino e molho barbecue levemente picante' },
      { nome: 'The Blue', descricao: 'Pão francês especial com maionese de gorgonzola, hambúrguer de 150g, mussarela cremosa derretida e folhas frescas de rúcula. Simplesmente fantástico' },
      { nome: 'Tsunami', descricao: 'Hambúrguer da casa de 150g com nosso delicioso crazy pork desfiado, caprichadas fatias de bacon e crispy de cebola, finalizado com molho barbecue no pão australiano' },
      { nome: 'Vegetariano', descricao: 'Tem pra vegetariano também! Pão de hambúrguer com gergelim, hambúrguer vegetariano (do futuro), queijo, cheddar, alface, tomate, milho e maionese da casa' },
    ],
  },
  {
    id: 'aperitivos',
    titulo: 'Aperitivos',
    figura: 'salgados',
    itens: [
      { nome: 'Mussarela sticks', descricao: 'Palitos de mussarela empanados' },
      { nome: 'Mega batata rústica', descricao: 'Batata rústica coberta por generosa camada de cheddar cremoso' },
      { nome: 'Batata da casa com cheddar', descricao: 'Batata palito fininha mega crocante com cheddar cremoso' },
      { nome: 'Onion rings', descricao: 'Anéis de cebola empanados super crocantes' },
      { nome: 'Batata rústica' },
      { nome: 'Batata da casa', descricao: 'Batata palito fininha, mega crocante' },
      { nome: 'Molhos extras' },
    ],
  },
  {
    id: 'panquecas',
    titulo: 'Panquecas',
    figura: 'panquecas',
    itens: [
      { nome: 'Panqueca à moda', descricao: 'Frango ou carne com mussarela, presunto, bacon, ovo, milho, molho e queijo ralado' },
      { nome: 'Panqueca completa', descricao: 'Frango ou carne, presunto, bacon, calabresa, ovo, milho, molho, queijo ralado, batata palha e Catupiry' },
      { nome: 'Panqueca especial', descricao: 'Carne ou frango, mussarela, presunto, molho, queijo ralado, batata palha e Catupiry' },
      { nome: 'Panqueca simples', descricao: 'Mussarela, presunto, molho, queijo ralado, batata palha e Catupiry' },
      { nome: 'Panqueca de hambúrguer', descricao: 'Hambúrguer, mussarela, molho, queijo ralado, batata palha e Catupiry' },
    ],
  },
  {
    id: 'salgados',
    titulo: 'Salgados',
    figura: 'salgados',
    itens: [
      { nome: 'Cigarrete de presunto e queijo' },
      { nome: 'Empada' },
      { nome: 'Enrolado' },
      { nome: 'Esfirra' },
      { nome: 'Pão de queijo' },
      { nome: 'Kibe' },
      { nome: 'Bolinha de queijo' },
      { nome: 'Coxinha de frango' },
      { nome: 'Coxinha de frango com Catupiry' },
      { nome: 'Torta de frango com requeijão' },
      { nome: 'Torta de palmito' },
    ],
  },
  {
    id: 'cafes',
    titulo: 'Cafés',
    figura: 'cafes',
    itens: [],
  },
  {
    id: 'bebidas',
    titulo: 'Bebidas',
    figura: 'bebidas',
    itens: [
      { nome: 'Água sem gás', descricao: '500 ml' },
      { nome: 'Água com gás', descricao: '500 ml' },
      { nome: 'Refrigerante em lata', descricao: '350 ml' },
      { nome: 'Refrigerante', descricao: '600 ml' },
      { nome: 'Coca-Cola Original', descricao: 'Garrafa de 2 litros' },
      { nome: 'Refrigerante', descricao: '2 litros' },
    ],
  },
  {
    id: 'sucos',
    titulo: 'Sucos',
    figura: 'bebidas',
    itens: [
      { nome: 'Laranjada', descricao: 'Refresco de laranja, 500 ml' },
      { nome: 'Suco', descricao: '500 ml' },
      { nome: 'Suco de laranja', descricao: '500 ml' },
    ],
  },
  {
    id: 'vitaminas',
    titulo: 'Vitaminas',
    figura: 'bebidas',
    itens: [
      { nome: 'Abacaxi, banana, maçã, beterraba e mamão', descricao: 'Com suco de laranja' },
      { nome: 'Mamão, abacaxi e maçã', descricao: 'Com suco de laranja' },
      { nome: 'Mamão, banana e maçã', descricao: 'Com leite' },
    ],
  },
];

// Só mostra a coluna de preços se algum item tiver preço.
export const mostraPrecos = cardapio.some((c) => c.itens.some((i) => i.preco !== undefined));
