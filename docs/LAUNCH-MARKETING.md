# 🚀 One Piece World — Launch Marketing Plan

A step-by-step playbook for launching **One Piece World** across Reddit, X (Twitter), and Discord. Every template below is ready to copy-paste — just swap the `[LINK]`, `[GIF]`, and `[demo URL]` placeholders.

> **Timing tip:** Launch on a **Tuesday or Wednesday morning US-time** (≈ 9–10am ET / 2–3pm UTC). These windows consistently outperform weekends for dev + anime communities. Post Reddit first, then blast X & Discord within the hour to ride the same momentum.

---

## 📅 Launch Day Checklist (in order)

1. ✅ Deploy to Vercel → grab the live URL.
2. ✅ Record **4 short GIFs** (Grand Line, Network, Bounties, Devil Fruits) → `public/demos/`.
3. ✅ Record **1 montage demo video** (≤ 60s, vertical + horizontal).
4. ✅ Star your own repo, write the release notes.
5. ✅ Cross-post in this order: **Reddit → X thread → Discord servers → Hacker News (optional, later).**
6. ✅ Stick around for **3–4 hours** to reply to every comment. Early engagement = algorithm boost.
7. ✅ Next morning: post a "thanks + stats" follow-up on X.

---

## 🟠 Reddit

> **Subreddit karma rules:** Most require ≥ 50–100 karma &amp; an aged account to post. Don't spam — post to **one** subreddit first, wait a day, then cross-post the others with `np.` links. Read each sub's rules on self-promotion (the **10:1 rule** is common: contribute 10 non-self posts per 1 self post).

### 1) r/onepiece — the core fandom

**Title:**
> I built a free, interactive One Piece world map, character network & bounty tracker (open-source, web app)

**Body:**
```
Ahoy! 👋 I'm a web developer AND a die-hard One Piece fan, and I couldn't find a really good interactive OP universe online — so I built one and open-sourced it.

**One Piece World** is a free web app with:

🗺️ An **interactive Grand Line map** — pan, zoom & tap 24 islands from Loguetown to Laugh Tale, each with its saga, canonical event & log-pose note.
🕸️ A **character relationship network** — see how Luffy connects to Shanks, Ace, Garp, the Yonko, Warlords & Marines. Filter by affiliation, click any node for a full dossier.
📈 **Bounty progression charts** — watch the Straw Hats' bounties climb arc-by-arc from East Blue to Wano. Scrub through the saga and compare crew members.
🍎 A **Devil Fruit encyclopedia** — searchable, filterable flip-cards for 25 fruits (Paramecia/Logia/Zoan/Mythical/Ancient).

Everything is mobile-friendly (pinch-to-zoom on the map!), has a light/dark mode, and runs at 60fps.

🔗 Live demo: [LINK]
💻 Source code: [GitHub LINK] (MIT, free to fork)

It's a fan project — not affiliated with Oda/Shueisha, no ads, no tracking, just for fun. I'd genuinely love feedback: what characters/islands/fruits should I add next? Any bugs on your device?

(If you want to help, PRs are welcome — especially JP/ES/FR translations 🙏)

EDIT: wow this blew up, thank you all 🥹 answering every comment — keep them coming!
```

### 2) r/webdev — the builders

**Title:**
> [Showoff Saturday] I built an interactive One Piece universe with Next.js 16, custom SVG pan/zoom & Framer Motion — open source

**Body:**
```
Hey r/webdev! Sharing a project I'm proud of: **One Piece World**, an interactive fan web app.

Tech highlights I think are genuinely interesting:

- **Custom SVG pan/zoom + pinch-to-zoom** for the Grand Line map — built with raw pointer events, no d3/react-flow/zustand-pan libs. Had to fix a sneaky bug where `setPointerCapture` was swallowing island `onClick`s 🐛
- **Deterministic clustered graph layout** for the character network (Luffy at center, affiliations in angular sectors) — stable across renders, no force-sim jitter.
- **Recharts** for bounty progression with a linear↔log toggle + an arc scrubber that drives a `<ReferenceLine>` and a live readout.
- **3D flip cards** for Devil Fruits using CSS `transform-style: preserve-3d` + Framer Motion springs.
- **Tailwind 4 `@theme`** with an oceanic/parchment palette + Cinzel/Pirata One fonts.
- **Mobile-first** everything, `prefers-reduced-motion` respected, full a11y (keyboard-navigable SVG nodes).

Stack: Next.js 16 (App Router) · TypeScript · Tailwind 4 · shadcn/ui · Framer Motion · Recharts · Zustand · next-themes.

Live: [LINK] · Source: [GitHub LINK] (MIT)

[GIF of the map pan/zoom]

Happy to answer questions about the pan/zoom implementation or the graph layout — those were the spicy parts. Constructive critique very welcome!
```

### 3) r/reactjs — the framework crowd

