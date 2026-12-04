const horaLocal = new Intl.DateTimeFormat('pt-BR', {
  weekday: 'short',
  timeZone: 'America/Sao_Paulo'
}).format(new Date());
const dias = ['dom.', 'seg.', 'ter.', 'qua.', 'qui.', 'sex.', 'sáb.'];
const dia = dias.indexOf(horaLocal);
const linha = [...document.querySelectorAll('[data-dias]')].find(
  item => item.dataset.dias.split(',').includes(String(dia))
);
if (linha) {
  document.querySelector('#turno').textContent = linha.cells[1].textContent;
  document.querySelector('#hoje').hidden = false;
}

const botao = document.querySelector('#copiar');
const confirmacao = document.querySelector('#confirmacao');
if (navigator.clipboard?.writeText) {
  botao.hidden = false;
  botao.addEventListener('click', async () => {
    try {
      const texto = Array.from(document.querySelector('address').children, parte => parte.textContent).join(', ');
      await navigator.clipboard.writeText(texto);
      confirmacao.textContent = 'Endereço copiado.';
    } catch {
      confirmacao.textContent = 'Selecione o endereço acima para copiar.';
    }
  });
}
