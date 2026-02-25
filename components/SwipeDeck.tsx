"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useTransform } from "framer-motion";
import { useClosetStore } from "@/hooks/useClosetStore";
import { SmartImage } from "@/components/SmartImage";
import { Outfit } from "@/types";

function OutfitBreakdown({
  outfit,
  open,
  onClose
}: {
  outfit: Outfit | null;
  open: boolean;
  onClose: () => void;
}) {
  if (!open || !outfit) return null;
  const pieces = [outfit.top, outfit.bottom, outfit.shoes, ...(outfit.outerwear ? [outfit.outerwear] : []), ...outfit.accessories];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 8 }}
        className="modal-card"
        onClick={(event) => event.stopPropagation()}
      >
        <h3 className="section-title">Outfit breakdown</h3>
        <div className="breakdown-grid">
          {pieces.map((piece) => (
            <div key={piece.id} className="breakdown-item">
              <SmartImage src={piece.image} alt={piece.name} width={120} height={120} className="image-cover" />
              <p>{piece.name}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function SwipeCard({
  outfit,
  onSwipe,
  onTap
}: {
  outfit: Outfit;
  onSwipe: (direction: "left" | "right") => void;
  onTap: () => void;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 220], [-8, 8]);
  const likeOpacity = useTransform(x, [20, 140], [0, 1]);
  const passOpacity = useTransform(x, [-140, -20], [1, 0]);

  return (
    <motion.article
      className="swipe-card"
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      style={{ x, rotate }}
      whileTap={{ scale: 0.985 }}
      onTap={onTap}
      onDragEnd={(_, info) => {
        if (info.offset.x > 95) onSwipe("right");
        else if (info.offset.x < -95) onSwipe("left");
      }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
    >
      <motion.div className="badge like" style={{ opacity: likeOpacity }}>
        SAVE
      </motion.div>
      <motion.div className="badge pass" style={{ opacity: passOpacity }}>
        PASS
      </motion.div>

      <div className="swipe-images">
        {[outfit.top, outfit.bottom, outfit.shoes].map((piece) => (
          <SmartImage key={piece.id} src={piece.image} alt={piece.name} width={190} height={220} className="image-cover" />
        ))}
      </div>

      <div className="swipe-content">
        <p className="eyebrow">{outfit.styleVibe} match</p>
        <h3>{outfit.top.name}</h3>
        <p>
          {outfit.bottom.name} + {outfit.shoes.name}
        </p>
      </div>
    </motion.article>
  );
}

export function SwipeDeck() {
  const { outfits, likeOutfit, refreshOutfits } = useClosetStore();
  const [index, setIndex] = useState(0);
  const [openBreakdown, setOpenBreakdown] = useState(false);

  const current = useMemo(() => outfits[index], [outfits, index]);

  const handleSwipe = (direction: "left" | "right") => {
    if (!current) return;
    if (direction === "right") likeOutfit(current);
    setIndex((prev) => prev + 1);
  };

  if (!current) {
    return (
      <section className="panel center">
        <h2 className="section-title">No more outfits right now</h2>
        <p className="section-subtitle">Refresh for 20 new combinations from your closet.</p>
        <button
          type="button"
          className="cta-button"
          data-tooltip="Generate a fresh batch of 20 outfits"
          onClick={() => {
            refreshOutfits();
            setIndex(0);
          }}
        >
          Generate again
        </button>
      </section>
    );
  }

  return (
    <>
      <section className="panel">
        <h1 className="section-title">Swipe your fits</h1>
        <p className="section-subtitle">Right to save, left to pass, tap to inspect each piece.</p>
        <AnimatePresence mode="wait">
          <motion.div key={current.id} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}>
            <SwipeCard outfit={current} onSwipe={handleSwipe} onTap={() => setOpenBreakdown(true)} />
          </motion.div>
        </AnimatePresence>
        <div className="swipe-actions">
          <motion.button
            whileTap={{ scale: 0.95 }}
            type="button"
            className="ghost-button pass-tone"
            onClick={() => handleSwipe("left")}
            data-tooltip="Pass this outfit"
          >
            Pass
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            type="button"
            className="cta-button no-margin"
            onClick={() => handleSwipe("right")}
            data-tooltip="Save this outfit"
          >
            Save
          </motion.button>
        </div>
      </section>
      <OutfitBreakdown outfit={current} open={openBreakdown} onClose={() => setOpenBreakdown(false)} />
    </>
  );
}
