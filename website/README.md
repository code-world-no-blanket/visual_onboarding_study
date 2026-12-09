# Visual Onboarding Website

This directory contains the public-facing recruitment website and the participant guide for Workshop 1 of the Visual Onboarding research study.

## Files

- `index.html` — Study homepage with survey and workshop information.
- `styles.css` — Shared visual system and responsive styles for the homepage.
- `workshop_1.html` — Participant-facing instructions for the first workshop.
- `workshop_1.css` — Page-specific styles for the Workshop 1 guide.
- `assets/` — Virginia Tech, Code World, and George Mason University logos.

Keep these files and the `assets` directory together so that links, styles, and images continue to work.

## Preview the Website

You can open `index.html` directly in a browser. For a more reliable local preview, start a small web server from this directory:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000/`.

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy-pages.yml` deploys this static site to GitHub Pages whenever a commit is pushed to `main`. It can also be started manually from the repository's **Actions** tab.

### One-time setup

1. Create a GitHub repository and push this directory to its `main` branch.
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Open the **Actions** tab and select **Deploy static site to GitHub Pages**, or push another commit to `main`.

The completed workflow run displays the published site URL. A project repository normally uses a URL in this form:

```text
https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/
```

The workflow uses GitHub's Pages deployment environment and built-in token. No API key or repository secret is required.

## Link the Workshop 1 Guide

Add a link anywhere in `index.html` using the relative page address:

```html
<a href="workshop_1.html">Workshop 1 guide</a>
```

The Workshop 1 page includes its own link back to `index.html`.

## Update Workshop Content

The project cards in `workshop_1.html` currently state that each sample issue will be provided during the workshop. When issue details are finalized, update the corresponding project card with the approved issue title and link.

The available projects are grouped by language:

- Java: Checkstyle and libGDX
- Python: PsychoPy and Requests
- TypeScript or JavaScript: D3.js and Apache ECharts

## Publishing Checklist

Before publishing or sharing an updated version:

1. Confirm the survey and workshop registration links in `index.html`.
2. Confirm the project and issue links in `workshop_1.html`.
3. Check the homepage and workshop guide at desktop and mobile widths.
4. Verify that all repository links open in a new tab.
5. In GitHub, confirm that **Settings → Pages → Source** is set to **GitHub Actions**.
6. Keep proprietary code, employer names, and confidential project information out of the workshop materials.

## Visual Style

The site uses the Virginia Tech maroon and burnt-orange palette, Georgia for display headings, and Arial for body text. Shared styling belongs in `styles.css`; Workshop 1–specific styling belongs in `workshop_1.css`.
