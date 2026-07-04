"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Search, X, RotateCw, RotateCcw, BookOpen } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  devilFruits,
  getCharacter,
  affiliationColors,
  type DevilFruit,
  type DevilFruitType,
} from "@/data/onepiece";
import { useOnePieceStore } from "@/store/use-onepiece-store";
import { DenDenMushiLoader } from "@/components/op/den-den-mushi-loader";

/* ------------------------------------------------------------------ */
/* Constants                                                           */
/* ------------------------------------------------------------------ */

/** Per-type color palette for fruit icons + badges. */
const TYPE_COLORS: Record<DevilFruitType, string> = {
  Paramecia: "#ec4899",
  Logia: "#f97316",
  Zoan: "#22c55e",
  "Mythical Zoan": "#a855f7",
  "Ancient Zoan": "#f59e0b",
};

/** Type filter chip options. The `all` value clears the type filter. */
const TYPE_FILTERS: ReadonlyArray<{ value: string; label: string }> = [
  { value: "all", label: "All" },
  { value: "Paramecia", label: "Paramecia" },
  { value: "Logia", label: "Logia" },
  { value: "Zoan", label: "Zoan" },
  { value: "Mythical Zoan", label: "Mythical Zoan" },
  { value: "Ancient Zoan", label: "Ancient Zoan" },
];

/* ------------------------------------------------------------------ */
/* Stylized Devil Fruit SVG icon                                       */
/* ------------------------------------------------------------------ */

/**
 * DevilFruitIcon — a stylized swirly spotted Devil Fruit, colored by type.
 * Pure inline SVG (no <img>), with a stem, leaf, body, swirls and spots.
 */
