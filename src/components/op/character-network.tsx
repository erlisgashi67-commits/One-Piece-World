"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ZoomIn, ZoomOut, Maximize2, X, Network as NetworkIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  networkNodes,
  networkEdges,
  affiliationColors,
  getCharacter,
  getDevilFruit,
  formatBounty,
  type Affiliation,
  type NetworkEdge,
  type NetworkNode,
  type Character,
  type DevilFruit,
} from "@/data/onepiece";
import { useOnePieceStore } from "@/store/use-onepiece-store";

/* ------------------------------------------------------------------ */
/* Types                                                              */
/* ------------------------------------------------------------------ */

type Relation = NetworkEdge["relation"];

interface NodePos {
  x: number;
  y: number;
  r: number;
}

/* ------------------------------------------------------------------ */
/* Constants                                                          */
/* ------------------------------------------------------------------ */

/** SVG viewBox spans [-VIEWBOX_HALF, VIEWBOX_HALF] on both axes (square). */
const VIEWBOX_HALF = 520;
const MIN_ZOOM = 0.5;
const MAX_ZOOM = 3;
/** Movement (px) before a pointer-down is treated as a pan instead of a tap. */
const PAN_THRESHOLD = 4;

/** Relation type → legend color. */
const RELATION_COLORS: Record<Relation, string> = {
  crew: "#d4a017", // gold
  family: "#b91c1c", // crimson
  alliance: "#14b8a6", // teal
  rival: "#f59e0b", // amber
  mentor: "#7c3aed", // violet
  enemy: "#dc2626", // red
  love: "#ec4899", // pink
};

const RELATION_LABELS: Record<Relation, string> = {
  crew: "Crew",
  family: "Family",
  alliance: "Alliance",
  rival: "Rivalry",
  mentor: "Mentor",
  enemy: "Enemy",
  love: "Love",
};

const RELATION_ORDER: Relation[] = [
  "crew",
  "family",
  "alliance",
  "rival",
  "mentor",
  "enemy",
  "love",
];

/* ------------------------------------------------------------------ */
/* Math / RNG helpers                                                */
/* ------------------------------------------------------------------ */

