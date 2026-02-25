"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { categories, useClosetStore } from "@/hooks/useClosetStore";
import { starterWardrobe } from "@/lib/mockData";
import { SmartImage } from "@/components/SmartImage";
import { WardrobeCategory } from "@/types";

interface UploadItem {
  file: File;
  preview: string;
}

const itemNames: Record<WardrobeCategory, string> = {
  tops: "Top",
  bottoms: "Bottom",
  shoes: "Shoes",
  outerwear: "Outerwear",
  accessories: "Accessory"
};

export function WardrobeUploader() {
  const { addWardrobeItems, preferences, loadDemoCloset } = useClosetStore();
  const [activeCategory, setActiveCategory] = useState<WardrobeCategory>("tops");
  const [queued, setQueued] = useState<UploadItem[]>([]);
  const [loading, setLoading] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const processFiles = (files: FileList | null) => {
    if (!files?.length) return;
    const next = Array.from(files).map((file) => ({
      file,
      preview: URL.createObjectURL(file)
    }));
    setQueued((current) => [...next, ...current]);
  };

  useEffect(
    () => () => {
      queued.forEach((item) => URL.revokeObjectURL(item.preview));
    },
    [queued]
  );

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    processFiles(event.dataTransfer.files);
  };

  const saveBatch = async () => {
    if (!queued.length) return;
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 850));

    addWardrobeItems(
      queued.map((item, index) => ({
        name: `${itemNames[activeCategory]} ${index + 1}`,
        category: activeCategory,
        image: item.preview,
        styleTags: [preferences.styleVibe],
        climateTags: [preferences.climate, "mixed"],
        estimatedValue: Math.floor(30 + Math.random() * 120),
        wornCount: Math.floor(Math.random() * 9)
      }))
    );
    setQueued([]);
    setLoading(false);
  };

  return (
    <section className="panel">
      <h1 className="section-title">Upload your wardrobe</h1>
      <p className="section-subtitle">Drop photos and sort them into categories for smarter outfit matches.</p>

      <div className="chip-row">
        {categories.map((category) => (
          <button
            type="button"
            key={category}
            className={`chip ${activeCategory === category ? "active" : ""}`}
            onClick={() => setActiveCategory(category)}
            data-tooltip={`Classify as ${category}`}
          >
            {category}
          </button>
        ))}
      </div>

      <motion.div
        whileTap={{ scale: 0.995 }}
        className="drop-zone"
        onDrop={handleDrop}
        onDragOver={(event) => event.preventDefault()}
        onClick={() => fileRef.current?.click()}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") fileRef.current?.click();
        }}
        role="button"
        tabIndex={0}
      >
        <p className="drop-title">Drag and drop images</p>
        <p className="drop-subtitle">or tap to upload</p>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(event) => processFiles(event.target.files)}
        />
      </motion.div>

      <div className="upload-grid">
        {loading
          ? Array.from({ length: 4 }).map((_, index) => <div key={index} className="skeleton-card" />)
          : queued.map((item) => (
              <article className="upload-card" key={item.preview}>
                <SmartImage src={item.preview} alt={item.file.name} width={320} height={320} className="image-cover" />
              </article>
            ))}
      </div>

      <button type="button" className="cta-button" onClick={saveBatch} data-tooltip="Save uploaded items to closet">
        Save {queued.length ? `${queued.length} item${queued.length > 1 ? "s" : ""}` : "items"}
      </button>
      <button
        type="button"
        className="ghost-button"
        onClick={loadDemoCloset}
        data-tooltip="Instantly populate polished example wardrobe"
      >
        Load Demo Closet ({starterWardrobe.length} items)
      </button>
    </section>
  );
}
