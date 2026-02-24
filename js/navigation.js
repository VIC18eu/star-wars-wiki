/**
 * navigation.js - Utilitário para navegação entre categorias e deep linking.
 */

const navigation = {
    // Mapeia categorias da API para os nomes dos ficheiros HTML
    categoryMap: {
        'people': 'characters.html',
        'films': 'films.html',
        'planets': 'planets.html',
        'starships': 'starships.html',
        'species': 'species.html',
        'vehicles': 'vehicles.html'
    },

    /**
     * Navega para um recurso específico numa página diferente.
     * @param {string} swapiAppUrl - URL da SWAPI do recurso.
     */
    navigateToResource(swapiAppUrl) {
        const category = api.getCategoryFromUrl(swapiAppUrl);
        const fileName = this.categoryMap[category];

        if (fileName) {
            // Se estivermos na pasta pages, o caminho é direto.
            // Se estivermos na index, precisamos de entrar em pages/.
            const isRoot = !window.location.pathname.includes('/pages/');
            const basePath = isRoot ? 'pages/' : '';

            // Adicionamos o URL do recurso como parâmetro de pesquisa
            window.location.href = `${basePath}${fileName}?detail=${encodeURIComponent(swapiAppUrl)}`;
        }
    },

    /**
     * Verifica se existe um parâmetro 'detail' no URL e executa um callback.
     * @param {Function} showDetailCallback - Função que recebe o item e mostra o modal.
     */
    async checkDetailParam(showDetailCallback) {
        const urlParams = new URLSearchParams(window.location.search);
        const detailUrl = urlParams.get('detail');

        if (detailUrl) {
            // Remover o parâmetro do URL sem recarregar a página para manter limpo
            const cleanUrl = window.location.pathname;
            window.history.replaceState({}, document.title, cleanUrl);

            try {
                const item = await api.getDetails(detailUrl);
                if (item) {
                    showDetailCallback(item);
                }
            } catch (error) {
                console.error('Erro ao carregar detalhe do URL:', error);
            }
        }
    },

    /**
     * Gera HTML para uma lista de links de recursos.
     * @param {string} label - Rótulo da seção (ex: "Filmes").
     * @param {Array} resources - Lista de objetos { name, url }.
     * @returns {string} HTML gerado.
     */
    generateLinkListHtml(label, resources) {
        if (!resources || resources.length === 0) return '';

        const linksHtml = resources.map(res =>
            `<a href="#" class="badge bg-outline-starwars text-decoration-none me-1 mb-1 wiki-link" 
                data-url="${res.url}">${res.name}</a>`
        ).join('');

        return `
            <div class="mt-3">
                <h6 class="text-starwars mb-2">${label}</h6>
                <div class="d-flex flex-wrap">
                    ${linksHtml}
                </div>
            </div>
        `;
    },

    /**
     * Adiciona listeners aos links gerados por generateLinkListHtml.
     * @param {HTMLElement} container - Elemento que contém os links.
     */
    initWikiLinks(container) {
        container.querySelectorAll('.wiki-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const url = e.target.getAttribute('data-url');
                this.navigateToResource(url);
            });
        });
    }
};
