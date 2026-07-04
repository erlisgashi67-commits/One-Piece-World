"use client";

import { motion } from "framer-motion";

/**
 * Den Den Mushi — the iconic One Piece snail-transceiver, here repurposed as a
 * loading spinner. Pure SVG + Framer Motion, no assets required.
 */
export function DenDenMushiLoader({
  size = 56,
  label = "Transmitting…",
  showLabel = true,
}: {
  size?: number;
  label?: string;
  showLabel?: boolean;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        role="img"
        aria-label="Den Den Mushi loader"
        animate={{ rotate: [0, -8, 8, -8, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* shell */}
        <circle cx="34" cy="38" r="18" fill="#0e7490" stroke="#082f3c" strokeWidth="2" />
        <circle cx="34" cy="38" r="18" fill="url(#shellGrad)" />
        <path
          d="M34 38 m-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0"
          fill="none"
          stroke="#f4c430"
          strokeWidth="1.5"
          opacity="0.8"
        />
        <circle cx="34" cy="38" r="3" fill="#f4c430" />
        {/* body */}
        <ellipse cx="18" cy="44" rx="9" ry="6" fill="#22c55e" stroke="#064e3b" strokeWidth="1.5" />
        {/* eye stalks */}
        <line x1="20" y1="40" x2="14" y2="30" stroke="#064e3b" strokeWidth="2" strokeLinecap="round" />
        <line x1="26" y1="38" x2="22" y2="26" stroke="#064e3b" strokeWidth="2" strokeLinecap="round" />
        <circle cx="14" cy="29" r="3" fill="#22c55e" stroke="#064e3b" strokeWidth="1.5" />
        <circle cx="22" cy="25" r="3" fill="#22c55e" stroke="#064e3b" strokeWidth="1.5" />
        <circle cx="14" cy="29" r="1" fill="#064e3b" />
        <circle cx="22" cy="25" r="1" fill="#064e3b" />
        <defs>
          <radialGradient id="shellGrad" cx="0.4" cy="0.35" r="0.8">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="60%" stopColor="#0e7490" />
            <stop offset="100%" stopColor="#082f3c" />
          </radialGradient>
        </defs>
      </motion.svg>
      {showLabel && (
        <motion.p
          className="font-display text-xs tracking-[0.25em] text-muted-foreground uppercase"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          {label}
        </motion.p>
      )}
    </div>
  );
}
