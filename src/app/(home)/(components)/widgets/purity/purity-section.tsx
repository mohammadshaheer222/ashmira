"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/section";

const PURITY_STATS = [
  {
    stat: "100%",
    label: "Cold-Pressed",
    description:
      "Never heat-refined, preserving every active Ayurvedic vitamin, fatty acid, and herbal compound.",
  },
  {
    stat: "0%",
    label: "Mineral Oil",
    description:
      "Zero parabens, silicones, synthetic fragrances, or artificial dyes in any Ashmira bottle.",
  },
  {
    stat: "12+",
    label: "Wild Herbs",
    description:
      "Slow-infused in small batches following classical Ayurvedic taila-paka formulations.",
  },
  {
    stat: "4.9★",
    label: "Ritual Rating",
    description:
      "Trusted by 900+ customers for stronger hair roots, softer lips, and visible botanical results.",
  },
];

export default function PuritySection() {
  return (
    <Section id="purity" label="Ashmira Purity Promise">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-2xl mx-auto text-center flex flex-col items-center gap-3"
      >
        <h2 className="font-[family-name:var(--font-anton)] text-4xl sm:text-5xl mob-land:text-3xl uppercase tracking-wide text-primary leading-none">
          The Ashmira Purity Promise
        </h2>
      </motion.div>

      <div className="grid grid-cols-4 ipad-land:grid-cols-2 mob-land:grid-cols-1 gap-5 mob-land:gap-3">
        {PURITY_STATS.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: index * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -4 }}
            className="rounded-2xl bg-bg-card p-6 flex flex-col gap-3"
          >
            <span className="font-[family-name:var(--font-anton)] text-4xl sm:text-5xl text-primary leading-none">
              {item.stat}
            </span>
            <h3 className="text-xs font-extrabold uppercase tracking-[0.14em] text-primary/80">
              {item.label}
            </h3>
            <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
