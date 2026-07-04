"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * ParchmentCard — a warm parchment-textured surface for thematic content blocks.
 */
export const ParchmentCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "parchment wanted-edge rounded-xl relative overflow-hidden",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});
ParchmentCard.displayName = "ParchmentCard";
