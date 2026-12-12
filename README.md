# React Stock Control

Uma aplicação simples de controle de estoque desenvolvida durante meus primeiros estudos práticos com **JavaScript** e **React**.

Este projeto marca meu primeiro contato direto com a construção de interfaces utilizando React. O objetivo principal foi praticar o gerenciamento de estado com `useState`, a comunicação entre componentes por meio de **Props** e a organização do código em arquivos com responsabilidades distintas.

## Sobre o projeto

A aplicação permite acompanhar e manipular a quantidade de itens em estoque por meio de três ações:

- **Adicionar:** incrementa a quantidade em uma unidade.
- **Remover:** decrementa a quantidade em uma unidade, sem permitir valores negativos.
- **Zerar:** redefine a quantidade para zero.

O estoque é inicializado com **0 unidades**. A quantidade atual é apresentada em um card e atualizada conforme as ações realizadas pelo usuário.

## Tecnologias e conceitos praticados

- **React** — construção da interface por componentes.
- **JavaScript** — implementação das funções e regras de atualização do estoque.
- **CSS** — estilização da interface.
- **`useState`** — criação e atualização do estado que representa a quantidade em estoque.
- **Props** — passagem do valor do estoque e de funções entre o componente pai e os componentes filhos.
- **Separação de responsabilidades** — organização dos componentes visuais e das funções de manipulação em arquivos distintos.
- **ES Modules** — utilização de `import` e `export` para compartilhar componentes e funções entre arquivos.

## Estrutura de arquivos

```text
src/
├── components/
│   ├── StockCard.jsx
│   └── StockControlers.jsx
├── styles/
│   └── index.css
├── utils/
│   └── stockActions.js
└── App.jsx
```

## Organização da aplicação

### `App.jsx`

É o componente principal e responsável por
