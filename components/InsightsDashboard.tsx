"use client";

import { useMemo } from "react";
import { useClosetStore } from "@/hooks/useClosetStore";

export function InsightsDashboard() {
  const { wardrobe } = useClosetStore();

  const metrics = useMemo(() => {
    const total = wardrobe.length || 1;
    const worn = wardrobe.filter((item) => item.wornCount > 0).length;
    const usedPercent = Math.round((worn / total) * 100);
    const unusedValue = wardrobe
      .filter((item) => item.wornCount < 2)
      .reduce((sum, item) => sum + item.estimatedValue, 0);
    const avgCostPerWear = wardrobe.reduce((sum, item) => sum + item.estimatedValue / Math.max(item.wornCount, 1), 0) / total;
    return {
      usedPercent,
      unusedValue: Math.round(unusedValue),
      avgCostPerWear: Math.round(avgCostPerWear)
    };
  }, [wardrobe]);

  return (
    <section className="panel">
      <h1 className="section-title">Closet insights</h1>
      <p className="section-subtitle">Premium analytics for smarter shopping and styling.</p>

      <div className="insight-hero">
        <h2>You&apos;ve only worn {metrics.usedPercent}% of your wardrobe.</h2>
        <p>Unlock outfit ideas from pieces already in your closet.</p>
      </div>

      <div className="metric-grid">
        <article className="metric-card coral">
          <p>Cost-per-wear</p>
          <h3>${metrics.avgCostPerWear}</h3>
          <span>Average across all uploaded pieces</span>
        </article>
        <article className="metric-card lilac">
          <p>Resale potential</p>
          <h3>${metrics.unusedValue}</h3>
          <span>You could resell this from low-use items</span>
        </article>
      </div>

      <div className="chart-card">
        <div className="bar-track">
          <div className="bar-fill used" style={{ width: `${metrics.usedPercent}%` }} />
        </div>
        <div className="bar-track">
          <div className="bar-fill unused" style={{ width: `${100 - metrics.usedPercent}%` }} />
        </div>
        <p className="section-subtitle">Wardrobe utilization vs. underused inventory</p>
      </div>
    </section>
  );
}
