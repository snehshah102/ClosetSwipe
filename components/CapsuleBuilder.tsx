"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { capsuleSuggestions } from "@/lib/mockData";

export function CapsuleBuilder() {
  const [wishlist, setWishlist] = useState<string[]>([]);

  const toggle = (item: string) => {
    setWishlist((current) =>
      current.includes(item) ? current.filter((entry) => entry !== item) : [...current, item]
    );
  };

  return (
    <section className="panel">
      <h1 className="section-title">Capsule builder</h1>
      <p className="section-subtitle">AI-picked essentials missing from your current wardrobe.</p>

      <div className="capsule-grid">
        {capsuleSuggestions.map((item) => {
          const selected = wishlist.includes(item);
          return (
            <motion.article whileTap={{ scale: 0.99 }} key={item} className="capsule-card">
              <p>{item}</p>
              <button
                type="button"
                className={`chip ${selected ? "active" : ""}`}
                onClick={() => toggle(item)}
                data-tooltip={selected ? "Remove from wishlist" : "Add this piece to wishlist"}
              >
                {selected ? "Added" : "Add to wishlist"}
              </button>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
