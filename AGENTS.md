# Data Update Rules

## Runtime Data Source

- Keep vocabulary and report content in `data.js`; it is loaded as a classic script so `index.html` continues to work when opened directly.
- Keep `window.RadiologieData` compatible with the definitions in `types.d.ts` and its consumers in `script.js` and the feature scripts.
- Do not add a framework, module loader, build step, or network data fetch for content-only changes.

## Vocabulary

- Add each entry to `vocabularyTerms` as an object with all four string fields: `category`, `french`, `vietnamese`, and `example`.
- `TermCategory` is intentionally a string. Use the existing category spelling and accents consistently; the category filter is derived from these values.
- Append new terms rather than reordering existing ones. Favorites and mastered terms are persisted as numeric indexes; reordering or deleting entries can silently point saved data at a different term.
- If a term must be removed or reordered, include a migration for the saved `rf_favs` and `rf_known` indexes, or explicitly document that users must clear those saved values.
- Avoid duplicate French terms within the same category. Keep translations and examples concise, accurate, and pedagogical.

## Report Templates

- Add each template to `reportTemplates` as an object with `region`, `context`, and `content` string fields. Do not replace this array with dynamically composed object keys.
- `ReportRegion` and `ReportContext` are intentionally strings. Their values must exactly match the corresponding `<option>` values in `index.html`; add or update those options when introducing a new region or context.
- Use `content` for the complete report text, preserving line breaks with a template literal.
- Keep report examples educational and aligned with the disclaimer in the interface. Do not present an example as a substitute for clinical judgment.

## Safe Editing

- `data.js` is executable JavaScript, not a passive data file. Keep entries as plain text; do not add HTML, scripts, template interpolation, or untrusted copied markup.
- Preserve the `@type` annotations and `// @ts-check` in `data.js`. Fix type or syntax errors rather than suppressing them with broad casts or disabling checks.
- Keep content-only changes in `data.js`. If the data shape changes, update `types.d.ts` and all affected consumers in the same change.
- Never put spreadsheet credentials, API keys, service-account files, or other secrets in this repository or in `data.js`.

## Validation And Review

- When appending an object to an array in `data.js` (especially `vocabularyTerms`), ensure the preceding object ends with a comma before inserting the new `{ ... }` object. Keep a trailing comma after the new object when consistent with the surrounding style. Review the boundary between the previous, new, and following entries to prevent `Unexpected token '{'` syntax errors.
- After every edit, run `node --check data.js` (or an equivalent JavaScript parse check) before running `node --test tests/data.test.cjs`; do not open a PR until both checks pass. GitHub Actions runs the test suite on pull requests and before publishing.
- Check the VS Code Problems view for strict JavaScript errors after editing `data.js` or `types.d.ts`.
- Open `index.html` directly in a browser and verify the word count, category filter, search, report region/context selections, and relevant favorites/review behavior.
- Review changes through a pull request before they reach the published site. Do not deploy unreviewed spreadsheet imports.
- If a Google Sheets import is introduced, use GitHub Actions with Google Workload Identity Federation, grant read-only access to the source sheet, validate imported records against these types, and open a pull request for review. Do not commit generated credentials or write directly to the production branch.
