"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useClosetStore } from "@/hooks/useClosetStore";
import { BudgetRange, Climate, StyleVibe } from "@/types";

const styleOptions: StyleVibe[] = ["minimal", "streetwear", "soft girl", "classy", "edgy"];
const climateOptions: Climate[] = ["cold", "warm", "mixed"];
const budgetOptions: BudgetRange[] = ["$", "$$", "$$$"];

export function OnboardingFlow() {
  const router = useRouter();
  const { preferences, setPreferences, completeOnboarding } = useClosetStore();
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState(preferences);

  const steps = useMemo(
    () => [
      {
        title: "Pick your style vibe",
        subtitle: "This powers your AI outfit recommendations.",
        value: draft.styleVibe,
        onSelect: (value: StyleVibe) => setDraft((prev) => ({ ...prev, styleVibe: value })),
        options: styleOptions
      },
      {
        title: "What climate do you dress for?",
        subtitle: "We tailor layers and piece combinations to your weather.",
        value: draft.climate,
        onSelect: (value: Climate) => setDraft((prev) => ({ ...prev, climate: value })),
        options: climateOptions
      },
      {
        title: "What is your budget range?",
        subtitle: "Used for smart capsule and wishlist suggestions.",
        value: draft.budgetRange,
        onSelect: (value: BudgetRange) => setDraft((prev) => ({ ...prev, budgetRange: value })),
        options: budgetOptions
      }
    ],
    [draft]
  );

  const current = steps[step];

  const handleContinue = () => {
    if (step < steps.length - 1) {
      setStep((prev) => prev + 1);
      return;
    }
    setPreferences(draft);
    completeOnboarding();
    router.push("/upload");
  };

  return (
    <section className="panel">
      <p className="eyebrow">Closet Swipe</p>
      <h1 className="hero-title">Your closet, styled by AI.</h1>
      <p className="hero-subtitle">Set your vibe in three quick steps.</p>

      <div className="step-indicators">
        {steps.map((_, index) => (
          <span key={index} className={`step-dot ${index <= step ? "active" : ""}`} />
        ))}
      </div>

      <motion.div
        key={current.title}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28 }}
      >
        <h2 className="section-title">{current.title}</h2>
        <p className="section-subtitle">{current.subtitle}</p>

        <div className="option-grid">
          {current.options.map((option) => (
            <motion.button
              whileTap={{ scale: 0.98 }}
              key={option}
              onClick={() => current.onSelect(option as never)}
              className={`option-card ${current.value === option ? "selected" : ""}`}
              data-tooltip={`Set ${option} preference`}
            >
              {option}
            </motion.button>
          ))}
        </div>
      </motion.div>

      <button type="button" onClick={handleContinue} className="cta-button" data-tooltip="Continue onboarding">
        {step === steps.length - 1 ? "Start building my closet" : "Continue"}
      </button>
    </section>
  );
}
