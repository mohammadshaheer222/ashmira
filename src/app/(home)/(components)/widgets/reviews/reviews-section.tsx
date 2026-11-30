"use client";

import { motion } from "framer-motion";
import { COLUMN_1, COLUMN_2, COLUMN_3 } from "@/lib/constants/reviews-data";

import ScrollColumn from "./scroll-column";
import Section from "@/components/ui/section";

export default function ReviewsSection() {
  return (
    <Section id="reviews" label="Testimonials" className="pt-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-2xl mx-auto text-center flex flex-col items-center gap-3"
      >
        <h2 className="font-[family-name:var(--font-anton)] text-4xl sm:text-5xl mob-land:text-3xl uppercase tracking-wide text-primary leading-none">
          What Our Customers Are Saying
        </h2>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="flex gap-5 h-170 ipad-land:h-150 mob-land:h-130"
        aria-label="Customer testimonials"
      >
        <ScrollColumn cards={COLUMN_1} speed="28s" direction="up" />
        <ScrollColumn cards={COLUMN_2} speed="36s" direction="up" className="mob-land:hidden" />
        <ScrollColumn cards={COLUMN_3} speed="32s" direction="down" className="ipad-land:hidden" />
      </motion.div>
      <style>{`
        @keyframes reviews-scroll-up {
          0%   { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
        @keyframes reviews-scroll-down {
          0%   { transform: translateY(-50%); }
          100% { transform: translateY(0); }
        }
        .reviews-column:hover .reviews-track {
          animation-play-state: paused !important;
        }
      `}</style>
    </Section>
  );
}
