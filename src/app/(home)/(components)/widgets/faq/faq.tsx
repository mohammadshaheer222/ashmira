"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

import { cn } from "@/lib/utils";

import Button from "@/components/ui/button";
import Section from "@/components/ui/section";
import FeatherIcon from "@/assets/custom-icon";
import { FAQ_ITEMS, type FaqItem } from "@/lib/constants/faq-data";

interface FaqAccordionItemProps {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
}

function FaqAccordionItem({ item, isOpen, onToggle }: FaqAccordionItemProps) {
  return (
    <div className="rounded-2xl transition-all duration-300 overflow-hidden bg-bg-card">
      <Button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${item.id}`}
        className="w-full text-left pt-5 px-6 pb-3 flex items-center justify-between gap-4 cursor-pointer select-none"
      >
        <div className="flex flex-col gap-1.5 pr-2">
          <h3
            className={cn(
              "text-base font-semibold sm-lap:text-sm leading-snug transition-colors duration-200",
              isOpen ? "text-primary" : "text-heading"
            )}
          >
            {item.question}
          </h3>
        </div>

        <div
          className={cn(
            "w-8 h-8 rounded-full shrink-0 flex items-center justify-center transition-all duration-300",
            isOpen
              ? "bg-primary text-text-on-primary rotate-180"
              : "bg-primary/10 text-primary"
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
        role="region"
        id={`faq-answer-${item.id}`}
        aria-labelledby={`faq-question-${item.id}`}
        className={cn(
          "grid transition-all duration-300 ease-in-out px-6 sm-lap:px-5",
          isOpen ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <p className="text-sm sm-lap:text-xs text-text-muted leading-relaxed">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <Section id="faq" label="Frequently Asked Questions">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-2xl mx-auto text-center flex flex-col items-center gap-3"
      >
        <h2 className="font-[family-name:var(--font-anton)] text-4xl sm:text-5xl mob-land:text-3xl uppercase tracking-wide text-primary leading-none">
          Frequently Asked Questions
        </h2>
      </motion.div>
      <div className="max-w-full w-full m-auto flex flex-col gap-3">
        {FAQ_ITEMS.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.45,
              delay: idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <FaqAccordionItem
              item={item}
              isOpen={openId === item.id}
              onToggle={() => handleToggle(item.id)}
            />
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
