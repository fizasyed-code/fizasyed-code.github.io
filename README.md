# Syeda Fiza Rubab — Research Portfolio

A one-page academic portfolio for efficient, robust, and explainable computer vision.
Plain HTML, CSS, JavaScript, and JSON; no package installation or build step is required.

## Publish with GitHub Pages

1. Use the account `fizasyed-code` and repository `fizasyed-code.github.io`.
2. If that repository already exists, inspect and preserve its existing contents before applying these files.
3. Put `index.html`, `styles.css`, `app.js`, `content.json`, `.nojekyll`, and `assets/` at the repository root.
4. Under **Settings → Pages**, select **Deploy from a branch**, branch **main**, folder **/(root)**, then Save.
5. Wait for the Pages deployment to succeed. The intended URL is `https://fizasyed-code.github.io/`.
6. Check the live page before adding that URL to applications or the GitHub profile.

This local package is prepared for publication; it does not mean the repository or Pages deployment already exists.

## Update content

Edit `content.json` to add news, publications, research cards, projects, experience, or awards.
Keep the JSON valid, including commas and quotation marks. Update the `updated` date.

- Add a paper: add an item to `publications` with the exact author order and venue/track. Use `Accepted` while accepted but unpublished; add a paper URL only when public.
- Add an award: add an item to `awards` and, if useful, `news`.
- Add a project: add an item to `projects` with a real public URL and a concise description of your contribution or team context.
- Replace the CV: overwrite `assets/Syeda_Fiza_Rubab_CV.pdf` with the latest version.
- Change contact details: edit the corresponding fields in `content.json`. The GitHub link is in `index.html`.

Commit and push changes to the publishing branch. GitHub Pages then redeploys them.
The repository stores the history of changes; it does not automatically discover new research achievements.

## Local preview

From this folder, run `python -m http.server 8000` and open `http://localhost:8000/`.
The page fetches `content.json`, so use an HTTP server instead of opening the HTML as a local file.

## Structure

- `index.html`: one-page layout and navigation
- `styles.css`: responsive academic design
- `app.js`: content rendering, publication filters, and mobile navigation
- `content.json`: editable research information
- `assets/`: CV, figures, and favicon

The paper figures are attributed through their adjacent publication links. Their rights remain with their respective rights holders. No blanket software or figure license is asserted by this package.

## GitHub documentation

- [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)
- [Publishing from a branch](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
