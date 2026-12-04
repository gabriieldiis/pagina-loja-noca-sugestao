const botao = document.querySelector('#copiar');
const confirmacao = document.querySelector('#confirmacao');
let tempoConfirmacao;
function mostrarConfirmacao(mensagem, erro = false) {
  clearTimeout(tempoConfirmacao);
  confirmacao.toggleAttribute('data-error', erro);
  confirmacao.textContent = mensagem;
  tempoConfirmacao = setTimeout(() => {
    confirmacao.textContent = '';
  }, erro ? 5500 : 3200);
}

if (navigator.clipboard?.writeText) {
  botao.hidden = false;
  botao.addEventListener('click', async () => {
    try {
      const texto = Array.from(document.querySelector('address').children, parte => parte.textContent).join(', ');
      await navigator.clipboard.writeText(texto);
      mostrarConfirmacao('Endereço copiado');
    } catch {
      mostrarConfirmacao('Selecione o endereço para copiar.', true);
    }
  });
}

const fuso = 'America/Sao_Paulo';
const relogio = new Intl.DateTimeFormat('sv-SE', {
  timeZone: fuso, year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
});
const diasDaSemana = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const local = location.protocol === 'file:' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
const params = new URLSearchParams(location.search);
const teste = local && params.get('agora');
const simulado = /^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d$/.test(teste || '') ? new Date(teste + ':00Z') : null;
const inicio = Date.now();
const demo = local && params.get('demo') === '1';
if (demo) {
  // TODO back-end: valores fictícios visíveis apenas na prévia local.
  loja.retirada = { disponivel: true, prazo: '3 horas' };
  loja.estacionamento = { informado: true, descricao: 'Estacionamento conveniado · 1h grátis com compra' };
}

function agoraLocal() {
  if (simulado && Number.isFinite(simulado.getTime())) return new Date(simulado.getTime() + Date.now() - inicio);
  const partes = Object.fromEntries(relogio.formatToParts().map(({type, value}) => [type, value]));
  return new Date(Date.UTC(partes.year, partes.month - 1, partes.day, partes.hour, partes.minute));
}

function minutos(hora) {
  const [h, m] = hora.split(':').map(Number);
  return h * 60 + m;
}

function exibirHora(hora) {
  const [h, m] = hora.split(':');
  return h + 'h' + (m === '00' ? '' : m);
}

function gradeDoDia(unidade, data) {
  const chave = data.toISOString().slice(0, 10);
  const especial = unidade.horariosEspeciais?.find(item => item.data === chave)
    ?? (unidade === loja && simulado && chave === feriadoDeTeste.data ? feriadoDeTeste : null);
  const turno = especial ?? unidade.horarios?.[data.getUTCDay()];
  const valido = turno && !turno.fechada && /^([01]\d|2[0-3]):[0-5]\d$/.test(turno.abre)
    && /^([01]\d|2[0-3]):[0-5]\d$/.test(turno.fecha) && minutos(turno.abre) < minutos(turno.fecha);
  return { turno: valido ? turno : null, feriadoFechado: Boolean(especial?.fechada), fechado: turno?.fechada === true };
}

function estadoDaLoja(unidade, data) {
  const hoje = gradeDoDia(unidade, data);
  const minuto = data.getUTCHours() * 60 + data.getUTCMinutes();
  if (hoje.turno && minuto >= minutos(hoje.turno.abre) && minuto < minutos(hoje.turno.fecha)) {
    const restante = minutos(hoje.turno.fecha) - minuto;
    return restante <= 60
      ? { hoje, classe: 'closing', texto: 'Fecha em ' + restante + ' min' }
      : { hoje, classe: 'open', texto: 'Aberta agora · fecha às ' + exibirHora(hoje.turno.fecha) };
  }

  const prefixo = hoje.feriadoFechado ? 'Fechada hoje (feriado)' : 'Fechada';
  const futuras = unidade.horariosEspeciais ?? [];
  const ultima = Math.max(data.getTime(), ...futuras.map(item => Date.parse(item.data)).filter(Number.isFinite));
  const limite = Math.ceil((ultima - data.getTime()) / 86400000) + 7;
  for (let i = 0; i <= limite; i++) {
    const dia = new Date(data);
    dia.setUTCDate(dia.getUTCDate() + i);
    const { turno } = gradeDoDia(unidade, dia);
    if (turno && (i > 0 || minuto < minutos(turno.abre))) {
      const nome = i === 0 ? 'hoje' : i === 1 ? 'amanhã' : i < 7 ? diasDaSemana[dia.getUTCDay()] : dia.toLocaleDateString('pt-BR', { timeZone: 'UTC' });
      return { hoje, classe: 'closed', texto: prefixo + ' · abre ' + nome + ' às ' + exibirHora(turno.abre) };
    }
  }
  return { hoje, classe: 'closed', texto: hoje.fechado || hoje.turno ? prefixo : 'Horário não informado' };
}

