const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

function getData() {
    const context = { window: {} };
    const source = fs.readFileSync(path.join(root, 'data.js'), 'utf8');
    vm.runInNewContext(source, context, { filename: 'data.js' });
    return context.window.RadiologieData;
}

function createDictionaryHarness(query = '', terms = getData().terms) {
    const context = { window: {} };
    const source = fs.readFileSync(path.join(root, 'dictionary.js'), 'utf8');
    vm.runInNewContext(source, context, { filename: 'dictionary.js' });

    const elements = {
        search: { value: query },
        vocabularyGroup: { value: 'Spécialisé' },
        category: { value: 'Tous' },
        dictionaryPageSize: { value: '10' },
        dictionaryList: { innerHTML: '' },
        dictionaryPaginationTop: { innerHTML: '' },
        dictionaryPaginationBottom: { innerHTML: '' }
    };
    const app = {
        terms,
        state: { favorites: [] },
        getElement(id) {
            return elements[id];
        }
    };

    const dictionary = context.window.RadiologieFeatures.dictionary;
    dictionary.render(app);
    return { app, dictionary, elements };
}

function searchDictionary(query) {
    return createDictionaryHarness(query).elements.dictionaryList.innerHTML;
}

function getSelectValues(id) {
    const selectPattern = new RegExp(
        `<select\\b[^>]*\\bid=["']${id}["'][^>]*>([\\s\\S]*?)<\\/select>`,
        'i'
    );
    const select = html.match(selectPattern);
    assert.ok(select, `index.html must contain a select with id="${id}"`);

    return [...select[1].matchAll(/<option\b([^>]*)>([\s\S]*?)<\/option>/gi)].map(([, attributes, text]) => {
        const explicitValue = attributes.match(/\bvalue\s*=\s*(["'])(.*?)\1/i);
        return (explicitValue ? explicitValue[2] : text.replace(/<[^>]*>/g, '').trim());
    });
}

test('all site JavaScript files parse', () => {
    const files = fs.readdirSync(root).filter(file => file.endsWith('.js'));
    assert.ok(files.length > 0, 'expected JavaScript files at repository root');

    for (const file of files) {
        const source = fs.readFileSync(path.join(root, file), 'utf8');
        assert.doesNotThrow(() => new vm.Script(source, { filename: file }), `${file} must parse`);
    }
});

test('dictionary search ignores case and diacritics in French and Vietnamese queries', () => {
    const term = getData().terms.find(entry => entry.french === 'Épanchement pleural cloisonné');
    assert.ok(term, 'expected test vocabulary term');

    assert.ok(searchDictionary(term.french.toUpperCase()).includes(term.french));
    assert.ok(searchDictionary('EPANCHEMENT PLEURAL').includes(term.french));
    assert.ok(searchDictionary(term.vietnamese.toUpperCase()).includes(term.french));
});

test('dictionary pagination shows at most ten entries and resets for new searches', () => {
    assert.deepEqual(getSelectValues('dictionaryPageSize'), ['5', '10', '20']);

    const terms = Array.from({ length: 23 }, (_, index) => ({
        category: 'Test',
        french: `Expression ${index + 1}`,
        group: 'Spécialisé',
        vietnamese: `Traduction ${index + 1}`,
        example: `Exemple ${index + 1}`
    }));
    const harness = createDictionaryHarness('', terms);
    const visibleEntries = () =>
        (harness.elements.dictionaryList.innerHTML.match(/<article class="entry">/g) || []).length;

    assert.equal(visibleEntries(), 10);
    assert.match(harness.elements.dictionaryPaginationTop.innerHTML, /Affichage de 1 à 10 sur 23/);
    assert.equal(harness.elements.dictionaryPaginationTop.innerHTML, harness.elements.dictionaryPaginationBottom.innerHTML);
    assert.match(harness.elements.dictionaryPaginationTop.innerHTML, /data-action="dictionary-previous" disabled/);
    assert.doesNotMatch(harness.elements.dictionaryPaginationTop.innerHTML, /data-action="dictionary-next" disabled/);

    harness.dictionary.handleAction('dictionary-next', {}, harness.app);
    assert.equal(visibleEntries(), 10);
    assert.match(harness.elements.dictionaryPaginationTop.innerHTML, /Affichage de 11 à 20 sur 23/);
    assert.equal(harness.elements.dictionaryPaginationTop.innerHTML, harness.elements.dictionaryPaginationBottom.innerHTML);
    assert.doesNotMatch(harness.elements.dictionaryPaginationTop.innerHTML, /disabled/);

    harness.dictionary.handleAction('dictionary-next', {}, harness.app);
    assert.equal(visibleEntries(), 3);
    assert.match(harness.elements.dictionaryPaginationTop.innerHTML, /data-action="dictionary-next" disabled/);

    harness.dictionary.handleAction('dictionary-previous', {}, harness.app);
    assert.match(harness.elements.dictionaryPaginationTop.innerHTML, /Affichage de 11 à 20 sur 23/);

    harness.elements.dictionaryPageSize.value = '5';
    harness.dictionary.render(harness.app);
    assert.equal(visibleEntries(), 5);
    assert.match(harness.elements.dictionaryPaginationTop.innerHTML, /Affichage de 1 à 5 sur 23/);
    assert.equal(harness.elements.dictionaryPaginationTop.innerHTML, harness.elements.dictionaryPaginationBottom.innerHTML);

    harness.dictionary.handleAction('dictionary-next', {}, harness.app);
    assert.equal(visibleEntries(), 5);
    assert.match(harness.elements.dictionaryPaginationTop.innerHTML, /Affichage de 6 à 10 sur 23/);

    harness.elements.dictionaryPageSize.value = '20';
    harness.dictionary.render(harness.app);
    assert.equal(visibleEntries(), 20);
    assert.match(harness.elements.dictionaryPaginationTop.innerHTML, /Affichage de 1 à 20 sur 23/);

    harness.elements.search.value = 'Expression 2';
    harness.dictionary.render(harness.app);
    assert.equal(visibleEntries(), 5);
    assert.match(harness.elements.dictionaryPaginationTop.innerHTML, /Affichage de 1 à 5 sur 5/);
});

test('vocabulary entries have complete fields and selectable groups', () => {
    const data = getData();
    assert.ok(data && Array.isArray(data.terms) && data.terms.length > 0, 'terms must be a non-empty array');

    const groups = getSelectValues('vocabularyGroup');
    for (const [index, term] of data.terms.entries()) {
        for (const field of ['category', 'french', 'vietnamese', 'example', 'group']) {
            assert.equal(typeof term[field], 'string', `term ${index} must have a string ${field}`);
            assert.ok(term[field].trim(), `term ${index} must have a non-empty ${field}`);
        }
        assert.ok(groups.includes(term.group), `term ${index} has an unavailable group: ${term.group}`);
    }

    const expectedCategories = [...new Set(data.terms.map(term => term.category))];
    assert.equal(
        JSON.stringify(data.termCategories),
        JSON.stringify(expectedCategories),
        'termCategories must match the vocabulary categories'
    );
});

test('French terms are unique within each category', () => {
    const data = getData();
    const termsByCategory = new Set();

    for (const term of data.terms) {
        const key = `${term.category}\u0000${term.french.trim().toLocaleLowerCase('fr')}`;
        assert.ok(!termsByCategory.has(key), `duplicate French term in ${term.category}: ${term.french}`);
        termsByCategory.add(key);
    }
});

test('report templates have complete content and valid selections', () => {
    const data = getData();
    assert.ok(data && Array.isArray(data.reports) && data.reports.length > 0, 'reports must be a non-empty array');

    const regions = getSelectValues('region');
    const contexts = getSelectValues('context');
    const templateKeys = new Set();

    for (const [index, report] of data.reports.entries()) {
        for (const field of ['region', 'context', 'content']) {
            assert.equal(typeof report[field], 'string', `report ${index} must have a string ${field}`);
            assert.ok(report[field].trim(), `report ${index} must have non-empty ${field}`);
        }
        assert.ok(regions.includes(report.region), `report ${index} has an unavailable region: ${report.region}`);
        assert.ok(contexts.includes(report.context), `report ${index} has an unavailable context: ${report.context}`);

        const key = JSON.stringify([report.region, report.context]);
        assert.ok(!templateKeys.has(key), `duplicate report template for ${report.region} / ${report.context}`);
        templateKeys.add(key);
    }
});
