# Dados da loja

A tela lê `loja` em `assets/dados-loja.js`. O servidor pode preencher o mesmo objeto pelo template, antes de `loja.js` rodar. Os horários são interpretados no fuso `America/Sao_Paulo`.

| Campo | Tipo | Exemplo | Quando vem vazio |
| --- | --- | --- | --- |
| `horarios` | Objeto com chaves de 0 (domingo) a 6 (sábado). Cada valor é um turno, `{ fechada: true }` ou `null`. | `{ 1: { abre: '08:00', fecha: '19:00' }, 0: null }` | O dia aparece como “Horário não informado”. O status ainda pode indicar a próxima abertura conhecida. |
| `horariosEspeciais` | Array de objetos com `data` no formato `AAAA-MM-DD` e `abre/fecha` no formato `HH:mm` ou `fechada: true`. | `[{ data: '2026-12-25', fechada: true }]` (exemplo de teste) | Vale a programação semanal. Um turno especial substitui o normal para aquela data. |
| `coordenadas` | Objeto com `lat` e `lng` numéricos, graus decimais. | `{ lat: -23.5469088, lng: -46.6365703 }` | O botão de rotas e a seção de lojas próximas ficam ocultos. |
| `retirada.disponivel` | Booleano ou `null`. | `true` (exemplo) | O card fica oculto para `false` e `null`. |
| `retirada.prazo` | Texto com unidade ou `null`. | `'3 horas'` (exemplo) | Com retirada disponível, o card aparece com o texto sem prazo. |
| `nome` | Texto | `'Kalunga Líbero Badaró'` | Obrigatório. Sem o nome, o template deve omitir title e description específicos da loja. |
| `endereco` | Objeto com `rua`, `numero`, `bairro` e `cidade` em texto. | `{ rua: 'Rua Líbero Badaró', numero: '309', bairro: 'Centro', cidade: 'São Paulo' }` | Obrigatório. Sem o endereço, omitir a description específica e pedir um alt de fachada explícito no cadastro. |
| `canonical` | URL absoluta HTTP(S). | URL oficial com código `0064`, sujeita a confirmação do padrão final (**TODO back-end**). | Em produção, omitir canonical até haver URL válida. O gerador local sinaliza o cadastro incompleto. |
| `fotoFachada` | Objeto ou `null` com `url` e `alt` em texto, mais `dataCaptura` em ISO `AAAA-MM-DD` ou `null`. | `{ url: 'assets/fachada-exemplo.webp', alt: 'Fachada da Kalunga Líbero Badaró, Rua Líbero Badaró, 309', dataCaptura: null }` (**TODO back-end**). | Sem URL, nada é renderizado. Sem alt, o texto é montado do nome e endereço. Sem data, a foto ainda pode aparecer. |
| `servicos.copyEPrint` | Objeto com `disponivel` booleano e `descricao` em texto opcional. | `{ disponivel: true, descricao: 'Impressão, cópias e encadernação.' }` (**TODO back-end**). | Sem disponibilidade `true`, o item some. Sem descrição, aparece só o nome com ícone. |
| `servicos.trocaDevolucao` | Mesmo formato. | `{ disponivel: true, descricao: 'Troca e devolução de compras do site.' }` (**TODO back-end**). | Mesmo comportamento. |
| `servicos.estacionamento` | Mesmo formato. Substitui o antigo campo `estacionamento`. | `{ disponivel: true, descricao: 'Estacionamento conveniado · 1h grátis com compra.' }` (**TODO back-end**). | Mesmo comportamento. O card separado foi removido. |
| `servicos.acessibilidade` | Mesmo formato. | `{ disponivel: true, descricao: 'Entrada com acesso sem degraus.' }` (**TODO back-end**). | Mesmo comportamento. Se nenhum serviço estiver disponível, a seção some. |
| `exemplos` | Objeto local com `fotoFachada`, `servicos` e `retirada`, nos formatos acima. | Ver `assets/dados-loja.js`. | O objeto é apenas da prévia. O template de produção pode omiti-lo integralmente. |
| `lojasProximas` | Array com `nome`, `bairro`, `url`, `coordenadas`, `horarios` e `horariosEspeciais` opcional. | Ver `assets/lojas-proximas.exemplo.js`. | A seção fica oculta se não houver unidades com coordenadas e URL. |

Os horários da Líbero Badaró vêm da página oficial. Domingo fica sem informação. As coordenadas foram lidas do marcador oficial no Google My Maps. A seleção de quatro lojas em `lojas-proximas.exemplo.js` é uma amostra manual a substituir pelo catálogo. Nomes, horários regulares, coordenadas e URLs dessa amostra vêm das páginas e dos mapas oficiais. O cálculo de Haversine parte da Líbero Badaró e exibe até três unidades em ordem de distância. Horários especiais dessas lojas ainda dependem do back-end.

## Exibição local

Abra o `index.html` para ver a fachada, os serviços e a retirada de exemplo. O cenário completo é o padrão desta cópia ao abrir o arquivo ou servir em localhost.

## Desenvolvimento e fallback

- Abra o `index.html` localmente ou execute `python -m http.server 8000` na pasta e abra `http://localhost:8000`.
- `?agora=2026-12-04T18:40` inicia o relógio simulado no horário de São Paulo. `?agora=2026-12-25T10:00` carrega o feriado fictício somente nessa simulação.
- `?cenario=completa` mostra a foto enviada, os quatro serviços fictícios e a retirada fictícia. `?demo=1` equivale a esse cenário.
- `?cenario=sem-foto-e-servicos` oculta foto, serviços e retirada. `?cenario=so-retirada` ativa apenas a retirada de exemplo. Os parâmetros de prévia são ignorados fora de arquivo local e localhost.
- A foto enviada ilustra o componente. A identidade da filial e a data de captura ainda precisam ser confirmadas.
- Para regenerar title, description e canonical da prévia a partir de `loja`, rode `node gerar-head.cjs`. Em produção, o template que gera o `<head>` deve produzir os três elementos diretamente, com a URL final fornecida pelo back-end.
- Sem JavaScript, o HTML estático mostra os horários regulares publicados para consulta. Para exibir o horário exato de hoje sem JavaScript, o back-end precisa renderizar o bloco “Hoje” com a data de São Paulo e as exceções. Nesse momento, gere também o `openingHours` do JSON-LD e o resumo estático a partir do mesmo objeto.
