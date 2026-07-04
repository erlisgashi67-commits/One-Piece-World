"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * OpSection — consistent vertical section wrapper with an id anchor for nav
 * scrolling, max-width container, and scroll-margin so the sticky navbar
 * doesn't overlap the heading.
 */
export function OpSection({
  id,
  children,
  className,
  containerClassName,
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
}) {
  return (
    <section
      id={`section-${id}`}
      className={cn("scroll-mt-20 py-14 sm:py-20", className)}
    >
      <div className={cn("mx-auto max-w-7xl px-4 sm:px-6", containerClassName)}>
        {children}
      </div>
    </section>
  );
}
