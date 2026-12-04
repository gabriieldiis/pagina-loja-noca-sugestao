// Horários publicados pela Kalunga. Coordenadas do marcador no My Maps oficial.
const loja = {
  nome: 'Kalunga Líbero Badaró',
  endereco: { rua: 'Rua Líbero Badaró', numero: '309', bairro: 'Centro', cidade: 'São Paulo' },
  canonical: 'https://www.kalunga.com.br/lojas/endereco/sao-paulo-capital/9/horario-de-funcionamento/0064', // TODO back-end: confirmar o padrão de URL final.
  fotoFachada: null, // TODO back-end: fornecer foto verificada da unidade e data, quando disponível.
  servicos: null, // TODO back-end: confirmar disponibilidade e descrição de cada serviço.
  horarios: {
    0: null,
    1: { abre: '08:00', fecha: '19:00' },
    2: { abre: '08:00', fecha: '19:00' },
    3: { abre: '08:00', fecha: '19:00' },
    4: { abre: '08:00', fecha: '19:00' },
    5: { abre: '08:00', fecha: '19:00' },
    6: { abre: '08:00', fecha: '16:00' }
  },
  horariosEspeciais: [],
  coordenadas: { lat: -23.5469088, lng: -46.6365703 },
  retirada: { disponivel: null, prazo: null }, // TODO back-end: confirmar elegibilidade e prazo da unidade.
  // TODO back-end: exemplos exclusivos da prévia local. A foto enviada não teve unidade nem data verificadas.
  exemplos: {
    fotoFachada: {
      url: 'assets/fachada-exemplo.webp',
      alt: 'Fachada da Kalunga Líbero Badaró, Rua Líbero Badaró, 309',
      dataCaptura: null
    },
    servicos: {
      copyEPrint: { disponivel: true, descricao: 'Impressão, cópias e encadernação.' },
      trocaDevolucao: { disponivel: true, descricao: 'Troca e devolução de compras do site.' },
      estacionamento: { disponivel: true, descricao: 'Estacionamento conveniado · 1h grátis com compra.' },
      acessibilidade: { disponivel: true, descricao: 'Entrada com acesso sem degraus.' }
    },
    retirada: { disponivel: true, prazo: '3 horas' }
  }
};

// TODO back-end: substituir pela agenda oficial. Exemplo exclusivo da simulação local.
const feriadoDeTeste = { data: '2026-12-25', fechada: true };
