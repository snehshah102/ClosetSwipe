import { OnboardingPreferences, Outfit, WardrobeItem } from "@/types";

const byCategory = (items: WardrobeItem[], category: WardrobeItem["category"]) =>
  items.filter((item) => item.category === category);

const shuffle = <T,>(list: T[]) => {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

const includesStyle = (item: WardrobeItem, style: OnboardingPreferences["styleVibe"]) =>
  item.styleTags.includes(style);

const includesClimate = (item: WardrobeItem, climate: OnboardingPreferences["climate"]) =>
  climate === "mixed" || item.climateTags.includes(climate);

export function generateOutfits(
  wardrobeItems: WardrobeItem[],
  preferences: OnboardingPreferences
): Outfit[] {
  const tops = byCategory(wardrobeItems, "tops");
  const bottoms = byCategory(wardrobeItems, "bottoms");
  const shoes = byCategory(wardrobeItems, "shoes");
  const outerwear = byCategory(wardrobeItems, "outerwear");
  const accessories = byCategory(wardrobeItems, "accessories");

  const candidates: Outfit[] = [];

  tops.forEach((top) => {
    bottoms.forEach((bottom) => {
      shoes.forEach((shoe) => {
        const withOuterwear = Math.random() > 0.35;
        const pickOuterwear = withOuterwear ? shuffle(outerwear)[0] : undefined;
        const pickAccessories = shuffle(accessories).slice(0, Math.floor(Math.random() * 3));
        const pieces = [top, bottom, shoe, ...pickAccessories, ...(pickOuterwear ? [pickOuterwear] : [])];

        const styleScore = pieces.filter((piece) => includesStyle(piece, preferences.styleVibe)).length;
        const climateScore = pieces.filter((piece) => includesClimate(piece, preferences.climate)).length;
        const score = styleScore * 2 + climateScore + Math.floor(Math.random() * 3);

        candidates.push({
          id: `${top.id}-${bottom.id}-${shoe.id}-${pickOuterwear?.id ?? "none"}-${pickAccessories
            .map((item) => item.id)
            .join("-")}`,
          top,
          bottom,
          shoes: shoe,
          outerwear: pickOuterwear,
          accessories: pickAccessories,
          styleVibe: preferences.styleVibe,
          score
        });
      });
    });
  });

  const filtered = candidates
    .filter((outfit) => outfit.score >= 4)
    .sort((a, b) => b.score - a.score);

  const ranked = filtered.length > 0 ? filtered : candidates;
  return shuffle(ranked).slice(0, 20);
}