**Title:**
> Built an interactive One Piece world with React 19 + Next.js 16 — custom SVG gestures, Recharts, Framer Motion, Zustand (open source)

**Body:**
```
Hi r/reactjs! Sharing **One Piece World** — an interactive fan app I open-sourced.

Four sections, each its own React challenge:

1. **Grand Line Map** — custom SVG with pan/zoom/pinch via pointer events. The key insight: do NOT `setPointerCapture` on the parent SVG or child `onClick` never fires — use window-level pointerup cleanup instead.
2. **Character Network** — clustered layout computed in a `useMemo` (Luffy at origin, affiliations in angular sectors, seeded jitter so it's stable). 38 relationship edges rendered as curved bezier paths, highlighted on hover.
3. **Bounty Charts** — Recharts `LineChart` + `BarChart` with a linear/log toggle and a slider that scrubs arcs and updates an `aria-live` readout. Zero-bounty points → `null` so lines only start when a character actually gets a price.
4. **Devil Fruit Encyclopedia** — filter state in a Zustand store, 3D flip cards with `preserve-3d` + `backface-hidden`, staggered entrance via `staggerChildren`.

State is a tiny Zustand store (active section, selected island/character, DF filters) — no Redux, no Tanstack Query needed for this scope.

Live demo: [LINK]
Source (MIT): [GitHub LINK]

[GIF: network hover highlighting edges]

What would you do differently? Especially curious about the gesture handling — I rolled my own because the libs felt heavy for the need, but I'm open to being wrong.
```

### 4) r/dataisbeautiful — the viz crowd

**Title:**
> [OC] Bounty progression of the Straw Hat Pirates across every One Piece arc (interactive)

**Body:**
```
[OC] I visualized how the Straw Hats' bounties grew from East Blue (Luffy: 30M) to Wano (Luffy: 3B) — across 8 arcs, for 6 crew members.

It's interactive: toggle characters, switch between linear & log scale (the 30M → 3B range makes log essential for early-arc comparison), and scrub through the saga with a slider that shows a live readout at each arc.

I also included a "current bounties" bar chart (Wano arc, sorted) so you can see who's worth the most right now.

A few data notes:
- Jinbe's bounty is remarkably flat pre-timeskip (250M) because he was a Warlord.
- Usopp's Dressrosa spike to 500M (God Usopp 😤) then Doflamingo's defeat "reduced" it — fun storytelling in the data.
- Chopper's bounty is famously 1,000 berries (a running gag) — kept in for accuracy.

Live (interactive): [LINK]
Source (MIT): [GitHub LINK]

Tool: React + Recharts. Data is post-Wano canon.

[GIF of scrubbing the slider across arcs]

What other OP data would you want to see visualized? Thinking of doing Haki/power radars next.
```

---

## 🐦 X (Twitter) — Launch Thread

> Post as a **thread** (8–10 tweets). Pin the first tweet. Tag sparingly — never @ Oda/Shueisha (keep it respectful & non-spammy). Use 1 GIF/image per tweet.

**Tweet 1 (hook):**
```
I built an interactive One Piece universe — open source, free, no ads.

🗺️ Pan/zoom Grand Line map
🕸️ Character relationship network
📈 Arc-by-arc bounty charts
🍎 Devil Fruit encyclopedia

All 60fps, mobile-first, light/dark.

Live → [demo URL]
GitHub → [GitHub LINK]

🧵 Here's how I built it 👇 [GIF: 4-quadrant montage]
```

**Tweet 2 (the map):**
```
1/ The Grand Line map.

Pure SVG — no d3, no react-flow. Custom pointer-event gestures for pan + pinch-to-zoom that work on mobile. 24 islands from Loguetown to Laugh Tale, each tappable for its saga & canonical event.

The trickiest bug? setPointerCapture was eating island clicks. 🧵 [GIF: pan + zoom + tap island]
```

**Tweet 3 (the network):**
```
2/ The character network.

30 characters, 38 relationships (crew/family/alliance/rival/mentor/enemy/love).

Luffy sits at the center; affiliations fan out into angular sectors. Deterministic layout (useMemo + seeded jitter) so it never jitters between renders. Hover highlights connected bonds.

[GIF: hover Luffy → edges light up]
```

**Tweet 4 (the bounties):**
```
3/ Bounty progression.

Recharts line + bar charts across 8 arcs. Toggle crew, flip linear↔log (essential for 30M→3B range), and scrub the saga with a slider that live-updates a readout.

Usopp's Dressrosa spike to 500M (God Usopp 😤) is peak data storytelling.

[GIF: scrub slider, lines animate]
```

**Tweet 5 (devil fruits):**
```
4/ Devil Fruit encyclopedia.

25 fruits, searchable & type-filterable. 3D flip-cards (CSS preserve-3d + Framer Motion springs) — front shows the fruit, back reveals the power & wielder.

Type-colored icons: Paramecia=🌸 Logia=🔥 Zoan=🌿 Mythical=🔮 Ancient=🍂

[GIF: search "mera" → flip card]
```

