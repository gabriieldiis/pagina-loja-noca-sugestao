// Horários publicados pela Kalunga. Coordenadas do marcador no My Maps oficial.
const loja = {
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
  estacionamento: { informado: false, descricao: null } // TODO back-end: confirmar condições da unidade.
};

// TODO back-end: substituir pela agenda oficial. Exemplo exclusivo da simulação local.
const feriadoDeTeste = { data: '2026-12-25', fechada: true };
