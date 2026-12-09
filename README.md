# Syeda Fiza Rubab — Research Portfolio

A one-page academic portfolio for efficient, robust, and explainable computer vision.
Plain HTML, CSS, JavaScript, and JSON; no package installation or build step is required.

## Live website

**[View the research portfolio](https://fizasyed-code.github.io/)**

The GitHub Pages website was published and verified on **4 December 2026**.
Its source repository is [fizasyed-code/fizasyed-code.github.io](https://github.com/fizasyed-code/fizasyed-code.github.io).
GitHub Pages publishes from the `main` branch and repository root (`/`).

Maintain this existing repository; it already contains the website files and its publishing configuration.
The public [Sites mirror](https://syeda-fiza-rubab-research.castchoi.chatgpt.site/) is retained separately.
Updates to GitHub Pages do not automatically update that mirror.

## Update content

### Add or replace your portrait

Open the [owner photo shortcut](https://fizasyed-code.github.io/?edit=1) and select **Upload portrait on GitHub**. Sign in to your `fizasyed-code` account, upload a JPG named exactly `profile-photo.jpg` into `assets/`, and commit it to `main`. Both public portfolio copies will show the image after GitHub Pages publishes, because they use the same portrait URL. Until then, the research graphic remains visible. A photo at least 400 pixels wide is recommended. The site scales the image to fit without cropping it. The shortcut uses GitHub authentication; the public portfolio itself does not accept anonymous uploads.

### Edit directly on GitHub

1. Open [content.json](https://github.com/fizasyed-code/fizasyed-code.github.io/blob/main/content.json) while signed in to `fizasyed-code`.
2. Select the pencil icon to edit the file.
3. Update the relevant record and the top-level `updated` date. Preserve JSON commas, quotation marks, brackets, and field names.
4. Select **Commit changes**, describe the update, and commit it to `main`.
5. Wait for the Pages build to succeed, then reload the live portfolio and check the changed section.

Edit `content.json` to add news, publications, research cards, projects, experience, or awards.

- Add a paper: add an item to `publications` with the exact author order and venue/track. Use `Accepted` while accepted but unpublished; add a paper URL only when public.
- Add an achievement: insert a new item at the start of `news`. The first item appears only in the hero card; earlier items appear under Recent news. Give it `date`, `title`, and `text`; optionally add `url` and `linkLabel` for a paper, poster, or project link. Update the top-level `updated` date.
- Add or replace a poster: place its PDF and preview image in `assets/`, then set `poster` and `posterImage` on that publication. The featured poster card and publication link update from those fields.
- Add an award: add an item to `awards` and, if useful, `news`.
- Add a project: add an item to `projects` with a real public URL and a concise description of your contribution or team context.
- Replace the CV: overwrite `assets/Syeda_Fiza_Rubab_CV.pdf` with the latest version.
- Change contact details: edit the corresponding fields in `content.json`. The GitHub link is in `index.html`.

### Keep translations current

The header switcher offers English, Korean, and Simplified Chinese. It remembers the visitor's choice in the browser. English text in `content.json` is the source; matching entries in `i18n/ko.json` and `i18n/zh.json` provide translations. When adding or changing a description, news item, award, or project, add the exact new English text as a key in both translation files. Missing translations display in English. Keep official paper titles, author names, and publication venues in their original form. The linked CV, research statement, and poster PDFs remain in English. If you update the GitHub Pages source, update the Sites mirror separately.

Commit and push changes to the publishing branch. GitHub Pages then redeploys them.
The repository stores the history of changes; it does not automatically discover new research achievements.
If you also use the local source package, pull or copy your latest GitHub edits into that source before regenerating or uploading it, so older local content does not overwrite newer changes.

## Local preview

From this folder, run `python -m http.server 8000` and open `http://localhost:8000/`.
The page fetches `content.json`, so use an HTTP server instead of opening the HTML as a local file.

## Structure

- `index.html`: one-page layout and navigation
- `styles.css`: responsive academic design
- `app.js`: content rendering, publication filters, and mobile navigation
- `content.json`: editable research information
- `i18n/ko.json` and `i18n/zh.json`: Korean and Simplified Chinese translations
- `assets/`: CV, figures, and favicon

The paper figures are attributed through their adjacent publication links. Their rights remain with their respective rights holders. No blanket software or figure license is asserted by this package.

## GitHub documentation

- [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)
- [Publishing from a branch](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
