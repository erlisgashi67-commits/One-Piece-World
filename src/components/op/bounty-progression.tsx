"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Line,
  LineChart,
  ReferenceArea,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { TooltipProps } from "recharts";
import { Activity, TrendingUp } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  arcs,
  bountyProgression,
  formatBounty,
  type BountySeries,
} from "@/data/onepiece";

/* ------------------------------------------------------------------ */
/* Constants & derived data                                            */
/* ------------------------------------------------------------------ */

/** The arc that marks the 2-year timeskip — highlighted on the line chart. */
const TIMESKIP_ARC = "Timeskip";

/** Latest arc — used for the "current bounties" bar chart. */
const LATEST_ARC = arcs[arcs.length - 1] ?? "Wano";

/** Comfortable headroom for log-scale Y-axis (just above the highest bounty). */
const LOG_DOMAIN_MAX = 5_500_000_000;

/** Explicit ticks for the log-scale Y-axis (1M → 1B+), keeps labels readable. */
const LOG_TICKS = [1_000_000, 10_000_000, 100_000_000, 1_000_000_000];

/** Look up a series by its characterId (used by the custom tooltip). */
const SERIES_BY_ID: Record<string, BountySeries> = Object.fromEntries(
  bountyProgression.map((s) => [s.characterId, s]),
);

/** A row in the line-chart dataset: arc + each character's bounty (null = none yet).
 *  The index signature lets Recharts read each characterId key as a number | null. */
type LineRow = { arc: string; [key: string]: string | number | null };

/** Build one row per arc with every character's bounty at that arc. */
const LINE_DATA: LineRow[] = arcs.map((arc) => {
  const row: LineRow = { arc };
  for (const series of bountyProgression) {
    const point = series.points.find((p) => p.arc === arc);
    const value = point ? point.bounty : 0;
    // 0 means "no bounty yet" — render as a gap so the line starts when the
    // character actually gets a price on their head.
    row[series.characterId] = value === 0 ? null : value;
  }
  return row;
});

/* ------------------------------------------------------------------ */
/* Custom tooltip for the line chart                                   */
/* ------------------------------------------------------------------ */

function BountyTooltip({
  active,
  payload,
  label,
}: TooltipProps<number, string>) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="rounded-lg border border-border bg-card/95 p-3 shadow-lg backdrop-blur-sm">
      <p className="mb-2 font-display text-sm font-semibold text-foreground">
        {label}
      </p>
      <ul className="space-y-1">
        {payload.map((entry) => {
          const id = String(entry.dataKey ?? "");
          const series = SERIES_BY_ID[id];
          if (!series) return null;
          const value = typeof entry.value === "number" ? entry.value : 0;
          return (
            <li
              key={id}
              className="flex items-center gap-2 text-xs"
            >
              <span
                className="inline-block h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: series.color }}
              />
              <span className="text-foreground">{series.name}</span>
              <span className="ml-auto text-muted-foreground">
                {value > 0 ? `${value.toLocaleString()} ฿` : "—"}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Custom tooltip for the bar chart                                    */
/* ------------------------------------------------------------------ */

function BarTooltip({
  active,
  payload,
}: TooltipProps<number, string>) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0];
  const row = (item?.payload ?? {}) as { name?: string; color?: string };
  const value = typeof item?.value === "number" ? item.value : 0;
  return (
    <div className="rounded-lg border border-border bg-card/95 p-2 shadow-lg backdrop-blur-sm">
      <p className="flex items-center gap-2 text-xs text-foreground">
        {row.color && (
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ backgroundColor: row.color }}
          />
        )}
        <span className="font-semibold">{row.name ?? ""}</span>
        <span className="ml-2 text-muted-foreground">
          {value > 0 ? `${value.toLocaleString()} ฿` : "—"}
        </span>
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Character toggle chip                                               */
/* ------------------------------------------------------------------ */

function CharacterChip({
  series,
  enabled,
  onToggle,
  index,
}: {
  series: BountySeries;
  enabled: boolean;
  onToggle: () => void;
  index: number;
}) {
  return (
    <motion.button
      type="button"
      aria-pressed={enabled}
      onClick={onToggle}
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.3, delay: index * 0.05, ease: "easeOut" }}
      whileTap={{ scale: 0.95 }}
      className={[
        "inline-flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
        enabled
          ? "border-border bg-card text-foreground shadow-sm"
          : "border-border/50 bg-muted/30 text-muted-foreground opacity-60 hover:opacity-100",
      ].join(" ")}
    >
      <span
        className="inline-block h-2.5 w-2.5 rounded-full ring-1 ring-inset ring-black/10"
        style={{
          backgroundColor: enabled ? series.color : "var(--muted-foreground)",
        }}
      />
      <span className={enabled ? "" : "line-through"}>{series.name}</span>
    </motion.button>
  );
}

