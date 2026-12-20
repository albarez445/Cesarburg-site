// Informações da lanchonete. Troque os valores de exemplo pelos reais.
export const site = {
  nome: 'Cesarburg',
  slogan: 'Hambúrguer artesanal feito na hora',
  descricao:
    'Lanchonete com hambúrgueres artesanais, porções e bebidas geladas. Peça pelo WhatsApp!',
  // Só números, com DDI 55 + DDD. Ex.: 5511999999999
  whatsapp: '5500000000000',
  telefoneExibicao: '(00) 00000-0000',
  instagram: 'cesarburg',
  endereco: 'Rua Exemplo, 123 - Centro, Sua Cidade - UF',
  // Link "Compartilhar > Incorporar mapa" do Google Maps (src do iframe)
  mapaEmbed: '',
  horarios: [
    { dias: 'Terça a quinta', horas: '18h às 23h' },
    { dias: 'Sexta e sábado', horas: '18h às 0h' },
    { dias: 'Domingo', horas: '18h às 23h' },
    { dias: 'Segunda', horas: 'Fechado' },
  ],
};

export function linkWhatsapp(mensagem: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

export function formatarPreco(valor: number) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
