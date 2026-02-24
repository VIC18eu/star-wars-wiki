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
Endpoint base utilizado: `https://swapi.info/api/` (Versão rápida e estável em formato JSON).

## 📁 Estrutura de Pastas

```
/star-wars-wiki
├── index.html              # Página Inicial (Landing Page)
├── README.md               # Documentação do projeto
├── /pages                  # Páginas de conteúdo
│   ├── characters.html     # Listagem de Personagens
│   ├── films.html          # Listagem de Filmes
│   ├── planets.html        # Listagem de Planetas
│   ├── starships.html      # Listagem de Naves
│   └── favorites.html      # Lista de Favoritos do Utilizador
├── /css                    # Estilos customizados
│   ├── main.css            # Variáveis, reset e tema global
│   ├── layout.css          # Estrutura (Header, Footer, Hero)
│   └── components.css      # Componentes (Cards, Modal, Loader)
├── /js                     # Scripts
│   ├── api.js              # Classe de comunicação com a SWAPI
│   ├── navigation.js       # Utilitário de navegação (Wiki Links entre categorias)
│   ├── favorites.js        # Gestão e lógica de favoritos (LocalStorage)
│   ├── favorites-list.js   # Lógica específica da página de listagem de favoritos
│   ├── characters.js       # Lógica de Personagens e detalhes
│   ├── films.js            # Lógica de Filmes e detalhes
│   ├── planets.js          # Lógica de Planetas e detalhes
│   └── starships.js        # Lógica de Naves e detalhes
└── /assets                 # Recursos estáticos
```

## 🚀 Como Executar

1.  Clone este repositório ou baixe a pasta do projeto.
2.  Abra o ficheiro `index.html` em qualquer navegador web moderno (Chrome, Firefox, Edge).
3.  Navegue pelas categorias e utilize a barra de pesquisa para explorar os dados.

> **Nota:** O projeto consome a SWAPI externamente, por isso é necessária uma ligação à internet para carregar os dados.

## ✨ Funcionalidades

*   **Wiki Navigation (Links Cruzados)**: Experiência imersiva de wiki. Podes clicar em Planetas, Filmes ou Naves dentro de qualquer modal de detalhe para navegar instantaneamente. Se clicares num filme dentro dos detalhes de uma Nave, o site leva-te à página de filmes e abre logo os detalhes desse filme.
*   **Sistema de Favoritos Persistente**: Marca qualquer Personagem, Filme, Nave ou Planeta como favorito. Estes são guardados no `LocalStorage`, permitindo que fiquem disponíveis mesmo após recarregares a página ou fechares o navegador.
*   **Exploração de Naves e Veículos**: Detalhes técnicos sobre naves, incluindo modelos, fabricantes e pilotos associados com links diretos.
*   **Design Responsivo Premium**: Interface adaptada para todos os ecrãs (Mobile, Tablet, Desktop) com um tema "Space Dark" consistente.
*   **Pesquisa Dinâmica**: Filtros por categoria (ex: género, clima, classe de nave) e ordenação inteligente (ex: por altura, população ou velocidade).
