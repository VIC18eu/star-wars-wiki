/**
 * favorites.js - Um gestor simples de favoritos usando localStorage.
 */
const favorites = {
    STORAGE_KEY: 'sw_favorites',

    // Retorna a lista de favoritos (se não existir, retorna lista vazia)
    getFavorites() {
        const data = localStorage.getItem(this.STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    },

    // Verifica se um item já está nos favoritos
    isFavorite(url) {
        const list = this.getFavorites();
        return list.some(item => item.data.url === url);
    },

    // Adiciona ou remove um item
    toggleFavorite(item, category) {
        let list = this.getFavorites();
        const index = list.findIndex(f => f.data.url === item.url);

        if (index === -1) {
            // Se não existe, adiciona
            list.push({ category: category, data: item });
        } else {
            // Se já existe, remove
            list.splice(index, 1);
        }

        // Guarda a lista atualizada no browser
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(list));
        return index === -1; // Retorna true se adicionou, false se removeu
    }
};
