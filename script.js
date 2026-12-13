/// <reference path="./types.d.ts" />
// @ts-check

/** @param {string} id @returns {HTMLElement} */
function getElement(id) {
    const element = document.getElementById(id);
    if (!element) throw new Error(`Missing page element: ${id}`);
    return element;
}

/** @param {string} key @param {number} termCount @returns {number[]} */
function loadSavedIndexes(key, termCount) {
    try {
        const saved = /** @type {unknown} */ (JSON.parse(localStorage.getItem(key) || '[]'));
        if (!Array.isArray(saved)) return [];
        return saved.filter(index => Number.isInteger(index) && index >= 0 && index < termCount);
    } catch {
        return [];
    }
}

/** @param {RadiologieApp} app */
function updateStats(app) {
    getElement('wordCount').textContent = String(app.terms.length);
    getElement('favCount').textContent = String(app.state.favorites.length);
    getElement('masterCount').textContent = String(app.state.known.length);
    getElement('progressText').textContent = `${app.state.known.length} / ${app.terms.length} expressions maîtrisées`;
    getElement('progressBar').style.width = `${app.state.known.length / app.terms.length * 100}%`;
}

/** @param {string} text */
function speak(text) {
    if (!('speechSynthesis' in window)) {
        alert('La synthèse vocale n’est pas disponible sur ce navigateur.');
        return;
    }
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'fr-FR';
    utterance.rate = .88;
    speechSynthesis.speak(utterance);
}

/** @param {RadiologieApp} app */
function wirePageActions(app) {
    document.addEventListener('click', event => {
        if (!(event.target instanceof Element)) return;

        const pageButton = event.target.closest('button[data-page]');
        if (pageButton instanceof HTMLButtonElement) {
            const page = pageButton.dataset.page || '';
            document.querySelectorAll('.page').forEach(section =>
                section.classList.toggle('active', section.id === page)
            );
            document.querySelectorAll('nav button').forEach(button =>
                button.classList.toggle('active', button.dataset.page === page)
            );
            Object.values(window.RadiologieFeatures).forEach(feature => feature.onPage?.(page, app));
            window.scrollTo(0, 0);
            return;
        }

        const actionButton = event.target.closest('button[data-action]');
        if (!(actionButton instanceof HTMLButtonElement)) return;
        const action = actionButton.dataset.action;
        if (!action) return;

        for (const feature of Object.values(window.RadiologieFeatures)) {
            if (feature.handleAction?.(action, actionButton, app)) return;
        }
    });
}

function initialize() {
    const { terms, reports, termCategories } = window.RadiologieData;

    // One-time migration after removing vocabulary indexes 17, 18 and 32.
    if (localStorage.getItem('rf_indexes_v2_migrated') !== '1') {
        for (const key of ['rf_favs', 'rf_known']) {
            try {
                const saved = /** @type {unknown} */ (JSON.parse(localStorage.getItem(key) || '[]'));
                if (Array.isArray(saved)) {
                    const migrated = saved
                        .filter(index => Number.isInteger(index) && index >= 0 && ![17, 18, 32].includes(index))
                        .map(index => index < 17 ? index : index < 32 ? index - 2 : index - 3);
                    localStorage.setItem(key, JSON.stringify(migrated));
                }
            } catch {
                localStorage.setItem(key, '[]');
            }
        }
        localStorage.setItem('rf_indexes_v2_migrated', '1');
    }

    // One-time migration after removing the 14 original Rachis vocabulary entries (current indexes 5–18).
    if (localStorage.getItem('rf_rachis_v3_migrated') !== '1') {
        for (const key of ['rf_favs', 'rf_known']) {
            try {
                const saved = /** @type {unknown} */ (JSON.parse(localStorage.getItem(key) || '[]'));
                if (Array.isArray(saved)) {
                    const migrated = saved
                        .filter(index => Number.isInteger(index) && index >= 0 && !(index >= 5 && index <= 18))
                        .map(index => index < 5 ? index : index - 14);
                    localStorage.setItem(key, JSON.stringify(migrated));
                }
            } catch {
                localStorage.setItem(key, '[]');
            }
        }
        localStorage.setItem('rf_rachis_v3_migrated', '1');
    }

    /** @type {RadiologieApp} */
    const app = {
        terms,
        termCategories,
        reports,
        state: {
            favorites: loadSavedIndexes('rf_favs', terms.length),
            known: loadSavedIndexes('rf_known', terms.length),
            card: 0
        },
        getElement,
        save() {
            localStorage.setItem('rf_favs', JSON.stringify(app.state.favorites));
            localStorage.setItem('rf_known', JSON.stringify(app.state.known));
            app.updateStats();
        },
        updateStats() {
            updateStats(app);
        },
        speak
    };

    Object.values(window.RadiologieFeatures).forEach(feature => feature.init(app));
    app.updateStats();
    wirePageActions(app);
}

initialize();