import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import type { FamilyGroup } from "@/data/wedding";

interface FamilyAccordionProps {
  groups: FamilyGroup[];
}

export const FamilyAccordion: React.FC<FamilyAccordionProps> = ({ groups }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#1C1917]/10 border-y border-[#1C1917]/10">
      {groups.map((group, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={group.title} className="py-3">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between py-1.5 text-left min-h-[44px]"
              aria-expanded={isOpen}
            >
              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-sm tracking-[0.16em] uppercase text-[#1C1917]">
                  {group.title}
                </span>
                {group.subtitle && (
                  <span className="text-xs italic text-[#8C857B]">
                    ({group.subtitle})
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 text-xs text-[#8C857B]">
                <span className="tabular-nums">{group.members.length}</span>
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <ChevronDown className="h-4 w-4 stroke-[1.5]" />
                </motion.span>
              </div>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <ul className="pt-2 pb-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-[15px] text-[#57534E]">
                    {group.members.map((name) => (
                      <li key={name} className="leading-relaxed">
                        {name}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};
