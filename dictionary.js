/// <reference path="./types.d.ts" />
// @ts-check

window.RadiologieFeatures = window.RadiologieFeatures || {};

/** @param {RadiologieApp} app */
function renderDictionary(app) {
    const query = /** @type {HTMLInputElement} */ (app.getElement('search')).value.toLowerCase();
    const category = /** @type {HTMLSelectElement} */ (app.getElement('category')).value;
    const matchingTerms = app.terms.map((term, index) => ({ term, index })).filter(({ term }) =>
        (category === 'Tous' || term.category === category) &&
        `${term.french} ${term.vietnamese} ${term.example}`.toLowerCase().includes(query)
    );

    app.getElement('dictionaryList').innerHTML = matchingTerms.map(({ term, index }) =>
        `<article class="entry"><div class="row"><span class="tag">${term.category}</span><button class="fav" data-action="toggle-fav" data-index="${index}">${app.state.favorites.includes(index) ? '★' : '☆'}</button></div><div class="term">${term.french}</div><p>${term.vietnamese}</p><p class="muted"><i>${term.example}</i></p><button class="btn teal" data-action="speak-term" data-index="${index}">🔊 Écouter</button></article>`
    ).join('') || '<p class="muted">Aucun terme trouvé.</p>';
}

window.RadiologieFeatures.dictionary = {
    init(app) {
        const categorySelect = /** @type {HTMLSelectElement} */ (app.getElement('category'));
        categorySelect.replaceChildren(new Option('Toutes les spécialités', 'Tous'));
        app.termCategories.forEach(category => categorySelect.add(new Option(category, category)));

        app.getElement('search').addEventListener('input', () => renderDictionary(app));
        categorySelect.addEventListener('change', () => renderDictionary(app));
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