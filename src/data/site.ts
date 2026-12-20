// Informações da lanchonete. Preencha os campos vazios com os dados reais.
export type Horario = { dias: string; horas: string };

export type Site = {
  nome: string;
  slogan: string;
  descricao: string;
  telefoneExibicao: string;
  // Usuário do Instagram, sem o @. Ex.: cesarburg. Deixe '' se não tiver.
  instagram: string;
  ifood: string;
  endereco: string;
  // Link "Compartilhar > Incorporar mapa" do Google Maps (src do iframe). Deixe '' se não tiver.
  mapaEmbed: string;
  // Um item por dia ou grupo de dias. Ex.: { dias: 'Segunda', horas: 'Fechado' }
  horarios: Horario[];
  // Avaliação do Google. Se não quiser mostrar, apague a linha inteira.
  avaliacao?: { nota: string; total: string; data: string };
  // Faixa de preço por pessoa. Ex.: 'R$ 20–40 por pessoa'. Se não quiser mostrar, apague a linha.
  faixaPreco?: string;
};

export const site: Site = {
  nome: 'Cesar Burg',
  slogan: 'Sanduíches, salgados e panquecas no Centro de Itajubá',
  descricao:
    'Sanduíches fartos, salgados variados e panquecas, além de cafés e bebidas geladas, em lanchonete tradicional.',
  telefoneExibicao: '(35) 3622-3422',
  instagram: 'cesarburgitajuba',
  // Página da lanchonete no iFood. Deixe '' para esconder os botões "Pedir no iFood".
  ifood: 'https://www.ifood.com.br/delivery/itajuba-mg/cesar-burg-centro/a541efa9-d4c3-44b3-bf79-03bf0fc08b3b',
  endereco: 'R. Dr. João de Azevedo, 650 - Centro, Itajubá - MG, 37500-017',
  mapaEmbed: '',
  horarios: [{ dias: 'Todos os dias', horas: '8h às 22h30' }],
  avaliacao: { nota: '4,7', total: '2.106', data: 'dezembro de 2026' },
  faixaPreco: undefined, // Ex.: 'R$ 20–40 por pessoa' (estimativa do Google)
};

// Deixa só os números de um texto. Ex.: '+55 (35) 99999-1234' vira '5535999991234'.
function somenteNumeros(texto: string) {
  return texto.replace(/\D/g, '');
}

// Link de ligação para o telefone da lanchonete, com DDI 55.
export function linkTelefone(): string {
  return `tel:+55${somenteNumeros(site.telefoneExibicao)}`;
}

export function formatarPreco(valor: number) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// Usuário do Instagram, aceitando "@nome". Devolve '' se vazio ou inválido.
export function usuarioInstagram(): string {
  const usuario = site.instagram.trim().replace(/^@/, '');
  return /^[A-Za-z0-9._]{1,30}$/.test(usuario) ? usuario : '';
}

// Só aceita o link oficial de incorporação do Google Maps. Senão, o site mostra o botão "Ver no mapa".
export function linkMapaEmbed(): string {
  const link = site.mapaEmbed.trim();
  return link.startsWith('https://www.google.com/maps/embed?') ? link : '';
}

// Só aceita link do próprio iFood. Senão, os botões "Pedir no iFood" não aparecem.
export function linkIfood(): string {
  const link = site.ifood.trim();
  return link.startsWith('https://www.ifood.com.br/') ? link : '';
}