**Tweet 6 (tech stack):**
```
5/ The stack:

• Next.js 16 (App Router) + React 19
• TypeScript (strict, no `any`)
• Tailwind 4 + shadcn/ui
• Framer Motion (60fps animations)
• Recharts (charts)
• Zustand (tiny global store)
• next-themes (dark mode)

No heavy viz libs — hand-rolled SVG for full control.
```

**Tweet 7 (design):**
```
6/ The aesthetic.

Oceanic palette (deep teal sea, gold, parchment, crimson), Cinzel + Pirata One fonts, a Den Den Mushi snail as the loader 🐌, weathered wanted-poster cards, and animated ocean waves.

Light = sunlit parchment, dark = moonlit deep ocean.

[GIF: theme toggle]
```

**Tweet 8 (mobile + a11y):**
```
7/ Mobile-first & accessible.

Pinch-to-zoom + drag-to-pan work on touch. Keyboard-navigable SVG nodes, ARIA labels, 44px tap targets, prefers-reduced-motion respected. Tested 360px → ultrawide.

The whole thing is one route (`/`) with smooth-scroll sections.
```

**Tweet 9 (open source):**
```
8/ It's 100% open source (MIT).

Fork it, add your favorite character, fix a bounty, translate it, repurpose the pan/zoom code for your own map.

Deploy to Vercel in one click:
[GitHub LINK]

PRs welcome — good-first-issues tagged. 🏴‍☠️
```

**Tweet 10 (CTA):**
```
9/9 Fan-made, non-commercial, not affiliated with Oda/Shueisha — just love for the series + modern web.

If you ship it, tag me — I'll RT every one. ⚓

Live → [demo URL]
Code → [GitHub LINK]

RTs appreciated to help fellow fans find it 🫶 [banner image]
```

---

## 💬 Discord — Announcement Templates

> **Rule #1:** read each server's `#rules` & self-promo policy first. Many have a dedicated `#showcase` / `#self-promo` channel — use it. Don't double-post. Keep it short, punchy, and emoji-rich.

### Template A — Anime / One Piece servers

```
🏴‍☠️ **One Piece World** — a free, open-source interactive OP web app!

🗺️ Interactive Grand Line map (pan/zoom/tap 24 islands)
🕸️ Character relationship network (Straw Hats ↔ Yonko ↔ Warlords ↔ Marines)
📈 Bounty progression charts across every arc
🍎 Devil Fruit encyclopedia (searchable flip-cards)

Mobile-friendly, light/dark mode, 60fps. Fan-made, no ads.

🔗 Play: [demo URL]
💻 Code: [GitHub LINK] (MIT)

What should I add next? 🤔
```

### Template B — Dev / coding servers

```
🚀 Just open-sourced **One Piece World** — an interactive fan web app built with Next.js 16 + React 19 + TypeScript + Tailwind 4 + Framer Motion + Recharts.

Interesting bits:
• Custom SVG pan/zoom + pinch (no d3/react-flow)
• Deterministic clustered graph layout
• Recharts with linear↔log + arc scrubber
• 3D flip-cards with preserve-3d

Live: [demo URL] · Source (MIT): [GitHub LINK]

Feedback & PRs super welcome! 🙌
```

### Template C — Super-short (for chat/mentions)

```
🏴‍☠️ Built an interactive One Piece universe — Grand Line map, character network, bounty charts & Devil Fruit DB. Open source (MIT), mobile-first. → [demo URL] | [GitHub LINK]
```

---

## 🎯 Post-Launch (Day +1)

- **X:** Post a "thank you + stats" tweet (stars, unique visitors, top feedback). Tag the subreddits/communities that engaged.
- **Reddit:** Edit your posts with a "thank you + what's next" update + link to the roadmap.
- **GitHub:** Close out easy `good first issue`s, reply to every issue/comment within 24h.
- **Write a dev.to / Hashnode / Medium post** titled something like *"How I built an interactive One Piece Grand Line map with custom SVG gestures"* — repurposes the r/webdev content for SEO + a second traffic wave ~1 week later.
- **Submit to Hacker News** ("Show HN") mid-week morning US-time, with a title focused on the engineering (not the anime): *Show HN: Interactive data-viz web app with custom SVG pan/zoom and a clustered graph layout*.

---

## 🧭 Tone & Guardrails

- **Be a fan first, dev second** in anime communities; **dev first, fan second** in dev communities.
- **Always credit Oda** and include the non-affiliation disclaimer — respect the IP.
- **No fake urgency** ("last chance!", "limited time!") — this is a free forever project.
- **Engage genuinely** — reply to every comment for the first 24h. The algorithm rewards it.
- **Don't cross-post the same title** to every subreddit — tailor each one (templates above already do this).

Now go set sail. ⚓🚀
