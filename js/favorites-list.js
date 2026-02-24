/**
 * favorites-list.js - Lógica para a página de Favoritos.
 */
document.addEventListener('DOMContentLoaded', () => {
    const resultsGrid = document.getElementById('resultsGrid');
    const noFavorites = document.getElementById('noFavorites');
    const modalEl = document.getElementById('detailsModal');
    const modalBody = document.getElementById('modalBody');
    const bsModal = new bootstrap.Modal(modalEl);

    // Função para carregar e desenhar os favoritos guardados no browser
    function renderFavorites() {
        const items = favorites.getFavorites();
        resultsGrid.innerHTML = '';

        if (items.length === 0) {
            noFavorites.classList.remove('d-none');
            return;
        }

        noFavorites.classList.add('d-none');
        items.forEach(item => {
            const col = document.createElement('div');
            col.classList.add('col-sm-6', 'col-lg-4');
            col.innerHTML = `
                <div class="card h-100 character-card">
                    <div class="card-body">
                        <h5 class="card-title text-starwars">${item.data.name || item.data.title}</h5>
                        <p class="card-text small text-secondary">Categoria: ${item.category}</p>
                        <div class="d-flex justify-content-between align-items-center mt-3">
                            <button class="btn btn-outline-starwars btn-sm view-details">Ver Mais</button>
                            <button class="btn btn-outline-danger btn-sm remove-fav">Remover</button>
                        </div>
                    </div>
                </div>
            `;

            col.querySelector('.view-details').addEventListener('click', () => showDetails(item));
            col.querySelector('.remove-fav').addEventListener('click', () => {
                favorites.toggleFavorite(item.data, item.category);
                renderFavorites(); // Recarrega a lista
            });

            resultsGrid.appendChild(col);
        });
    }

    function showDetails(item) {
        const data = item.data;
        // Mostra detalhes básicos dependendo se tem nome ou título
        modalBody.innerHTML = `
            <h2 class="text-starwars text-center mb-3">${data.name || data.title}</h2>
            <p class="text-center">Esta é uma versão simplificada dos teus favoritos!</p>
        `;
        bsModal.show();
    }

    renderFavorites();
});
