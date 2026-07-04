"use client";

import { create } from "zustand";

export type SectionId =
  | "home"
  | "grand-line"
  | "network"
  | "bounties"
  | "devil-fruits";

interface OpState {
  activeSection: SectionId;
  selectedCharacterId: string | null;
  selectedIslandId: string | null;
  devilFruitTypeFilter: string;
  devilFruitSearch: string;
  setActiveSection: (s: SectionId) => void;
  setSelectedCharacterId: (id: string | null) => void;
  setSelectedIslandId: (id: string | null) => void;
  setDevilFruitTypeFilter: (t: string) => void;
  setDevilFruitSearch: (s: string) => void;
}

/**
 * Lightweight global store powering cross-section interactions:
 *  - active section tab
 *  - selected island (Grand Line map -> detail panel)
 *  - selected character (network node -> detail drawer)
 *  - Devil Fruit encyclopedia filters
 */
export const useOnePieceStore = create<OpState>((set) => ({
  activeSection: "home",
  selectedCharacterId: null,
  selectedIslandId: null,
  devilFruitTypeFilter: "all",
  devilFruitSearch: "",
  setActiveSection: (activeSection) => set({ activeSection }),
  setSelectedCharacterId: (selectedCharacterId) => set({ selectedCharacterId }),
  setSelectedIslandId: (selectedIslandId) => set({ selectedIslandId }),
  setDevilFruitTypeFilter: (devilFruitTypeFilter) => set({ devilFruitTypeFilter }),
  setDevilFruitSearch: (devilFruitSearch) => set({ devilFruitSearch }),
}));
