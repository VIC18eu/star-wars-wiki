/**
 * films.js - Lógica para a página de Filmes.
 */
document.addEventListener('DOMContentLoaded', () => {
    const resultsGrid = document.getElementById('resultsGrid');
    const loader = document.getElementById('loader');
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const filterDirector = document.getElementById('filterDirector');
    const sortBy = document.getElementById('sortBy');
    const modalEl = document.getElementById('detailsModal');
    const modalBody = document.getElementById('modalBody');
    const bsModal = new bootstrap.Modal(modalEl);

    let allFilms = [];

    async function loadFilms() {
        showLoader(true);
        try {
            const data = await api.getFilms();
            allFilms = data.results;
            renderCards(allFilms);
        } catch (error) {
            console.error('Erro:', error);
        } finally {
            showLoader(false);
        }
    }

    function renderCards(films) {
        resultsGrid.innerHTML = '';
        films.forEach(film => {
            const col = document.createElement('div');
            col.classList.add('col-sm-6', 'col-lg-4');
            col.innerHTML = `
                <div class="card h-100 film-card">
                    <div class="card-body">
                        <h5 class="card-title text-starwars">${film.title}</h5>
                        <p class="card-text small text-secondary">
                            Lançamento: ${film.release_date}<br>
                            Diretor: ${film.director}
                        </p>
                        <div class="d-flex justify-content-between align-items-center mt-3">
                            <button class="btn btn-outline-starwars btn-sm view-details">Ver Detalhes</button>
                            <button class="btn btn-link p-0 fav-btn">
                                ${favorites.isFavorite(film.url) ? '⭐' : '☆'}
                            </button>
                        </div>
                    </div>
                </div>
            `;

            col.querySelector('.view-details').addEventListener('click', () => showDetails(film));
            col.querySelector('.fav-btn').addEventListener('click', (e) => {
                const isFav = favorites.toggleFavorite(film, 'films');
                e.target.innerText = isFav ? '⭐' : '☆';
            });
            resultsGrid.appendChild(col);
        });
    }

    async function showDetails(film) {
        modalBody.innerHTML = '<div class="text-center py-5"><div class="spinner-border text-starwars"></div></div>';
        bsModal.show();

        try {
            const [characters, planets, starships] = await Promise.all([
                api.getNames(film.characters),
                api.getNames(film.planets),
                api.getNames(film.starships)
            ]);

            modalBody.innerHTML = `
                <h2 class="text-starwars text-center mb-3">${film.title}</h2>
                <div class="row">
                    <div class="col-12">
                        <p><strong>Episódio:</strong> ${film.episode_id}</p>
                        <p><strong>Diretor:</strong> ${film.director}</p>
                        <p><strong>Produtor:</strong> ${film.producer}</p>
                        <p><strong>Resumo:</strong></p>
                        <p class="small text-secondary">${film.opening_crawl}</p>
                        
                        ${navigation.generateLinkListHtml('Personagens', characters)}
                        ${navigation.generateLinkListHtml('Planetas', planets)}
                        ${navigation.generateLinkListHtml('Naves', starships)}
                    </div>
                </div>
            `;

            navigation.initWikiLinks(modalBody);

        } catch (error) {
            console.error('Erro ao carregar detalhes do filme:', error);
            modalBody.innerHTML = '<div class="alert alert-danger">Erro ao carregar detalhes do filme.</div>';
        }
    }

    function applyFilters() {
        const query = searchInput.value.toLowerCase();
        const director = filterDirector.value;
        const sort = sortBy.value;

        let filtered = allFilms.filter(f => {
            const matchesSearch = f.title.toLowerCase().includes(query);
            const matchesDirector = director === '' || f.director === director;
            return matchesSearch && matchesDirector;
        });

        if (sort === 'episode-asc') {
            filtered.sort((a, b) => a.episode_id - b.episode_id);
        } else if (sort === 'episode-desc') {
            filtered.sort((a, b) => b.episode_id - a.episode_id);
        } else if (sort === 'date-asc') {
            filtered.sort((a, b) => a.release_date.localeCompare(b.release_date));
        } else if (sort === 'date-desc') {
            filtered.sort((a, b) => b.release_date.localeCompare(a.release_date));
        } else if (sort === 'title-asc') {
            filtered.sort((a, b) => a.title.localeCompare(b.title));
        }

        renderCards(filtered);
    }

    searchBtn.addEventListener('click', applyFilters);
    searchInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') applyFilters(); });
    filterDirector.addEventListener('change', applyFilters);
    sortBy.addEventListener('change', applyFilters);

    function showLoader(show) {
        loader.classList.toggle('d-none', !show);
        resultsGrid.classList.toggle('d-none', show);
    }

    loadFilms();
    navigation.checkDetailParam(showDetails);
});
