import { WardrobeCategory } from "@/types";

const palettes = {
  tops: ["#FFEFEA", "#F5DEFF", "#D6C4FF"],
  bottoms: ["#EFEAFF", "#DCCFFF", "#BCA7FF"],
  shoes: ["#FFF2EE", "#FFD8CE", "#FFB8A9"],
  outerwear: ["#F8EEFF", "#E8D8FF", "#CFAFFF"],
  accessories: ["#FFF5EC", "#FFE4CF", "#FFC7A6"]
} satisfies Record<WardrobeCategory, [string, string, string]>;

const silhouetteByCategory: Record<WardrobeCategory, string> = {
  tops: "M44 24C44 18 50 12 58 12H86C94 12 100 18 100 24V52C100 58 94 64 86 64H58C50 64 44 58 44 52V24Z",
  bottoms: "M48 16H96V76C96 84 90 90 82 90H62C54 90 48 84 48 76V16Z",
  shoes: "M34 62C34 54 40 48 48 48H88C98 48 108 56 112 66L114 70H34V62Z",
  outerwear: "M36 18C36 12 42 8 48 8H98C104 8 110 12 110 18V86H86V38H60V86H36V18Z",
  accessories: "M44 56C44 40 56 28 72 28C88 28 100 40 100 56V82H44V56Z"
};

export const fallbackImage = createDemoImage("Item", "accessories");

export function createDemoImage(label: string, category: WardrobeCategory): string {
  const [bg1, bg2, shape] = palettes[category];
  const silhouette = silhouetteByCategory[category];
  const text = label.length > 20 ? `${label.slice(0, 20)}...` : label;

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="360" height="480" viewBox="0 0 360 480">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${bg1}" />
      <stop offset="100%" stop-color="${bg2}" />
    </linearGradient>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#7E5CA814" />
    </filter>
  </defs>
  <rect width="360" height="480" fill="url(#bg)"/>
  <g transform="translate(82 110)" filter="url(#shadow)">
    <rect x="0" y="0" width="196" height="230" rx="38" fill="#FFFFFFCC"/>
    <path d="${silhouette}" fill="${shape}" transform="translate(18 48) scale(1.45)"/>
  </g>
  <text x="180" y="392" text-anchor="middle" font-size="24" font-family="Arial, sans-serif" fill="#4F3B60">${text}</text>
  <text x="180" y="426" text-anchor="middle" font-size="15" font-family="Arial, sans-serif" fill="#7F6A91">${category.toUpperCase()}</text>
</svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
