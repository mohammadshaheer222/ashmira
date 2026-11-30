"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const HeroAmbient3D = dynamic(() => import("./oil-bottle-3d"), {
  ssr: false,
});

function AshmiraCrest({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M24 3L41 12.5V35.5L24 45L7 35.5V12.5L24 3Z"
        stroke="#FFE033"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M24 11C24 11 16 19.5 16 26.5C16 30.9 19.6 34.5 24 34.5C28.4 34.5 32 30.9 32 26.5C32 19.5 24 11 24 11Z"
        fill="#FFE033"
      />
      <path
        d="M24 19V29M24 24L20.5 21.5M24 26L27.5 23.5"
        stroke="#02543F"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SunburstBadge({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 1.5L19.4 4.8L24.1 3.9L25.4 8.5L30 10.1L29.1 14.8L31.5 19L28 22.2L28.5 26.9L23.8 27.9L21.9 32L17.4 30.4L13.1 32L11.2 27.9L6.5 26.9L7 22.2L3.5 19L5.9 14.8L5 10.1L9.6 8.5L10.9 3.9L15.6 4.8L16 1.5Z"
        fill="#FFE033"
      />
      <circle cx="16" cy="17" r="5" fill="#02543F" />
      <circle cx="16" cy="17" r="2.2" fill="#FFE033" />
    </svg>
  );
}

function AyurvedicEmojiMan({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 270 165"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left arm pointing up ("Number 1 / Pure!") */}
      <path
        d="M36 96C23 92 16 79 18 62C19 52 26 51 28 60L30 74L42 78"
        fill="#FFE033"
        stroke="#02543F"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Curled fingers */}
      <path
        d="M19 75C13 77 13 87 20 90L38 97"
        fill="#FFE033"
        stroke="#02543F"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Ayurvedic Emoji Man round expressive head-body */}
      <path
        d="M72 44C97 44 114 63 114 91C114 119 97 140 72 140C47 140 30 119 30 91C30 63 47 44 72 44Z"
        fill="#FFE033"
        stroke="#02543F"
        strokeWidth="4.2"
        strokeLinejoin="round"
      />

      {/* Ayurvedic Tulsi / Neem two-leaf sprout on head */}
      <path
        d="M72 44C62 28 45 25 39 32C46 41 60 44 72 44Z"
        fill="#FFE033"
        stroke="#02543F"
        strokeWidth="3.4"
        strokeLinejoin="round"
      />
      <path
        d="M72 44C82 28 99 25 105 32C98 41 84 44 72 44Z"
        fill="#FFE033"
        stroke="#02543F"
        strokeWidth="3.4"
        strokeLinejoin="round"
      />

      {/* Subtle Ayurvedic forehead tilak drop */}
      <path
        d="M72 52C72 52 68.5 57.5 68.5 60.5C68.5 62.5 70 64 72 64C74 64 75.5 62.5 75.5 60.5C75.5 57.5 72 52 72 52Z"
        fill="#02543F"
      />

      {/* Expressive retro cartoon eyes */}
      <ellipse
        cx="58"
        cy="82"
        rx="7.5"
        ry="10.5"
        fill="#FFFFFF"
        stroke="#02543F"
        strokeWidth="3.2"
      />
      <ellipse
        cx="86"
        cy="82"
        rx="7.5"
        ry="10.5"
        fill="#FFFFFF"
        stroke="#02543F"
        strokeWidth="3.2"
      />
      <circle cx="60" cy="83" r="3.2" fill="#02543F" />
      <circle cx="88" cy="83" r="3.2" fill="#02543F" />
      <circle cx="61.5" cy="80.5" r="1.2" fill="#FFFFFF" />
      <circle cx="89.5" cy="80.5" r="1.2" fill="#FFFFFF" />

      {/* Big cheerful toothy cartoon grin */}
      <path
        d="M50 101C56 118 88 118 94 101Z"
        fill="#FFFFFF"
        stroke="#02543F"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M56 107H88"
        stroke="#02543F"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Cute cartoon legs & shoes */}
      <path
        d="M56 138L49 156H63L65 140"
        fill="#FFE033"
        stroke="#02543F"
        strokeWidth="3.8"
        strokeLinejoin="round"
      />
      <path
        d="M88 138L95 156H81L79 140"
        fill="#FFE033"
        stroke="#02543F"
        strokeWidth="3.8"
        strokeLinejoin="round"
      />

      {/* Right arm holding mini Ayurvedic oil bottle / mist */}
      <path
        d="M111 98L130 88L136 99L114 110"
        fill="#FFE033"
        stroke="#02543F"
        strokeWidth="3.8"
        strokeLinejoin="round"
      />
      <rect
        x="128"
        y="79"
        width="14"
        height="20"
        rx="3"
        transform="rotate(-14 128 79)"
        fill="#FFE033"
        stroke="#02543F"
        strokeWidth="3.2"
      />

      {/* Aroma / herbal mist lines */}
      <path
        d="M148 80L164 72M149 86L166 87"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* Smiling white botanical cloud puff */}
      <path
        d="M186 52C196 42 213 43 221 54C233 54 242 64 240 76C243 87 234 98 222 98C215 106 200 106 192 99C179 101 168 91 170 78C166 66 174 53 186 52Z"
        fill="#FFFFFF"
        stroke="#02543F"
        strokeWidth="3.4"
        strokeLinejoin="round"
      />
      <circle cx="197" cy="72" r="2.4" fill="#02543F" />
      <circle cx="215" cy="72" r="2.4" fill="#02543F" />
      <path
        d="M200 80C203 84 209 84 212 80"
        stroke="#02543F"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const parallaxScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const parallaxOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 160,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 160,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Ashmira Hero"
      className="relative w-full overflow-hidden bg-[#02543F] text-[#FFE033] select-none [perspective:1200px]"
    >
      {/* Subtle radial depth glow matching studio lighting */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(18, 128, 94, 0.45) 0%, rgba(2, 84, 63, 0) 68%)",
        }}
      />

      {/* Hero Inner Canvas */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto flex flex-col justify-between min-h-[100svh] px-4 sm:px-8 pt-24 sm:pt-28 pb-10 sm:pb-12">
        {/* Top Corner Accents */}
        <div className="flex items-center justify-end w-full">
          {/* <div className="relative z-30">
            <AshmiraCrest className="w-8 h-8 sm:w-9 sm:h-9" />
          </div> */}

          <Link
            href="/products"
            className="relative z-30 flex items-center gap-2.5 group"
          >
            <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.14em] text-[#FFE033] group-hover:opacity-80 transition-opacity">
              100% AYURVEDIC
            </span>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            >
              <SunburstBadge className="w-5 h-5 sm:w-6 sm:h-6" />
            </motion.div>
          </Link>
        </div>

        {/* Centerpiece Giant Wordmark with 3D Tilt & Scroll Parallax */}
        <motion.div
          style={{
            y: parallaxY,
            scale: parallaxScale,
            opacity: parallaxOpacity,
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
          }}
          className="relative flex-1 flex items-center justify-center my-auto py-8 sm:py-4"
        >
          <motion.h1
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="font-[family-name:var(--font-anton)] w-full text-center uppercase text-[#FFE033] leading-[0.82] tracking-[-0.02em] text-[clamp(4.6rem,22vw,18.5rem)] ipad-land:text-[clamp(4.2rem,21vw,14rem)] mob-land:text-[21.5vw]"
          >
            ASHMIRA
          </motion.h1>
        </motion.div>

        {/* Bottom-Center CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.25 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="relative z-30 flex justify-center mt-2"
        >
          <Link
            href="#products"
            className="inline-flex items-center justify-center border border-[#FFE033]/45 px-7 py-3 text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.15em] text-[#FFE033] transition-all duration-200 hover:bg-[#FFE033] hover:text-[#02543F] hover:border-[#FFE033] rounded-2xl"
          >
            SHOP NOW
          </Link>
        </motion.div>
      </div>

      {/* Top-Left Tilted Product Photo: Ashmira Ayurvedic Hair Oil */}
      {/* <motion.div
        initial={{ opacity: 0, x: -30, y: -30, rotate: 24 }}
        animate={{ opacity: 1, x: 0, y: 0, rotate: 19 }}
        transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.05, rotate: 14, transition: { duration: 0.25 } }}
        className="absolute z-20 top-12 sm:top-10 left-[8%] sm:left-[12%] md:left-[14%] w-24 sm:w-32 md:w-36 lg:w-40"
      >
        <Link
          href="/product/p1"
          aria-label="Shop Ashmira Ayurvedic Hair Oil"
          className="block"
        >
          <Image
            src="/images/ashmira-hair-oil.png"
            alt="Ashmira Ayurvedic Hair Oil"
            width={319}
            height={944}
            priority
            className="w-full h-auto drop-shadow-[0_22px_32px_rgba(0,0,0,0.5)]"
          />
        </Link>
      </motion.div> */}

      {/* Bottom-Left Retro Ayurvedic Emoji Man */}
      {/* <motion.div
        initial={{ opacity: 0, x: -20, y: 20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute z-20 bottom-[13%] sm:bottom-[12%] left-[4%] sm:left-[7%] md:left-[9%] w-32 sm:w-44 md:w-56 lg:w-64"
      >
        <AyurvedicEmojiMan className="w-full h-auto drop-shadow-[0_10px_18px_rgba(0,0,0,0.25)]" />
      </motion.div> */}

      {/* Bottom-Right Tilted Product Photo: Ashmira Ayurvedic Lip Balm */}
      {/* <motion.div
        initial={{ opacity: 0, x: 30, y: 30, rotate: -22 }}
        animate={{ opacity: 1, x: 0, y: 0, rotate: -18 }}
        transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.05, rotate: -13, transition: { duration: 0.25 } }}
        className="absolute z-20 -bottom-14 sm:-bottom-20 right-[6%] sm:right-[9%] md:right-[11%] w-20 sm:w-28 md:w-32 lg:w-36"
      >
        <Link
          href="/product/p2"
          aria-label="Shop Ashmira Ayurvedic Lip Balm"
          className="block"
        >
          <Image
            src="/images/ashmira-lip-balm.png"
            alt="Ashmira Ayurvedic Lip Balm"
            width={239}
            height={789}
            priority
            className="w-full h-auto drop-shadow-[0_24px_38px_rgba(0,0,0,0.52)]"
          />
        </Link>
      </motion.div> */}
    </section>
  );
}
