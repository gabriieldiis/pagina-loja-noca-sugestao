// Atualiza os metadados estáticos da prévia. Em produção, use o template do site.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
const loja = vm.runInNewContext(read('assets/dados-loja.js') + '\nloja');
const escapar = texto => texto.replace(/[&<>"']/g, caractere => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[caractere]);
const { rua, numero, bairro, cidade } = loja.endereco;
const titulo = loja.nome + ' | Endereço e horário';
const texto = loja.nome + ': ' + [rua, numero, bairro, cidade].join(', ')
  + '. Horário de funcionamento, como chegar e serviços da loja.';
const descricao = texto.length <= 155 ? texto : texto.slice(0, 154).replace(/\s+\S*$/, '') + '…';
const url = new URL(loja.canonical);
if (!['https:', 'http:'].includes(url.protocol)) throw new Error('Use uma URL absoluta HTTP(S) para a loja.');
const meta = '<title>' + escapar(titulo) + '</title>\n'
  + '<meta name="description" content="' + escapar(descricao) + '">\n'
  + '<link rel="canonical" href="' + escapar(url.href) + '">';
const html = read('index.html').replace(/<title>[^<]*<\/title>(?:\n<meta name="description"[^>]*>\n<link rel="canonical"[^>]*>)?/, () => meta);
fs.writeFileSync(path.join(__dirname, 'index.html'), html);
