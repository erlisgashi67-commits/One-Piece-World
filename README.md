# ⚓ One Piece World

<p align="center">
  <img src="./public/banner.png" alt="One Piece World — an interactive voyage across the Grand Line" width="100%" />
</p>

<p align="center">
  <strong>An open-source, interactive voyage through the world of One Piece.</strong><br/>
  Pan &amp; zoom the Grand Line, trace the bonds between pirates and Marines, watch bounties skyrocket arc-by-arc, and browse every Devil Fruit — all in one buttery-smooth, mobile-first web app.
</p>

<p align="center">
  <a href="https://github.com/your-username/one-piece-world/blob/main/LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-gold.svg" /></a>
  <img alt="PRs Welcome" src="https://img.shields.io/badge/PRs-welcome-brightgreen.svg" />
  <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-black.svg" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-blue.svg" />
  <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind-4-38bdf8.svg" />
  <img alt="Stars" src="https://img.shields.io/github/stars/your-username/one-piece-world?style=social" />
</p>

<p align="center">
  <a href="#-live-demo">🚀 Live Demo</a> ·
  <a href="#-features">✨ Features</a> ·
  <a href="#-tech-stack">🧰 Tech Stack</a> ·
  <a href="#-quick-start">⚡ Quick Start</a> ·
  <a href="#-contributing">🤝 Contributing</a> ·
  <a href="#-license">📜 License</a>
</p>

---

## 🎬 Live Demo

> **Live demo:** _add your Vercel URL here once deployed_ — e.g. `https://one-piece-world.vercel.app`

### 📸 In Action

Real screenshots from the running app (dark mode, 1600px desktop):

<p align="center">
  <img src="./public/screenshots/hero.png" alt="One Piece World hero — animated title, call-to-action buttons, and live stats strip" width="100%" />
</p>
<p align="center"><sub>⬆️ The hero — gold &amp; ocean gradient title, voyage CTAs, and a live stats strip (characters, islands, Devil Fruits, arcs).</sub></p>

<table>
  <tr>
    <td width="50%" align="center"><b>🗺️ Interactive Grand Line Map</b></td>
    <td width="50%" align="center"><b>🕸️ Character Relationship Network</b></td>
  </tr>
  <tr>
    <td width="50%" align="center"><img src="./public/screenshots/grand-line-map.png" alt="Interactive Grand Line map with 24 islands connected by a dashed ocean route, Red Line bands, and a saga legend" width="100%" /></td>
    <td width="50%" align="center"><img src="./public/screenshots/character-network.png" alt="Character relationship network graph with Luffy at the center and colored nodes for each affiliation connected by curved edges" width="100%" /></td>
  </tr>
  <tr>
    <td width="50%" align="center"><sub>Pan, zoom &amp; tap 24 islands from Loguetown to Laugh Tale.</sub></td>
    <td width="50%" align="center"><sub>Hover to highlight bonds, click any node for a dossier.</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center"><b>📈 Bounty Progression Charts</b></td>
    <td width="50%" align="center"><b>🍎 Devil Fruit Encyclopedia</b></td>
  </tr>
  <tr>
    <td width="50%" align="center"><img src="./public/screenshots/bounty-progression.png" alt="Animated bounty progression line chart and current-bounties bar chart with character toggle chips and an arc scrubber slider" width="100%" /></td>
    <td width="50%" align="center"><img src="./public/screenshots/devil-fruits.png" alt="Grid of Devil Fruit flip-cards with type-colored fruit icons, search input, and type filter chips" width="100%" /></td>
  </tr>
  <tr>
    <td width="50%" align="center"><sub>Toggle crew, switch linear/log, scrub through 8 arcs.</sub></td>
    <td width="50%" align="center"><sub>Search &amp; filter 25 fruits; flip cards for the lore.</sub></td>
  </tr>
</table>

### 📹 Demo GIFs &amp; Videos

Want to add motion? Drop recordings in `public/demos/` and reference them here:

| Grand Line Map | Character Network | Bounty Progression | Devil Fruits |
| :---: | :---: | :---: | :---: |
| _`public/demos/grand-line.gif`_ | _`public/demos/network.gif`_ | _`public/demos/bounties.gif`_ | _`public/demos/devil-fruits.gif`_ |

