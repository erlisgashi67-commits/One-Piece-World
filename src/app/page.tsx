"use client";

import * as React from "react";
import { Navbar } from "@/components/op/navbar";
import { Footer } from "@/components/op/footer";
import { Hero } from "@/components/op/hero";
import { OpSection } from "@/components/op/op-section";
import { SectionHeading } from "@/components/op/section-heading";
import { GrandLineMap } from "@/components/op/grand-line-map";
import { CharacterNetwork } from "@/components/op/character-network";
import { BountyProgression } from "@/components/op/bounty-progression";
import { DevilFruitEncyclopedia } from "@/components/op/devil-fruit-encyclopedia";
import { Compass, Network, TrendingUp, Apple } from "lucide-react";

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
