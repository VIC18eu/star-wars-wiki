class StarWarsAPI {
    constructor() {
        this.BASE_URL = 'https://swapi.py4e.com/api/';
    }

    async _fetchData(endpoint) {
        try {
            const response = await fetch(`${this.BASE_URL}${endpoint}`);
            if (!response.ok) {
                throw new Error(`Erro na API: ${response.status} - ${response.statusText}`);
            }
            return await response.json();
        } catch (error) {
            console.error('Erro ao buscar dados:', error);
            throw error;
        }
    }

    async _fetchAllData(endpoint) {
        let allResults = [];
        let nextUrl = `${this.BASE_URL}${endpoint}`;

        try {
            while (nextUrl) {
                const response = await fetch(nextUrl);
                if (!response.ok) {
                    throw new Error(`Erro na API: ${response.status} - ${response.statusText}`);
                }
                const data = await response.json();
                allResults = allResults.concat(data.results);
                nextUrl = data.next;
            }
            return { results: allResults };
        } catch (error) {
            console.error('Erro ao buscar todos os dados:', error);
            throw error;
        }
    }

    async getPeople() {
        return this._fetchAllData('people/');
    }

    async getFilms() {
        return this._fetchAllData('films/');
    }

    async getPlanets() {
        return this._fetchAllData('planets/');
    }

    async getStarships() {
        return this._fetchAllData('starships/');
    }

    async search(type, query) {
        // type: 'people', 'films', 'planets', 'starships'
        // A pesquisa também pode ter múltiplas páginas se for muito genérica
        return this._fetchAllData(`${type}/?search=${encodeURIComponent(query)}`);
    }

    async getUrl(url) {
        // Para buscar detalhes de URLs retornadas pela API (ex: homeworld)
        try {
            // Garante que a URL usa HTTPS se a página estiver em HTTPS
            let secureUrl = url;
            if (window.location.protocol === 'https:' && url.startsWith('http:')) {
                secureUrl = url.replace('http:', 'https:');
            }
             
            const response = await fetch(secureUrl);
            if (!response.ok) throw new Error('Network response was not ok');
            return await response.json();
        } catch (error) {
            console.error('Erro ao buscar URL específica:', error);
            return null;
        }
    }
}

const api = new StarWarsAPI();
