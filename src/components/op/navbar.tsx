"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Moon, Sun, Skull, Github } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import { useOnePieceStore, type SectionId } from "@/store/use-onepiece-store";
import { VisuallyHidden } from "@/lib/a11y";

const NAV: { id: SectionId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "grand-line", label: "Grand Line" },
  { id: "network", label: "Network" },
  { id: "bounties", label: "Bounties" },
  { id: "devil-fruits", label: "Devil Fruits" },
];

export function Navbar() {
  const { activeSection, setActiveSection } = useOnePieceStore();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  const go = (id: SectionId) => {
    setActiveSection(id);
    setOpen(false);
    const el = document.getElementById(`section-${id}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Brand */}
        <button
          onClick={() => go("home")}
          className="group flex items-center gap-2"
          aria-label="One Piece World home"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-gold to-ocean text-background shadow-md">
            <Skull className="h-5 w-5" />
          </span>
          <span className="font-pirata text-xl leading-none text-foreground tracking-wide">
            One Piece<span className="text-gold"> World</span>
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              className={cn(
                "relative rounded-md px-3 py-2 font-display text-sm font-medium tracking-wide transition-colors",
                activeSection === item.id
                  ? "text-gold"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-gradient-to-r from-gold to-ocean"
                />
              )}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          {mounted && (
            <Button
              variant="ghost"
              size="icon"
              aria-label="Toggle theme"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          )}
          <Button variant="ghost" size="icon" asChild aria-label="GitHub repository">
            <a href="https://github.com/your-username/one-piece-world" target="_blank" rel="noreferrer">
              <Github className="h-5 w-5" />
            </a>
          </Button>

          {/* Mobile menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 bg-card">
              <VisuallyHidden>
                <SheetTitle>Navigation</SheetTitle>
              </VisuallyHidden>
              <div className="mt-6 flex flex-col gap-1">
                {NAV.map((item) => (
                  <SheetClose asChild key={item.id}>
                    <button
                      onClick={() => go(item.id)}
                      className={cn(
                        "rounded-md px-3 py-3 text-left font-display text-base",
                        activeSection === item.id
                          ? "bg-secondary text-gold"
                          : "text-foreground hover:bg-secondary"
                      )}
                    >
                      {item.label}
                    </button>
                  </SheetClose>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
