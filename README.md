# Star Wars Wiki

Este documento descreve o projeto Star Wars Wiki, um site informativo desenvolvido como projeto académico, utilizando HTML, CSS e JavaScript puro.

## 🎯 Objetivo

Criar uma aplicação web para explorar o universo de Star Wars, permitindo aos utilizadores pesquisar e visualizar detalhes sobre personagens, filmes, planetas e naves.

## 🛠️ Tecnologias Usadas

*   **HTML5**: Estrutura semântica das páginas.
*   **CSS3**: Estilização responsiva e tema "Dark/Sci-Fi".
    *   Flexbox e Grid Layout.
    *   Variáveis CSS para consistência.
*   **JavaScript (ES6+)**: Lógica de interação e consumo de API.
    *   `fetch` API para requisições AJAX.
    *   `async/await` para gestão de assincronismo.

## 🌐 API

O projeto utiliza a **SWAPI (Star Wars API)**.
Endpoint base utilizado: `https://swapi.py4e.com/api/` (Mirror da swapi.dev para melhor estabilidade).

## 📁 Estrutura de Pastas

```
/star-wars-wiki
├── index.html              # Página Inicial (Landing Page)
├── README.md               # Documentação do projeto
├── /pages                  # Páginas de conteúdo
│   ├── characters.html     # Listagem de Personagens
│   ├── films.html          # Listagem de Filmes
│   ├── planets.html        # Listagem de Planetas
│   └── starships.html      # Listagem de Naves
├── /css                    # Estilos
│   ├── main.css            # Variáveis e reset
│   ├── layout.css          # Estrutura (Header, Footer, Grid)
│   └── components.css      # Componentes (Cards, Modal, Loader)
└── /js                     # Scripts
    ├── api.js              # Classe de comunicação com a API
    ├── characters.js       # Lógica específica de Personagens
    ├── films.js            # Lógica específica de Filmes
    ├── planets.js          # Lógica específica de Planetas
    └── starships.js        # Lógica específica de Naves
```

## 🚀 Como Executar

1.  Clone este repositório ou baixe a pasta do projeto.
2.  Abra o ficheiro `index.html` em qualquer navegador web moderno (Chrome, Firefox, Edge).
3.  Navegue pelas categorias e utilize a barra de pesquisa para explorar os dados.

## ✨ Funcionalidades

*   **Navegação**: Menu simples para alternar entre categorias.
*   **Listagem**: Visualização de dados em cartões (cards).
*   **Pesquisa**: Busca em tempo real na API por nome ou título.
*   **Detalhes**: Modal interativo com informações completas ao clicar num item.
*   **Loader**: Indicador visual durante o carregamento de dados.
*   **Tratamento de Erros**: Mensagens amigáveis caso a API falhe ou não encontre resultados.
