/// <reference path="./types.d.ts" />
// @ts-check

window.RadiologieFeatures = window.RadiologieFeatures || {};

let dictionaryPage = 1;
let dictionaryFilters = '';

/** @param {RadiologieApp} app */
function renderDictionary(app) {
    /** @param {string} text */
    const normalizeSearchText = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const query = normalizeSearchText(/** @type {HTMLInputElement} */ (app.getElement('search')).value);
    const group = /** @type {HTMLSelectElement} */ (app.getElement('vocabularyGroup')).value;
    const category = /** @type {HTMLSelectElement} */ (app.getElement('category')).value;
    const pageSize = Number(/** @type {HTMLSelectElement} */ (app.getElement('dictionaryPageSize')).value);
    const matchingTerms = app.terms.map((term, index) => ({ term, index })).filter(({ term }) =>
        term.group === group &&
        (category === 'Tous' || term.category === category) &&
        normalizeSearchText(`${term.french} ${term.vietnamese} ${term.example}`).includes(query)
    );
    const filters = JSON.stringify([query, group, category, pageSize]);
    if (filters !== dictionaryFilters) {
        dictionaryFilters = filters;
        dictionaryPage = 1;
    }

    const pageCount = Math.ceil(matchingTerms.length / pageSize);
    dictionaryPage = Math.min(Math.max(dictionaryPage, 1), Math.max(pageCount, 1));
    const pageStart = (dictionaryPage - 1) * pageSize;
    const pageTerms = matchingTerms.slice(pageStart, pageStart + pageSize);

    app.getElement('dictionaryList').innerHTML = pageTerms.map(({ term, index }) =>
        `<article class="entry"><div class="row"><span class="tag">${term.category}</span><button class="fav" data-action="toggle-fav" data-index="${index}">${app.state.favorites.includes(index) ? '★' : '☆'}</button></div><div class="term">${term.french}</div><p>${term.vietnamese}</p><p class="muted"><i>${term.example}</i></p><button class="btn teal" data-action="speak-term" data-index="${index}">🔊 Écouter</button></article>`
    ).join('') || '<p class="muted">Aucun terme trouvé.</p>';

    if (matchingTerms.length === 0) {
        app.getElement('dictionaryPaginationTop').innerHTML = '';
        app.getElement('dictionaryPaginationBottom').innerHTML = '';
        return;
    }

    const pageEnd = Math.min(pageStart + pageSize, matchingTerms.length);
    const pageInfo = `<span class="pagination-info" aria-live="polite">Affichage de ${pageStart + 1} à ${pageEnd} sur ${matchingTerms.length}</span>`;
    const pagination = pageCount > 1
        ? `<button class="btn" type="button" data-action="dictionary-previous"${dictionaryPage === 1 ? ' disabled' : ''}>Précédent</button>${pageInfo}<button class="btn" type="button" data-action="dictionary-next"${dictionaryPage === pageCount ? ' disabled' : ''}>Suivant</button>`
        : pageInfo;
    app.getElement('dictionaryPaginationTop').innerHTML = pagination;
    app.getElement('dictionaryPaginationBottom').innerHTML = pagination;
}

window.RadiologieFeatures.dictionary = {
    init(app) {
        const groupSelect = /** @type {HTMLSelectElement} */ (app.getElement('vocabularyGroup'));
        const categorySelect = /** @type {HTMLSelectElement} */ (app.getElement('category'));
        const pageSizeSelect = /** @type {HTMLSelectElement} */ (app.getElement('dictionaryPageSize'));
        const refreshCategories = () => {
            const group = groupSelect.value;
            const categories = [...new Set(app.terms.filter(term => term.group === group).map(term => term.category))];
            categorySelect.replaceChildren(new Option('Toutes les catégories', 'Tous'));
            categories.forEach(category => categorySelect.add(new Option(category, category)));
            renderDictionary(app);
        };

        groupSelect.addEventListener('change', refreshCategories);
        categorySelect.addEventListener('change', () => renderDictionary(app));
        pageSizeSelect.addEventListener('change', () => renderDictionary(app));
        app.getElement('search').addEventListener('input', () => renderDictionary(app));
        refreshCategories();
        renderDictionary(app);
    },
    render: renderDictionary,
    handleAction(action, button, app) {
        if (action === 'dictionary-previous' || action === 'dictionary-next') {
            dictionaryPage += action === 'dictionary-next' ? 1 : -1;
            renderDictionary(app);
            return true;
        }
        if (action !== 'speak-term') return false;
        const term = app.terms[Number(button.dataset.index)];
        if (term) app.speak(term.french);
        return true;
    }
};