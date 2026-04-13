# GitHub Pages

Die Web-App liegt im Unterordner **`trainer-planer/`**, der **GitHub-Actions-Workflow** liegt dagegen im **Repository-Root** unter **`.github/workflows/`** (GitHub führt nur dort Workflows aus).

## Einmalig auf GitHub

1. Repository öffnen → **Settings** → **Pages**.
2. **Build and deployment** → **Source**: **GitHub Actions** wählen.
3. **Öffentliches** Repository (oder Enterprise), sonst ist kostenloses Pages blockiert.

## Deploy

- Nach jedem **Push auf `main`** baut und veröffentlicht der Root-Workflow **Deploy GitHub Pages** (Arbeitsverzeichnis: `trainer-planer/`).
- Manuell: **Actions** → **Deploy GitHub Pages** → **Run workflow**.

Die **öffentliche URL** steht nach erfolgreichem Lauf unter **Settings → Pages** (Form: `https://<username>.github.io/<repository>/` — der Repository-Name wird als Vite-`base` verwendet, z. B. `/-bungskatalog/`).

## Technik

- `VITE_BASE_PATH` wird auf `/<Repository-Name>/` gesetzt → Vite `base` und `import.meta.env.BASE_URL`.
- `BrowserRouter` nutzt denselben Pfad als `basename`.
- `404.html` ist eine Kopie von `index.html` (SPA-Fallback für Unterrouten).

## Branch

Der Workflow startet bei **Push auf `main` oder `master`**. Anderen Branch? In `/.github/workflows/deploy-github-pages.yml` bei `on.push.branches` ergänzen.

---

## Es „funktioniert nicht“ – Checkliste

### 1. Liegt der Workflow wirklich auf GitHub?

Die Datei muss im **Repo-Root** liegen (nicht nur lokal):

`https://github.com/FabianSchn1/-bungskatalog/blob/main/.github/workflows/deploy-github-pages.yml`

Wenn diese URL **404** ist: Änderungen **committen und pushen**:

```bash
cd "/Users/fschnitzer/Übungskatalog"
git status
git add .github/workflows/deploy-github-pages.yml
git commit -m "ci: GitHub Pages Deploy aus Repo-Root"
git push origin main
```

(Branch ggf. `master` statt `main` verwenden.)

### 2. Richtige Actions-Seite

**`https://github.com/FabianSchn1/-bungskatalog/actions`** — **nicht** `…/actions/new`.

Dort muss **„Deploy GitHub Pages“** erscheinen und nach einem Push ein **Lauf** (grün oder rot).

### 3. Pages-Quelle

**Settings → Pages → Source:** **GitHub Actions** (nicht „Deploy from a branch“).

### 4. Workflow-Berechtigungen

**Settings → Actions → General** → **Workflow permissions**: oft **„Read and write permissions“** nötig, damit Deploy/Pages zuverlässig funktioniert (je nach Konto/Defaults).

### 5. Roter Lauf?

Lauf anklicken → Job **build** öffnen → rote Zeile lesen (z. B. `npm ci` fehlgeschlagen → `package-lock.json` fehlt oder nicht committed).

### 6. Grün, aber Website leer / 404

Im Browser die URL aus **Settings → Pages** öffnen (mit `https://…github.io/REPO-NAME/`). Hard-Reload (**Strg+Shift+R**). Prüfen, ob `VITE_BASE_PATH` zum **Repository-Namen** passt (bei dir z. B. `/-bungskatalog/`).
