"use client";

import React, { useState } from "react";
import FeatherIcon from "@/assets/custom-icon";
import { cn } from "@/lib/utils";
import Button from "@/components/ui/button";

interface ProductTabsProps {
  tabs: {
    howToUse: string;
    benefits: string;
    ingredients: string;
    returnPolicy: string;
  };
  className?: string;
}

type TabKey = "howToUse" | "benefits" | "ingredients" | "returnPolicy";

const TAB_CONFIG: { key: TabKey; label: string }[] = [
  { key: "howToUse", label: "How to use" },
  { key: "benefits", label: "Benefit" },
  { key: "ingredients", label: "Ingredients" },
  { key: "returnPolicy", label: "Return Policy" },
];

export default function ProductTabs({ tabs, className }: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("howToUse");
  const [openAccordionKey, setOpenAccordionKey] = useState<TabKey | null>("howToUse");

  const toggleAccordion = (key: TabKey) => {
    setOpenAccordionKey((prev) => (prev === key ? null : key));
  };

  return (
    <div className={cn("flex flex-col gap-4 w-full pt-2", className)}>
      <div className="desk-only flex-col gap-4 w-full">
        <div className="flex items-center gap-2 flex-wrap">
          {TAB_CONFIG.map(({ key, label }) => {
            const isActive = activeTab === key;
            return (
              <Button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                className={cn(
                  "px-4 py-2 rounded-2xl text-xs font-bold uppercase tracking-[0.1em] transition-all cursor-pointer select-none",
                  isActive
                    ? "bg-bg-herbal text-primary"
                    : "bg-[#F3F6F4] text-text-muted hover:text-primary"
                )}
              >
                {label}
              </Button>
            );
          })}
        </div>
        <div className="rounded-2xl bg-[#F3F6F4] p-5 text-xs leading-relaxed text-text-muted whitespace-pre-line min-h-[140px]">
          {tabs[activeTab]}
        </div>
      </div>

      <div className="mob-only flex-col gap-3 w-full">
        {TAB_CONFIG.map(({ key, label }) => {
          const isOpen = openAccordionKey === key;
          return (
            <div
              key={key}
              className="rounded-2xl transition-all duration-300 overflow-hidden bg-bg-card"
            >
              <Button
                type="button"
                onClick={() => toggleAccordion(key)}
                aria-expanded={isOpen}
                className="w-full text-left pt-5 px-5 pb-3 flex items-center justify-between gap-4 cursor-pointer select-none"
              >
                <h3
                  className={cn(
                    "text-sm font-semibold leading-snug transition-colors duration-200",
                    isOpen ? "text-primary" : "text-heading"
                  )}
                >
                  {label}
                </h3>

                <div
                  className={cn(
                    "w-8 h-8 rounded-full shrink-0 flex items-center justify-center transition-all duration-300",
                    isOpen ? "bg-primary text-text-on-primary rotate-180" : "bg-primary/10 text-primary"
                  )}
                >
                  <FeatherIcon
                    iconWidth={16}
                    iconHeight={16}
                    iconStrokeWidth={2}
                    icon="chevron-down"
                    iconStrokeColor="currentColor"
                  />
                </div>
              </Button>

              <div
                className={cn(
                  "grid transition-all duration-300 ease-in-out px-5",
                  isOpen
                    ? "grid-rows-[1fr] pb-5 opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                )}
              >
                <div className="overflow-hidden">
                  <p className="text-sm sm-lap:text-xs text-text-muted leading-relaxed whitespace-pre-line">
                    {tabs[key]}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
