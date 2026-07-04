# 🤝 Contributing to One Piece World

First off — **thank you** for taking the time to contribute! 🏴‍☠️⚓

The sea is vast and there's plenty of room on the crew. This guide will get your local environment sailing and your first PR merged.

---

## 📜 Code of Conduct

Be excellent to each other. We're all here because we love One Piece and good engineering. Harassment, gatekeeping or unkindness of any kind will not be tolerated.

---

## 🗺️ Ways to Contribute

- 🐛 **Report bugs** — open an issue with the `bug` label
- 💡 **Suggest features** — open an issue with the `enhancement` label
- 📚 **Improve the dataset** — fix a bounty, add a character/island/Devil Fruit
- 🎨 **Polish the UI/UX** — animations, accessibility, mobile experience
- 🌍 **Translate** — help bring the app to more languages
- 📝 **Improve docs** — README, code comments, tutorials

---

## ⚡ Quick Start for Contributors

```bash
# 1. Fork the repo on GitHub, then:
git clone https://github.com/YOUR-USERNAME/one-piece-world.git
cd one-piece-world

# 2. Add the upstream remote
git remote add upstream https://github.com/your-username/one-piece-world.git

# 3. Install deps
bun install

# 4. Start the dev server
bun run dev   # → http://localhost:3000

# 5. Create a feature branch
git checkout -b feat/my-awesome-feature
```

---

## 🧰 Development Workflow

1. **Keep branches focused** — one feature/fix per branch.
2. **Keep commits atomic** — small, self-contained, reviewable.
3. **Lint before pushing:**
   ```bash
   bun run lint
   ```
4. **Test on mobile + desktop** — resize the browser, try touch gestures.
5. **Check both themes** — toggle light/dark mode (top-right button).
6. **No layout shift** — animations should never cause content to jump.

---

## 📐 Code Style

- **TypeScript** everywhere, strict mode. No `any` unless absolutely necessary (and comment why).
- **ESLint + Prettier** — `bun run lint` must pass.
- **Components** are `"use client"` only when they need browser APIs/state; prefer server components where possible.
- **shadcn/ui** over hand-rolled UI primitives — check `src/components/ui/` before building new ones.
- **Tailwind utilities** over inline styles. Use the theme tokens (`text-gold`, `bg-ocean`, `var(--parchment)`, `.font-display`, `.parchment`, etc.).
- **Framer Motion** for animation — keep durations short (0.3–0.7s), respect `prefers-reduced-motion`.
- **No `<img>`** — use `next/image` or inline SVG.
- **Accessibility is non-negotiable** — semantic HTML, ARIA labels, keyboard support, 44px+ touch targets.

---

## 📚 Extending the Dataset

All canonical data lives in [`src/data/onepiece.ts`](./src/data/onepiece.ts). It's fully typed — your editor will guide you.

```ts
// Add a character
{
  id: "new-character",          // kebab-case, unique
  name: "Full Name",
  epithet: "Epithet",
  affiliation: "Straw Hat Pirates", // must be a valid Affiliation
  bounty: 1_000_000_000,
  devilFruit: "fruit-id",       // optional, must match a devilFruit.id
  role: "Role",
  firstSaga: "Saga",
  description: "A concise, canonical description.",
}
```

**Guidelines:**
- Use **canonical, post-Wano/Egghead** values. Cite the chapter/arc in your PR description if contested.
- Bounties are raw Berries integers (`1_000_000_000` = 1 billion).
- Keep descriptions factual and spoiler-aware (the app is public).
- Add the character to the **network** (`networkNodes` + `networkEdges`) if they have meaningful relationships.

---

## 🔀 Pull Request Process

1. **Open an issue first** for non-trivial changes — lets us discuss approach before you write code.
2. **Branch from `main`**, rebase before opening the PR.
3. **PR title** follows [Conventional Commits](https://www.conventionalcommits.org/):
   - `feat: add Egghead arc bounties`
   - `fix: prevent map pan from swallowing island clicks`
   - `docs: add deploy guide`
4. **PR description** should include:
   - What & why
   - Screenshots/GIFs for visual changes (drop in `public/demos/`)
   - Breaking changes (if any)
   - Related issue (`Closes #123`)
5. **CI must pass** (lint + build).
6. **Address review feedback** — we're friendly, promise. 🙂

A maintainer will review and merge. If your PR is a Work In Progress, prefix the title with `WIP:`.

---

## 🐛 Reporting Bugs

Open an issue with the `bug` label and include:

- **Environment:** OS, browser, device (desktop/mobile)
- **Steps to reproduce**
- **Expected vs. actual behavior**
- **Screenshots / screen recording** if visual
- **Console errors** (open DevTools → Console)

---

## 💡 Requesting Features

Open an issue with the `enhancement` label. Describe the use case, not just the solution. Mockups welcome!

---

## 🏷️ Issue & PR Labels

| Label | Meaning |
| --- | --- |
| `bug` | Something is broken |
| `enhancement` | New feature or improvement |
| `good first issue` | Beginner-friendly — start here! |
| `help wanted` | We'd love community help |
| `data` | Dataset additions/corrections |
| `a11y` | Accessibility |
| `design` | UI/UX / visual |
| `docs` | Documentation |

---

## ❓ Questions?

- Open a [Discussion](https://github.com/your-username/one-piece-world/discussions) (preferred over issues for Q&amp;A)
- Or join the conversation in our issues

---

<p align="center"><sub>⚓ Set sail, build something great, and be kind.</sub></p>
