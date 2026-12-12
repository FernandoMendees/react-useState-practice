React Stock Control
Uma aplicação simples de controle de estoque desenvolvida durante meus primeiros estudos práticos com JavaScript e React.

Este projeto marca meu primeiro contato direto com a construção de interfaces utilizando React. O objetivo principal foi praticar o gerenciamento de estado com useState, a comunicação entre componentes por meio de Props e a organização do código em arquivos com responsabilidades distintas.
Sobre o projeto

A aplicação permite acompanhar e manipular a quantidade de itens em estoque por meio de três ações:
- Adicionar: incrementa a quantidade em uma unidade.
- Remover: decrementa a quantidade em uma unidade, sem permitir valores negativos.
- Zerar: redefine a quantidade para zero.

O estoque é inicializado com 0 unidades. A quantidade atual é apresentada em um card e atualizada conforme as ações realizadas pelo usuário.
Tecnologias e conceitos praticados
- React — construção da interface por componentes.
- JavaScript — implementação das funções e regras de atualização do estoque.
- CSS — estilização da interface.
- useState — criação e atualização do estado que representa a quantidade em estoque.
- Props — passagem do valor do estoque e de funções entre o componente pai e os componentes filhos.
- Separação de responsabilidades — organização dos componentes visuais e das funções de manipulação em arquivos distintos.
- ES Modules — utilização de import e export para compartilhar componentes e funções entre arquivos.

Estrutura de arquivos
src/
├── components/
│   ├── StockCard.jsx
│   └── StockControlers.jsx
├── styles/
│   └── index.css
├── utils/
│   └── stockActions.js
└── App.jsx

Organização da aplicação
App.jsx
É o componente principal e responsável por manter o estado stock com useState. Também importa as funções de stockActions.js e as disponibiliza ao componente de controles por meio de Props.

components/StockCard.jsx

Recebe a quantidade atual por meio da prop amount e apresenta esse valor na interface.
components/StockControlers.jsx

Recebe as funções onAdd, onRemove e onReset por meio de Props. Cada função é associada ao evento onClick do respectivo botão.
utils/stockActions.js

Reúne as funções responsáveis pelas operações do estoque:
- addStock: retorna a quantidade atual acrescida de uma unidade.
- removeStock: retorna a quantidade reduzida em uma unidade, desde que ela seja maior que zero.
- resetStock: retorna zero.

Fluxo de dados
O estado do estoque fica centralizado no componente App. O valor é enviado ao StockCard, enquanto as funções de manipulação são enviadas ao StockControlers.

Quando o usuário clica em um botão, o componente de controles executa a função recebida. Essa função atualiza o estado mantido no App, e o React atualiza a interface com o novo valor.

Esse fluxo foi utilizado para praticar a comunicação de dados do componente pai para os componentes filhos por meio de Props, incluindo o envio de funções como propriedades.
Objetivo de aprendizado
Mais do que criar um sistema completo de estoque, este projeto tem como foco registrar meu processo de aprendizagem. Foi desenvolvido para colocar em prática conceitos iniciais de React e JavaScript, compreender como os estados influenciam a interface e aprender a dividir uma aplicação em componentes menores e reutilizáveis.

Este é um dos primeiros passos da minha jornada com React, e pretendo continuar aprimorando meus conhecimentos por meio de novos exercícios e projetos.