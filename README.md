# Star Wars Wiki

Este documento descreve o projeto Star Wars Wiki, um site informativo desenvolvido como projeto académico, utilizando HTML, CSS, JavaScript e Bootstrap 5.

## 🎯 Objetivo

Criar uma aplicação web para explorar o universo de Star Wars, permitindo aos utilizadores pesquisar e visualizar detalhes sobre personagens, filmes, planetas e naves.

## 🛠️ Tecnologias Usadas

*   **HTML5**: Estrutura semântica das páginas.
*   **Bootstrap 5.3**: Framework CSS para layout responsivo, componentes (navbar, cards, modais) e utilitários.
*   **CSS3 (Customizado)**: Tema "Dark/Sci-Fi" sobreposto ao Bootstrap.
    *   Variáveis CSS para cores e consistência visual.
    *   Animação de galáxia no fundo.
*   **Font Awesome 6**: Ícones para navegação e categorias.
*   **JavaScript (ES6+)**: Lógica de interação e consumo de API.
    *   `fetch` API para requisições AJAX.
    *   `async/await` para gestão de assincronismo.
    *   Bootstrap JS para controlo dos modais.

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
├── /css                    # Estilos customizados
│   ├── main.css            # Variáveis, reset e tema global
│   ├── layout.css          # Estrutura (Header, Footer, Hero)
│   └── components.css      # Componentes (Cards, Modal, Loader)
├── /js                     # Scripts
│   ├── api.js              # Classe de comunicação com a SWAPI
│   ├── characters.js       # Lógica específica de Personagens
│   ├── films.js            # Lógica específica de Filmes
│   ├── planets.js          # Lógica específica de Planetas
│   └── starships.js        # Lógica específica de Naves
└── /assets                 # Recursos estáticos (imagens, etc.)
```

## 🚀 Como Executar

1.  Clone este repositório ou baixe a pasta do projeto.
2.  Abra o ficheiro `index.html` em qualquer navegador web moderno (Chrome, Firefox, Edge).
3.  Navegue pelas categorias e utilize a barra de pesquisa para explorar os dados.

> **Nota:** O projeto consome a SWAPI externamente, por isso é necessária uma ligação à internet para carregar os dados.

## ✨ Funcionalidades

*   **Navegação responsiva**: Navbar com colapso automático em ecrãs pequenos (hamburger menu via Bootstrap).
*   **Página inicial**: Cards de categoria com ícones para acesso rápido a cada secção.
*   **Listagem**: Visualização de dados em cartões (cards) com grid responsivo.
*   **Pesquisa**: Busca em tempo real na API por nome ou título.
*   **Detalhes**: Modal interativo com informações completas ao clicar num item.
*   **Paginação**: Navegação entre páginas de resultados da API.
*   **Loader**: Indicador visual durante o carregamento de dados.
*   **Tratamento de Erros**: Mensagens amigáveis caso a API falhe ou não encontre resultados.
*   **Animação de fundo**: Efeito de galáxia animado na página inicial.
