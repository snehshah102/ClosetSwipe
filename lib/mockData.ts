import { OnboardingPreferences, WardrobeItem } from "@/types";
import { createDemoImage } from "@/lib/demoImages";

export const defaultPreferences: OnboardingPreferences = {
  styleVibe: "minimal",
  climate: "mixed",
  budgetRange: "$$"
};

export const starterWardrobe: WardrobeItem[] = [
  {
    id: "w1",
    name: "Cream Ribbed Tank",
    category: "tops",
    image: createDemoImage("Cream Ribbed Tank", "tops"),
    styleTags: ["minimal", "soft girl"],
    climateTags: ["warm", "mixed"],
    estimatedValue: 38,
    wornCount: 7
  },
  {
    id: "w1b",
    name: "White Baby Tee",
    category: "tops",
    image: createDemoImage("White Baby Tee", "tops"),
    styleTags: ["minimal", "streetwear", "soft girl"],
    climateTags: ["warm", "mixed"],
    estimatedValue: 34,
    wornCount: 6
  },
  {
    id: "w2",
    name: "Oversized Blazer",
    category: "outerwear",
    image: createDemoImage("Oversized Blazer", "outerwear"),
    styleTags: ["classy", "minimal"],
    climateTags: ["cold", "mixed"],
    estimatedValue: 120,
    wornCount: 4
  },
  {
    id: "w2b",
    name: "Cropped Cardigan",
    category: "outerwear",
    image: createDemoImage("Cropped Cardigan", "outerwear"),
    styleTags: ["soft girl", "classy"],
    climateTags: ["cold", "mixed"],
    estimatedValue: 68,
    wornCount: 3
  },
  {
    id: "w3",
    name: "Denim Wide-Leg Jeans",
    category: "bottoms",
    image: createDemoImage("Wide-Leg Jeans", "bottoms"),
    styleTags: ["streetwear", "minimal"],
    climateTags: ["mixed", "cold"],
    estimatedValue: 78,
    wornCount: 9
  },
  {
    id: "w3b",
    name: "Satin Midi Skirt",
    category: "bottoms",
    image: createDemoImage("Satin Midi Skirt", "bottoms"),
    styleTags: ["soft girl", "classy"],
    climateTags: ["warm", "mixed"],
    estimatedValue: 64,
    wornCount: 2
  },
  {
    id: "w4",
    name: "White Leather Sneakers",
    category: "shoes",
    image: createDemoImage("White Sneakers", "shoes"),
    styleTags: ["streetwear", "minimal", "soft girl"],
    climateTags: ["warm", "mixed"],
    estimatedValue: 95,
    wornCount: 11
  },
  {
    id: "w4b",
    name: "Cream Loafers",
    category: "shoes",
    image: createDemoImage("Cream Loafers", "shoes"),
    styleTags: ["classy", "minimal"],
    climateTags: ["warm", "mixed", "cold"],
    estimatedValue: 88,
    wornCount: 4
  },
  {
    id: "w6",
    name: "Mini Shoulder Bag",
    category: "accessories",
    image: createDemoImage("Mini Shoulder Bag", "accessories"),
    styleTags: ["classy", "edgy", "soft girl"],
    climateTags: ["mixed", "warm", "cold"],
    estimatedValue: 89,
    wornCount: 6
  },
  {
    id: "w6b",
    name: "Gold Hoop Earrings",
    category: "accessories",
    image: createDemoImage("Gold Hoop Earrings", "accessories"),
    styleTags: ["minimal", "classy", "soft girl"],
    climateTags: ["mixed", "warm", "cold"],
    estimatedValue: 30,
    wornCount: 5
  }
];

export const capsuleSuggestions = [
  "Tailored black trousers",
  "Silk white button-down",
  "Classic trench coat",
  "Low-heel ankle boots",
  "Structured tote bag",
  "Minimal gold hoops",
  "Soft knit cardigan",
  "Straight-leg dark denim",
  "Neutral slingback heels",
  "Cropped leather jacket"
];
