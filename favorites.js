/// <reference path="./types.d.ts" />
// @ts-check

window.RadiologieFeatures = window.RadiologieFeatures || {};

/** @param {RadiologieApp} app */
function renderFavorites(app) {
    const validFavorites = app.state.favorites.filter(index => app.terms[index]);
    app.getElement('favoriteList').innerHTML = validFavorites.length
        ? validFavorites.map(index => {
            const term = app.terms[index];
            return `<article class="entry"><div class="row"><span class="tag">${term.category}</span><button class="fav" data-action="toggle-fav" data-index="${index}">★</button></div><div class="term">${term.french}</div><p>${term.vietnamese}</p><p class="muted"><i>${term.example}</i></p><button class="btn teal" data-action="speak-term" data-index="${index}">🔊 Écouter</button></article>`;
        }).join('')
        : '<div class="card">Aucun favori pour le moment. Ajoutez des termes avec ☆ dans le dictionnaire.</div>';
}

/** @param {number} index @param {RadiologieApp} app */
function toggleFavorite(index, app) {
    if (!app.terms[index]) return;
    app.state.favorites = app.state.favorites.includes(index)
        ? app.state.favorites.filter(favorite => favorite !== index)
        : [...app.state.favorites, index];
    app.save();
    renderFavorites(app);
    window.RadiologieFeatures.dictionary.render?.(app);
}

window.RadiologieFeatures.favorites = {
    init(app) {
        renderFavorites(app);
    },
    render: renderFavorites,
    onPage(page, app) {
        if (page === 'favorites') renderFavorites(app);
    },
    handleAction(action, button, app) {
        if (action !== 'toggle-fav') return false;
        toggleFavorite(Number(button.dataset.index), app);
        return true;
    }
};