> 💡 **Tip:** record with [ScreenStudio](https://www.screen.studio/), [OBS](https://obsproject.com/), or `ffmpeg`, export as `.gif` / `.mp4`, and embed with `![alt](./public/demos/your-file.gif)`.

---

## ✨ Features

🏴‍☠️ **Interactive Grand Line Map** — A pannable, zoomable SVG charting 24 canonical stops from Loguetown to Laugh Tale. Drag to pan, pinch/scroll to zoom, tap an island for its lore, saga and canonical event.

🕸️ **Character Relationship Network** — A clustered graph of 30 characters across Straw Hats, Emperors, Warlords, Marines, the Revolutionary Army and the Worst Generation. Hover to highlight bonds, click a node for a full dossier, filter by affiliation.

📈 **Bounty Progression Charts** — Animated line &amp; bar charts (Recharts) tracking the Straw Hats' bounties across 8 arcs. Toggle crew members, switch linear/log scale, and scrub through the saga with a live readout.

🍎 **Devil Fruit Encyclopedia** — A searchable, type-filterable archive of 25 Devil Fruits with buttery 3D flip-cards. Each back-face reveals the power, wielder and lore.

🎭 **One-Piece Aesthetic** — Oceanic palette (deep teal sea, gold, parchment, crimson), Cinzel + Pirata One display fonts, Den Den Mushi loader, weathered wanted-poster cards, and animated ocean waves.

📱 **Mobile-First &amp; Touch-Ready** — Pinch-to-zoom and drag-to-pan gestures work flawlessly on touch devices. Fully responsive from 360px to ultrawide.

🌗 **Light &amp; Dark Mode** — Sunlit parchment by day, moonlit deep ocean by night. Toggle persists across sessions.

♿ **Accessible by Default** — Semantic HTML, keyboard-navigable SVG nodes, ARIA labels, screen-reader support, and `prefers-reduced-motion` respect.

---

## 🧰 Tech Stack

| Layer | Choice | Why |
| --- | --- | --- |
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router) | SSR, file-based routing, image opt, blazing fast |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) | End-to-end type safety |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/) | Utility-first + accessible primitives |
| **Animation** | [Framer Motion](https://www.framer.com/motion/) | 60fps transitions, layout &amp; scroll animations |
| **Data Viz** | [Recharts](https://recharts.org/) + custom SVG | React-native charts + hand-crafted maps/graphs |
| **State** | [Zustand](https://github.com/pmndrs/zustand) | Lightweight global store for cross-section state |
| **Theming** | [next-themes](https://github.com/pacocoursey/next-themes) | Persistent light/dark |
| **Icons** | [lucide-react](https://lucide.dev/) | Crisp, tree-shakeable icons |
| **Package Manager** | [Bun](https://bun.sh/) | Fast installs &amp; scripts |
| **Deployment** | [Vercel](https://vercel.com/) | Zero-config Next.js deploys |

> **No D3, no react-flow, no heavy graph libs.** The Grand Line map and character network are built from hand-rolled SVG with pointer-event gestures — full control, zero extra bundle weight.

---

## ⚡ Quick Start

### Prerequisites

- **Node.js** ≥ 20 (or [Bun](https://bun.sh/) ≥ 1.1 — recommended)
- A terminal and a sense of adventure 🏴‍☠️

### 1. Clone

```bash
git clone https://github.com/your-username/one-piece-world.git
cd one-piece-world
```

### 2. Install dependencies

```bash
bun install
# or: npm install / pnpm install
```

### 3. Run the dev server

```bash
bun run dev
# or: npm run dev
```

Open **http://localhost:3000** and set sail. 🚢

### 4. Build for production

```bash
bun run build
bun run start
```

### Available scripts

| Script | Description |
| --- | --- |
| `bun run dev` | Start the dev server (Turbopack) on port 3000 |
| `bun run build` | Production build |
| `bun run start` | Run the production server |
| `bun run lint` | Lint with ESLint + Next.js rules |

---

## 🚀 Deploy to Vercel

One-click deploy — no configuration required.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/one-piece-world&project-name=one-piece-world&repository-name=one-piece-world)

Or via the Vercel CLI:

```bash
npm i -g vercel
vercel
```

---

## 🗂️ Project Structure

```
one-piece-world/
├── public/
│   ├── banner.png              # Hero banner
│   └── demos/                  # Drop your GIFs/videos here
├── src/
│   ├── app/
│   │   ├── globals.css         # Oceanic theme tokens, parchment & poster utilities
│   │   ├── layout.tsx          # Fonts (Cinzel, Pirata One, Geist) + metadata
│   │   └── page.tsx            # Single-page composition (Hero + 4 sections)
│   ├── components/
│   │   ├── op/                 # One-Piece-specific components
│   │   │   ├── grand-line-map.tsx        # Pannable/zoomable SVG map
│   │   │   ├── character-network.tsx     # Relationship graph
│   │   │   ├── bounty-progression.tsx    # Recharts bounty charts
│   │   │   ├── devil-fruit-encyclopedia.tsx # Flip-card database
│   │   │   ├── hero.tsx · navbar.tsx · footer.tsx
│   │   │   ├── wanted-poster.tsx · den-den-mushi-loader.tsx
│   │   │   ├── section-heading.tsx · parchment-card.tsx · op-section.tsx
│   │   │   └── theme-provider.tsx
│   │   └── ui/                 # shadcn/ui primitives
│   ├── data/
│   │   └── onepiece.ts         # 📚 Canonical dataset (characters, islands, fruits, bounties, network)
│   ├── store/
│   │   └── use-onepiece-store.ts  # Zustand global store
│   └── lib/
│       ├── utils.ts            # cn() helper
│       └── a11y.tsx            # VisuallyHidden
├── docs/
│   └── LAUNCH-MARKETING.md     # Reddit / X / Discord launch templates
├── CONTRIBUTING.md
├── LICENSE
└── README.md
```

---

## 📚 Data Sources

All data lives in [`src/data/onepiece.ts`](./src/data/onepiece.ts) — a hand-curated, fully-typed dataset reflecting post-Wano / Egghead canon:

- **33 characters** — Straw Hats, Yonko (current &amp; former), Warlords, Marines, Revolutionary Army, Worst Generation &amp; allies
- **24 Grand Line islands** — with coordinates, saga, canonical events &amp; log-pose notes
- **25 Devil Fruits** — Paramecia, Logia, Zoan, Mythical &amp; Ancient Zoan
- **Bounty progression** across 8 arcs (East Blue → Wano)
- **38 relationships** — crew, family, alliance, rivalry, mentorship, enmity &amp; love

> Want to extend the dataset? It's just typed arrays — open a PR! See [CONTRIBUTING.md](./CONTRIBUTING.md).

---

## 🗺️ Roadmap

- [ ] Voice clips via Den Den Mushi on island selection
- [ ] Animated bounty counter ("ka-ching!") on hover
- [ ] Haki / power-level radar charts per character
- [ ] Glossary of One Piece terms
- [ ] i18n (JP, ES, FR, PT-BR)
- [ ] Community-submitted character bounties (with moderation)

Got an idea? [Open an issue](https://github.com/your-username/one-piece-world/issues/new) with the `enhancement` label.

---

## 🤝 Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

Please read [**CONTRIBUTING.md**](./CONTRIBUTING.md) for the workflow, code style, and PR conventions.

```bash
# 1. Fork & clone
# 2. Create a branch:  git checkout -b feat/my-awesome-feature
# 3. Commit:           git commit -m 'feat: add my awesome feature'
# 4. Push:             git push origin feat/my-awesome-feature
# 5. Open a Pull Request 🎉
```

We use [Conventional Commits](https://www.conventionalcommits.org/) — prefix commits with `feat:`, `fix:`, `docs:`, `refactor:`, `chore:`, etc.

---

## 📜 License

Distributed under the **MIT License**. See [`LICENSE`](./LICENSE) for the full text.

```
MIT License — you're free to use, copy, modify, merge, publish, distribute,
sublicense, and/or sell copies of this software. Attribution appreciated but not required.
```

---

## ⚠️ Disclaimer

**One Piece World is a fan-made, non-commercial, educational project.**

"One Piece", all character names, and all related indicia are trademarks of © Eiichiro Oda / Shueisha. This project is **not affiliated with, endorsed by, or sponsored by** the rights holders. All data is drawn from publicly available canon for the purpose of demonstrating modern web-engineering and data-visualization techniques.

If you are a rights holder and have concerns, please open an issue and we'll address it promptly.

---

## 🙏 Acknowledgements

- **Eiichiro Oda** — for creating a world worth charting. 🏴‍☠️
- The [Next.js](https://nextjs.org/), [Tailwind](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/), [Framer Motion](https://www.framer.com/motion/) &amp; [Recharts](https://recharts.org/) teams.
- Every contributor and star-er ⭐ — you keep the ship sailing.

---

<p align="center">
  <strong>“We are all knights who cannot die!”</strong> ⚓<br/>
  <sub>Made with 💛 by the open-source community.</sub>
</p>
