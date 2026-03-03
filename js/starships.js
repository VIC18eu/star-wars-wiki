/**
 * starships.js - Lógica para a página de Naves.
 */
document.addEventListener('DOMContentLoaded', () => {
    const resultsGrid = document.getElementById('resultsGrid');
    const loader = document.getElementById('loader');
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const filterClass = document.getElementById('filterClass');
    const sortBy = document.getElementById('sortBy');
    const modalEl = document.getElementById('detailsModal');
    const modalBody = document.getElementById('modalBody');
    const bsModal = new bootstrap.Modal(modalEl);

    let allStarships = [];

    async function loadStarships() {
        showLoader(true);
        try {
            const data = await api.getStarships();
            allStarships = data.results;
            renderCards(allStarships);
        } catch (error) {
            console.error('Erro:', error);
        } finally {
            showLoader(false);
        }
    }

    function renderCards(starships) {
        resultsGrid.innerHTML = '';
        starships.forEach(ship => {
            const col = document.createElement('div');
            col.classList.add('col-sm-6', 'col-lg-4');
            col.innerHTML = `
                <div class="card h-100 starship-card">
                    <div class="card-body">
                        <h5 class="card-title text-starwars">${ship.name}</h5>
                        <p class="card-text small text-secondary">
                            Modelo: ${ship.model}<br>
                            Classes: ${ship.starship_class}
                        </p>
                        <div class="d-flex justify-content-between align-items-center mt-3">
                            <button class="btn btn-outline-starwars btn-sm view-details">Ver Detalhes</button>
                            <button class="btn btn-link p-0 fav-btn">
                                ${favorites.isFavorite(ship.url) ? '⭐' : '☆'}
                            </button>
                        </div>
                    </div>
                </div>
            `;

            col.querySelector('.view-details').addEventListener('click', () => showDetails(ship));
            col.querySelector('.fav-btn').addEventListener('click', (e) => {
                const isFav = favorites.toggleFavorite(ship, 'starships');
                e.target.innerText = isFav ? '⭐' : '☆';
            });
            resultsGrid.appendChild(col);
        });
    }

    async function showDetails(ship) {
        modalBody.innerHTML = '<div class="text-center py-5"><div class="spinner-border text-starwars"></div></div>';
        bsModal.show();

        try {
            const [pilots, films] = await Promise.all([
                api.getNames(ship.pilots),
                api.getNames(ship.films)
            ]);

            modalBody.innerHTML = `
                <h2 class="text-starwars text-center mb-3">${ship.name}</h2>
                <div class="row">
                    <div class="col-12">
                        <ul class="list-group list-group-flush">
                            <li class="list-group-item bg-transparent text-light"><strong>Modelo:</strong> ${ship.model}</li>
                            <li class="list-group-item bg-transparent text-light"><strong>Classe:</strong> ${ship.starship_class}</li>
                            <li class="list-group-item bg-transparent text-light"><strong>Passageiros:</strong> ${ship.passengers}</li>
                            <li class="list-group-item bg-transparent text-light"><strong>Custos:</strong> ${ship.cost_in_credits}</li>
                            <li class="list-group-item bg-transparent text-light"><strong>Fabricante:</strong> ${ship.manufacturer}</li>
                            <li class="list-group-item bg-transparent text-light"><strong>Velocidade Máxima:</strong> ${ship.max_atmosphering_speed}</li>
                        </ul>
                        
                        ${navigation.generateLinkListHtml('Pilotos Notáveis', pilots)}
                        ${navigation.generateLinkListHtml('Filmes', films)}
                    </div>
                </div>
            `;

            navigation.initWikiLinks(modalBody);

        } catch (error) {
            console.error('Erro ao carregar detalhes da nave:', error);
            modalBody.innerHTML = '<div class="alert alert-danger">Erro ao carregar detalhes da nave.</div>';
        }
    }

    function applyFilters() {
        const query = searchInput.value.toLowerCase();
        const shipClass = filterClass.value;
        const sort = sortBy.value;

        let filtered = allStarships.filter(s => {
            const matchesSearch = s.name.toLowerCase().includes(query);
            const matchesClass = shipClass === '' || s.starship_class.toLowerCase().includes(shipClass.toLowerCase());
            return matchesSearch && matchesClass;
        });

        if (sort === 'name-asc') {
            filtered.sort((a, b) => a.name.localeCompare(b.name));
        } else if (sort === 'name-desc') {
            filtered.sort((a, b) => b.name.localeCompare(a.name));
        } else if (sort === 'length-desc') {
            filtered.sort((a, b) => (parseFloat(b.length.replace(',', '')) || 0) - (parseFloat(a.length.replace(',', '')) || 0));
        } else if (sort === 'length-asc') {
            filtered.sort((a, b) => (parseFloat(a.length.replace(',', '')) || 0) - (parseFloat(b.length.replace(',', '')) || 0));
        } else if (sort === 'cost-asc') {
            filtered.sort((a, b) => (parseInt(a.cost_in_credits) || 0) - (parseInt(b.cost_in_credits) || 0));
        } else if (sort === 'cost-desc') {
            filtered.sort((a, b) => (parseInt(b.cost_in_credits) || 0) - (parseInt(a.cost_in_credits) || 0));
        } else if (sort === 'hyperdrive-asc') {
            filtered.sort((a, b) => (parseFloat(a.hyperdrive_rating) || 0) - (parseFloat(b.hyperdrive_rating) || 0));
        }

        renderCards(filtered);
    }

    searchBtn.addEventListener('click', applyFilters);
    searchInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') applyFilters(); });
    filterClass.addEventListener('change', applyFilters);
    sortBy.addEventListener('change', applyFilters);

    function showLoader(show) {
        loader.classList.toggle('d-none', !show);
        resultsGrid.classList.toggle('d-none', show);
    }

    loadStarships();
    navigation.checkDetailParam(showDetails);
});
