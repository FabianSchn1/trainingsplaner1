# GitHub Pages

## Einmalig auf GitHub

1. Repository öffnen → **Settings** → **Pages**.
2. **Build and deployment** → **Source**: **GitHub Actions** wählen.

## Deploy

- Nach jedem **Push auf `main`** baut und veröffentlicht der Workflow **Deploy GitHub Pages**.
- Manuell: **Actions** → **Deploy GitHub Pages** → **Run workflow**.

Die **öffentliche URL** steht nach erfolgreichem Lauf unter **Settings → Pages** (Form: `https://<username>.github.io/<repository>/`).

## Technik

- `VITE_BASE_PATH` wird auf `/<Repository-Name>/` gesetzt → Vite `base` und `import.meta.env.BASE_URL`.
- `BrowserRouter` nutzt denselben Pfad als `basename`.
- `404.html` ist eine Kopie von `index.html` (SPA-Fallback für Unterrouten).

## Branch

Der Workflow reagiert auf `main`. Anderen Standard-Branch? In `.github/workflows/deploy-github-pages.yml` unter `on.push.branches` anpassen.
