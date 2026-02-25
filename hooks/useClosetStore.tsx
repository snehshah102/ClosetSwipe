"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { generateOutfits } from "@/lib/generateOutfits";
import { defaultPreferences, starterWardrobe } from "@/lib/mockData";
import {
  OnboardingPreferences,
  Outfit,
  OutfitTag,
  SavedOutfit,
  WardrobeCategory,
  WardrobeItem
} from "@/types";

interface ClosetState {
  onboardingComplete: boolean;
  preferences: OnboardingPreferences;
  wardrobe: WardrobeItem[];
  outfits: Outfit[];
  saved: SavedOutfit[];
  setPreferences: (preferences: OnboardingPreferences) => void;
  completeOnboarding: () => void;
  addWardrobeItems: (items: Omit<WardrobeItem, "id">[]) => void;
  loadDemoCloset: () => void;
  likeOutfit: (outfit: Outfit) => void;
  passOutfit: (outfitId: string) => void;
  tagSavedOutfit: (outfitId: string, tag: OutfitTag) => void;
  refreshOutfits: () => void;
}

const STORAGE_KEY = "closet-swipe-state-v1";

const ClosetContext = createContext<ClosetState | null>(null);

interface PersistedState {
  onboardingComplete: boolean;
  preferences: OnboardingPreferences;
  wardrobe: WardrobeItem[];
  saved: SavedOutfit[];
}

export function ClosetProvider({ children }: { children: React.ReactNode }) {
  const [onboardingComplete, setOnboardingComplete] = useState(false);
  const [preferences, setPreferencesState] = useState<OnboardingPreferences>(defaultPreferences);
  const [wardrobe, setWardrobe] = useState<WardrobeItem[]>(starterWardrobe);
  const [outfits, setOutfits] = useState<Outfit[]>([]);
  const [saved, setSaved] = useState<SavedOutfit[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as PersistedState;
      setOnboardingComplete(parsed.onboardingComplete);
      setPreferencesState(parsed.preferences);
      setWardrobe(parsed.wardrobe);
      setSaved(parsed.saved);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const payload: PersistedState = {
      onboardingComplete,
      preferences,
      wardrobe,
      saved
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  }, [hydrated, onboardingComplete, preferences, wardrobe, saved]);

  useEffect(() => {
    if (!hydrated) return;
    setOutfits(generateOutfits(wardrobe, preferences));
  }, [hydrated, wardrobe, preferences]);

  const value = useMemo<ClosetState>(
    () => ({
      onboardingComplete,
      preferences,
      wardrobe,
      outfits,
      saved,
      setPreferences: (next) => setPreferencesState(next),
      completeOnboarding: () => setOnboardingComplete(true),
      addWardrobeItems: (items) =>
        setWardrobe((current) => [
          ...current,
          ...items.map((item, index) => ({
            ...item,
            id: `${item.category}-${Date.now()}-${index}`
          }))
        ]),
      loadDemoCloset: () => {
        setWardrobe(starterWardrobe.map((item, index) => ({ ...item, id: `${item.id}-demo-${index}` })));
        setSaved([]);
        setOutfits(generateOutfits(starterWardrobe, preferences));
      },
      likeOutfit: (outfit) =>
        setSaved((current) => {
          if (current.some((entry) => entry.outfit.id === outfit.id)) return current;
          return [{ outfit, savedAt: new Date().toISOString() }, ...current];
        }),
      passOutfit: () => undefined,
      tagSavedOutfit: (outfitId, tag) =>
        setSaved((current) =>
          current.map((entry) =>
            entry.outfit.id === outfitId
              ? {
                  ...entry,
                  tag
                }
              : entry
          )
        ),
      refreshOutfits: () => setOutfits(generateOutfits(wardrobe, preferences))
    }),
    [onboardingComplete, preferences, wardrobe, outfits, saved]
  );

  if (!hydrated) return null;

  return <ClosetContext.Provider value={value}>{children}</ClosetContext.Provider>;
}

export function useClosetStore() {
  const context = useContext(ClosetContext);
  if (!context) {
    throw new Error("useClosetStore must be used inside ClosetProvider");
  }
  return context;
}

export const categories: WardrobeCategory[] = ["tops", "bottoms", "shoes", "outerwear", "accessories"];
