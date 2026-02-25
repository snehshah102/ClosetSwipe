"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { HomePage } from "@/components/HomePage";
import { useClosetStore } from "@/hooks/useClosetStore";

export default function Page() {
  const { onboardingComplete } = useClosetStore();
  const router = useRouter();

  useEffect(() => {
    if (!onboardingComplete) router.replace("/onboarding");
  }, [onboardingComplete, router]);

  return <HomePage />;
}
