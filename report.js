/// <reference path="./types.d.ts" />
// @ts-check

window.RadiologieFeatures = window.RadiologieFeatures || {};

/** @param {RadiologieApp} app */
function updateReport(app) {
    const region = /** @type {ReportRegion} */ (/** @type {HTMLSelectElement} */ (app.getElement('region')).value);
    const context = /** @type {ReportContext} */ (/** @type {HTMLSelectElement} */ (app.getElement('context')).value);
    const modality = /** @type {HTMLSelectElement} */ (app.getElement('modality')).value;

    app.getElement('reportTitle').textContent = `${modality} · ${region}`;
    app.getElement('reportText').textContent = app.reports.find(report =>
        report.region === region && report.context === context
    )?.content ||
        'Modèle en préparation. Utilisez une structure : Indication – Technique – Résultats – Conclusion.';
}

window.RadiologieFeatures.report = {
    init(app) {
        ['modality', 'region', 'context'].forEach(id =>
            app.getElement(id).addEventListener('change', () => updateReport(app))
        );
        updateReport(app);
    },
    handleAction(action, _button, app) {
        if (action !== 'copy-report') return false;
        navigator.clipboard?.writeText(app.getElement('reportText').textContent || '')
            .then(() => alert('Modèle copié.'));
        return true;
    }
};