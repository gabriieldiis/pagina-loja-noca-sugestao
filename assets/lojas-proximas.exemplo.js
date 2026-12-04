// TODO back-end: lista de exemplo. Seleção demonstrativa, sem cobertura do catálogo completo.
// Nomes, horários regulares, coordenadas do My Maps e links correspondem às páginas oficiais.
function semana(abre, fecha, sabado, domingo = null) {
  const uteis = { abre, fecha };
  return { 0: domingo, 1: uteis, 2: uteis, 3: uteis, 4: uteis, 5: uteis, 6: sabado };
}

const lojasProximas = [
  {
    nome: 'Kalunga Maria Antônia', bairro: 'Vila Buarque',
    url: 'https://www.kalunga.com.br/lojas/endereco/sao-paulo-capital/9/horario-de-funcionamento/0112',
    coordenadas: { lat: -23.547287, lng: -46.6495765 },
    horarios: semana('08:00', '19:00', { abre: '08:00', fecha: '18:00' })
  },
  {
    nome: 'Kalunga Shopping Frei Caneca', bairro: 'Consolação',
    url: 'https://www.kalunga.com.br/lojas/endereco/sao-paulo-capital/9/horario-de-funcionamento/0212',
    coordenadas: { lat: -23.5539929, lng: -46.6527117 },
    horarios: semana('10:00', '22:00', { abre: '10:00', fecha: '22:00' }, { abre: '14:00', fecha: '20:00' })
  },
  {
    nome: 'Kalunga Radial Mooca', bairro: 'Mooca',
    url: 'https://www.kalunga.com.br/lojas/endereco/sao-paulo-capital/9/horario-de-funcionamento/0200',
    coordenadas: { lat: -23.5525366, lng: -46.6210388 },
    horarios: semana('08:00', '19:00', { abre: '08:00', fecha: '18:00' })
  },
  {
    nome: 'Kalunga Av. Paulista', bairro: 'Consolação',
    url: 'https://www.kalunga.com.br/lojas/endereco/horario-de-funcionamento/0162',
    coordenadas: { lat: -23.556737, lng: -46.6624992 },
    horarios: semana('08:00', '19:00', { abre: '08:00', fecha: '18:00' }, { abre: '10:00', fecha: '16:00' })
  }
];
