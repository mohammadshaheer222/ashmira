"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import Section from "@/components/ui/section";
import type { RelatedProductItem } from "@/types/product";
import type { Product } from "@/lib/constants/products-data";

interface RelatedProductsProps {
  products: (RelatedProductItem | Product)[];
}

export default function RelatedProducts({ products }: RelatedProductsProps) {
  return (
    <Section id="related-products" label="You might also like">
      <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-3">
        <h2 className="font-[family-name:var(--font-anton)] text-4xl sm:text-5xl mob-land:text-3xl uppercase tracking-wide text-primary leading-none">
          You Might Also Like
        </h2>
      </div>

      <div className="grid grid-cols-4 ipad-land:grid-cols-2 mob-land:grid-cols-2 gap-5 mob-land:gap-3">
        {products.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.45,
              delay: index * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -4 }}
          >
            <Link
              href={`/product/${item.id}`}
              aria-label={`View ${item.name}`}
              className="group relative rounded-2xl bg-bg-card p-6 mob-land:p-3.5 min-h-[270px] sm:min-h-[300px] mob-land:min-h-[210px] flex flex-col items-center justify-between gap-3 overflow-hidden"
            >
              <div className="relative w-32 sm:w-36 mob-land:w-24 h-[190px] sm:h-[210px] mob-land:h-[135px] my-auto transition-transform duration-300 group-hover:scale-105">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 767px) 120px, 180px"
                  className="object-contain"
                />
              </div>
              <span className="relative z-10 text-center text-[10px] sm:text-xs font-semibold uppercase tracking-[0.12em] text-primary/75 group-hover:text-primary transition-colors">
                {item.name} · {item.price}
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
