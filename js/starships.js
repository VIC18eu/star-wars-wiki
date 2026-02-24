document.addEventListener('DOMContentLoaded', () => {
    const resultsGrid = document.getElementById('resultsGrid');
    const loader = document.getElementById('loader');
    const searchInput = document.getElementById('searchInput');
    const filterClass = document.getElementById('filterClass');
    const sortBy = document.getElementById('sortBy');
    const resetBtn = document.getElementById('resetBtn');
    const errorMsg = document.getElementById('errorMsg');
    const resultsCount = document.getElementById('resultsCount');
    const modalEl = document.getElementById('detailsModal');
    const modalBody = document.getElementById('modalBody');
    const bsModal = new bootstrap.Modal(modalEl);

    let allStarships = [];

    loadStarships();

    searchInput.addEventListener('input', applyFilters);
    filterClass.addEventListener('change', applyFilters);
    sortBy.addEventListener('change', applyFilters);

    resetBtn.addEventListener('click', () => {
        searchInput.value = '';
        filterClass.value = '';
        sortBy.value = 'name-asc';
        applyFilters();
    });

    async function loadStarships() {
        showLoader(true);
        hideError();
        try {
            const data = await api.getStarships();
            allStarships = data.results;
            applyFilters();
        } catch (error) {
            showError('Erro ao carregar naves.');
        } finally {
            showLoader(false);
        }
    }

    function applyFilters() {
        hideError();
        let filtered = [...allStarships];

        const query = searchInput.value.trim().toLowerCase();
        if (query) {
            filtered = filtered.filter(s =>
                s.name.toLowerCase().includes(query) ||
                s.model.toLowerCase().includes(query) ||
                s.manufacturer.toLowerCase().includes(query)
            );
        }

        const starshipClass = filterClass.value;
        if (starshipClass) {
            filtered = filtered.filter(s =>
                s.starship_class.toLowerCase().includes(starshipClass.toLowerCase())
            );
        }

        const num = v => parseFloat(v.replace(/,/g, '')) || (v === 'unknown' ? -1 : 0);
        const sort = sortBy.value;
        filtered.sort((a, b) => {
            switch (sort) {
                case 'name-asc': return a.name.localeCompare(b.name);
                case 'name-desc': return b.name.localeCompare(a.name);
                case 'length-asc': return num(a.length) - num(b.length);
                case 'length-desc': return num(b.length) - num(a.length);
                case 'cost-asc': return num(a.cost_in_credits) - num(b.cost_in_credits);
                case 'cost-desc': return num(b.cost_in_credits) - num(a.cost_in_credits);
                case 'hyperdrive-asc': return (parseFloat(a.hyperdrive_rating) || 999) - (parseFloat(b.hyperdrive_rating) || 999);
                default: return 0;
            }
        });

        if (filtered.length === 0 && (query || starshipClass)) {
            showError('Nenhuma nave encontrada com esses filtros.');
        }

        renderCards(filtered);
    }

    function fmt(val) {
        if (!val || val === 'unknown' || val === 'n/a') return 'Desconhecido';
        const n = parseFloat(val.replace(/,/g, ''));
        return isNaN(n) ? val : n.toLocaleString('pt-PT');
    }

    function renderCards(starships) {
        resultsGrid.innerHTML = '';
        resultsCount.textContent = `${starships.length} resultado${starships.length !== 1 ? 's' : ''}`;

        if (starships.length === 0) return;

        starships.forEach(ship => {
            const col = document.createElement('div');
            col.classList.add('col-sm-6', 'col-lg-4');
            col.innerHTML = `
                <div class="card h-100" style="cursor:pointer">
                    <div class="card-body">
                        <h5 class="card-title">${ship.name}</h5>
                        <p class="card-text text-secondary mb-1"><span class="detail-label">Modelo:</span> ${ship.model}</p>
                        <p class="card-text text-secondary mb-1"><span class="detail-label">Classe:</span> ${ship.starship_class}</p>
                        <p class="card-text text-secondary"><span class="detail-label">Hyperdrive:</span> ${ship.hyperdrive_rating}</p>
                    </div>
                    <div class="card-footer"><span class="view-details">Ver Detalhes →</span></div>
                </div>
            `;
            col.querySelector('.card').addEventListener('click', () => openDetails(ship));
            resultsGrid.appendChild(col);
        });
    }

    function openDetails(ship) {
        bsModal.show();
        document.getElementById('detailsModalLabel').textContent = ship.name;
        modalBody.innerHTML = `
            <div class="detail-row"><span class="detail-label">Modelo:</span> ${ship.model}</div>
            <div class="detail-row"><span class="detail-label">Fabricante:</span> ${ship.manufacturer}</div>
            <div class="detail-row"><span class="detail-label">Classe:</span> ${ship.starship_class}</div>
            <div class="detail-row"><span class="detail-label">Custo:</span> ${fmt(ship.cost_in_credits)} créditos</div>
            <div class="detail-row"><span class="detail-label">Comprimento:</span> ${fmt(ship.length)} m</div>
            <div class="detail-row"><span class="detail-label">Vel. Máx. Atmosfera:</span> ${ship.max_atmosphering_speed}</div>
            <div class="detail-row"><span class="detail-label">Tripulação:</span> ${fmt(ship.crew)}</div>
            <div class="detail-row"><span class="detail-label">Passageiros:</span> ${fmt(ship.passengers)}</div>
            <div class="detail-row"><span class="detail-label">Capacidade de Carga:</span> ${fmt(ship.cargo_capacity)} kg</div>
            <div class="detail-row"><span class="detail-label">Hyperdrive Rating:</span> ${ship.hyperdrive_rating}</div>
            <div class="detail-row"><span class="detail-label">MGLT:</span> ${ship.MGLT}</div>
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
