/// <reference path="./types.d.ts" />
// @ts-check

window.RadiologieFeatures = window.RadiologieFeatures || {};

/** @param {RadiologieApp} app */
function renderDictionary(app) {
    /** @param {string} text */
    const normalizeSearchText = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const query = normalizeSearchText(/** @type {HTMLInputElement} */ (app.getElement('search')).value);
    const group = /** @type {HTMLSelectElement} */ (app.getElement('vocabularyGroup')).value;
    const category = /** @type {HTMLSelectElement} */ (app.getElement('category')).value;
    const matchingTerms = app.terms.map((term, index) => ({ term, index })).filter(({ term }) =>
        term.group === group &&
        (category === 'Tous' || term.category === category) &&
        normalizeSearchText(`${term.french} ${term.vietnamese} ${term.example}`).includes(query)
    );

    app.getElement('dictionaryList').innerHTML = matchingTerms.map(({ term, index }) =>
        `<article class="entry"><div class="row"><span class="tag">${term.category}</span><button class="fav" data-action="toggle-fav" data-index="${index}">${app.state.favorites.includes(index) ? '★' : '☆'}</button></div><div class="term">${term.french}</div><p>${term.vietnamese}</p><p class="muted"><i>${term.example}</i></p><button class="btn teal" data-action="speak-term" data-index="${index}">🔊 Écouter</button></article>`
    ).join('') || '<p class="muted">Aucun terme trouvé.</p>';
}

window.RadiologieFeatures.dictionary = {
    init(app) {
        const groupSelect = /** @type {HTMLSelectElement} */ (app.getElement('vocabularyGroup'));
        const categorySelect = /** @type {HTMLSelectElement} */ (app.getElement('category'));
        const refreshCategories = () => {
            const group = groupSelect.value;
            const categories = [...new Set(app.terms.filter(term => term.group === group).map(term => term.category))];
            categorySelect.replaceChildren(new Option('Toutes les catégories', 'Tous'));
            categories.forEach(category => categorySelect.add(new Option(category, category)));
            renderDictionary(app);
        };

        groupSelect.addEventListener('change', refreshCategories);
        categorySelect.addEventListener('change', () => renderDictionary(app));
        app.getElement('search').addEventListener('input', () => renderDictionary(app));
        refreshCategories();
        renderDictionary(app);
    },
    render: renderDictionary,
    handleAction(action, button, app) {
        if (action !== 'speak-term') return false;
        const term = app.terms[Number(button.dataset.index)];
        if (term) app.speak(term.french);
        return true;
    }
};