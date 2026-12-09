/// <reference path="./types.d.ts" />
// @ts-check

window.RadiologieFeatures = window.RadiologieFeatures || {};

/** @param {RadiologieApp} app @returns {number[]} */
function reviewTermIndexes(app) {
    const indexes = app.state.favorites.length
        ? app.state.favorites
        : app.terms.map((_, index) => index);
    return indexes.filter(index => app.terms[index]);
}

/** @param {RadiologieApp} app */
function renderReviewCard(app) {
    const indexes = reviewTermIndexes(app);
    if (!indexes.length) return;

    app.state.card = (app.state.card + indexes.length) % indexes.length;
    const term = app.terms[indexes[app.state.card]];
    app.getElement('reviewNumber').textContent = `Carte ${app.state.card + 1} / ${indexes.length}`;
    app.getElement('reviewTerm').textContent = term.french;
    app.getElement('reviewVietnamese').textContent = term.vietnamese;
    app.getElement('reviewExample').textContent = term.example;
    app.getElement('reviewAnswer').hidden = true;
}

/** @param {RadiologieApp} app */
function nextReviewCard(app) {
    app.state.card++;
    renderReviewCard(app);
}

/** @param {RadiologieApp} app */
function markReviewTermKnown(app) {
    const indexes = reviewTermIndexes(app);
    if (!indexes.length) return;

    const index = indexes[app.state.card % indexes.length];
    if (!app.state.known.includes(index)) app.state.known.push(index);
    app.save();
    nextReviewCard(app);
}

window.RadiologieFeatures.review = {
    init(app) {
        renderReviewCard(app);
    },
    render: renderReviewCard,
    onPage(page, app) {
        if (page === 'review') renderReviewCard(app);
    },
    handleAction(action, _button, app) {
        switch (action) {
            case 'speak-current': {
                const indexes = reviewTermIndexes(app);
                const term = indexes.length ? app.terms[indexes[app.state.card % indexes.length]] : undefined;
                if (term) app.speak(term.french);
                return true;
            }
            case 'reveal':
                app.getElement('reviewAnswer').hidden = false;
                return true;
            case 'mark-known':
                markReviewTermKnown(app);
                return true;
            case 'next-card':
                nextReviewCard(app);
                return true;
            default:
                return false;
        }
    }
};