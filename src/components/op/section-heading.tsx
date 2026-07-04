"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * SectionHeading — engraved-stone style heading with an icon, kicker and subtitle.
 * Animates into view on scroll.
 */
export function SectionHeading({
  kicker,
  title,
  subtitle,
  icon,
  align = "center",
  className,
}: {
  kicker?: string;
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "flex flex-col gap-2",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {kicker && (
        <span className="font-display text-xs tracking-[0.35em] uppercase text-gold">
          {icon ? <span className="inline-flex items-center gap-2">{icon}{kicker}</span> : kicker}
        </span>
      )}
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "max-w-2xl text-sm sm:text-base text-muted-foreground",
            align === "center" ? "mx-auto" : ""
          )}
        >
          {subtitle}
        </p>
      )}
      <div className="mt-1 h-1 w-24 rounded-full bg-gradient-to-r from-gold via-ocean to-transparent" />
    </motion.div>
  );
}
