# chinyeep123.github.io

Personal portfolio of **Patrick Wan**, Senior Software Engineer.

Live site: **https://chinyeep123.github.io**

A single-page React site with About, Experience, Selected work, Skills and Contact sections, light/dark themes, and a Formspree contact form.

## Tech stack

- [React 19](https://react.dev)
- [Vite 8](https://vite.dev) for the dev server and production build
- Plain CSS with CSS variables (`src/styles.css`)
- [Formspree](https://formspree.io) for the contact form (plain `fetch`, no extra library)
- [`gh-pages`](https://github.com/tschaub/gh-pages) for deployment to GitHub Pages

## Requirements

- **Node.js 22** (Vite 8 needs Node 20.19+). The repo has an `.nvmrc`, so with nvm just run:

  ```bash
  nvm use        # switches to Node 22 for this project
  ```

- npm 10+ (comes with Node 22)

## Run locally

```bash
git clone https://github.com/chinyeep123/chinyeep123.github.io
cd chinyeep123.github.io
nvm use         # Node 22
npm ci          # install exact versions from package-lock.json
npm run dev     # dev server at http://localhost:3000 (npm start also works)
```

To check the production build locally:

```bash
npm run build     # outputs to build/
npm run preview   # serves build/ at http://localhost:4173
```

## Editing content

All content lives in `src/data/`, so you rarely need to touch the components.

| What | File |
| --- | --- |
| Name, title, tagline, résumé link, "At a glance" panel, social links, skills, services | `src/data/profile.js` |
| Work experience (title, company, period, bullet points, tags) | `src/data/experience.js` |
| Projects (name, description, tags, category, featured, image, URL) | `src/data/projects.js` |
| Page title, meta description, fonts | `index.html` (project root) |
| Favicon, manifest, robots.txt (copied as-is) | `public/` |
| Colours, fonts, layout | `src/styles.css` (theme colours are the variables at the top) |

Notes:

- In `experience.js`, empty `title`, `company`, `period` or `location` fields are hidden. `headline` is shown when `title` is empty.
- In `projects.js`, set `featured: true` to show a project in the large "Selected work" grid. If a project image fails to load, a styled placeholder is shown instead.
- The intro stats ("Countries collaborated", "Business systems led") are in `src/components/Hero.jsx`.

## Deploy to GitHub Pages

The site is served from the **`gh-pages`** branch. `master` holds the source code.

### 0. Use the right Node version

```bash
nvm use
```

### 1. Commit and push your source changes

```bash
git add -A
git commit -m "Update portfolio"
git push origin master
```

### 2. Build and publish

```bash
npm run deploy
```

This runs `vite build` (via `predeploy`) and then pushes the `build/` folder to the `gh-pages` branch.

### 3. Wait for GitHub to refresh

- Open the repo's **Actions** tab and wait for the **"pages build and deployment"** run to finish (usually 1–2 minutes).
- Then open https://chinyeep123.github.io and hard-refresh (**Cmd + Shift + R** on macOS, **Ctrl + Shift + R** on Windows) to bypass the browser cache.

### One-time GitHub Pages setup

Only needed if Pages has never been configured (or was reset):

1. Go to the repository on GitHub → **Settings** → **Pages** (under "Code and automation").
2. Under **Build and deployment**:
   - **Source:** Deploy from a branch
   - **Branch:** `gh-pages`, folder `/ (root)`
3. Click **Save**.

### Troubleshooting

| Problem | Fix |
| --- | --- |
| Site still shows the old version | Check that the Actions run finished, then hard-refresh. Try a private window. |
| `npm run deploy` asks for a GitHub login or fails with a 403 | Make sure you can `git push` to the repo (GitHub CLI `gh auth login`, SSH key, or a personal access token). |
| `gh-pages` says "A branch named 'gh-pages' already exists" | Clear its cache: `rm -rf node_modules/.cache/gh-pages` and run `npm run deploy` again. |
| `Vite requires Node.js version 20.19+` or a syntax error on start | You're on an old Node: run `nvm use` (or `nvm install 22`). |
| Strange build errors after pulling | Reinstall dependencies: `rm -rf node_modules && npm ci`. |
| 404 after deploy | Confirm the Pages source is the `gh-pages` branch (see setup above). |
