"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Compass, ScrollText, ChevronDown, Anchor } from "lucide-react";
import { Button } from "@/components/ui/button";
import { characters, islands, devilFruits, arcs } from "@/data/onepiece";
import { useOnePieceStore } from "@/store/use-onepiece-store";

const stats = [
  { label: "Characters", value: characters.length, icon: Anchor },
  { label: "Grand Line Stops", value: islands.length, icon: Compass },
  { label: "Devil Fruits", value: devilFruits.length, icon: ScrollText },
  { label: "Story Arcs", value: arcs.length, icon: ScrollText },
];

export function Hero() {
  const { setActiveSection } = useOnePieceStore();

  const scrollTo = (id: "grand-line" | "bounties") => {
    setActiveSection(id);
    document.getElementById(`section-${id}`)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative overflow-hidden">
      {/* ambient glows */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-10 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute right-1/4 top-32 h-72 w-72 rounded-full bg-ocean/10 blur-3xl" />
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center px-4 pt-16 pb-24 text-center sm:px-6 sm:pt-24 sm:pb-32">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 font-display text-[11px] uppercase tracking-[0.3em] text-gold"
        >
          <Anchor className="h-3.5 w-3.5" /> Set sail on the Grand Line
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="mt-6 font-pirata text-6xl leading-[0.95] sm:text-7xl md:text-8xl"
        >
          <span className="text-gold-gradient">ONE PIECE</span>
          <br />
          <span className="text-ocean-gradient">WORLD</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-6 max-w-2xl font-display text-base text-muted-foreground sm:text-lg"
        >
          An interactive, open-source voyage through the world of One Piece.
          Pan &amp; zoom the Grand Line, trace the bonds between pirates and Marines,
          watch bounties skyrocket arc-by-arc, and browse every Devil Fruit.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <Button
            size="lg"
            onClick={() => scrollTo("grand-line")}
            className="bg-gradient-to-r from-gold to-amber-600 text-background font-display tracking-wide hover:opacity-90"
          >
            <Compass className="mr-2 h-5 w-5" /> Explore the Grand Line
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollTo("bounties")}
            className="border-gold/50 text-foreground font-display tracking-wide hover:bg-gold/10"
          >
            <ScrollText className="mr-2 h-5 w-5" /> Track the Bounties
          </Button>
        </motion.div>

        {/* stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-14 grid w-full max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="section-card flex flex-col items-center gap-1 p-4"
            >
              <s.icon className="h-5 w-5 text-gold" />
              <span className="font-pirata text-3xl text-foreground">{s.value}</span>
              <span className="font-display text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                {s.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* scroll hint */}
        <motion.button
          onClick={() => scrollTo("grand-line")}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 6, 0] }}
          transition={{ opacity: { delay: 0.8 }, y: { duration: 1.8, repeat: Infinity } }}
          className="mt-12 inline-flex flex-col items-center gap-1 text-muted-foreground"
          aria-label="Scroll to Grand Line map"
        >
          <span className="font-display text-[10px] uppercase tracking-[0.3em]">Set sail</span>
          <ChevronDown className="h-5 w-5" />
        </motion.button>
      </div>

      {/* animated ocean waves */}
      <OceanWaves />
    </div>
  );
}

function OceanWaves() {
  return (
    <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 overflow-hidden opacity-60">
      <svg
        className="animate-op-wave absolute bottom-0 left-0 h-full w-[200%]"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path
          d="M0,60 C180,100 360,20 540,60 C720,100 900,20 1080,60 C1260,100 1440,40 1440,60 L1440,120 L0,120 Z"
          fill="url(#wave1)"
        />
        <path
          d="M0,80 C180,120 360,40 540,80 C720,120 900,40 1080,80 C1260,120 1440,60 1440,80 L1440,120 L0,120 Z"
          fill="url(#wave2)"
          opacity="0.5"
        />
        <defs>
          <linearGradient id="wave1" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#0e7490" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#0e7490" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="wave2" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#155e75" stopOpacity="0.7" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
