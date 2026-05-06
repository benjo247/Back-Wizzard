# Brot — Backen & Sauerteig (PWA)

Eine offline-first PWA rund ums Brotbacken: Sauerteig führen, Rezepte mit Bäckerprozent rechnen, Backjournal, Wissen.

## Stack

- **SvelteKit** + **TypeScript** + **Tailwind CSS**
- **Dexie.js** für IndexedDB (alles offline, kein Backend)
- **@vite-pwa/sveltekit** für Service Worker & Manifest
- **Vercel** für Hosting, **GitHub** für Source

## Deploy ohne lokales Setup

Dieses Projekt ist so vorbereitet, dass es ohne lokale Toolchain deployt werden kann.

### Schritt 1 – Inhalt nach GitHub

Erstelle ein leeres Repo auf [github.com](https://github.com/new) (z.B. `brot-app`). Dann:

**Variante A – Drag & Drop im Browser**

1. In dem leeren Repo auf "uploading an existing file" klicken
2. Den kompletten Inhalt der ZIP entpacken
3. Alle entpackten Dateien und Ordner ins Drag-Drop-Feld ziehen (GitHub legt die Ordnerstruktur automatisch an)
4. Commit-Message vergeben → "Commit changes"

**Variante B – via Codespace**

1. Auf dem leeren Repo den grünen `Code`-Button → Tab "Codespaces" → "Create codespace on main"
2. Im Codespace die ZIP entpacken oder Dateien per Upload reinziehen
3. Im Terminal: `git add . && git commit -m "Initial" && git push`

### Schritt 2 – Vercel verbinden

1. Auf [vercel.com](https://vercel.com) → "Add New" → "Project"
2. GitHub-Repo `brot-app` importieren
3. Framework wird automatisch als SvelteKit erkannt
4. "Deploy" klicken — Vercel führt `npm install` und `npm run build` aus

Ab jetzt: jeder Push auf `main` deployt automatisch, jeder Pull Request bekommt eine Preview-URL.

## Daten-Architektur

Komplett lokal. Wiki und kuratierte Rezepte werden später als Markdown im Repo gepflegt und beim Build statisch gerendert. Persönliche Daten (Anstellgut, Backjournal, eigene Rezepte) bleiben in IndexedDB auf dem Gerät.

| Was | Wo |
|---|---|
| Wiki, Glossar, kuratierte Rezepte | Markdown im Repo → statisch gebaut |
| Eigene Rezepte | IndexedDB |
| Anstellgut & Fütterungen | IndexedDB |
| Backjournal & Fotos | IndexedDB |

## Projekt-Struktur

```
src/
├── app.html              ← HTML-Shell, lädt Fonts
├── app.css               ← Tailwind + Custom Layer
├── lib/
│   ├── types.ts          ← Domain-Modell
│   ├── baker-math.ts     ← Bäckerprozent, Hydration, TA, Skalierung
│   ├── Placeholder.svelte
│   └── db/
│       ├── schema.ts     ← Dexie-Tabellen & Indexes
│       └── index.ts      ← DB-Singleton + CRUD-Helpers
└── routes/
    ├── +layout.svelte    ← Shell mit Tailwind-Import
    ├── +layout.ts        ← Prerender-Konfiguration
    ├── +page.svelte      ← Landing
    ├── sauerteig/+page.svelte
    ├── rezepte/+page.svelte
    ├── journal/+page.svelte
    └── wiki/+page.svelte

static/
├── favicon.svg
├── apple-touch-icon.png
└── icons/
    ├── icon-192.png
    ├── icon-512.png
    └── icon-maskable-512.png
```

## Roadmap

- [ ] Sauerteig-Manager (Anstellgut anlegen, Fütterungen tracken, Reife-Schätzung)
- [ ] Rezept-Editor mit Live-Bäckerprozent
- [ ] Phasen-Timer mit Push-Notifications & Wake Lock
- [ ] Backjournal mit Foto-Upload
- [ ] Wiki-Pipeline (Markdown → statisch)
- [ ] Mehl-Datenbank
- [ ] Troubleshooting-Diagnose
- [ ] Rezept-Import via URL-Parser

## Lokale Entwicklung (optional)

Falls du später doch lokal arbeiten willst:

```bash
npm install
npm run dev
```
