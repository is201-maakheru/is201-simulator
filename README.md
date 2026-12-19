# Who Grades the Grade?

IS 201 Final Group Project (Ma'a Kheru), Scenario 04: Generative AI in Universities.

Plain HTML, CSS and JavaScript; no build step.

**The website runs on HTML, CSS and JavaScript only, with no setup.** The Python files (`model.py`, `site_data.py`, `export.py`, `test.py`, `globalsens.py`, `domcheck.py`) are offline tools for building and testing the model; the website does not use them. `data.js`, the only file they produce for the site, is already included.

To publish: put these files at the root of a public GitHub repository and turn on GitHub Pages (Settings → Pages → Deploy from branch → main / root).

- All files sit at the top level of the repository: four pages, `site.css`, four scripts, the tab icons (`favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`) and the Python model.
- `data.js` is generated from `model.py` by `site_data.py`; edit weights in `model.py`, then regenerate.
- `model.js` is the scoring engine; it was checked against the Python model on all 3,888 settings with zero mismatches.
- All scores are hypothetical calibration values.

## Re-running the model and tests (Python 3, no extra packages)

From the repository folder:

1. `python3 site_data.py` regenerates `data.js` from the weights and rule text.
2. `python3 export.py` writes the rules and interactions CSVs (from the same rule text the site shows) and the full test log of 2,028 policies.
3. `python3 test.py` checks range, cost and dominance for every distinct policy.
4. `python3 globalsens.py` reruns the sensitivity tests (random seed 1); compare with `sensitivity_log.txt`.