function DevilFruitIcon({
  color,
  className,
}: {
  color: string;
  className?: string;
}) {
  // useId() can include colons — sanitize for use inside url(#…) references.
  const rawId = React.useId();
  const gradId = `fruit-grad-${rawId.replace(/[:]/g, "")}`;
  const stemId = `fruit-stem-${rawId.replace(/[:]/g, "")}`;

  return (
    <svg
      viewBox="0 0 80 80"
      className={className}
      aria-hidden
      focusable="false"
    >
      <defs>
        <radialGradient id={gradId} cx="0.35" cy="0.3" r="0.85">
          <stop offset="0%" stopColor={color} stopOpacity="0.95" />
          <stop offset="65%" stopColor={color} stopOpacity="1" />
          <stop offset="100%" stopColor="#1a1208" stopOpacity="1" />
        </radialGradient>
        <linearGradient id={stemId} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#7a4a1a" />
          <stop offset="100%" stopColor="#3a2410" />
        </linearGradient>
      </defs>

      {/* stem */}
      <path
        d="M40 14 q-1 -6 5 -9 q3 4 1 9 z"
        fill={`url(#${stemId})`}
        stroke="#1a1208"
        strokeWidth="0.75"
      />
      {/* leaf */}
      <path
        d="M46 8 q9 -4 14 2 q-7 4 -14 -2 z"
        fill="#3a7a2a"
        stroke="#1a1208"
        strokeWidth="0.75"
      />
      {/* fruit body */}
      <ellipse
        cx="40"
        cy="48"
        rx="26"
        ry="27"
        fill={`url(#${gradId})`}
        stroke="#1a1208"
        strokeWidth="1.5"
      />
      {/* swirls — the iconic Devil Fruit pattern */}
      <path
        d="M40 32 q-12 6 -4 16 q8 10 -4 14"
        stroke="#fff"
        strokeWidth="1.8"
        fill="none"
        opacity="0.85"
        strokeLinecap="round"
      />
      <path
        d="M52 38 q-4 8 4 16"
        stroke="#fff"
        strokeWidth="1.6"
        fill="none"
        opacity="0.8"
        strokeLinecap="round"
      />
      <path
        d="M28 44 q-4 6 2 12"
        stroke="#fff"
        strokeWidth="1.4"
        fill="none"
        opacity="0.7"
        strokeLinecap="round"
      />
      {/* spots */}
      <circle cx="30" cy="40" r="2" fill="#fff" opacity="0.9" />
      <circle cx="48" cy="54" r="2" fill="#fff" opacity="0.9" />
      <circle cx="36" cy="60" r="1.6" fill="#fff" opacity="0.85" />
      <circle cx="54" cy="44" r="1.6" fill="#fff" opacity="0.85" />
      <circle cx="44" cy="38" r="1.4" fill="#fff" opacity="0.7" />
      {/* subtle highlight */}
      <ellipse
        cx="31"
        cy="36"
        rx="6"
        ry="3.5"
        fill="#fff"
        opacity="0.18"
        transform="rotate(-25 31 36)"
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Type badge                                                          */
/* ------------------------------------------------------------------ */

/** A small pill badge tinted with the fruit's type color. */
function TypeBadge({ type, color }: { type: DevilFruitType; color: string }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-display uppercase tracking-[0.18em]"
      style={{
        backgroundColor: `${color}22`,
        color,
        boxShadow: `inset 0 0 0 1px ${color}55`,
      }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: color }}
        aria-hidden
      />
      {type}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Flip card                                                           */
/* ------------------------------------------------------------------ */

/**
 * DevilFruitCard — a 3D flip card showing the fruit on the front and the
 * encyclopedia entry on the back. Flip is triggered by tapping the front
 * (a real <button>) and undone with a flip-back button on the back.
 *
 * 3D mechanics:
 *   - Outer wrapper sets `perspective` so children can rotate in 3D.
 *   - Inner motion.div animates `rotateY` between 0 / 180 and uses
 *     `transform-style: preserve-3d` so both faces live in 3D space.
 *   - Each face has `backface-visibility: hidden`; the back face is
 *     pre-rotated 180° so it shows when the parent flips.
 */
function DevilFruitCard({ fruit }: { fruit: DevilFruit }) {
  const [flipped, setFlipped] = React.useState(false);
  const user = getCharacter(fruit.user);
  const color = TYPE_COLORS[fruit.type];

  const flipToFront = React.useCallback(() => setFlipped(false), []);
  const flipToBack = React.useCallback(() => setFlipped(true), []);

  return (
    <div className="relative h-[300px] [perspective:1400px]">
      <motion.div
        className="relative h-full w-full [transform-style:preserve-3d]"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 220, damping: 26 }}
      >
        {/* ----------------------------- FRONT ----------------------------- */}
        <button
          type="button"
          onClick={flipToBack}
          aria-pressed={flipped}
          aria-label={`Flip card to read about ${fruit.name}`}
          aria-hidden={flipped}
          tabIndex={flipped ? -1 : 0}
          className={cn(
            "absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-xl border-2 bg-card/90 p-4 text-center shadow-md transition-shadow [backface-visibility:hidden] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60",
            flipped && "pointer-events-none",
          )}
          style={{ borderColor: `${color}66` }}
        >
          {/* type tint glow */}
          <div
            className="pointer-events-none absolute inset-0 rounded-xl opacity-30"
            style={{
              background: `radial-gradient(circle at 50% 35%, ${color}33, transparent 60%)`,
            }}
            aria-hidden
          />

          <DevilFruitIcon
            color={color}
            className="relative h-20 w-20 drop-shadow-lg"
          />

          <p className="relative font-pirata text-xl leading-tight text-foreground">
            {fruit.name}
          </p>
          <p className="relative font-display text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            {fruit.english}
          </p>

          <div className="relative mt-1">
            <TypeBadge type={fruit.type} color={color} />
          </div>

          <p className="relative mt-2 inline-flex items-center gap-1 font-display text-[9px] uppercase tracking-[0.25em] text-muted-foreground">
            <RotateCw className="h-3 w-3" />
            <span>{`Tap to read`}</span>
          </p>
        </button>

        {/* ----------------------------- BACK ------------------------------ */}
        <div
          aria-hidden={!flipped}
          className={cn(
            "parchment wanted-edge absolute inset-0 flex flex-col gap-2 rounded-xl p-4 [backface-visibility:hidden] [transform:rotateY(180deg)]",
            !flipped && "pointer-events-none",
          )}
        >
          {/* header: romaji + close button */}
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="font-display text-[9px] uppercase tracking-[0.3em] text-[#5a3a1a]/80">
                {`Romaji`}
              </p>
              <p className="truncate font-pirata text-base text-[#3a2410]">
                {fruit.romaji}
              </p>
            </div>
            <button
              type="button"
              onClick={flipToFront}
              aria-label={`Flip card back to the front for ${fruit.name}`}
              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#5a3a1a]/40 bg-[#f4e4bc]/60 px-2 py-1 font-display text-[9px] uppercase tracking-[0.2em] text-[#3a2410] transition hover:bg-[#f4e4bc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
            >
              <RotateCcw className="h-3 w-3" />
              <span>{`Back`}</span>
            </button>
          </div>

          {/* description (scrolls if long) */}
          <p className="op-scroll flex-1 overflow-y-auto pr-1 font-display text-xs leading-relaxed text-[#2a1a10]">
            {fruit.description}
          </p>

          {/* wielder */}
          <div className="mt-auto border-t border-dashed border-[#5a3a1a]/40 pt-2">
            <p className="font-display text-[9px] uppercase tracking-[0.3em] text-[#5a3a1a]/80">
              {`Wielder`}
            </p>
            {user ? (
              <>
                <p className="font-display text-sm font-bold leading-tight text-[#2a1a10]">
                  {user.name}
                </p>
                <p className="font-pirata text-xs leading-tight text-[#5a3a1a]/80">
                  {`“${user.epithet}”`}
                </p>
                <span
                  className="mt-1 inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-display uppercase tracking-[0.15em]"
                  style={{
                    backgroundColor: `${affiliationColors[user.affiliation]}25`,
                    color: affiliationColors[user.affiliation],
                    boxShadow: `inset 0 0 0 1px ${affiliationColors[user.affiliation]}55`,
                  }}
                >
                  {user.affiliation}
                </span>
              </>
            ) : (
              <p className="font-display text-xs italic text-[#5a3a1a]/70">
                {`Unknown wielder`}
              </p>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Main component                                                      */
/* ------------------------------------------------------------------ */

/** Framer Motion variants for the staggered grid entrance. */
const GRID_VARIANTS = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.05, delayChildren: 0.04 },
  },
} as const;

const CARD_VARIANTS = {
  hidden: { opacity: 0, y: 24, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 220, damping: 24 },
  },
} as const;

