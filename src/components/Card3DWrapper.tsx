import React, { useRef } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

interface Card3DWrapperProps {
  children: React.ReactNode;
  className?: string;
  accent?: "gold" | "marigold";
}

/**
 * Interactive 3D stationery card driven by BOTH scroll progression
 * (3D tilt-in & rise as you scroll) and pointer/touch drag.
 */
export const Card3DWrapper: React.FC<Card3DWrapperProps> = ({
  children,
  className = "",
  accent = "gold",
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  // Scroll-linked 3D card presentation
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const scrollRotateX = useTransform(
    scrollYProgress,
    [0, 0.35, 0.65, 1],
    [20, 0, 0, -14]
  );
  const scrollRotateY = useTransform(
    scrollYProgress,
    [0, 0.35, 0.65, 1],
    [-8, 0, 0, 6]
  );
  const scrollScale = useTransform(
    scrollYProgress,
    [0, 0.32, 0.68, 1],
    [0.88, 1, 1, 0.92]
  );
  const scrollOpacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.82, 1],
    [0.15, 1, 1, 0.25]
  );

  // Interactive finger/pointer tilt
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const pointerRotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 180,
    damping: 22,
  });
  const pointerRotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [8, -8]), {
    stiffness: 180,
    damping: 22,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const borderColor =
    accent === "marigold" ? "border-[#D97706]/50" : "border-[#B68D40]/50";
  const innerBorder =
    accent === "marigold" ? "border-[#D97706]/25" : "border-[#B68D40]/25";

  return (
    <div
      ref={containerRef}
      style={{ perspective: "1400px" }}
      className="w-full"
    >
      <motion.div
        style={{
          rotateX: scrollRotateX,
          rotateY: scrollRotateY,
          scale: scrollScale,
          opacity: scrollOpacity,
          transformStyle: "preserve-3d",
        }}
      >
        <motion.div
          ref={cardRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={{
            rotateX: pointerRotateX,
            rotateY: pointerRotateY,
            transformStyle: "preserve-3d",
          }}
          className={`relative rounded-2xl border ${borderColor} bg-[#FBF7EE] p-2.5 text-[#1C1917] shadow-[0_32px_80px_-15px_rgba(0,0,0,0.7)] ${className}`}
        >
          {/* Double inner letterpress border matching the physical card */}
          <div
            className={`paper-grain relative rounded-xl border ${innerBorder} px-5 py-7 sm:px-8 sm:py-9`}
          >
            {children}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};
