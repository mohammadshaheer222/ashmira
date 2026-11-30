"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Section from "@/components/ui/section";

export default function BundleSection() {
  return (
    <Section id="bundle" label="Ritual Bundle Offer">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-2xl bg-[#02543F] text-[#FDF7EE] overflow-hidden p-7 sm:p-10 lg:p-14 grid grid-cols-12 ipad-land:grid-cols-1 gap-8 items-center"
      >
        {/* Subtle studio glow matching hero */}
        <div
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            background:
              "radial-gradient(circle at 80% 50%, rgba(23, 170, 92, 0.35) 0%, rgba(2, 84, 63, 0) 65%)",
          }}
        />

        {/* Left Copy & Results Timeline */}
        <div className="relative z-10 col-span-7 ipad-land:col-span-12 flex flex-col gap-5">
          <p className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.18em] text-[#FFE033]">
            Ritual Combo · Save 20%
          </p>
          <h2 className="font-[family-name:var(--font-anton)] text-4xl sm:text-5xl lg:text-6xl uppercase tracking-wide text-[#FFE033] leading-[0.92]">
            Hair Oil + Lip Balm Ritual
          </h2>
          <p className="text-xs sm:text-sm text-[#FDF7EE]/85 leading-relaxed max-w-xl">
            Pair our flagship cold-pressed Ayurvedic Hair Oil with our Berry Tinted Ayurvedic Lip Balm for complete root-to-lip nourishment.
          </p>

          <div className="grid grid-cols-2 mob-land:grid-cols-1 gap-3 max-w-xl">
            <div className="rounded-2xl bg-white/10 p-4">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#FFE033]">
                Week 1 Results
              </p>
              <p className="text-xs text-[#FDF7EE]/85 mt-1 leading-relaxed">
                Calmer scalp, softer strands, and deeply hydrated lips overnight.
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 p-4">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#FFE033]">
                Week 4 Results
              </p>
              <p className="text-xs text-[#FDF7EE]/85 mt-1 leading-relaxed">
                Visibly reduced hair fall, thicker roots, and natural healthy shine.
              </p>
            </div>
          </div>

          <div className="pt-1">
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-block mob-land:w-full"
            >
              <Link
                href="/products"
                className="inline-flex w-full items-center justify-center rounded-2xl bg-bg-card px-7 py-4 text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.15em] text-primary transition-colors duration-200 hover:bg-[#FFE033] hover:text-[#02543F]"
              >
                SHOP THE RITUAL COMBO
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Right Floating Product Duo */}
        <div className="relative z-10 col-span-5 ipad-land:col-span-12 flex items-center justify-center gap-6 sm:gap-8 py-4">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-24 sm:w-28 h-[200px] sm:h-[230px] -rotate-6"
          >
            <Image
              src="/images/ashmira-hair-oil.png"
              alt="Ashmira Ayurvedic Hair Oil"
              fill
              sizes="(max-width: 767px) 120px, 140px"
              className="object-contain"
            />
          </motion.div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{
              duration: 4.4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.4,
            }}
            className="relative w-20 sm:w-24 h-[190px] sm:h-[220px] rotate-6"
          >
            <Image
              src="/images/ashmira-lip-balm.png"
              alt="Ashmira Ayurvedic Lip Balm"
              fill
              sizes="(max-width: 767px) 100px, 120px"
              className="object-contain"
            />
          </motion.div>
        </div>
      </motion.div>
    </Section>
  );
}
