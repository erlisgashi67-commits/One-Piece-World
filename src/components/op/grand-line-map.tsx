"use client";

/**
 * GrandLineMap — Interactive pannable / zoomable SVG map of the Grand Line.
 *
 * Features
 *  - 24 islands plotted from `islands` data, positioned by x/y (0–100) → SVG (1000×500).
 *  - Smooth Catmull-Rom dashed ocean route connecting islands in saga order.
 *  - Two Red Line bands (Reverse Mountain ~x=12, Fishman Island ~x=80) as textured landmasses.
 *  - Subtle ocean background (gradient + faint wave pattern).
 *  - Pan (pointer drag, mouse + touch) and zoom (wheel, pinch, +/− buttons, reset).
 *    Zoom clamped to 0.6×–4×, pan clamped so the chart can't be dragged off-canvas.
 *  - Hover tooltip (desktop) and click/tap selection wired to the Zustand store.
 *  - Detail side panel (desktop) / bottom sheet (mobile) with island info + close button.
 *  - Staggered island entrance + pulse ring on the selected island (Framer Motion).
 *  - Saga legend overlay (collapsible on mobile) + fading hint text.
 *  - Full keyboard accessibility (focusable pins, Enter/Space to select).
 */

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { islands, type Island } from "@/data/onepiece";
import { useOnePieceStore } from "@/store/use-onepiece-store";
import { cn } from "@/lib/utils";
import {
  Plus,
  Minus,
  RotateCcw,
  X,
  MapPin,
  Compass,
  Anchor,
  ChevronDown,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Constants                                                           */
/* ------------------------------------------------------------------ */

const VIEW_W = 1000;
const VIEW_H = 500;
const MIN_ZOOM = 0.6;
const MAX_ZOOM = 4;
const ZOOM_STEP = 1.25;

/** Two vertical Red Line bands (x in 0–100 data coords). */
const RED_LINE_BANDS: ReadonlyArray<{ x: number; label: string }> = [
  { x: 12, label: "Reverse Mountain" },
  { x: 80, label: "Red Line Crossing" },
];

/** Hand-curated distinct palette — one color per saga. */
const SAGA_COLORS: Record<string, string> = {
  "East Blue": "#ef4444",
  "Whisky Peak": "#f97316",
  "Little Garden": "#84cc16",
  "Drum Island": "#22d3ee",
  Alabasta: "#eab308",
  Jaya: "#65a30d",
  Skypiea: "#a855f7",
  "Long Ring Long Land": "#14b8a6",
  "Water 7": "#3b82f6",
  "Enies Lobby": "#6366f1",
  "Thriller Bark": "#7c3aed",
  Sabaody: "#f59e0b",
  "Amazon Lily": "#ec4899",
  "Impel Down": "#9333ea",
  Marineford: "#0ea5e9",
  "Fishman Island": "#0891b2",
  "Punk Hazard": "#dc2626",
  Dressrosa: "#e11d48",
  Zou: "#16a34a",
  "Whole Cake Island": "#d946ef",
  Wano: "#b91c1c",
  Egghead: "#10b981",
  "Laugh Tale": "#fbbf24",
};

const SAGA_LIST = Object.keys(SAGA_COLORS);

/* ------------------------------------------------------------------ */
/* Pure helpers                                                        */
/* ------------------------------------------------------------------ */

function sagaColor(saga: string): string {
  return SAGA_COLORS[saga] ?? "#94a3b8";
}

/** Map data coords (0–100, 0–100) → SVG viewBox (0..1000, 0..500). */
function toSvg(x: number, y: number): readonly [number, number] {
  return [x * (VIEW_W / 100), y * (VIEW_H / 100)];
}

/**
 * Smooth Catmull-Rom → cubic Bezier path through points (tension 0.5).
 * Falls back to straight lines for short inputs.
 */
function catmullRomPath(
  points: ReadonlyArray<readonly [number, number]>
): string {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0][0]} ${points[0][1]}`;
  if (points.length === 2) {
    return `M ${points[0][0]} ${points[0][1]} L ${points[1][0]} ${points[1][1]}`;
  }
  let d = `M ${points[0][0].toFixed(2)} ${points[0][1].toFixed(2)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${c1x.toFixed(2)} ${c1y.toFixed(2)}, ${c2x.toFixed(2)} ${c2y.toFixed(
      2
    )}, ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`;
  }
  return d;
}

/** Clamp pan so the chart stays visible within the viewport. */
function clampPan(tx: number, ty: number, s: number) {
  const cw = VIEW_W * s;
  const ch = VIEW_H * s;
  const newTx =
    cw <= VIEW_W ? (VIEW_W - cw) / 2 : Math.min(0, Math.max(VIEW_W - cw, tx));
  const newTy =
    ch <= VIEW_H ? (VIEW_H - ch) / 2 : Math.min(0, Math.max(VIEW_H - ch, ty));
  return { tx: newTx, ty: newTy };
}

/* ------------------------------------------------------------------ */
/* Island pin (memoized — re-renders only when its own props change)   */
/* ------------------------------------------------------------------ */

interface IslandPinProps {
  island: Island;
  index: number;
  selected: boolean;
  hovered: boolean;
  onSelect: (id: string) => void;
  onHover: (island: Island | null) => void;
}

const IslandPin = React.memo(function IslandPin({
  island,
  index,
  selected,
  hovered,
  onSelect,
  onHover,
}: IslandPinProps) {
  const [cx, cy] = toSvg(island.x, island.y);
  const color = sagaColor(island.saga);

  const handleKeyDown = (e: React.KeyboardEvent<SVGCircleElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect(island.id);
    }
  };

  return (
    <motion.g
      variants={{
        hidden: { opacity: 0, scale: 0 },
        visible: {
          opacity: 1,
          scale: 1,
          transition: { type: "spring", stiffness: 280, damping: 18 },
        },
      }}
      style={{ transformBox: "fill-box", transformOrigin: "center" }}
    >
      {/* Pulse ring on the selected island */}
      {selected && (
        <motion.circle
          cx={cx}
          cy={cy}
          fill="none"
          stroke={color}
          strokeWidth={2}
          initial={{ r: 8, opacity: 0.85 }}
          animate={{ r: 22, opacity: 0 }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
          pointerEvents="none"
        />
      )}

      {/* Halo (hover / selected) */}
      <circle
        cx={cx}
        cy={cy}
        r={selected ? 12 : hovered ? 11 : 9}
        fill={color}
        opacity={selected ? 0.28 : hovered ? 0.2 : 0}
        style={{ transition: "r 0.2s ease, opacity 0.2s ease" }}
        pointerEvents="none"
      />

      {/* The actual pin (interactive) */}
      <circle
        cx={cx}
        cy={cy}
        r={6.5}
        fill={color}
        stroke="var(--parchment)"
        strokeWidth={1.6}
        className="cursor-pointer outline-none"
        tabIndex={0}
        role="button"
        aria-label={`${island.name} — ${island.saga} saga`}
        aria-pressed={selected ? "true" : "false"}
        onClick={() => onSelect(island.id)}
        onMouseEnter={() => onHover(island)}
        onMouseLeave={() => onHover(null)}
        onFocus={() => onHover(island)}
        onBlur={() => onHover(null)}
        onKeyDown={handleKeyDown}
        style={
          selected
            ? { filter: "drop-shadow(0 0 5px var(--gold))" }
            : undefined
        }
      />
      {/* Inner dot */}
      <circle
        cx={cx}
        cy={cy}
        r={2.4}
        fill="var(--parchment)"
        pointerEvents="none"
      />
    </motion.g>
  );
});

/* ------------------------------------------------------------------ */
/* Main component                                                      */
/* ------------------------------------------------------------------ */

export function GrandLineMap() {
  const selectedIslandId = useOnePieceStore((s) => s.selectedIslandId);
  const setSelectedIslandId = useOnePieceStore((s) => s.setSelectedIslandId);

  /* ----- Refs ----- */
  const svgRef = React.useRef<SVGSVGElement | null>(null);
  const pointersRef = React.useRef<
    Map<number, { x: number; y: number }>
  >(new Map());
  const lastPinchDistRef = React.useRef<number | null>(null);
  const dragStartRef = React.useRef<{
    x: number;
    y: number;
    tx: number;
    ty: number;
  } | null>(null);
  /** Latest wheel handler — kept in a ref so the native listener (attached once)
   *  always invokes the freshest closure. */
  const wheelHandlerRef = React.useRef<(e: WheelEvent) => void>(() => {});

  /* ----- State ----- */
  const [transform, setTransform] = React.useState({
    tx: 0,
    ty: 0,
    s: 1,
  });
  const [hovered, setHovered] = React.useState<Island | null>(null);
  const [hintVisible, setHintVisible] = React.useState(true);
  const [legendOpen, setLegendOpen] = React.useState(false);

  /* ----- Derived ----- */
  const selectedIsland = React.useMemo(
    () => islands.find((i) => i.id === selectedIslandId) ?? null,
    [selectedIslandId]
  );
  const grandLinePath = React.useMemo(
    () => catmullRomPath(islands.map((i) => toSvg(i.x, i.y))),
    []
  );

  /* ----- Coords conversion: client → viewBox ----- */
  const clientToView = React.useCallback(
    (clientX: number, clientY: number): [number, number] => {
      const svg = svgRef.current;
      if (!svg) return [0, 0];
      const pt = svg.createSVGPoint();
      pt.x = clientX;
      pt.y = clientY;
      const ctm = svg.getScreenCTM();
      if (!ctm) return [0, 0];
      const t = pt.matrixTransform(ctm.inverse());
      return [t.x, t.y];
    },
    []
  );

  /* ----- Zoom at a viewBox focal point ----- */
  const zoomAt = React.useCallback(
    (focalX: number, focalY: number, factor: number) => {
      setTransform((prev) => {
        const newS = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, prev.s * factor));
        if (newS === prev.s) return prev;
        const contentX = (focalX - prev.tx) / prev.s;
        const contentY = (focalY - prev.ty) / prev.s;
        const newTx = focalX - newS * contentX;
        const newTy = focalY - newS * contentY;
        const clamped = clampPan(newTx, newTy, newS);
        return { tx: clamped.tx, ty: clamped.ty, s: newS };
      });
    },
    []
  );

  const resetView = React.useCallback(() => {
    setTransform({ tx: 0, ty: 0, s: 1 });
  }, []);

  const zoomFromCenter = React.useCallback(
    (factor: number) => {
      zoomAt(VIEW_W / 2, VIEW_H / 2, factor);
    },
    [zoomAt]
  );

  /* ----- Wheel zoom (non-passive native listener via ref) -----
   * The native listener is attached once on mount; a ref keeps the
   * freshest closure so it always sees the latest `clientToView`/`zoomAt`.
   */
  React.useEffect(() => {
    wheelHandlerRef.current = (e: WheelEvent) => {
      e.preventDefault();
      const [vx, vy] = clientToView(e.clientX, e.clientY);
      const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
      zoomAt(vx, vy, factor);
    };
  });

  React.useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const handler = (e: WheelEvent) => wheelHandlerRef.current(e);
    svg.addEventListener("wheel", handler, { passive: false });
    return () => svg.removeEventListener("wheel", handler);
  }, []);

  // Since we don't use setPointerCapture (it would swallow island clicks),
  // a drag that ends outside the SVG wouldn't fire the SVG's onPointerUp.
  // This window-level cleanup guarantees stale pan/pinch state is always
  // cleared whenever ANY pointer is released or cancelled.
  React.useEffect(() => {
    const cleanup = () => {
      pointersRef.current.clear();
      lastPinchDistRef.current = null;
      dragStartRef.current = null;
    };
    window.addEventListener("pointerup", cleanup);
    window.addEventListener("pointercancel", cleanup);
    return () => {
      window.removeEventListener("pointerup", cleanup);
      window.removeEventListener("pointercancel", cleanup);
    };
  }, []);

  /* ----- Pointer handlers (pan + pinch) ----- */
  const onPointerDown = React.useCallback(
    (e: React.PointerEvent<SVGSVGElement>) => {
      const svg = svgRef.current;
      if (!svg) return;
      // NOTE: we intentionally do NOT call setPointerCapture() here.
      // Capturing the pointer on the <svg> retargets all subsequent pointer
      // events (including the synthesized `click`) to the <svg>, which would
      // break the island pins' onClick handlers. Pan/pinch are tracked via
      // SVG pointer events + a window-level pointerup cleanup below, so we
      // keep child click handling intact.
      const [vx, vy] = clientToView(e.clientX, e.clientY);
      pointersRef.current.set(e.pointerId, { x: vx, y: vy });

      if (pointersRef.current.size === 1) {
        // Begin single-pointer pan: snapshot current translate.
        setTransform((prev) => {
          dragStartRef.current = { x: vx, y: vy, tx: prev.tx, ty: prev.ty };
          return prev;
        });
      } else if (pointersRef.current.size === 2) {
        // Begin pinch: stop panning, record initial finger distance.
        dragStartRef.current = null;
        const pts = Array.from(pointersRef.current.values());
        lastPinchDistRef.current = Math.hypot(
          pts[0].x - pts[1].x,
          pts[0].y - pts[1].y
        );
      }
    },
    [clientToView]
  );

  const onPointerMove = React.useCallback(
    (e: React.PointerEvent<SVGSVGElement>) => {
      if (!pointersRef.current.has(e.pointerId)) return;
      const [vx, vy] = clientToView(e.clientX, e.clientY);
      pointersRef.current.set(e.pointerId, { x: vx, y: vy });

      if (pointersRef.current.size === 1 && dragStartRef.current) {
        // Pan: translate by the delta from the drag start.
        const start = dragStartRef.current;
        setTransform((prev) => {
          const newTx = start.tx + (vx - start.x);
          const newTy = start.ty + (vy - start.y);
          const clamped = clampPan(newTx, newTy, prev.s);
          return { tx: clamped.tx, ty: clamped.ty, s: prev.s };
        });
      } else if (pointersRef.current.size >= 2) {
        // Pinch: derive zoom factor from distance ratio, focal = midpoint.
        const pts = Array.from(pointersRef.current.values());
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        if (lastPinchDistRef.current != null && lastPinchDistRef.current > 0) {
          const factor = dist / lastPinchDistRef.current;
          const midX = (pts[0].x + pts[1].x) / 2;
          const midY = (pts[0].y + pts[1].y) / 2;
          zoomAt(midX, midY, factor);
        }
        lastPinchDistRef.current = dist;
      }
    },
    [clientToView, zoomAt]
  );

  const onPointerUp = React.useCallback(
    (e: React.PointerEvent<SVGSVGElement>) => {
      pointersRef.current.delete(e.pointerId);
      if (pointersRef.current.size < 2) {
        lastPinchDistRef.current = null;
      }
      if (pointersRef.current.size === 1) {
        // Resume single-pointer pan with the remaining finger.
        const remaining = Array.from(pointersRef.current.values())[0];
        setTransform((prev) => {
          dragStartRef.current = {
            x: remaining.x,
            y: remaining.y,
            tx: prev.tx,
            ty: prev.ty,
          };
          return prev;
        });
      } else if (pointersRef.current.size === 0) {
        dragStartRef.current = null;
      }
    },
    []
  );

  /* ----- Hint auto-fade ----- */
  React.useEffect(() => {
    const t = setTimeout(() => setHintVisible(false), 5000);
    return () => clearTimeout(t);
  }, []);

  /* ----- Tooltip position (viewBox coords, post-transform) ----- */
  const tooltipPos = React.useMemo(() => {
    if (!hovered) return null;
    const [cx, cy] = toSvg(hovered.x, hovered.y);
    return {
      x: transform.tx + transform.s * cx,
      y: transform.ty + transform.s * cy,
    };
  }, [hovered, transform]);

  /* ----- Selection wrapper ----- */
  const handleSelect = React.useCallback(
    (id: string) => {
      setSelectedIslandId(id);
    },
    [setSelectedIslandId]
  );

  /* ----- Render ----- */
  return (
    <div className="section-card overflow-hidden">
      <div className="relative w-full h-[70vh] min-h-[440px] sm:h-auto sm:aspect-[2/1]">
        {/* ===== SVG Map ===== */}
        <svg
          ref={svgRef}
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          preserveAspectRatio="xMidYMid meet"
          className="block h-full w-full touch-none select-none"
          role="img"
          aria-label="Interactive map of the Grand Line showing 24 islands from Loguetown to Laugh Tale. Drag to pan, pinch or scroll to zoom, tap an island for details."
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onMouseLeave={() => setHovered(null)}
        >
          <defs>
            {/* Ocean gradient */}
            <linearGradient id="glm-ocean" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                style={{ stopColor: "var(--ocean)", stopOpacity: 0.12 }}
              />
              <stop
                offset="50%"
                style={{ stopColor: "var(--ocean)", stopOpacity: 0.28 }}
              />
              <stop
                offset="100%"
                style={{ stopColor: "var(--ocean)", stopOpacity: 0.55 }}
              />
            </linearGradient>

            {/* Red Line band gradient */}
            <linearGradient id="glm-redline" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7c2d12" stopOpacity={0.55} />
              <stop offset="50%" stopColor="#92400e" stopOpacity={0.92} />
              <stop offset="100%" stopColor="#7c2d12" stopOpacity={0.55} />
            </linearGradient>

            {/* Red Line diagonal hatch */}
            <pattern
              id="glm-redline-hatch"
              patternUnits="userSpaceOnUse"
              width="8"
              height="8"
              patternTransform="rotate(35)"
            >
              <rect width="8" height="8" fill="transparent" />
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="8"
                stroke="#5b1a08"
                strokeWidth="2"
                opacity="0.4"
              />
            </pattern>

            {/* Faint wave pattern */}
            <pattern
              id="glm-waves"
              patternUnits="userSpaceOnUse"
              width="60"
              height="22"
            >
              <path
                d="M 0 11 q 15 -10 30 0 t 30 0"
                fill="none"
                stroke="var(--ocean)"
                strokeWidth="0.6"
                opacity="0.18"
              />
            </pattern>

            {/* Soft glow filter for the route */}
            <filter
              id="glm-glow"
              x="-30%"
              y="-30%"
              width="160%"
              height="160%"
            >
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Background ocean */}
          <rect
            x={0}
            y={0}
            width={VIEW_W}
            height={VIEW_H}
            fill="url(#glm-ocean)"
          />
          <rect
            x={0}
            y={0}
            width={VIEW_W}
            height={VIEW_H}
            fill="url(#glm-waves)"
          />

          {/* Transformed group: pan + zoom applied here */}
          <g
            transform={`translate(${transform.tx} ${transform.ty}) scale(${transform.s})`}
          >
            {/* Red Line bands */}
            {RED_LINE_BANDS.map((band) => {
              const [bx] = toSvg(band.x, 0);
              const bandWidth = 22;
              return (
                <g key={band.label} pointerEvents="none">
                  <rect
                    x={bx - bandWidth / 2}
                    y={0}
                    width={bandWidth}
                    height={VIEW_H}
                    fill="url(#glm-redline)"
                  />
                  <rect
                    x={bx - bandWidth / 2}
                    y={0}
                    width={bandWidth}
                    height={VIEW_H}
                    fill="url(#glm-redline-hatch)"
                  />
                  <line
                    x1={bx - bandWidth / 2}
                    y1={0}
                    x2={bx - bandWidth / 2}
                    y2={VIEW_H}
                    stroke="#3e1208"
                    strokeWidth={0.6}
                    opacity={0.6}
                  />
                  <line
                    x1={bx + bandWidth / 2}
                    y1={0}
                    x2={bx + bandWidth / 2}
                    y2={VIEW_H}
                    stroke="#3e1208"
                    strokeWidth={0.6}
                    opacity={0.6}
                  />
                  <text
                    x={bx}
                    y={20}
                    textAnchor="middle"
                    className="font-display"
                    fontSize="11"
                    fill="#fff7e8"
                    stroke="#3e1208"
                    strokeWidth="0.4"
                    style={{ paintOrder: "stroke" }}
                  >
                    {band.label}
                  </text>
                </g>
              );
            })}

            {/* Grand Line route (dashed ocean line) */}
            <path
              d={grandLinePath}
              fill="none"
              stroke="var(--ocean)"
              strokeWidth="2.4"
              strokeDasharray="6 5"
              strokeLinecap="round"
              opacity={0.85}
              filter="url(#glm-glow)"
              pointerEvents="none"
            />

            {/* Islands — staggered entrance via parent motion.g */}
            <motion.g
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.035,
                    delayChildren: 0.25,
                  },
                },
              }}
              initial="hidden"
              animate="visible"
            >
              {islands.map((island, i) => (
                <IslandPin
                  key={island.id}
                  island={island}
                  index={i}
                  selected={island.id === selectedIslandId}
                  hovered={hovered?.id === island.id}
                  onSelect={handleSelect}
                  onHover={setHovered}
                />
              ))}
            </motion.g>
          </g>

          {/* Tooltip — outside the transformed group, anchored in viewBox coords */}
          {tooltipPos && hovered && (
            <g
              pointerEvents="none"
              transform={`translate(${tooltipPos.x} ${tooltipPos.y - 18})`}
            >
              <rect
                x={-78}
                y={-26}
                width={156}
                height={24}
                rx={6}
                ry={6}
                fill="var(--card)"
                stroke="var(--border)"
                strokeWidth={1}
              />
              <text
                x={0}
                y={-10}
                textAnchor="middle"
                fontSize="12"
                className="font-display"
                fill="var(--foreground)"
                style={{ fontWeight: 600 }}
              >
                {hovered.name}
              </text>
            </g>
          )}
        </svg>

        {/* ===== Zoom controls (top-right) ===== */}
        <div className="absolute right-3 top-3 z-20 flex flex-col gap-1.5">
          <Button
            type="button"
            variant="secondary"
            size="icon"
            className="h-11 w-11 bg-card/95 shadow-md"
            onClick={() => zoomFromCenter(ZOOM_STEP)}
            aria-label="Zoom in"
          >
            <Plus className="h-5 w-5" />
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="icon"
            className="h-11 w-11 bg-card/95 shadow-md"
            onClick={() => zoomFromCenter(1 / ZOOM_STEP)}
            aria-label="Zoom out"
          >
            <Minus className="h-5 w-5" />
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="icon"
            className="h-11 w-11 bg-card/95 shadow-md"
            onClick={resetView}
            aria-label="Reset view"
          >
            <RotateCcw className="h-4 w-4" />
          </Button>
          <div className="mt-0.5 rounded-md bg-card/95 px-1.5 py-1 text-center text-[10px] font-medium text-muted-foreground shadow-sm">
            {Math.round(transform.s * 100)}%
          </div>
        </div>

        {/* ===== Legend (top-left, collapsible on mobile) ===== */}
        <div className="absolute left-3 top-3 z-20 w-[180px] max-w-[60vw]">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            className="h-9 w-full justify-between bg-card/95 px-3 text-xs font-medium shadow-md md:hidden"
            onClick={() => setLegendOpen((v) => !v)}
            aria-expanded={legendOpen}
            aria-controls="glm-legend"
          >
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" /> Legend
            </span>
            <ChevronDown
              className={cn(
                "h-3.5 w-3.5 transition-transform",
                legendOpen && "rotate-180"
              )}
            />
          </Button>
          <div
            id="glm-legend"
            className={cn(
              "mt-1 max-h-[60vh] overflow-y-auto rounded-md border border-border bg-card/95 p-2 text-xs shadow-md op-scroll",
              "hidden md:block",
              legendOpen && "block"
            )}
          >
            <p className="mb-1.5 flex items-center gap-1.5 font-display text-[11px] uppercase tracking-wider text-gold">
              <Compass className="h-3 w-3" /> Sagas
            </p>
            <ul className="grid grid-cols-1 gap-1">
              {SAGA_LIST.map((saga) => (
                <li
                  key={saga}
                  className="flex items-center gap-1.5 leading-tight"
                >
                  <span
                    className="inline-block h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-black/20"
                    style={{ backgroundColor: sagaColor(saga) }}
                  />
                  <span className="truncate text-foreground/90">{saga}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ===== Hint (bottom-center, fades after 5s) ===== */}
        <AnimatePresence>
          {hintVisible && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.4 }}
              className="pointer-events-none absolute bottom-3 left-1/2 z-20 -translate-x-1/2 rounded-full border border-border bg-card/90 px-3 py-1.5 text-xs text-muted-foreground shadow-md"
            >
              <span className="flex items-center gap-1.5">
                <Anchor className="h-3 w-3 text-gold" />
                Drag to pan • Pinch / scroll to zoom
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ===== Detail panel (right side / full-width on mobile) ===== */}
        <AnimatePresence>
          {selectedIsland && (
            <motion.div
              key="glm-detail-panel"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="absolute inset-y-0 right-0 z-30 flex w-full flex-col border-l border-border bg-card/95 backdrop-blur-sm sm:w-[360px]"
              role="dialog"
              aria-label={`Details: ${selectedIsland.name}`}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-2 border-b border-border p-4">
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-display text-lg font-bold leading-tight text-foreground">
                    {selectedIsland.name}
                  </h3>
                  <Badge
                    variant="outline"
                    className="w-fit border-0 px-2 py-0.5 text-[11px] font-medium text-white"
                    style={{
                      backgroundColor: sagaColor(selectedIsland.saga),
                    }}
                  >
                    {selectedIsland.saga} Saga
                  </Badge>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 shrink-0"
                  onClick={() => setSelectedIslandId(null)}
                  aria-label="Close details"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              {/* Body */}
              <div className="op-scroll flex-1 overflow-y-auto p-4">
                <motion.div
                  key={selectedIsland.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22 }}
                  className="flex flex-col gap-4"
                >
                  <DetailSection
                    icon={<MapPin className="h-3.5 w-3.5" />}
                    label="Island"
                  >
                    <p className="text-sm leading-relaxed text-foreground/85">
                      {selectedIsland.description}
                    </p>
                  </DetailSection>

                  <DetailSection
                    icon={<Compass className="h-3.5 w-3.5" />}
                    label="Canonical Event"
                  >
                    <p className="text-sm leading-relaxed text-foreground/85">
                      {selectedIsland.canonical}
                    </p>
                  </DetailSection>

                  <DetailSection
                    icon={<Anchor className="h-3.5 w-3.5" />}
                    label="Log Pose"
                  >
                    <p className="text-sm leading-relaxed text-foreground/85">
                      {selectedIsland.log}
                    </p>
                  </DetailSection>

                  <div className="flex items-center justify-between rounded-md border border-border bg-secondary/40 px-3 py-2 text-xs">
                    <span className="text-muted-foreground">Position</span>
                    <span className="font-mono text-foreground/80">
                      x: {selectedIsland.x} · y: {selectedIsland.y}
                    </span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Small subcomponent for detail panel sections                        */
/* ------------------------------------------------------------------ */

function DetailSection({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-gold">
        {icon}
        <span>{label}</span>
      </div>
      {children}
    </div>
  );
}
