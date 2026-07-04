"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { Navbar } from "@/components/op/navbar";
import { Footer } from "@/components/op/footer";
import { Hero } from "@/components/op/hero";
import { OpSection } from "@/components/op/op-section";
import { SectionHeading } from "@/components/op/section-heading";
import { DenDenMushiLoader } from "@/components/op/den-den-mushi-loader";
import { Compass, Network, TrendingUp, Apple } from "lucide-react";

/**
 * The four feature sections are interactive client-side visualisations built
 * with Framer Motion + computed SVG transforms. They are loaded with
 * `ssr: false` so they NEVER render on the server — this prevents
 * hydration mismatches caused by:
 *   - Framer Motion's `motion.*` components emitting full-precision float
 *     transforms on the client that differ from the server-serialised values.
 *   - Recharts measuring the DOM (client-only) to size its SVG.
 *   - CSS `transform-style: preserve-3d` flip cards needing a real DOM.
 * These components have no SEO content, so client-only rendering is the
 * correct architecture. A themed Den Den Mushi loader shows until each mounts.
 */
const GrandLineMap = dynamic(
  () => import("@/components/op/grand-line-map").then((m) => m.GrandLineMap),
  {
    ssr: false,
    loading: () => <FeatureFallback label="Charting the Grand Line…" />,
  }
);
const CharacterNetwork = dynamic(
  () => import("@/components/op/character-network").then((m) => m.CharacterNetwork),
  {
    ssr: false,
    loading: () => <FeatureFallback label="Tracing the bonds…" />,
  }
);
const BountyProgression = dynamic(
  () => import("@/components/op/bounty-progression").then((m) => m.BountyProgression),
  {
    ssr: false,
    loading: () => <FeatureFallback label="Tallying the bounties…" />,
  }
);
const DevilFruitEncyclopedia = dynamic(
  () =>
    import("@/components/op/devil-fruit-encyclopedia").then(
      (m) => m.DevilFruitEncyclopedia
    ),
  {
    ssr: false,
    loading: () => <FeatureFallback label="Cataloguing Devil Fruits…" />,
  }
);

/** Themed loading placeholder shown while each dynamic section mounts. */
function FeatureFallback({ label }: { label: string }) {
  return (
    <div className="section-card grid min-h-[420px] place-items-center">
      <DenDenMushiLoader label={label} />
    </div>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero / Home */}
        <OpSection id="home" className="py-0" containerClassName="max-w-7xl">
          <Hero />
        </OpSection>

        {/* Grand Line Map */}
        <OpSection id="grand-line">
          <SectionHeading
            align="left"
            kicker="The Voyage"
            title="Interactive Grand Line Map"
            subtitle="Pan, zoom, and tap islands to relive the Straw Hats' journey from Loguetown to Laugh Tale. Pinch to zoom on mobile."
            icon={<Compass className="h-3.5 w-3.5" />}
          />
          <div className="mt-8">
            <GrandLineMap />
          </div>
        </OpSection>

        {/* Character Network */}
        <OpSection id="network" className="bg-secondary/30">
          <SectionHeading
            align="left"
            kicker="The Bonds"
            title="Character Relationship Network"
            subtitle="An interactive graph of the alliances, bloodlines, rivalries and vendettas connecting Straw Hats, Emperors, Warlords and Marines."
            icon={<Network className="h-3.5 w-3.5" />}
          />
          <div className="mt-8">
            <CharacterNetwork />
          </div>
        </OpSection>

        {/* Bounty Progression */}
        <OpSection id="bounties">
          <SectionHeading
            align="left"
            kicker="The Price on Their Heads"
            title="Bounty Progression by Arc"
            subtitle="Watch the Straw Hats' bounties climb from East Blue to Wano — animated, arc-by-arc. Toggle crew members to compare."
            icon={<TrendingUp className="h-3.5 w-3.5" />}
          />
          <div className="mt-8">
            <BountyProgression />
          </div>
        </OpSection>

        {/* Devil Fruit Encyclopedia */}
        <OpSection id="devil-fruits" className="bg-secondary/30">
          <SectionHeading
            align="left"
            kicker="The Cursed Fruits"
            title="Devil Fruit Encyclopedia"
            subtitle="A searchable, filterable archive of Devil Fruits. Flip the cards to read the powers — but beware the sea's curse."
            icon={<Apple className="h-3.5 w-3.5" />}
          />
          <div className="mt-8">
            <DevilFruitEncyclopedia />
          </div>
        </OpSection>
      </main>

      <Footer />
    </div>
  );
}