/** FNV-1a string hash → uint32 (seed source for the deterministic PRNG). */
function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Mulberry32 — tiny, fast, deterministic PRNG. */
function mulberry32(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

/** Visible node radius from bounty — log-scaled, clamped to a readable band. */
function nodeRadius(bounty: number, isLuffy: boolean): number {
  const min = 9;
  const max = 18;
  if (bounty <= 0) return isLuffy ? max + 6 : min;
  const logB = Math.log10(bounty);
  const t = clamp((logB - 6) / 4, 0, 1); // 10^6 .. 10^10
  const base = min + t * (max - min);
  return isLuffy ? base + 6 : base;
}

/* ------------------------------------------------------------------ */
/* Deterministic clustered layout                                    */
/* ------------------------------------------------------------------ */

/**
 * Luffy is pinned at the origin. Every other affiliation gets an angular
 * sector sized proportionally to its member count. Within a sector, nodes
 * are spaced along an arc; the arc radius grows if needed so adjacent nodes
 * never overlap. A seeded per-node jitter (stable across renders) keeps the
 * layout organic without being grid-stiff.
 */
function computeLayout(
  nodes: ReadonlyArray<NetworkNode>,
): Map<string, NodePos> {
  const positions = new Map<string, NodePos>();

  const luffy = nodes.find((n) => n.id === "luffy");
  if (luffy) {
    positions.set("luffy", { x: 0, y: 0, r: nodeRadius(luffy.bounty, true) });
  }

  // Group ordering by first appearance in the data (excluding Luffy).
  const groups: Affiliation[] = [];
  const groupNodesMap = new Map<Affiliation, NetworkNode[]>();
  for (const n of nodes) {
    if (n.id === "luffy") continue;
    if (!groupNodesMap.has(n.group)) {
      groupNodesMap.set(n.group, []);
      groups.push(n.group);
    }
    groupNodesMap.get(n.group)!.push(n);
  }
  if (groups.length === 0) return positions;

  const numGroups = groups.length;
  const padding = 0.08; // radians of empty space between sectors
  const availableAngle = 2 * Math.PI - padding * numGroups;

  // Weight each group by member count (minimum 2 so small groups are visible).
  const weights = groups.map((g) => Math.max(groupNodesMap.get(g)!.length, 2));
  const totalWeight = weights.reduce((a, b) => a + b, 0);
  const sectorAngles = weights.map((w) => (w / totalWeight) * availableAngle);

  const baseRadius = 230;
  const minSpacing = 56; // desired arc-distance between adjacent nodes

  // Start the first sector centered at the top (-π/2).
  let cursor = -Math.PI / 2 - sectorAngles[0] / 2;

  groups.forEach((group, gi) => {
    const sectorAngle = sectorAngles[gi];
    const groupNodes = groupNodesMap.get(group) ?? [];
    const n = groupNodes.length;
    if (n > 0) {
      const neededArc = (n - 1) * minSpacing;
      const arcAtBase = sectorAngle * baseRadius;
      const radius = neededArc > arcAtBase ? neededArc / sectorAngle : baseRadius;
      const start = cursor;
      groupNodes.forEach((node, j) => {
        const t = n === 1 ? 0.5 : j / (n - 1);
        const innerPad = 0.1; // 10% padding on each side of the sector
        const a = start + (innerPad + t * (1 - 2 * innerPad)) * sectorAngle;
        const rng = mulberry32(hashString(node.id));
        const jitterR = (rng() - 0.5) * 14;
        const jitterA = (rng() - 0.5) * 0.03;
        const rr = radius + jitterR;
        const aa = a + jitterA;
        positions.set(node.id, {
          x: Math.cos(aa) * rr,
          y: Math.sin(aa) * rr,
          r: nodeRadius(node.bounty, false),
        });
      });
    }
    cursor += sectorAngle + padding;
  });

  return positions;
}

/** Quadratic-bezier path between two points with a slight perpendicular bow. */
function curvedPath(s: NodePos, e: NodePos): string {
  const mx = (s.x + e.x) / 2;
  const my = (s.y + e.y) / 2;
  const dx = e.x - s.x;
  const dy = e.y - s.y;
  const len = Math.hypot(dx, dy) || 1;
  const px = -dy / len;
  const py = dx / len;
  const offset = len * 0.12;
  const cx = mx + px * offset;
  const cy = my + py * offset;
  return `M ${s.x.toFixed(2)},${s.y.toFixed(2)} Q ${cx.toFixed(2)},${cy.toFixed(
    2,
  )} ${e.x.toFixed(2)},${e.y.toFixed(2)}`;
}

/* ------------------------------------------------------------------ */
/* Sub-components                                                     */
/* ------------------------------------------------------------------ */

function FilterChip({
  label,
  color,
  pressed,
  onClick,
}: {
  label: string;
  color: string;
  pressed: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={pressed}
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background",
        pressed
          ? "border-transparent bg-foreground/5 text-foreground shadow-sm"
          : "border-border bg-transparent text-muted-foreground hover:text-foreground",
      )}
    >
      <span
        className="inline-block h-2.5 w-2.5 rounded-full border border-black/10"
        style={{ backgroundColor: color }}
        aria-hidden
      />
      <span className="font-display tracking-wide">{label}</span>
    </button>
  );
}

