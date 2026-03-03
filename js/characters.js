/**
 * characters.js - Lógica para a página de Personagens.
 */
document.addEventListener('DOMContentLoaded', () => {
    // Referências aos elementos da página
    const resultsGrid = document.getElementById('resultsGrid');
    const loader = document.getElementById('loader');
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const filterGender = document.getElementById('filterGender');
    const sortBy = document.getElementById('sortBy');
    const modalEl = document.getElementById('detailsModal');
    const modalBody = document.getElementById('modalBody');
    const bsModal = new bootstrap.Modal(modalEl);

    let allCharacters = [];

    // Função para carregar os personagens da API
    async function loadCharacters() {
        showLoader(true);
        try {
            const data = await api.getPeople();
            allCharacters = data.results;
            renderCards(allCharacters);
        } catch (error) {
            console.error('Erro ao carregar:', error);
        } finally {
            showLoader(false);
        }
    }

    // Função para desenhar os cartões na grelha
    function renderCards(characters) {
        resultsGrid.innerHTML = '';

        if (characters.length === 0) {
            resultsGrid.innerHTML = '<div class="col-12 text-center text-muted">Nenhum personagem encontrado.</div>';
            return;
        }

        characters.forEach(char => {
            const col = document.createElement('div');
            col.classList.add('col-sm-6', 'col-lg-4');

            // Criamos o HTML do cartão (sem imagens para ficar mais limpo)
            col.innerHTML = `
                <div class="card h-100 character-card">
                    <div class="card-body">
                        <h5 class="card-title text-starwars">${char.name}</h5>
                        <p class="card-text small text-secondary">
                            Gênero: ${char.gender === 'n/a' ? 'Não definido' : char.gender}<br>
                            Nascimento: ${char.birth_year}
                        </p>
                        <div class="d-flex justify-content-between align-items-center mt-3">
                            <button class="btn btn-outline-starwars btn-sm view-details">Ver Detalhes</button>
                            <button class="btn btn-link p-0 fav-btn" title="Favorito">
                                ${favorites.isFavorite(char.url) ? '⭐' : '☆'}
                            </button>
                        </div>
                    </div>
                </div>
            `;

            // Evento para abrir os detalhes
            col.querySelector('.view-details').addEventListener('click', () => showDetails(char));

            // Evento para favoritar
            col.querySelector('.fav-btn').addEventListener('click', (e) => {
                const isFav = favorites.toggleFavorite(char, 'people');
                e.target.innerText = isFav ? '⭐' : '☆';
            });

            resultsGrid.appendChild(col);
        });
    }

    // Função para mostrar os detalhes no Modal
    async function showDetails(char) {
        modalBody.innerHTML = '<div class="text-center py-5"><div class="spinner-border text-starwars"></div></div>';
        bsModal.show();

        try {
            // Buscamos dados relacionados em paralelo para performance
            const [homeworld, films, starships] = await Promise.all([
                api.getDetails(char.homeworld),
                api.getNames(char.films),
                api.getNames(char.starships)
            ]);

            modalBody.innerHTML = `
                <div class="text-center mb-4">
                    <h2 class="text-starwars">${char.name}</h2>
                </div>
                <div class="row">
                    <div class="col-12">
                        <ul class="list-group list-group-flush">
                            <li class="list-group-item bg-transparent text-light"><strong>Altura:</strong> ${char.height} cm</li>
                            <li class="list-group-item bg-transparent text-light"><strong>Peso:</strong> ${char.mass} kg</li>
                            <li class="list-group-item bg-transparent text-light"><strong>Cor do Cabelo:</strong> ${char.hair_color}</li>
                            <li class="list-group-item bg-transparent text-light"><strong>Cor da Pele:</strong> ${char.skin_color}</li>
                            <li class="list-group-item bg-transparent text-light"><strong>Olhos:</strong> ${char.eye_color}</li>
                            <li class="list-group-item bg-transparent text-light">
                                <strong>Planeta Natal:</strong> 
                                <a href="#" class="wiki-link text-accent text-decoration-none" data-url="${char.homeworld}">
                                    ${homeworld ? homeworld.name : 'Desconhecido'}
                                </a>
                            </li>
                        </ul>
                        
                        ${navigation.generateLinkListHtml('Filmes', films)}
                        ${navigation.generateLinkListHtml('Naves', starships)}
                    </div>
                </div>
            `;

            // Inicializar links da wiki no modal
            navigation.initWikiLinks(modalBody);

        } catch (error) {
            console.error('Erro ao carregar detalhes:', error);
            modalBody.innerHTML = '<div class="alert alert-danger">Erro ao carregar detalhes do personagem.</div>';
        }
    }

    // Função para aplicar os filtros (Pesquisa, Gênero, Ordem)
    function applyFilters() {
        const query = searchInput.value.toLowerCase();
        const gender = filterGender.value;
        const sort = sortBy.value;

        let filtered = allCharacters.filter(char => {
            const matchesSearch = char.name.toLowerCase().includes(query);
            const matchesGender = gender === '' || char.gender === gender;
            return matchesSearch && matchesGender;
        });

        if (sort === 'name-asc') {
            filtered.sort((a, b) => a.name.localeCompare(b.name));
        } else if (sort === 'name-desc') {
            filtered.sort((a, b) => b.name.localeCompare(a.name));
        } else if (sort === 'height-asc') {
            filtered.sort((a, b) => (parseInt(a.height) || 0) - (parseInt(b.height) || 0));
        } else if (sort === 'height-desc') {
            filtered.sort((a, b) => (parseInt(b.height) || 0) - (parseInt(a.height) || 0));
        } else if (sort === 'mass-asc') {
            filtered.sort((a, b) => (parseFloat(a.mass) || 0) - (parseFloat(b.mass) || 0));
        } else if (sort === 'mass-desc') {
            filtered.sort((a, b) => (parseFloat(b.mass) || 0) - (parseFloat(a.mass) || 0));
        }

        renderCards(filtered);
    }

    // Ligações dos eventos de filtro
    searchBtn.addEventListener('click', applyFilters);
    searchInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') applyFilters(); });
    filterGender.addEventListener('change', applyFilters);
    sortBy.addEventListener('change', applyFilters);

    function showLoader(show) {
        loader.classList.toggle('d-none', !show);
        resultsGrid.classList.toggle('d-none', show);
    }

    // Início: Carregar dados e verificar deep links
    loadCharacters();
    navigation.checkDetailParam(showDetails);
});
