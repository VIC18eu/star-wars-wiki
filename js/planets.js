document.addEventListener('DOMContentLoaded', () => {
    const resultsGrid = document.getElementById('resultsGrid');
    const loader = document.getElementById('loader');
    const searchInput = document.getElementById('searchInput');
    const filterClimate = document.getElementById('filterClimate');
    const sortBy = document.getElementById('sortBy');
    const resetBtn = document.getElementById('resetBtn');
    const errorMsg = document.getElementById('errorMsg');
    const resultsCount = document.getElementById('resultsCount');
    const modalEl = document.getElementById('detailsModal');
    const modalBody = document.getElementById('modalBody');
    const bsModal = new bootstrap.Modal(modalEl);

    let allPlanets = [];

    loadPlanets();

    searchInput.addEventListener('input', applyFilters);
    filterClimate.addEventListener('change', applyFilters);
    sortBy.addEventListener('change', applyFilters);

    resetBtn.addEventListener('click', () => {
        searchInput.value = '';
        filterClimate.value = '';
        sortBy.value = 'name-asc';
        applyFilters();
    });

    async function loadPlanets() {
        showLoader(true);
        hideError();
        try {
            const data = await api.getPlanets();
            allPlanets = data.results;
            applyFilters();
        } catch (error) {
            showError('Erro ao carregar planetas.');
        } finally {
            showLoader(false);
        }
    }

    function applyFilters() {
        hideError();
        let filtered = [...allPlanets];

        const query = searchInput.value.trim().toLowerCase();
        if (query) {
            filtered = filtered.filter(p =>
                p.name.toLowerCase().includes(query) ||
                p.climate.toLowerCase().includes(query) ||
                p.terrain.toLowerCase().includes(query)
            );
        }

        const climate = filterClimate.value;
        if (climate) {
            filtered = filtered.filter(p => p.climate.toLowerCase().includes(climate.toLowerCase()));
        }

        const sort = sortBy.value;
        filtered.sort((a, b) => {
            const numA = n => parseFloat(n) || (n === 'unknown' ? -1 : 0);
            switch (sort) {
                case 'name-asc': return a.name.localeCompare(b.name);
                case 'name-desc': return b.name.localeCompare(a.name);
                case 'population-asc': return numA(a.population) - numA(b.population);
                case 'population-desc': return numA(b.population) - numA(a.population);
                case 'diameter-asc': return numA(a.diameter) - numA(b.diameter);
                case 'diameter-desc': return numA(b.diameter) - numA(a.diameter);
                default: return 0;
            }
        });

        if (filtered.length === 0 && (query || climate)) {
            showError('Nenhum planeta encontrado com esses filtros.');
        }

        renderCards(filtered);
    }

    function formatNumber(val) {
        if (!val || val === 'unknown') return 'Desconhecido';
        return parseInt(val).toLocaleString('pt-PT');
    }

    function renderCards(planets) {
        resultsGrid.innerHTML = '';
        resultsCount.textContent = `${planets.length} resultado${planets.length !== 1 ? 's' : ''}`;

        if (planets.length === 0) return;

        planets.forEach(planet => {
            const col = document.createElement('div');
            col.classList.add('col-sm-6', 'col-lg-4');
            col.innerHTML = `
                <div class="card h-100" style="cursor:pointer">
                    <div class="card-body">
                        <h5 class="card-title">${planet.name}</h5>
                        <p class="card-text text-secondary mb-1"><span class="detail-label">Clima:</span> ${planet.climate}</p>
                        <p class="card-text text-secondary mb-1"><span class="detail-label">Terreno:</span> ${planet.terrain}</p>
                        <p class="card-text text-secondary"><span class="detail-label">População:</span> ${formatNumber(planet.population)}</p>
                    </div>
                    <div class="card-footer"><span class="view-details">Ver Detalhes →</span></div>
                </div>
            `;
            col.querySelector('.card').addEventListener('click', () => openDetails(planet));
            resultsGrid.appendChild(col);
        });
    }

    function openDetails(planet) {
        bsModal.show();
        document.getElementById('detailsModalLabel').textContent = planet.name;
        modalBody.innerHTML = `
            <div class="detail-row"><span class="detail-label">Clima:</span> ${planet.climate}</div>
            <div class="detail-row"><span class="detail-label">Diâmetro:</span> ${formatNumber(planet.diameter)} km</div>
            <div class="detail-row"><span class="detail-label">Gravidade:</span> ${planet.gravity}</div>
            <div class="detail-row"><span class="detail-label">Período Orbital:</span> ${planet.orbital_period} dias</div>
            <div class="detail-row"><span class="detail-label">Período de Rotação:</span> ${planet.rotation_period} horas</div>
            <div class="detail-row"><span class="detail-label">Água na Superfície:</span> ${planet.surface_water}%</div>
            <div class="detail-row"><span class="detail-label">Terreno:</span> ${planet.terrain}</div>
            <div class="detail-row"><span class="detail-label">População:</span> ${formatNumber(planet.population)}</div>
            <div class="detail-row"><span class="detail-label">Residentes:</span> ${planet.residents.length}</div>
        `;
    }

    function showLoader(show) {
        loader.style.display = show ? 'flex' : 'none';
    }

    function showError(msg) {
        errorMsg.textContent = msg;
        errorMsg.style.display = 'block';
    }

    function hideError() {
        errorMsg.style.display = 'none';
    }
});