function AffiliationFilter({
  groups,
  active,
  onToggle,
  onToggleAll,
  allOn,
}: {
  groups: Affiliation[];
  active: Set<Affiliation>;
  onToggle: (g: Affiliation) => void;
  onToggleAll: () => void;
  allOn: boolean;
}) {
  return (
    <div
      className="op-scroll flex w-full items-center gap-2 overflow-x-auto pb-1"
      role="group"
      aria-label="Filter characters by affiliation"
    >
      <FilterChip
        label="All"
        color="var(--foreground)"
        pressed={allOn}
        onClick={onToggleAll}
      />
      {groups.map((g) => (
        <FilterChip
          key={g}
          label={g}
          color={affiliationColors[g]}
          pressed={active.has(g)}
          onClick={() => onToggle(g)}
        />
      ))}
    </div>
  );
}

function RelationLegend() {
  return (
    <div className="pointer-events-none absolute left-3 top-3 z-10 rounded-lg border border-border bg-card/85 p-2.5 text-xs shadow-sm backdrop-blur-sm">
      <p className="mb-1.5 font-display text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
        Relations
      </p>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-1">
        {RELATION_ORDER.map((rel) => (
          <li key={rel} className="flex items-center gap-1.5">
            <span
              className="inline-block h-2 w-4 rounded-full"
              style={{ backgroundColor: RELATION_COLORS[rel] }}
              aria-hidden
            />
            <span className="text-foreground/80">{RELATION_LABELS[rel]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CharacterDetailCard({
  character,
  devilFruit,
  onClose,
}: {
  character: Character;
  devilFruit?: DevilFruit;
  onClose: () => void;
}) {
  const color = affiliationColors[character.affiliation];
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 24 }}
      transition={{ type: "spring", stiffness: 220, damping: 26 }}
      role="dialog"
      aria-label={`${character.name} details`}
      className={cn(
        "parchment wanted-edge op-scroll absolute z-20 overflow-y-auto rounded-xl p-4 shadow-xl",
        // Mobile: bottom sheet
        "left-2 right-2 bottom-2 max-h-[55%]",
        // Desktop: right rail, leaves the bottom-right zoom controls visible
        "md:left-auto md:right-3 md:top-3 md:bottom-auto md:w-[320px] md:max-h-[calc(100%-140px)]",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="font-display text-[10px] uppercase tracking-[0.25em] text-[#5a3a1a]/80">
            {character.epithet}
          </p>
          <h3 className="font-pirata text-2xl leading-tight text-[#2a1a10]">
            {character.name}
          </h3>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          aria-label="Close details"
          className="-mr-1 -mt-1 size-7 shrink-0 text-[#2a1a10] hover:bg-[#5a3a1a]/10"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <span
          className="inline-flex items-center gap-1.5 rounded-full border border-black/10 px-2 py-0.5 text-[11px] font-medium text-[#2a1a10]"
          style={{ backgroundColor: color + "33" }}
        >
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ backgroundColor: color }}
            aria-hidden
          />
          {character.affiliation}
        </span>
        <Badge
          variant="outline"
          className="border-[#5a3a1a]/30 bg-[#f4e4bc]/40 text-[#2a1a10]"
        >
          Bounty: {formatBounty(character.bounty)}฿
        </Badge>
      </div>

      <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
        <div>
          <dt className="font-display text-[10px] uppercase tracking-[0.2em] text-[#5a3a1a]/70">
            Role
          </dt>
          <dd className="text-[#2a1a10]">{character.role}</dd>
        </div>
        <div>
          <dt className="font-display text-[10px] uppercase tracking-[0.2em] text-[#5a3a1a]/70">
            First Saga
          </dt>
          <dd className="text-[#2a1a10]">{character.firstSaga}</dd>
        </div>
      </dl>

      <p className="mt-3 text-sm leading-relaxed text-[#2a1a10]/90">
        {character.description}
      </p>

      {devilFruit && (
        <div className="mt-3 rounded-md border border-[#5a3a1a]/20 bg-[#f4e4bc]/30 p-2.5">
          <p className="font-display text-[10px] uppercase tracking-[0.2em] text-[#5a3a1a]/70">
            Devil Fruit
          </p>
          <p className="font-pirata text-lg text-[#7a1d1d]">{devilFruit.name}</p>
          <p className="text-xs italic text-[#5a3a1a]/80">{devilFruit.romaji}</p>
          <p className="mt-1 text-[11px] uppercase tracking-wide text-[#5a3a1a]/70">
            {devilFruit.type} &middot; {devilFruit.english}
          </p>
          <p className="mt-1 text-xs text-[#2a1a10]/80">{devilFruit.description}</p>
        </div>
      )}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Main component                                                     */
/* ------------------------------------------------------------------ */

export function CharacterNetwork() {
  const selectedId = useOnePieceStore((s) => s.selectedCharacterId);
  const setSelectedCharacterId = useOnePieceStore((s) => s.setSelectedCharacterId);

  /* --- Deterministic layout (computed once) --- */
  const layout = React.useMemo(() => computeLayout(networkNodes), []);

  /* --- Affiliations present in the data --- */
  const allGroups = React.useMemo<Affiliation[]>(
    () => Array.from(new Set(networkNodes.map((n) => n.group))),
    [],
  );
  const [activeGroups, setActiveGroups] = React.useState<Set<Affiliation>>(
    () => new Set(allGroups),
  );
  const allOn = activeGroups.size === allGroups.length;

  const toggleGroup = React.useCallback((g: Affiliation) => {
    setActiveGroups((prev) => {
      const next = new Set(prev);
      if (next.has(g)) next.delete(g);
      else next.add(g);
      return next;
    });
  }, []);
  const toggleAll = React.useCallback(() => {
    setActiveGroups((prev) =>
      prev.size === allGroups.length ? new Set<Affiliation>() : new Set(allGroups),
    );
  }, [allGroups]);

  /* --- Filtered nodes & edges --- */
  const filteredNodes = React.useMemo(
    () => networkNodes.filter((n) => activeGroups.has(n.group)),
    [activeGroups],
  );
  const visibleNodeIds = React.useMemo(
    () => new Set(filteredNodes.map((n) => n.id)),
    [filteredNodes],
  );
  const filteredEdges = React.useMemo(
    () =>
      networkEdges.filter(
        (e) => visibleNodeIds.has(e.source) && visibleNodeIds.has(e.target),
      ),
    [visibleNodeIds],
  );

  /* --- Hover / focus state (local-only) --- */
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);
  const [focusedId, setFocusedId] = React.useState<string | null>(null);
  const [tooltip, setTooltip] = React.useState<{
    x: number;
    y: number;
    id: string;
  } | null>(null);

  const activeId = hoveredId ?? focusedId ?? selectedId;

  // Edge indices connected to the active node (for highlighting).
  const connectedEdges = React.useMemo(() => {
    if (!activeId) return new Set<string>();
    const s = new Set<string>();
    filteredEdges.forEach((e, i) => {
      if (e.source === activeId || e.target === activeId) s.add(String(i));
    });
    return s;
  }, [activeId, filteredEdges]);

  /* --- Pan / zoom state --- */
  const [translate, setTranslate] = React.useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const [scale, setScale] = React.useState(1);
  const [isPanning, setIsPanning] = React.useState(false);

  const svgRef = React.useRef<SVGSVGElement | null>(null);
  const graphGRef = React.useRef<SVGGElement | null>(null);
  const containerRef = React.useRef<HTMLDivElement | null>(null);

  // Pointer tracking for pan & pinch.
  const pointersRef = React.useRef(new Map<number, { x: number; y: number }>());
  const panRef = React.useRef<{
    startTx: number;
    startTy: number;
    startX: number;
    startY: number;
    moved: boolean;
  } | null>(null);
  const pinchRef = React.useRef<{
    startDist: number;
    startScale: number;
    startTx: number;
    startTy: number;
    startMidScreen: { x: number; y: number };
    startMidGraph: { x: number; y: number };
  } | null>(null);

  /** Convert screen coords (clientX/Y) → graph coords using the current transform. */
  const screenToGraph = React.useCallback((clientX: number, clientY: number) => {
    const svg = svgRef.current;
    const g = graphGRef.current;
    if (!svg || !g) return { x: 0, y: 0 };
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const ctm = g.getScreenCTM();
    if (!ctm) return { x: 0, y: 0 };
    const r = pt.matrixTransform(ctm.inverse());
    return { x: r.x, y: r.y };
  }, []);

  /** Pixels per SVG user unit (viewBox units), independent of the graph scale. */
  const userUnitInPx = React.useCallback(() => {
    const svg = svgRef.current;
    if (!svg) return 1;
    const rect = svg.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return 1;
    return Math.min(rect.width, rect.height) / (2 * VIEWBOX_HALF);
  }, []);

  /* --- Pan / pinch handlers attached to the background rect --- */

  const onBackgroundPointerDown = (e: React.PointerEvent) => {
    (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointersRef.current.size === 1) {
      panRef.current = {
        startTx: translate.x,
        startTy: translate.y,
        startX: e.clientX,
        startY: e.clientY,
        moved: false,
      };
      pinchRef.current = null;
    } else if (pointersRef.current.size === 2) {
      // Begin pinch — cancel any in-progress pan.
      panRef.current = null;
      const pts = Array.from(pointersRef.current.values());
      const a = pts[0]!;
      const b = pts[1]!;
      const dist = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      const midScreen = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      pinchRef.current = {
        startDist: dist,
        startScale: scale,
        startTx: translate.x,
        startTy: translate.y,
        startMidScreen: midScreen,
        startMidGraph: screenToGraph(midScreen.x, midScreen.y),
      };
    }
  };

  const onBackgroundPointerMove = (e: React.PointerEvent) => {
    if (!pointersRef.current.has(e.pointerId)) return;
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointersRef.current.size >= 2 && pinchRef.current) {
      const pts = Array.from(pointersRef.current.values());
      const a = pts[0]!;
      const b = pts[1]!;
      const dist = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      const factor = dist / pinchRef.current.startDist;
      const newScale = clamp(pinchRef.current.startScale * factor, MIN_ZOOM, MAX_ZOOM);
      const u = userUnitInPx();
      const dxUser = (mid.x - pinchRef.current.startMidScreen.x) / u;
      const dyUser = (mid.y - pinchRef.current.startMidScreen.y) / u;
      const newTx =
        pinchRef.current.startTx +
        dxUser -
        (newScale - pinchRef.current.startScale) * pinchRef.current.startMidGraph.x;
      const newTy =
        pinchRef.current.startTy +
        dyUser -
        (newScale - pinchRef.current.startScale) * pinchRef.current.startMidGraph.y;
      setScale(newScale);
      setTranslate({ x: newTx, y: newTy });
    } else if (panRef.current) {
      const dx = e.clientX - panRef.current.startX;
      const dy = e.clientY - panRef.current.startY;
      if (!panRef.current.moved && Math.hypot(dx, dy) > PAN_THRESHOLD) {
        panRef.current.moved = true;
        setIsPanning(true);
      }
      const u = userUnitInPx();
      setTranslate({
        x: panRef.current.startTx + dx / u,
        y: panRef.current.startTy + dy / u,
      });
    }
  };

  const onBackgroundPointerUp = (e: React.PointerEvent) => {
    const wasPanning = panRef.current?.moved ?? false;
    (e.currentTarget as Element).releasePointerCapture?.(e.pointerId);
    pointersRef.current.delete(e.pointerId);

    if (pointersRef.current.size < 2) pinchRef.current = null;

    if (pointersRef.current.size === 0) {
      panRef.current = null;
      if (isPanning) setIsPanning(false);
      // Tap on empty background (no pan, target was the rect) → deselect.
      if (!wasPanning) setSelectedCharacterId(null);
    } else if (pointersRef.current.size === 1 && panRef.current) {
      // Resume single-pointer panning with the remaining pointer.
      const [p] = Array.from(pointersRef.current.values());
      panRef.current = {
        startTx: translate.x,
        startTy: translate.y,
        startX: p!.x,
        startY: p!.y,
        moved: true,
      };
    }
  };

  /* --- Zoom buttons (zoom around graph origin = SVG center) --- */
  const zoomBy = (factor: number) => {
    setScale((s) => clamp(s * factor, MIN_ZOOM, MAX_ZOOM));
  };
  const resetView = () => {
    setScale(1);
    setTranslate({ x: 0, y: 0 });
  };

  /* --- Wheel zoom (zoom-to-cursor) attached as a native listener so we
         can preventDefault reliably across browsers. --- */
  React.useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const handler = (e: WheelEvent) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
      const G = screenToGraph(e.clientX, e.clientY);
      setScale((s) => {
        const ns = clamp(s * factor, MIN_ZOOM, MAX_ZOOM);
        setTranslate((t) => ({
          x: t.x - (ns - s) * G.x,
          y: t.y - (ns - s) * G.y,
        }));
        return ns;
      });
    };
    svg.addEventListener("wheel", handler, { passive: false });
    return () => svg.removeEventListener("wheel", handler);
  }, [screenToGraph]);

  /* --- Node interactions --- */
  const selectNode = React.useCallback(
    (id: string) => {
      setSelectedCharacterId(id === selectedId ? null : id);
    },
    [selectedId, setSelectedCharacterId],
  );

  const selectedCharacter = selectedId ? getCharacter(selectedId) : undefined;
  const selectedDevilFruit = selectedCharacter?.devilFruit
    ? getDevilFruit(selectedCharacter.devilFruit)
    : undefined;

  const tooltipCharacter = tooltip ? getCharacter(tooltip.id) : undefined;

  /* --- Render: edges --- */
  const renderEdges = () =>
    filteredEdges.map((edge, i) => {
      const s = layout.get(edge.source);
      const e = layout.get(edge.target);
      if (!s || !e) return null;
      const d = curvedPath(s, e);
      const highlighted = connectedEdges.has(String(i));
      const dimmed = !!activeId && !highlighted;
      return (
        <motion.path
          key={`edge-${i}`}
          d={d}
          fill="none"
          stroke={RELATION_COLORS[edge.relation]}
          strokeWidth={highlighted ? 2.6 : 1.1}
          strokeLinecap="round"
          initial={{ opacity: 0, pathLength: 0 }}
          animate={{
            opacity: dimmed ? 0.06 : highlighted ? 0.95 : 0.4,
            pathLength: 1,
          }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 0.25 },
            pathLength: { duration: 0.7, delay: i * 0.012 },
          }}
          style={{ pointerEvents: "none" }}
        />
      );
    });

  /* --- Render: nodes --- */
  const renderNodes = () =>
    filteredNodes.map((node, i) => {
      const pos = layout.get(node.id);
      if (!pos) return null;
      const character = getCharacter(node.id);
      const isSelected = selectedId === node.id;
      const isFocused = focusedId === node.id;
      const isActive = activeId === node.id;
      const isLuffy = node.id === "luffy";
      const color = affiliationColors[node.group] ?? "#888888";
      const hitR = Math.max(22, pos.r * 2.4); // ≥44px hit area where the graph allows
      return (
        <motion.g
          key={node.id}
          initial={{ opacity: 0, scale: 0, x: pos.x, y: pos.y }}
          animate={{ opacity: 1, scale: 1, x: pos.x, y: pos.y }}
          exit={{ opacity: 0, scale: 0 }}
          transition={{
            delay: i * 0.025,
            type: "spring",
            stiffness: 220,
            damping: 22,
          }}
          style={{ cursor: "pointer" }}
          tabIndex={0}
          role="button"
          aria-label={
            character
              ? `${character.name} — ${character.epithet}${
                  character.bounty > 0
                    ? `, bounty ${formatBounty(character.bounty)} Berries`
                    : ", no bounty"
                }`
              : node.label
          }
          aria-pressed={isSelected}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            selectNode(node.id);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              selectNode(node.id);
            }
          }}
          onMouseEnter={() => setHoveredId(node.id)}
          onMouseLeave={() => {
            setHoveredId(null);
            setTooltip(null);
          }}
          onMouseMove={(e) => {
            const rect = containerRef.current?.getBoundingClientRect();
            if (!rect) return;
            setTooltip({
              x: e.clientX - rect.left,
              y: e.clientY - rect.top,
              id: node.id,
            });
          }}
          onFocus={() => setFocusedId(node.id)}
          onBlur={() => setFocusedId(null)}
        >
          {/* invisible larger hit area for touch */}
          <circle r={hitR} fill="transparent" />

          {/* pulse ring on selected node */}
          {isSelected && (
            <motion.circle
              r={pos.r + 2}
              fill="none"
              stroke="var(--gold)"
              strokeWidth={2}
              initial={{ scale: 1, opacity: 0.7 }}
              animate={{ scale: 2.4, opacity: 0 }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut" }}
            />
          )}

          {/* gold ring for Luffy (central hub) or selected node */}
          {(isLuffy || isSelected) && (
            <circle
              r={pos.r + (isLuffy ? 3 : 2)}
              fill="none"
              stroke="var(--gold)"
              strokeWidth={isSelected ? 2.5 : 2}
              opacity={isSelected ? 1 : 0.7}
            />
          )}

          {/* focus ring (keyboard) */}
          {isFocused && !isSelected && (
            <circle
              r={pos.r + 3}
              fill="none"
              stroke="var(--ring)"
              strokeWidth={2}
              strokeDasharray="3 3"
            />
          )}

          {/* main node circle */}
          <circle
            r={pos.r}
            fill={color}
            stroke={
              isActive || isSelected
                ? "var(--foreground)"
                : "rgba(255,255,255,0.35)"
            }
            strokeWidth={isActive || isSelected ? 1.6 : 1}
          />

          {/* subtle inner highlight (gives the disc dimension) */}
          <circle
            r={pos.r * 0.55}
            cx={-pos.r * 0.25}
            cy={-pos.r * 0.25}
            fill="rgba(255,255,255,0.18)"
          />

          {/* label */}
          <text
            y={pos.r + 13}
            textAnchor="middle"
            className="font-display"
            fontSize={isLuffy ? 13 : 11}
            fontWeight={isLuffy ? 700 : 500}
            fill="var(--foreground)"
            stroke="var(--background)"
            strokeWidth={3}
            paintOrder="stroke"
            style={{ pointerEvents: "none" }}
          >
            {node.label}
          </text>
        </motion.g>
      );
    });

  return (
    <div className="section-card overflow-hidden">
      {/* Header: count + affiliation filter chips */}
      <div className="flex flex-col gap-3 border-b border-border bg-card/60 p-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-4">
        <div className="flex min-w-0 items-center gap-2">
          <NetworkIcon className="h-4 w-4 shrink-0 text-gold" aria-hidden />
          <p className="font-display text-xs uppercase tracking-[0.25em] text-muted-foreground">
            <span className="text-foreground">{filteredNodes.length}</span>
            <span className="mx-1">/</span>
            <span>{networkNodes.length}</span> characters
          </p>
        </div>
        <AffiliationFilter
          groups={allGroups}
          active={activeGroups}
          onToggle={toggleGroup}
          onToggleAll={toggleAll}
          allOn={allOn}
        />
      </div>

      {/* Graph area */}
      <div
        ref={containerRef}
        className="relative h-[60vh] min-h-[460px] w-full md:h-[72vh]"
      >
        <svg
          ref={svgRef}
          viewBox={`${-VIEWBOX_HALF} ${-VIEWBOX_HALF} ${2 * VIEWBOX_HALF} ${
            2 * VIEWBOX_HALF
          }`}
          preserveAspectRatio="xMidYMid meet"
          className={cn(
            "h-full w-full select-none touch-none",
            isPanning ? "cursor-grabbing" : "cursor-grab",
          )}
          role="img"
          aria-label="Character relationship network graph. Drag to pan, pinch or scroll to zoom, tap a node to see character details."
        >
          <defs>
            <radialGradient id="op-net-bg" cx="50%" cy="50%" r="70%">
              <stop offset="0%" stopColor="var(--ocean)" stopOpacity="0.12" />
              <stop offset="60%" stopColor="var(--ocean)" stopOpacity="0.04" />
              <stop offset="100%" stopColor="var(--ocean)" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle
            cx={0}
            cy={0}
            r={VIEWBOX_HALF}
            fill="url(#op-net-bg)"
            aria-hidden
          />

          <g
            ref={graphGRef}
            transform={`translate(${translate.x.toFixed(2)} ${translate.y.toFixed(
              2,
            )}) scale(${scale.toFixed(3)})`}
          >
            {/* Background rect — receives pan/pinch gestures and tap-to-deselect. */}
            <rect
              x={-VIEWBOX_HALF * 5}
              y={-VIEWBOX_HALF * 5}
              width={VIEWBOX_HALF * 10}
              height={VIEWBOX_HALF * 10}
              fill="transparent"
              onPointerDown={onBackgroundPointerDown}
              onPointerMove={onBackgroundPointerMove}
              onPointerUp={onBackgroundPointerUp}
              onPointerCancel={onBackgroundPointerUp}
            />

            {/* edges */}
            <g aria-hidden>
              <AnimatePresence>{renderEdges()}</AnimatePresence>
            </g>

            {/* nodes */}
            <g>
              <AnimatePresence>{renderNodes()}</AnimatePresence>
            </g>
          </g>
        </svg>

        {/* Relation legend */}
        <RelationLegend />

        {/* Zoom controls */}
        <div className="absolute bottom-3 right-3 z-10 flex flex-col gap-1.5">
          <Button
            variant="outline"
            size="icon"
            onClick={() => zoomBy(1.2)}
            aria-label="Zoom in"
            className="size-9 border-border bg-card/85 backdrop-blur-sm"
          >
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => zoomBy(1 / 1.2)}
            aria-label="Zoom out"
            className="size-9 border-border bg-card/85 backdrop-blur-sm"
          >
            <ZoomOut className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={resetView}
            aria-label="Reset view"
            className="size-9 border-border bg-card/85 backdrop-blur-sm"
          >
            <Maximize2 className="h-4 w-4" />
          </Button>
        </div>

        {/* Zoom indicator */}
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-md border border-border bg-card/85 px-2 py-1 text-[10px] font-medium text-muted-foreground backdrop-blur-sm">
          {Math.round(scale * 100)}%
        </div>

        {/* Hover tooltip (desktop) */}
        <AnimatePresence>
          {tooltip && tooltipCharacter && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.12 }}
              className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-full rounded-md border border-border bg-popover px-2.5 py-1.5 text-xs shadow-lg"
              style={{ left: tooltip.x, top: tooltip.y - 12 }}
              role="tooltip"
            >
              <p className="font-display text-sm font-semibold text-foreground">
                {tooltipCharacter.name}
              </p>
              <p className="text-[10px] italic text-muted-foreground">
                &ldquo;{tooltipCharacter.epithet}&rdquo;
              </p>
              <p className="mt-0.5 text-[11px] text-gold">
                {tooltipCharacter.bounty > 0
                  ? `${formatBounty(tooltipCharacter.bounty)} Berries`
                  : "No bounty"}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Selected character detail card */}
        <AnimatePresence>
          {selectedCharacter && (
            <CharacterDetailCard
              character={selectedCharacter}
              devilFruit={selectedDevilFruit}
              onClose={() => setSelectedCharacterId(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
