document.addEventListener('DOMContentLoaded', () => {
    const resultsGrid = document.getElementById('resultsGrid');
    const loader = document.getElementById('loader');
    const searchInput = document.getElementById('searchInput');
    const filterDirector = document.getElementById('filterDirector');
    const sortBy = document.getElementById('sortBy');
    const resetBtn = document.getElementById('resetBtn');
    const errorMsg = document.getElementById('errorMsg');
    const resultsCount = document.getElementById('resultsCount');
    const modalEl = document.getElementById('detailsModal');
    const modalBody = document.getElementById('modalBody');
    const bsModal = new bootstrap.Modal(modalEl);

    let allFilms = [];

    loadFilms();

    searchInput.addEventListener('input', applyFilters);
    filterDirector.addEventListener('change', applyFilters);
    sortBy.addEventListener('change', applyFilters);

    resetBtn.addEventListener('click', () => {
        searchInput.value = '';
        filterDirector.value = '';
        sortBy.value = 'episode-asc';
        applyFilters();
    });

    async function loadFilms() {
        showLoader(true);
        hideError();
        try {
            const data = await api.getFilms();
            allFilms = data.results;
            applyFilters();
        } catch (error) {
            showError('Erro ao carregar filmes.');
        } finally {
            showLoader(false);
        }
    }

    function applyFilters() {
        hideError();
        let filtered = [...allFilms];

        const query = searchInput.value.trim().toLowerCase();
        if (query) {
            filtered = filtered.filter(f =>
                f.title.toLowerCase().includes(query) ||
                f.director.toLowerCase().includes(query)
            );
        }

        const director = filterDirector.value;
        if (director) {
            filtered = filtered.filter(f => f.director === director);
        }

        const sort = sortBy.value;
        filtered.sort((a, b) => {
            switch (sort) {
                case 'episode-asc': return a.episode_id - b.episode_id;
                case 'episode-desc': return b.episode_id - a.episode_id;
                case 'date-asc': return new Date(a.release_date) - new Date(b.release_date);
                case 'date-desc': return new Date(b.release_date) - new Date(a.release_date);
                case 'title-asc': return a.title.localeCompare(b.title);
                default: return 0;
            }
        });

        if (filtered.length === 0 && (query || director)) {
            showError('Nenhum filme encontrado com esses filtros.');
        }

        renderCards(filtered);
    }

    function renderCards(films) {
        resultsGrid.innerHTML = '';
        resultsCount.textContent = `${films.length} resultado${films.length !== 1 ? 's' : ''}`;

        if (films.length === 0) return;

        films.forEach(film => {
            const col = document.createElement('div');
            col.classList.add('col-sm-6', 'col-lg-4');
            col.innerHTML = `
                <div class="card h-100" style="cursor:pointer">
                    <div class="card-body">
                        <h5 class="card-title">Ep. ${film.episode_id}: ${film.title}</h5>
                        <p class="card-text text-secondary mb-1"><span class="detail-label">Data de estreia:</span> ${film.release_date}</p>
                        <p class="card-text text-secondary"><span class="detail-label">Diretor:</span> ${film.director}</p>
                    </div>
                    <div class="card-footer"><span class="view-details">Ver Detalhes →</span></div>
                </div>
            `;
            col.querySelector('.card').addEventListener('click', () => openDetails(film));
            resultsGrid.appendChild(col);
        });
    }

    function openDetails(film) {
        bsModal.show();
        document.getElementById('detailsModalLabel').textContent = `Ep. ${film.episode_id}: ${film.title}`;
        modalBody.innerHTML = `
            <div class="detail-row"><span class="detail-label">Diretor:</span> ${film.director}</div>
            <div class="detail-row"><span class="detail-label">Produtor:</span> ${film.producer}</div>
            <div class="detail-row"><span class="detail-label">Data de Lançamento:</span> ${film.release_date}</div>
            <div class="detail-row"><span class="detail-label">Personagens:</span> ${film.characters.length}</div>
            <div class="detail-row"><span class="detail-label">Planetas:</span> ${film.planets.length}</div>
            <div class="detail-row mt-3"><span class="detail-label">Abertura:</span></div>
            <p style="font-style: italic; color: var(--accent-color); margin-top: 8px; line-height: 1.8; font-size: 0.9rem;">"${film.opening_crawl}"</p>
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
