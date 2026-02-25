"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useClosetStore } from "@/hooks/useClosetStore";

export function HomePage() {
  const { saved, wardrobe, outfits, loadDemoCloset } = useClosetStore();

  return (
    <section className="panel">
      <p className="eyebrow">CLOSET SWIPE</p>
      <h1 className="hero-title">Swipe outfits from your real closet.</h1>
      <p className="hero-subtitle">AI combinations built from your own pieces, personalized to your style and climate.</p>

      <div className="metric-grid">
        <article className="metric-card lilac">
          <p>Wardrobe pieces</p>
          <h3>{wardrobe.length}</h3>
        </article>
        <article className="metric-card coral">
          <p>Saved outfits</p>
          <h3>{saved.length}</h3>
        </article>
      </div>

      <motion.div whileTap={{ scale: 0.99 }} className="quick-card">
        <p>Fresh combinations ready</p>
        <h2>{outfits.length} looks generated</h2>
        <Link href="/swipe" className="cta-button" data-tooltip="Go to Tinder-style swipe mode">
          Start swiping
        </Link>
        <button type="button" className="ghost-button" onClick={loadDemoCloset} data-tooltip="Reset with polished demo data">
          Reload demo closet
        </button>
      </motion.div>
    </section>
  );
}
