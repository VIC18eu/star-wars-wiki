/**
 * planets.js - Lógica para a página de Planetas.
 */
document.addEventListener('DOMContentLoaded', () => {
    const resultsGrid = document.getElementById('resultsGrid');
    const loader = document.getElementById('loader');
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const filterClimate = document.getElementById('filterClimate');
    const sortBy = document.getElementById('sortBy');
    const modalEl = document.getElementById('detailsModal');
    const modalBody = document.getElementById('modalBody');
    const bsModal = new bootstrap.Modal(modalEl);

    let allPlanets = [];

    async function loadPlanets() {
        showLoader(true);
        try {
            const data = await api.getPlanets();
            allPlanets = data.results;
            renderCards(allPlanets);
        } catch (error) {
            console.error('Erro:', error);
        } finally {
            showLoader(false);
        }
    }

    function renderCards(planets) {
        resultsGrid.innerHTML = '';
        planets.forEach(planet => {
            const col = document.createElement('div');
            col.classList.add('col-sm-6', 'col-lg-4');
            col.innerHTML = `
                <div class="card h-100 planet-card">
                    <div class="card-body">
                        <h5 class="card-title text-starwars">${planet.name}</h5>
                        <p class="card-text small text-secondary">
                            Clima: ${planet.climate}<br>
                            Terreno: ${planet.terrain}
                        </p>
                        <div class="d-flex justify-content-between align-items-center mt-3">
                            <button class="btn btn-outline-starwars btn-sm view-details">Ver Detalhes</button>
                            <button class="btn btn-link p-0 fav-btn">
                                ${favorites.isFavorite(planet.url) ? '⭐' : '☆'}
                            </button>
                        </div>
                    </div>
                </div>
            `;

            col.querySelector('.view-details').addEventListener('click', () => showDetails(planet));
            col.querySelector('.fav-btn').addEventListener('click', (e) => {
                const isFav = favorites.toggleFavorite(planet, 'planets');
                e.target.innerText = isFav ? '⭐' : '☆';
            });
            resultsGrid.appendChild(col);
        });
    }

    async function showDetails(planet) {
        modalBody.innerHTML = '<div class="text-center py-5"><div class="spinner-border text-starwars"></div></div>';
        bsModal.show();

        try {
            const [residents, films] = await Promise.all([
                api.getNames(planet.residents),
                api.getNames(planet.films)
            ]);

            modalBody.innerHTML = `
                <h2 class="text-starwars text-center mb-3">${planet.name}</h2>
                <div class="row">
                    <div class="col-12">
                        <ul class="list-group list-group-flush">
                            <li class="list-group-item bg-transparent text-light"><strong>Diâmetro:</strong> ${planet.diameter}km</li>
                            <li class="list-group-item bg-transparent text-light"><strong>População:</strong> ${planet.population}</li>
                            <li class="list-group-item bg-transparent text-light"><strong>Gravidade:</strong> ${planet.gravity}</li>
                            <li class="list-group-item bg-transparent text-light"><strong>Água na Superfície:</strong> ${planet.surface_water}%</li>
                            <li class="list-group-item bg-transparent text-light"><strong>Clima:</strong> ${planet.climate}</li>
                            <li class="list-group-item bg-transparent text-light"><strong>Terreno:</strong> ${planet.terrain}</li>
                        </ul>
                        
                        ${navigation.generateLinkListHtml('Residentes Famosos', residents)}
                        ${navigation.generateLinkListHtml('Filmes', films)}
                    </div>
                </div>
            `;

            navigation.initWikiLinks(modalBody);

        } catch (error) {
            console.error('Erro ao carregar detalhes do planeta:', error);
            modalBody.innerHTML = '<div class="alert alert-danger">Erro ao carregar detalhes do planeta.</div>';
        }
    }

    function applyFilters() {
        const query = searchInput.value.toLowerCase();
        const climate = filterClimate.value;
        const sort = sortBy.value;

        let filtered = allPlanets.filter(p => {
            const matchesSearch = p.name.toLowerCase().includes(query);
            const matchesClimate = climate === '' || p.climate.includes(climate);
            return matchesSearch && matchesClimate;
        });

        if (sort === 'name-asc') {
            filtered.sort((a, b) => a.name.localeCompare(b.name));
        } else if (sort === 'name-desc') {
            filtered.sort((a, b) => b.name.localeCompare(a.name));
        } else if (sort === 'population-desc') {
            filtered.sort((a, b) => (parseInt(b.population) || 0) - (parseInt(a.population) || 0));
        } else if (sort === 'population-asc') {
            filtered.sort((a, b) => (parseInt(a.population) || 0) - (parseInt(b.population) || 0));
        } else if (sort === 'diameter-desc') {
            filtered.sort((a, b) => (parseInt(b.diameter) || 0) - (parseInt(a.diameter) || 0));
        } else if (sort === 'diameter-asc') {
            filtered.sort((a, b) => (parseInt(a.diameter) || 0) - (parseInt(b.diameter) || 0));
        }

        renderCards(filtered);
    }

    searchBtn.addEventListener('click', applyFilters);
    searchInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') applyFilters(); });
    filterClimate.addEventListener('change', applyFilters);
    sortBy.addEventListener('change', applyFilters);

    function showLoader(show) {
        loader.classList.toggle('d-none', !show);
        resultsGrid.classList.toggle('d-none', show);
    }

    loadPlanets();
    navigation.checkDetailParam(showDetails);
});