function textoDoTurno({ turno, fechado }) {
  if (turno) return exibirHora(turno.abre) + ' às ' + exibirHora(turno.fecha);
  return fechado ? 'Fechada' : 'Horário não informado';
}

const destaque = document.querySelector('#status-loja');
const hoje = document.querySelector('#hoje');
const turnoHoje = document.querySelector('#turno');
const linhas = [...document.querySelectorAll('[data-dias]')];
document.querySelector('.week').hidden = false;
hoje.hidden = false;
destaque.hidden = false;
if (simulado || demo) {
  const aviso = document.createElement('p');
  aviso.textContent = 'Prévia local · ' + [simulado && 'horário simulado', demo && 'serviços de exemplo'].filter(Boolean).join(' · ');
  aviso.className = 'nearby-note';
  destaque.after(aviso);
}

const retiradaModelo = document.querySelector('#retirada-modelo');
if (loja.retirada?.disponivel === true) {
  const card = retiradaModelo.content.cloneNode(true);
  const prazo = loja.retirada.prazo?.trim();
  card.querySelector('p').textContent = prazo
    ? 'Compre no site e retire aqui em até ' + prazo + '. Sem custo de frete.'
    : 'Compre no site e retire nesta loja. Sem custo de frete.';
  retiradaModelo.before(card);
}
const estacionamentoModelo = document.querySelector('#estacionamento-modelo');
if (loja.estacionamento?.informado && loja.estacionamento.descricao?.trim()) {
  const card = estacionamentoModelo.content.cloneNode(true);
  card.querySelector('p').textContent = loja.estacionamento.descricao;
  estacionamentoModelo.before(card);
}

function haversine(origem, destino) {
  const rad = Math.PI / 180;
  const deltaLat = (destino.lat - origem.lat) * rad;
  const deltaLng = (destino.lng - origem.lng) * rad;
  const a = Math.sin(deltaLat / 2) ** 2
    + Math.cos(origem.lat * rad) * Math.cos(destino.lat * rad) * Math.sin(deltaLng / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(Math.min(1, a)));
}

function coordenadasValidas(ponto) {
  return ponto && Number.isFinite(ponto.lat) && Math.abs(ponto.lat) <= 90
    && Number.isFinite(ponto.lng) && Math.abs(ponto.lng) <= 180;
}

const lista = document.querySelector('.nearby-list');
const formatoDistancia = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const proximas = coordenadasValidas(loja.coordenadas) ? lojasProximas
  .filter(item => coordenadasValidas(item.coordenadas) && item.url)
  .map(item => ({ item, km: haversine(loja.coordenadas, item.coordenadas) }))
  .sort((a, b) => a.km - b.km).slice(0, 3) : [];

for (const registro of proximas) {
  const link = document.createElement('a');
  link.className = 'card nearby-card';
  link.href = registro.item.url;
  const nome = document.createElement('h3');
  nome.textContent = registro.item.nome;
  const detalhe = document.createElement('p');
  detalhe.textContent = registro.item.bairro + ' · ' + formatoDistancia.format(registro.km) + ' km';
  registro.status = document.createElement('p');
  registro.status.className = 'store-status';
  link.append(nome, detalhe, registro.status);
  lista.append(link);
}
lista.closest('.nearby').hidden = proximas.length === 0;

