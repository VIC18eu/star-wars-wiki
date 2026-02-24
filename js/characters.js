document.addEventListener('DOMContentLoaded', () => {
    const resultsGrid = document.getElementById('resultsGrid');
    const loader = document.getElementById('loader');
    const searchInput = document.getElementById('searchInput');
    const filterGender = document.getElementById('filterGender');
    const sortBy = document.getElementById('sortBy');
    const resetBtn = document.getElementById('resetBtn');
    const errorMsg = document.getElementById('errorMsg');
    const resultsCount = document.getElementById('resultsCount');
    const modalEl = document.getElementById('detailsModal');
    const modalBody = document.getElementById('modalBody');
    const bsModal = new bootstrap.Modal(modalEl);

    let allCharacters = [];

    loadCharacters();

    // Live filtering on any change
    searchInput.addEventListener('input', applyFilters);
    filterGender.addEventListener('change', applyFilters);
    sortBy.addEventListener('change', applyFilters);

    resetBtn.addEventListener('click', () => {
        searchInput.value = '';
        filterGender.value = '';
        sortBy.value = 'name-asc';
        applyFilters();
    });

    async function loadCharacters() {
        showLoader(true);
        hideError();
        try {
            const data = await api.getPeople();
            allCharacters = data.results;
            applyFilters();
        } catch (error) {
            showError('Erro ao carregar personagens. Tente novamente mais tarde.');
        } finally {
            showLoader(false);
        }
    }

    function applyFilters() {
        hideError();
        let filtered = [...allCharacters];

        // Search filter (name)
        const query = searchInput.value.trim().toLowerCase();
        if (query) {
            filtered = filtered.filter(c => c.name.toLowerCase().includes(query));
        }

        // Gender filter
        const gender = filterGender.value;
        if (gender) {
            filtered = filtered.filter(c => c.gender === gender);
        }

        // Sort
        const sort = sortBy.value;
        filtered.sort((a, b) => {
            switch (sort) {
                case 'name-asc': return a.name.localeCompare(b.name);
                case 'name-desc': return b.name.localeCompare(a.name);
                case 'height-asc': return (parseFloat(a.height) || 0) - (parseFloat(b.height) || 0);
                case 'height-desc': return (parseFloat(b.height) || 0) - (parseFloat(a.height) || 0);
                case 'mass-asc': return (parseFloat(a.mass) || 0) - (parseFloat(b.mass) || 0);
                case 'mass-desc': return (parseFloat(b.mass) || 0) - (parseFloat(a.mass) || 0);
                default: return 0;
            }
        });

        if (filtered.length === 0 && (query || gender)) {
            showError('Nenhum personagem encontrado com esses filtros.');
        }

        renderCards(filtered);
    }

    function renderCards(characters) {
        resultsGrid.innerHTML = '';
        resultsCount.textContent = `${characters.length} resultado${characters.length !== 1 ? 's' : ''}`;

        if (characters.length === 0) return;

        characters.forEach(char => {
            const genderIcon = char.gender === 'male' ? '♂' : char.gender === 'female' ? '♀' : '◈';
            const col = document.createElement('div');
            col.classList.add('col-sm-6', 'col-lg-4');
            col.innerHTML = `
                <div class="card h-100" style="cursor:pointer">
                    <div class="card-body">
                        <h5 class="card-title">${char.name}</h5>
                        <p class="card-text text-secondary mb-1"><span class="detail-label">Nascimento:</span> ${char.birth_year}</p>
                        <p class="card-text text-secondary mb-1"><span class="detail-label">Género:</span> ${genderIcon} ${char.gender}</p>
                        <p class="card-text text-secondary"><span class="detail-label">Altura:</span> ${char.height !== 'unknown' ? char.height + ' cm' : '?'}</p>
                    </div>
                    <div class="card-footer"><span class="view-details">Ver Detalhes →</span></div>
                </div>
            `;
            col.querySelector('.card').addEventListener('click', () => openDetails(char));
            resultsGrid.appendChild(col);
        });
    }

    async function openDetails(char) {
        bsModal.show();
        document.getElementById('detailsModalLabel').textContent = char.name;
        modalBody.innerHTML = '<div class="d-flex justify-content-center"><div class="spinner-border text-accent"></div></div>';

        try {
            const homeworldData = char.homeworld ? await api.getUrl(char.homeworld) : null;
            const filmPromises = char.films.map(url => api.getUrl(url));
            const filmsData = await Promise.all(filmPromises);
            const filmTitles = filmsData.map(f => f ? f.title : 'Desconhecido').join(', ') || 'N/A';

            modalBody.innerHTML = `
                <div class="detail-row"><span class="detail-label">Altura:</span> ${char.height} cm</div>
                <div class="detail-row"><span class="detail-label">Peso:</span> ${char.mass} kg</div>
                <div class="detail-row"><span class="detail-label">Cor do Cabelo:</span> ${char.hair_color}</div>
                <div class="detail-row"><span class="detail-label">Cor da Pele:</span> ${char.skin_color}</div>
                <div class="detail-row"><span class="detail-label">Cor dos Olhos:</span> ${char.eye_color}</div>
                <div class="detail-row"><span class="detail-label">Ano de Nascimento:</span> ${char.birth_year}</div>
                <div class="detail-row"><span class="detail-label">Género:</span> ${char.gender}</div>
                <div class="detail-row"><span class="detail-label">Planeta Natal:</span> ${homeworldData ? homeworldData.name : 'Desconhecido'}</div>
                <div class="detail-row"><span class="detail-label">Filmes:</span> ${filmTitles}</div>
            `;
        } catch (error) {
            modalBody.innerHTML = '<p class="text-danger">Erro ao carregar detalhes completos.</p>';
        }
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
