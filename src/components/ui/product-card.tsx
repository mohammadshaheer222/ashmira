import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import Button from "@/components/ui/button";
import FeatherIcon from "@/assets/custom-icon";

import type { Product } from "@/lib/constants/products-data";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export default function ProductCard({ product, className }: ProductCardProps) {
  const isCutout = product.image.startsWith("/images/");

  return (
    <div
      className={cn(
        "group rounded-2xl overflow-hidden flex flex-col p-2.5 w-full bg-white border border-[#02543F]/15 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-[#02543F]/40 hover:shadow-[0_18px_36px_rgba(2,84,63,0.12)]",
        className
      )}
    >
      <Link
        href={`/product/${product.id}`}
        aria-label={`View ${product.name} details`}
        className="relative w-full aspect-square shrink-0 overflow-hidden rounded-xl block cursor-pointer bg-[#02543F]"
      >
        {/* Subtle studio glow matching hero */}
        <div
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, rgba(18, 128, 94, 0.55) 0%, rgba(2, 84, 63, 0) 72%)",
          }}
        />

        {product.badge && (
          <span className="absolute top-2.5 left-2.5 z-10 rounded-md bg-[#FFE033] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#02543F] shadow-sm">
            {product.badge}
          </span>
        )}

        <Image
          fill
          alt={product.name}
          src={product.image}
          sizes="(max-width: 767px) 50vw, 272px"
          className={cn(
            "transition-transform duration-500 group-hover:scale-105",
            isCutout
              ? "object-contain p-5 drop-shadow-[0_14px_22px_rgba(0,0,0,0.45)]"
              : "object-cover"
          )}
        />
      </Link>

      <div className="flex flex-col flex-1 justify-between gap-3 px-2 pt-4 pb-1">
        <div>
          <Link
            href={`/product/${product.id}`}
            className="block font-[family-name:var(--font-anton)] text-xl mob-land:text-lg uppercase tracking-wide text-[#02543F] leading-tight hover:opacity-80 transition-opacity cursor-pointer"
          >
            <h3>{product.name}</h3>
          </Link>
          <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#02543F]/70 mt-0.5">
            {product.tagline}
          </p>
          <p className="text-xs text-text-muted leading-relaxed line-clamp-2 mt-2">
            {product.description}
          </p>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-[#02543F]/10">
          <span className="text-base font-extrabold text-[#02543F]">
            {product.price}
          </span>
          <Button
            type="button"
            aria-label={`Add ${product.name} to cart`}
            className="w-10 h-10 rounded-xl bg-[#02543F] text-[#FFE033] hover:bg-[#FFE033] hover:text-[#02543F] flex items-center justify-center active:scale-95 transition-all duration-200 cursor-pointer shrink-0 border border-[#02543F]"
          >
            <FeatherIcon
              iconWidth={16}
              iconHeight={16}
              icon="shopping-cart"
              iconStrokeColor="currentColor"
            />
          </Button>
        </div>
      </div>
    </div>
  );
}