/**
 * DevilFruitEncyclopedia — a searchable, filterable archive of Devil Fruits
 * rendered as a responsive grid of 3D flip cards. Filter state is mirrored
 * into the global One Piece store so it can be shared with other sections.
 */
export function DevilFruitEncyclopedia() {
  const search = useOnePieceStore((s) => s.devilFruitSearch);
  const setSearch = useOnePieceStore((s) => s.setDevilFruitSearch);
  const typeFilter = useOnePieceStore((s) => s.devilFruitTypeFilter);
  const setTypeFilter = useOnePieceStore((s) => s.setDevilFruitTypeFilter);

  /** Filtered + searched list of Devil Fruits. */
  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return devilFruits.filter((f) => {
      if (typeFilter !== "all" && f.type !== typeFilter) return false;
      if (!q) return true;
      const wielder = getCharacter(f.user);
      const hay = [
        f.name,
        f.romaji,
        f.english,
        f.description,
        wielder?.name ?? "",
        wielder?.epithet ?? "",
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [search, typeFilter]);

  /** Signature used as React key on the grid so the stagger replays on filter change. */
  const gridKey = `${typeFilter}|${search.trim().toLowerCase()}`;

  const hasActiveFilters = typeFilter !== "all" || search.trim().length > 0;

  /** Clears both filters — used by the "clear" affordance. */
  const clearFilters = React.useCallback(() => {
    setSearch("");
    setTypeFilter("all");
  }, [setSearch, setTypeFilter]);

  return (
    <div className="section-card p-4 sm:p-6">
      {/* --------------------- search + filter row --------------------- */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        {/* search input */}
        <div className="relative w-full lg:max-w-md">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <label htmlFor="devil-fruit-search" className="sr-only">
            Search Devil Fruits by name, romaji, English name, description or wielder
          </label>
          <Input
            id="devil-fruit-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, romaji, English, description or wielder…"
            className="h-11 pl-9 pr-9"
            aria-describedby="devil-fruit-count"
          />
          {search.length > 0 && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* type filter chips */}
        <div
          role="group"
          aria-label="Filter Devil Fruits by type"
          className="flex flex-1 flex-wrap items-center gap-1.5"
        >
          {TYPE_FILTERS.map((t) => {
            const active = typeFilter === t.value;
            const color =
              t.value === "all"
                ? "var(--gold)"
                : TYPE_COLORS[t.value as DevilFruitType];
            return (
              <button
                key={t.value}
                type="button"
                aria-pressed={active}
                onClick={() => setTypeFilter(t.value)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-display text-xs tracking-wide transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60",
                  active
                    ? "border-gold bg-gold/15 text-foreground"
                    : "border-border bg-transparent text-muted-foreground hover:border-gold/50 hover:text-foreground",
                )}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: color }}
                  aria-hidden
                />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ----------------------- results count ------------------------ */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <p
          id="devil-fruit-count"
          className="font-display text-xs uppercase tracking-[0.2em] text-muted-foreground"
        >
          {`Showing ${filtered.length} of ${devilFruits.length} Devil Fruits`}
        </p>
        {hasActiveFilters && filtered.length > 0 && (
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center gap-1.5 font-display text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
          >
            <X className="h-3 w-3" />
            {`Clear filters`}
          </button>
        )}
      </div>

      {/* --------------------------- grid ----------------------------- */}
      {filtered.length === 0 ? (
        <div className="mt-8 grid min-h-[280px] place-items-center">
          <div className="flex flex-col items-center gap-3 text-center">
            <DenDenMushiLoader label="No fruits found…" />
            <p className="max-w-xs font-display text-xs text-muted-foreground">
              {`Even the Den Den Mushi can't reach a fruit matching those filters. Try a different search or clear the filters.`}
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-gold/10 px-3 py-1.5 font-display text-[11px] uppercase tracking-[0.2em] text-foreground transition hover:bg-gold/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
            >
              <BookOpen className="h-3.5 w-3.5" />
              {`Reset the archive`}
            </button>
          </div>
        </div>
      ) : (
        <motion.div
          key={gridKey}
          className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          initial="hidden"
          animate="visible"
          variants={GRID_VARIANTS}
        >
          {filtered.map((fruit) => (
            <motion.div key={fruit.id} variants={CARD_VARIANTS}>
              <DevilFruitCard fruit={fruit} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
