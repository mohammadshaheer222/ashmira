"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Button from "@/components/ui/button";

interface ProductGalleryProps {
  images: string[];
  productName: string;
  className?: string;
}

export default function ProductGallery({
  images,
  productName,
  className,
}: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const activeImage = images[selectedIndex] || images[0];

  return (
    <div className={cn("flex flex-col gap-4 w-full", className)}>
      <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-bg-card flex items-center justify-center p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeImage}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="relative w-full h-full"
          >
            <Image
              src={activeImage}
              alt={`${productName} - View ${selectedIndex + 1}`}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 560px"
              className="object-contain transition-transform duration-500 hover:scale-105"
            />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="grid grid-cols-5 gap-3 w-full">
        {images.map((img, idx) => {
          const isSelected = selectedIndex === idx;
          return (
            <Button
              key={idx}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`View photo ${idx + 1}`}
              className={cn(
                "relative aspect-square rounded-2xl overflow-hidden cursor-pointer transition-all duration-200",
                isSelected
                  ? "bg-bg-herbal scale-[1.02]"
                  : "bg-bg-card opacity-70 hover:opacity-100"
              )}
            >
              <Image
                src={img}
                alt={`Thumbnail ${idx + 1}`}
                fill
                sizes="120px"
                className="object-contain p-2"
              />
            </Button>
          );
        })}
      </div>
    </div>
  );
}
