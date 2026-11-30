"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

import Section from "@/components/ui/section";
import { PRODUCTS, type Product } from "@/lib/constants/products-data";

function Product3DCard({ product, index }: { product: Product; index: number }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 240,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), {
    stiffness: 240,
    damping: 20,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 32, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay: index * 0.09,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="[perspective:900px]"
    >
      <Link
        href={`/product/${product.id}`}
        aria-label={`View ${product.name}`}
        className="group relative rounded-2xl bg-bg-card p-6 mob-land:p-3.5 min-h-[290px] sm:min-h-[320px] mob-land:min-h-[220px] flex flex-col items-center justify-between gap-3 overflow-hidden [transform-style:preserve-3d]"
      >
        {/* Subtle 3D spotlight glow on hover */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background:
              "radial-gradient(circle at 50% 42%, rgba(37, 107, 58, 0.08) 0%, transparent 70%)",
          }}
        />

        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{
            duration: 3.6 + index * 0.35,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.3,
          }}
          className="relative w-32 sm:w-36 mob-land:w-24 h-[200px] sm:h-[220px] mob-land:h-[140px] my-auto transition-transform duration-300 group-hover:[transform:translateZ(38px)_scale(1.07)]"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 767px) 120px, 180px"
            className="object-contain"
          />
        </motion.div>
        {/* Subtle shimmer sweep on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-white/40 to-transparent opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100"
        />
        <span className="relative z-10 text-center text-[10px] sm:text-xs font-semibold uppercase tracking-[0.12em] text-primary/75 group-hover:text-primary group-hover:-translate-y-0.5 transition-all duration-300">
          {product.name} · {product.price}
        </span>
      </Link>
    </motion.div>
  );
}

export default function ProductsSection() {
  const products = PRODUCTS.slice(0, 4);

  return (
    <Section
      id="products"
      label="Our Products"
      className="w-full max-w-7xl mx-auto px-3 pt-14 pb-4 sm-lap:max-w-full"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-2xl mx-auto text-center flex flex-col items-center gap-3"
      >
        <h2 className="font-[family-name:var(--font-anton)] text-4xl sm:text-5xl mob-land:text-3xl uppercase tracking-wide text-primary leading-none">
          Pure Botanicals, Bottled With Care
        </h2>
      </motion.div>

      <div className="flex flex-col gap-4">
        <div
          className="grid grid-cols-4 ipad-land:grid-cols-2 mob-land:grid-cols-2 gap-5 mob-land:gap-3"
          aria-label="Product listing"
        >
          {products.map((product, index) => (
            <Product3DCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="flex justify-center"
        >
          <motion.div
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="mob-land:w-full"
          >
            <Link
              href="/products"
              className="inline-flex w-full items-center justify-center rounded-2xl bg-bg-card px-7 py-4 text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.15em] text-primary transition-colors duration-200 hover:bg-primary hover:text-text-on-primary"
            >
              VIEW ALL PRODUCTS
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </Section>
  );
}
