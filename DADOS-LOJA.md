# Dados da loja

A tela lê `loja` em `assets/dados-loja.js`. O servidor pode preencher o mesmo objeto pelo template, antes de `loja.js` rodar. Os horários são interpretados no fuso `America/Sao_Paulo`.

| Campo | Tipo | Exemplo | Quando vem vazio |
| --- | --- | --- | --- |
| `horarios` | Objeto com chaves de 0 (domingo) a 6 (sábado). Cada valor é um turno, `{ fechada: true }` ou `null`. | `{ 1: { abre: '08:00', fecha: '19:00' }, 0: null }` | O dia aparece como “Horário não informado”. O status ainda pode indicar a próxima abertura conhecida. |
| `horariosEspeciais` | Array de objetos com `data` no formato `AAAA-MM-DD` e `abre/fecha` no formato `HH:mm` ou `fechada: true`. | `[{ data: '2026-12-25', fechada: true }]` (exemplo de teste) | Vale a programação semanal. Um turno especial substitui o normal para aquela data. |
| `coordenadas` | Objeto com `lat` e `lng` numéricos, graus decimais. | `{ lat: -23.5469088, lng: -46.6365703 }` | O botão de rotas e a seção de lojas próximas ficam ocultos. |
| `retirada.disponivel` | Booleano ou `null`. | `true` (exemplo) | O card fica oculto para `false` e `null`. |
| `retirada.prazo` | Texto com unidade ou `null`. | `'3 horas'` (exemplo) | Com retirada disponível, o card aparece com o texto sem prazo. |
| `estacionamento.informado` | Booleano ou `null`. | `true` (exemplo) | O card fica fora do DOM de conteúdo. |
| `estacionamento.descricao` | Texto ou `null`. | `'Estacionamento conveniado · 1h grátis com compra'` (exemplo) | O card fica oculto até haver descrição. |
| `lojasProximas` | Array com `nome`, `bairro`, `url`, `coordenadas`, `horarios` e `horariosEspeciais` opcional. | Ver `assets/lojas-proximas.exemplo.js`. | A seção fica oculta se não houver unidades com coordenadas e URL. |

Os horários da Líbero Badaró vêm da página oficial. Domingo fica sem informação. As coordenadas foram lidas do marcador oficial no Google My Maps. A seleção de quatro lojas em `lojas-proximas.exemplo.js` é uma amostra manual a substituir pelo catálogo. Nomes, horários regulares, coordenadas e URLs dessa amostra vêm das páginas e dos mapas oficiais. O cálculo de Haversine parte da Líbero Badaró e exibe até três unidades em ordem de distância. Horários especiais dessas lojas ainda dependem do back-end.

## Desenvolvimento e fallback

- Abra o `index.html` localmente ou execute `python -m http.server 8000` na pasta e abra `http://localhost:8000`.
- `?agora=2026-12-04T18:40` inicia o relógio simulado no horário de São Paulo. `?agora=2026-12-25T10:00` carrega o feriado fictício somente nessa simulação.
- `?demo=1` mostra retirada e estacionamento fictícios, com identificação de prévia na tela. Esses parâmetros são ignorados fora de arquivo local e localhost.
- Sem JavaScript, o HTML estático mostra os horários regulares publicados para consulta. Para exibir o horário exato de hoje sem JavaScript, o back-end precisa renderizar o bloco “Hoje” com a data de São Paulo e as exceções. Nesse momento, gere também o `openingHours` do JSON-LD e o resumo estático a partir do mesmo objeto.
