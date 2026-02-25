export type StyleVibe = "minimal" | "streetwear" | "soft girl" | "classy" | "edgy";
export type Climate = "cold" | "warm" | "mixed";
export type BudgetRange = "$" | "$$" | "$$$";
export type WardrobeCategory = "tops" | "bottoms" | "shoes" | "outerwear" | "accessories";
export type OutfitTag = "Work" | "Date" | "Casual" | "Event";

export interface OnboardingPreferences {
  styleVibe: StyleVibe;
  climate: Climate;
  budgetRange: BudgetRange;
}

export interface WardrobeItem {
  id: string;
  name: string;
  category: WardrobeCategory;
  image: string;
  styleTags: StyleVibe[];
  climateTags: Climate[];
  estimatedValue: number;
  wornCount: number;
}

export interface Outfit {
  id: string;
  top: WardrobeItem;
  bottom: WardrobeItem;
  shoes: WardrobeItem;
  outerwear?: WardrobeItem;
  accessories: WardrobeItem[];
  styleVibe: StyleVibe;
  score: number;
}

export interface SavedOutfit {
  outfit: Outfit;
  tag?: OutfitTag;
  savedAt: string;
}