/* ------------------------------------------------------------------ */
/* Main component                                                      */
/* ------------------------------------------------------------------ */

export function BountyProgression() {
  // Every character is enabled by default.
  const [enabledIds, setEnabledIds] = React.useState<Set<string>>(
    () => new Set(bountyProgression.map((s) => s.characterId)),
  );
  // Linear scale by default — log is opt-in (bounties span 30M → 3B).
  const [logScale, setLogScale] = React.useState(false);
  // Scrubber starts on the latest arc (Wano) so the readout shows "now".
  const [scrubIndex, setScrubIndex] = React.useState<number>(arcs.length - 1);

  const toggleId = React.useCallback((id: string) => {
    setEnabledIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const scrubArc = arcs[scrubIndex] ?? LATEST_ARC;

  const visibleSeries = React.useMemo(
    () => bountyProgression.filter((s) => enabledIds.has(s.characterId)),
    [enabledIds],
  );

  // Wano bounties for the bar chart — sorted descending so the biggest
  // price is on top.
  const wanoData = React.useMemo(() => {
    return bountyProgression
      .filter((s) => enabledIds.has(s.characterId))
      .map((s) => {
        const point = s.points.find((p) => p.arc === LATEST_ARC);
        return {
          name: s.name,
          characterId: s.characterId,
          color: s.color,
          bounty: point ? point.bounty : 0,
        };
      })
      .sort((a, b) => b.bounty - a.bounty);
  }, [enabledIds]);

  // Live readout list for the arc the scrubber is currently on.
  const scrubReadout = React.useMemo(() => {
    return bountyProgression
      .filter((s) => enabledIds.has(s.characterId))
      .map((s) => {
        const point = s.points.find((p) => p.arc === scrubArc);
        return {
          name: s.name,
          color: s.color,
          bounty: point ? point.bounty : 0,
        };
      })
      .sort((a, b) => b.bounty - a.bounty);
  }, [enabledIds, scrubArc]);

  const hasSelection = visibleSeries.length > 0;

  return (
    <div
      className="section-card p-4 sm:p-6"
      role="region"
      aria-label="Bounty progression charts"
    >
      {/* ---------------- Header row: chips + scale toggle ---------------- */}
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="op-scroll flex max-w-full flex-wrap gap-2"
          role="group"
          aria-label="Toggle characters"
        >
          {bountyProgression.map((series, i) => (
            <CharacterChip
              key={series.characterId}
              series={series}
              enabled={enabledIds.has(series.characterId)}
              onToggle={() => toggleId(series.characterId)}
              index={i}
            />
          ))}
        </div>

        <Button
          type="button"
          variant={logScale ? "default" : "outline"}
          size="sm"
          aria-pressed={logScale}
          onClick={() => setLogScale((v) => !v)}
          className="shrink-0 font-display tracking-wide"
        >
          <Activity className="h-3.5 w-3.5" />
          {logScale ? "Log scale" : "Linear scale"}
        </Button>
      </div>

      {/* ---------------- Charts grid ---------------- */}
      <div className="grid gap-6 md:grid-cols-[1.4fr_1fr]">
        {/* ---------- LEFT: line chart ---------- */}
        <div className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between gap-2">
            <p className="font-display text-sm text-muted-foreground">
              Bounty (Berries ฿) by arc
            </p>
            <p className="text-xs text-muted-foreground">
              {visibleSeries.length}/{bountyProgression.length} shown
            </p>
          </div>

          <div
            className="relative h-[320px] w-full"
            role="img"
            aria-label="Animated line chart showing each character's bounty progression across the East Blue, Alabasta, Skypiea, Enies Lobby, Timeskip, Dressrosa, Whole Cake and Wano arcs"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={LINE_DATA}
                margin={{ top: 10, right: 16, bottom: 4, left: 4 }}
              >
                <CartesianGrid
                  stroke="var(--border)"
                  strokeDasharray="3 3"
                  vertical={false}
                />
                <XAxis
                  dataKey="arc"
                  stroke="var(--muted-foreground)"
                  tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                  tickLine={false}
                  axisLine={{ stroke: "var(--border)" }}
                  interval={0}
                  angle={-12}
                  textAnchor="end"
                  height={48}
                />
                <YAxis
                  stroke="var(--muted-foreground)"
                  tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                  width={48}
                  scale={logScale ? "log" : "linear"}
                  domain={logScale ? [1, LOG_DOMAIN_MAX] : [0, "auto"]}
                  allowDataOverflow={logScale}
                  ticks={logScale ? LOG_TICKS : undefined}
                  tickFormatter={(v: number) =>
                    v === 0 ? "0" : formatBounty(Number(v))
                  }
                />
                <Tooltip
                  content={<BountyTooltip />}
                  cursor={{
                    stroke: "var(--gold)",
                    strokeDasharray: "3 3",
                    strokeWidth: 1,
                  }}
                />

                {/* Timeskip band — subtle gold shade between Enies Lobby and
                    the Timeskip tick, marking the 2-year time jump. */}
                <ReferenceArea
                  x1="Enies Lobby"
                  x2={TIMESKIP_ARC}
                  fill="var(--gold)"
                  fillOpacity={0.1}
                  stroke="transparent"
                />
                <ReferenceLine
                  x={TIMESKIP_ARC}
                  stroke="var(--gold)"
                  strokeDasharray="4 4"
                  strokeOpacity={0.7}
                  label={{
                    value: "Timeskip",
                    fill: "var(--gold)",
                    fontSize: 10,
                    position: "insideTopRight",
                  }}
                />

                {/* Scrubber reference line — follows the slider. */}
                {scrubArc !== TIMESKIP_ARC && (
                  <ReferenceLine
                    x={scrubArc}
                    stroke="var(--ocean)"
                    strokeDasharray="2 4"
                    strokeOpacity={0.9}
                  />
                )}

                {visibleSeries.map((s) => (
                  <Line
                    key={s.characterId}
                    type="monotone"
                    dataKey={s.characterId}
                    name={s.name}
                    stroke={s.color}
                    strokeWidth={2.5}
                    dot={{ r: 2.5, fill: s.color, strokeWidth: 0 }}
                    activeDot={{
                      r: 5,
                      fill: s.color,
                      stroke: "var(--card)",
                      strokeWidth: 2,
                    }}
                    isAnimationActive
                    animationDuration={800}
                    animationEasing="ease-out"
                    connectNulls={false}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>

            {!hasSelection && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <p className="rounded-md bg-card/80 px-3 py-1.5 text-sm text-muted-foreground">
                  Toggle a character above to plot their bounty.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* ---------- RIGHT: bar chart + scrubber ---------- */}
        <div className="flex flex-col gap-5">
          {/* Current bounties bar chart */}
          <div className="flex flex-col gap-2">
            <p className="font-display text-sm text-muted-foreground">
              Current bounties — <span className="text-gold">{LATEST_ARC}</span>
            </p>
            <div
              className="relative h-[260px] w-full"
              role="img"
              aria-label={`Horizontal bar chart of the characters' current bounties at ${LATEST_ARC}, sorted from highest to lowest`}
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={wanoData}
                  layout="vertical"
                  margin={{ top: 4, right: 56, bottom: 4, left: 4 }}
                >
                  <XAxis type="number" hide domain={[0, LOG_DOMAIN_MAX]} />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={64}
                    stroke="var(--muted-foreground)"
                    tick={{ fill: "var(--foreground)", fontSize: 12 }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: "var(--muted)", fillOpacity: 0.4 }}
                    content={<BarTooltip />}
                  />
                  <Bar
                    dataKey="bounty"
                    radius={6}
                    isAnimationActive
                    animationDuration={700}
                    animationEasing="ease-out"
                  >
                    {wanoData.map((entry) => (
                      <Cell key={entry.characterId} fill={entry.color} />
                    ))}
                    <LabelList
                      dataKey="bounty"
                      position="right"
                      formatter={(v: number) => formatBounty(Number(v))}
                      style={{
                        fill: "var(--foreground)",
                        fontSize: 11,
                        fontWeight: 600,
                      }}
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>

              {!hasSelection && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <p className="rounded-md bg-card/80 px-3 py-1.5 text-sm text-muted-foreground">
                    Toggle a character to compare bounties.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* ---------------- Arc scrubber ---------------- */}
          <div className="rounded-xl border border-border bg-card/60 p-3 sm:p-4">
            <div className="mb-3 flex items-baseline justify-between gap-2">
              <span
                id="arc-scrubber-label"
                className="font-display text-[11px] uppercase tracking-[0.2em] text-gold"
              >
                <TrendingUp className="mr-1 inline h-3 w-3 align-[-2px]" />
                Scrub through the saga
              </span>
              <span className="font-display text-sm font-semibold text-foreground">
                {scrubArc}
              </span>
            </div>

            {/* Native range input — fully keyboard-accessible and
                announceable via aria-valuetext. */}
            <input
              type="range"
              min={0}
              max={arcs.length - 1}
              step={1}
              value={scrubIndex}
              onChange={(e) => setScrubIndex(Number(e.target.value))}
              aria-label="Scrub through the saga"
              aria-labelledby="arc-scrubber-label"
              aria-valuetext={scrubArc}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-muted
                [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4
                [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full
                [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-gold
                [&::-webkit-slider-thumb]:bg-gold [&::-webkit-slider-thumb]:shadow-sm
                [&::-webkit-slider-thumb]:transition-transform
                [&::-webkit-slider-thumb]:hover:scale-110
                [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4
                [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2
                [&::-moz-range-thumb]:border-gold [&::-moz-range-thumb]:bg-gold
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            />

            {/* Arc tick labels (hidden on very small screens to avoid clutter) */}
            <div className="mt-1.5 hidden justify-between sm:flex">
              {arcs.map((a) => (
                <span
                  key={a}
                  className="flex-1 truncate text-center text-[9px] leading-none text-muted-foreground"
                  title={a}
                >
                  {a}
                </span>
              ))}
            </div>

            {/* Live readout list — updates as the slider moves. */}
            <ul
              className="op-scroll mt-3 max-h-44 space-y-1 overflow-y-auto pr-1"
              aria-live="polite"
              aria-label={`Bounty readout at ${scrubArc}`}
            >
              <li className="text-xs font-medium text-muted-foreground">
                At <span className="text-foreground">{scrubArc}</span>:
              </li>
              {scrubReadout.length === 0 ? (
                <li className="text-xs text-muted-foreground">
                  No characters selected.
                </li>
              ) : (
                scrubReadout.map((r) => (
                  <li
                    key={r.name}
                    className="flex items-center gap-2 text-xs text-foreground"
                  >
                    <span
                      className="inline-block h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: r.color }}
                    />
                    <span>{r.name}</span>
                    <span className="ml-auto font-mono text-muted-foreground">
                      {r.bounty > 0
                        ? `${r.bounty.toLocaleString()} ฿`
                        : "—"}
                    </span>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