function atualizarHorarios() {
  const data = agoraLocal();
  const estado = estadoDaLoja(loja, data);
  destaque.dataset.estado = estado.classe;
  destaque.textContent = estado.texto;
  turnoHoje.textContent = textoDoTurno(estado.hoje);
  for (const linha of linhas) {
    const dia = Number(linha.dataset.dias);
    const atual = dia === data.getUTCDay();
    linha.toggleAttribute('data-hoje', atual);
    const rotulo = linha.cells[0];
    if (atual) rotulo.setAttribute('aria-current', 'date');
    else rotulo.removeAttribute('aria-current');
    const turno = loja.horarios?.[dia];
    linha.cells[1].textContent = textoDoTurno(atual ? estado.hoje : { turno: turno?.fechada ? null : turno, fechado: turno?.fechada });
  }
  for (const { item, status } of proximas) {
    const situacao = estadoDaLoja(item, data);
    status.dataset.estado = situacao.classe;
    status.textContent = situacao.texto;
  }
}
atualizarHorarios();
setInterval(atualizarHorarios, 60000);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) atualizarHorarios();
});

const rota = document.querySelector('#rota');
const rotas = document.querySelector('#rotas');
const folhaMobile = matchMedia('(max-width: 767.98px)');
if (coordenadasValidas(loja.coordenadas)) {
  const { lat, lng } = loja.coordenadas;
  for (const [nome, url] of [
    ['Google Maps', 'https://www.google.com/maps/dir/?api=1&destination=' + lat + ',' + lng],
    ['Waze', 'https://waze.com/ul?ll=' + lat + ',' + lng + '&navigate=yes'],
    ['Apple Maps', 'https://maps.apple.com/?daddr=' + lat + ',' + lng]
  ]) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = nome;
    link.setAttribute('aria-label', nome + ' (abre em nova aba)');
    const seta = document.createElement('span');
    seta.setAttribute('aria-hidden', 'true');
    seta.textContent = '↗';
    link.append(seta);
    item.append(link);
    rotas.querySelector('ul').append(item);
  }
  rota.hidden = false;
  rota.addEventListener('click', () => {
    if (rotas.open) { fecharRotas(); return; }
    if (folhaMobile.matches) rotas.showModal();
    else {
      rotas.show();
      posicionarRotas();
    }
    rota.setAttribute('aria-expanded', 'true');
    rotas.querySelector('a').focus();
  });
}

function posicionarRotas() {
  if (!rotas.open || folhaMobile.matches) return;
  const ancora = rota.getBoundingClientRect();
  const abaixo = ancora.bottom + 8;
  rotas.style.left = Math.max(8, Math.min(ancora.left, innerWidth - rotas.offsetWidth - 8)) + 'px';
  rotas.style.top = Math.max(8, abaixo + rotas.offsetHeight <= innerHeight ? abaixo : ancora.top - rotas.offsetHeight - 8) + 'px';
}

function fecharRotas() {
  if (!rotas.open) return;
  rotas.close();
  rota.setAttribute('aria-expanded', 'false');
  rota.focus({ preventScroll: true });
}

rotas.addEventListener('cancel', evento => {
  evento.preventDefault();
  fecharRotas();
});
rotas.addEventListener('click', evento => {
  if (evento.target.closest('a, .route-close')) fecharRotas();
  if (folhaMobile.matches && evento.target === rotas) {
    const caixa = rotas.getBoundingClientRect();
    if (evento.clientY < caixa.top) fecharRotas();
  }
});
document.addEventListener('keydown', evento => {
  if (rotas.open && evento.key === 'Escape') {
    evento.preventDefault();
    fecharRotas();
  }
});
document.addEventListener('click', evento => {
  if (rotas.open && !folhaMobile.matches && !rotas.contains(evento.target) && !rota.contains(evento.target)) fecharRotas();
});
window.addEventListener('scroll', posicionarRotas, { passive: true });
window.addEventListener('resize', posicionarRotas);
folhaMobile.addEventListener('change', fecharRotas);
