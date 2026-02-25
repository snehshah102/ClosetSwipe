"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { BottomNav } from "@/components/BottomNav";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hideNav = pathname === "/onboarding";

  return (
    <div className="app-root">
      <div className="bg-layer bg-one" />
      <div className="bg-layer bg-two" />
      <main className="mobile-shell">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ type: "spring", stiffness: 170, damping: 24 }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
        {!hideNav ? <div className="nav-spacer" /> : null}
      </main>
      {!hideNav ? <BottomNav /> : null}
    </div>
  );
}
