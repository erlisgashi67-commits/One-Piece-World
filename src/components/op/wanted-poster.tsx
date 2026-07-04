"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { formatBounty, type Character } from "@/data/onepiece";

/**
 * WantedPoster — a weathered One Piece bounty poster card.
 * Pure CSS + SVG texture, no image assets required.
 */
export function WantedPoster({
  character,
  className,
  compact = false,
}: {
  character: Character;
  className?: string;
  compact?: boolean;
}) {
  const initials = character.name
    .split(" ")
    .slice(-2)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <motion.div
      whileHover={{ y: -4, rotate: -0.6 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      className={cn(
        "parchment wanted-edge relative flex flex-col rounded-md overflow-hidden",
        compact ? "p-3" : "p-5",
        className
      )}
    >
      {/* burnt corner accents */}
      <div className="pointer-events-none absolute -top-6 -right-6 h-12 w-12 rounded-full bg-[#5a3a1a]/30 blur-md" />
      <div className="pointer-events-none absolute -bottom-6 -left-6 h-12 w-12 rounded-full bg-[#5a3a1a]/30 blur-md" />

      {/* WANTED header */}
      <div className="text-center">
        <p className="font-pirata tracking-[0.3em] text-[#7a1d1d] text-2xl sm:text-3xl leading-none">
          WANTED
        </p>
        <p className="font-display text-[10px] tracking-[0.35em] text-[#5a3a1a]/80 mt-1">
          DEAD OR ALIVE
        </p>
      </div>

      {/* mugshot placeholder */}
      <div className="relative mx-auto mt-3 mb-3 aspect-[3/4] w-full max-w-[180px] overflow-hidden rounded-sm border-2 border-[#5a3a1a]/60 bg-gradient-to-b from-[#cbb98a] to-[#9a7a44]">
        <div className="absolute inset-0 grid place-items-center">
          <span className="font-pirata text-5xl text-[#3a2410]/80">{initials}</span>
        </div>
        {/* horizontal prison-line overlay */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(0,0,0,0.25) 0 2px, transparent 2px 8px)",
          }}
        />
        {/* bounty stamp */}
        {character.bounty > 0 && (
          <div className="absolute bottom-1 right-1 rotate-[-8deg]">
            <span className="rounded border-2 border-[#7a1d1d] px-1.5 py-0.5 font-display text-[10px] font-bold text-[#7a1d1d] bg-[#f4e4bc]/70">
              {formatBounty(character.bounty)}฿
            </span>
          </div>
        )}
      </div>

      {/* name + bounty */}
      <div className="text-center">
        <p className="font-display text-base sm:text-lg font-bold text-[#2a1a10] leading-tight">
          {character.name}
        </p>
        <p className="font-display text-[10px] tracking-[0.2em] uppercase text-[#5a3a1a]/80">
          “{character.epithet}”
        </p>
        <div className="mt-2 border-t border-dashed border-[#5a3a1a]/40 pt-2">
          <p className="font-pirata text-lg sm:text-xl text-[#7a1d1d]">
            {character.bounty > 0 ? `${formatBounty(character.bounty)}` : "NO BOUNTY"}
          </p>
          <p className="font-display text-[9px] tracking-[0.3em] text-[#5a3a1a]/70">
            BERRIES
          </p>
        </div>
      </div>
    </motion.div>
  );
}
