"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, Sparkles, Heart, ChartNoAxesCombined, UserRound } from "lucide-react";
import { motion } from "framer-motion";

const items = [
  { href: "/", icon: House, label: "Home" },
  { href: "/swipe", icon: Sparkles, label: "Swipe" },
  { href: "/saved", icon: Heart, label: "Saved" },
  { href: "/insights", icon: ChartNoAxesCombined, label: "Insights" },
  { href: "/profile", icon: UserRound, label: "Profile" }
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="bottom-nav">
      {items.map((item) => {
        const active = pathname === item.href;
        const Icon = item.icon;

        return (
          <Link key={item.href} href={item.href} aria-label={item.label} className="nav-link" data-tooltip={item.label}>
            <motion.div whileTap={{ scale: 0.92 }} className={`nav-icon-wrap ${active ? "active" : ""}`}>
              <Icon size={20} strokeWidth={2.2} />
            </motion.div>
          </Link>
        );
      })}
    </nav>
  );
}
