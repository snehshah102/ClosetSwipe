"use client";

import { motion } from "framer-motion";
import { useClosetStore } from "@/hooks/useClosetStore";
import { SmartImage } from "@/components/SmartImage";
import { OutfitTag } from "@/types";

const tags: OutfitTag[] = ["Work", "Date", "Casual", "Event"];

export function SavedOutfits() {
  const { saved, tagSavedOutfit } = useClosetStore();

  if (!saved.length) {
    return (
      <section className="panel center">
        <h1 className="section-title">No saved outfits yet</h1>
        <p className="section-subtitle">Swipe right on looks you love and they will show up here.</p>
      </section>
    );
  }

  return (
    <section className="panel">
      <h1 className="section-title">Saved outfits</h1>
      <div className="saved-grid">
        {saved.map((entry) => (
          <motion.article whileHover={{ y: -4 }} key={entry.outfit.id} className="saved-card">
            <div className="saved-stack">
              {[entry.outfit.top, entry.outfit.bottom, entry.outfit.shoes].map((piece) => (
                <SmartImage key={piece.id} src={piece.image} alt={piece.name} width={100} height={120} className="image-cover" />
              ))}
            </div>
            <p>{entry.outfit.styleVibe} look</p>
            <div className="chip-row">
              {tags.map((tag) => (
                <button
                  type="button"
                  key={`${entry.outfit.id}-${tag}`}
                  className={`chip tiny ${entry.tag === tag ? "active" : ""}`}
                  onClick={() => tagSavedOutfit(entry.outfit.id, tag)}
                  data-tooltip={`Tag this look as ${tag}`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
