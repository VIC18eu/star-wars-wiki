/**
 * StarWarsAPI - Classe simples para buscar dados da Star Wars API.
 * Usamos a swapi.info por ser mais rápida e estável.
 */
class StarWarsAPI {
    constructor() {
        this.BASE_URL = 'https://swapi.info/api/';
    }

    // Função genérica para buscar dados de qualquer endpoint
    async fetchAll(endpoint) {
        try {
            const response = await fetch(`${this.BASE_URL}${endpoint}`);
            if (!response.ok) {
                throw new Error('Erro ao carregar dados');
            }
            const data = await response.json();
            // swapi.info retorna um array direto, envolvemos num objeto com "results"
            // para manter o código das outras páginas a funcionar sem grandes mudanças.
            return { results: Array.isArray(data) ? data : [data] };
        } catch (error) {
            console.error('Erro:', error);
            return { results: [] };
        }
    }

    // Funções específicas para cada categoria
    async getPeople() { return this.fetchAll('people'); }
    async getFilms() { return this.fetchAll('films'); }
    async getPlanets() { return this.fetchAll('planets'); }
    async getStarships() { return this.fetchAll('starships'); }

    // Função de pesquisa simples
    async search(type, query) {
        const all = await this.fetchAll(type);
        const filtered = all.results.filter(item => {
            const name = item.name || item.title || '';
            return name.toLowerCase().includes(query.toLowerCase());
        });
        return { results: filtered };
    }

    // Função para buscar detalhes de uma URL específica
    async getDetails(url) {
        try {
            const response = await fetch(url);
            return await response.json();
        } catch (error) {
            console.error('Erro nos detalhes:', error);
            return null;
        }
    }

    // Busca múltiplos recursos e retorna apenas { name/title, url }
    async getNames(urls) {
        if (!urls || urls.length === 0) return [];
        const promises = urls.map(url => this.getDetails(url));
        const results = await Promise.all(promises);
        return results.filter(r => r).map(r => ({
            name: r.name || r.title,
            url: r.url
        }));
    }

    // Extrai a categoria de uma URL (ex: people, films)
    getCategoryFromUrl(url) {
        const parts = url.split('/').filter(p => p);
        return parts[parts.length - 2]; // https://swapi.info/api/people/1/ -> people
    }

    // Busca um item por ID e categoria
    async getById(category, id) {
        return this.getDetails(`${this.BASE_URL}${category}/${id}`);
    }
}

// Exportamos uma única instância para ser usada em todo o site
const api = new StarWarsAPI();
