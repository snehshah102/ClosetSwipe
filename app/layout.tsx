import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ClosetProvider } from "@/hooks/useClosetStore";
import { AppShell } from "@/components/AppShell";

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans"
});

const serif = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif"
});

export const metadata: Metadata = {
  title: "Closet Swipe",
  description: "Swipe AI outfit combinations from your wardrobe."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${serif.variable}`}>
        <ClosetProvider>
          <AppShell>{children}</AppShell>
        </ClosetProvider>
      </body>
    </html>
  );
}
