"use client";

import * as React from "react";
import { Github, Anchor, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border/60 bg-background/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-8 text-center sm:px-6 md:flex-row md:justify-between md:text-left">
        <div className="flex items-center gap-2">
          <Anchor className="h-5 w-5 text-gold" />
          <p className="font-display text-sm">
            <span className="font-pirata text-base">One Piece World</span>{" "}
            <span className="text-muted-foreground">— an open-source fan project.</span>
          </p>
        </div>

        <p className="max-w-xl text-xs text-muted-foreground">
          Fan-made for educational & non-commercial use. One Piece and all related
          characters are trademarks of Eiichiro Oda / Shueisha. This project is not
          affiliated with or endorsed by the rights holders.
        </p>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/your-username/one-piece-world"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-gold transition-colors"
          >
            <Github className="h-4 w-4" /> GitHub
          </a>
          <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
            Built with <Heart className="h-4 w-4 text-crimson fill-crimson" /> &amp; Next.js
          </span>
        </div>
      </div>
    </footer>
  );
}
