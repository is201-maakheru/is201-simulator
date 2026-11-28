# IS 201 Ethics Simulator (prototype)

Technology and Society Ethics Simulator for IS 201, Scenario 04: Generative AI in Universities.
Plain HTML, CSS, and JavaScript. No build step, no frameworks, so it runs on GitHub Pages as-is.

> **Status:** working prototype with placeholder content. The example topic ("The AI Registrar") comes from Pao's topic-form draft and will be replaced with the group's final topic.

## The 4 pages

| File | Page | What goes there |
|---|---|---|
| `index.html` | 1. Home | Group name and members, scenario overview (context, why it matters, stakeholders, trade-off), embedded YouTube video |
| `simulator.html` | 2. Simulator | Decisions, consequence dashboard, live explanations (built automatically from `js/model.js`) |
| `model.html` | 3. How the Model Works | Scoring method, indicators, every rule and interaction with evidence, weights, concepts, assumptions, plus model-wide limitations |
| `references.html` | 4. References, AI Use, and Contributions | APA references, AI-use declaration, who-did-what table |

## Where to edit

| You want to change... | Edit this |
|---|---|
| Group name, simulator title, YouTube video, guide notes on/off | `js/config.js` |
| Variables, options, scores, explanations, rules, interactions, example setups | `js/model.js` (one file feeds both Page 2 and Page 3) |
| Home page text, references, AI use, contributions | the `.html` file for that page |
| Colours and fonts | top of `css/style.css` (`:root`) |

You never need to touch `js/common.js`, `js/simulator.js`, or `js/model-page.js`.

**Conventions in the prototype**

- Yellow boxes = guide notes for the team (questions to answer). Hidden when `showGuides: false`.
- `[Text in square brackets]` = placeholder, shown highlighted. Replace all of them.
- Dashed boxes = example content from Pao's draft. Rewrite for the final topic.

**After editing `js/model.js`**, open the Simulator, right-click > Inspect > Console. It prints `Model check: OK` or a list of problems (fewer than 5 variables, a typo in an indicator id, two interactions using the same pair, and so on).

## Preview on your own computer

Opening `index.html` by double-clicking works for the Home and References pages, but some browsers block the scripts on the Simulator. Use a tiny local server instead:

```bash
cd ethics-simulator
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Put it on GitHub Pages

1. One member creates a **public** repository on GitHub (for example `is201-ethics-simulator`). Add the other members as collaborators (Settings > Collaborators).
2. Upload everything **inside** this folder (not the folder itself) so `index.html` sits at the top level of the repo. Either drag the files into "Add file > Upload files", or:
   ```bash
   cd ethics-simulator
   git init
   git add .
   git commit -m "Prototype"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
3. On GitHub: **Settings > Pages > Build and deployment > Source: Deploy from a branch > Branch: `main`, folder `/ (root)` > Save**.
4. Wait 1 to 2 minutes. The site appears at `https://<username>.github.io/<repo>/`.
5. Open that link in a private or incognito window to check it works for someone who isn't logged in.

The empty `.nojekyll` file tells GitHub Pages to serve the files exactly as they are.

## Before submitting (course checklist)

- [ ] Final topic replaces every example; no `[placeholder]` text left (search the files for `[`)
- [ ] `showGuides: false` in `js/config.js` (optionally delete the `<aside class="guide">` blocks)
- [ ] Page 1: group name, full names of all members, scenario overview, video plays (Public or Unlisted)
- [ ] Page 2: 5+ variables (2+ real options each), 5+ distinct indicators covering equity, governance, sustainability; updates automatically; explanations show who gains, who loses, what is traded off
- [ ] Page 3: every rule and all 4+ interactions have what it does, evidence, how the weight was set, course concepts, assumption; model-wide assumptions and limitations; hypothetical values labelled
- [ ] Page 4: references (APA), AI-use declaration from every member, who-did-what table
- [ ] Console shows `Model check: OK`
- [ ] Live GitHub Pages link opens and runs in an incognito window, on a phone too
- [ ] Link submitted on the course site by December 20, 2026, 11:59:59 PM (GMT+8)
