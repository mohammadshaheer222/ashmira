"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/section";

const RITUAL_STEPS = [
  {
    step: "01",
    title: "Warm & Massage",
    description:
      "Pour 4–6 drops of Ashmira Ayurvedic Hair Oil onto your palm and gently massage into the scalp in circular motions.",
  },
  {
    step: "02",
    title: "Nourish Overnight",
    description:
      "Let Bhringraj and Amla absorb deeply while you rest, and swipe on Ashmira Lip Balm for overnight hydration.",
  },
  {
    step: "03",
    title: "Rinse & Glow",
    description:
      "Wash with a mild herbal cleanser in the morning to reveal softer, stronger strands and naturally supple lips.",
  },
];

export default function RitualSection() {
  return (
    <Section id="ritual" label="Daily Ayurvedic Ritual">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-2xl mx-auto text-center flex flex-col items-center gap-3"
      >
        <h2 className="font-[family-name:var(--font-anton)] text-4xl sm:text-5xl mob-land:text-3xl uppercase tracking-wide text-primary leading-none">
          Your Daily Ayurvedic Ritual
        </h2>
      </motion.div>

      <div className="grid grid-cols-3 ipad-land:grid-cols-1 gap-5 mob-land:gap-3">
        {RITUAL_STEPS.map((item, index) => (
          <motion.div
            key={item.step}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: index * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -4 }}
            className="rounded-2xl bg-bg-card p-6 sm:p-7 flex flex-col justify-between gap-5"
          >
            <span className="font-[family-name:var(--font-anton)] text-5xl text-primary/20 leading-none select-none">
              {item.step}
            </span>
            <div className="flex flex-col gap-2">
              <h3 className="font-[family-name:var(--font-anton)] text-2xl uppercase tracking-wide text-primary leading-none">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
