"use client";

import React, { useState } from "react";
import FeatherIcon from "@/assets/custom-icon";
import { cn } from "@/lib/utils";
import Button from "@/components/ui/button";

interface PurchaseOptionsProps {
  price?: string;
  subscriptionPrice?: string;
  currentStock?: number;
  onAddToCart?: (qty: number) => void;
  className?: string;
}

export default function PurchaseOptions({
  currentStock = 27,
  onAddToCart,
  className,
}: PurchaseOptionsProps) {
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  const handleDecrement = () => setQuantity((prev) => Math.max(1, prev - 1));
  const handleIncrement = () => setQuantity((prev) => Math.min(currentStock, prev + 1));

  const handleAddToCart = () => {
    setIsAdded(true);
    onAddToCart?.(quantity);
    setTimeout(() => setIsAdded(false), 1800);
  };

  return (
    <div className={cn("flex items-center gap-3 w-full pt-1", className)}>
      {/* Minimal Quantity Stepper */}
      <div className="inline-flex items-center bg-[#F3F6F4] rounded-2xl px-3 py-2 gap-3 shrink-0">
        <Button
          type="button"
          onClick={handleDecrement}
          disabled={quantity <= 1}
          aria-label="Decrease quantity"
          className="w-8 h-8 rounded-xl flex items-center justify-center text-primary hover:bg-bg-herbal disabled:opacity-30 cursor-pointer transition-colors text-base font-bold"
        >
          -
        </Button>
        <span className="w-6 text-center text-sm font-bold text-primary">
          {quantity}
        </span>
        <Button
          type="button"
          onClick={handleIncrement}
          disabled={quantity >= currentStock}
          aria-label="Increase quantity"
          className="w-8 h-8 rounded-xl flex items-center justify-center text-primary hover:bg-bg-herbal disabled:opacity-30 cursor-pointer transition-colors text-base font-bold"
        >
          +
        </Button>
      </div>

      {/* Add to Cart Button */}
      <Button
        type="button"
        onClick={handleAddToCart}
        className="flex-1 bg-primary hover:bg-primary/90 active:scale-[0.99] text-text-on-primary text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.14em] py-4 px-6 rounded-2xl transition-all duration-150 cursor-pointer text-center flex items-center justify-center gap-2"
      >
        <FeatherIcon
          icon="shopping-bag"
          iconWidth={16}
          iconHeight={16}
          iconStrokeWidth={2}
          iconStrokeColor="currentColor"
        />
        <span>{isAdded ? "Added to Cart ✓" : "Add to Cart"}</span>
      </Button>
    </div>
  );
}
