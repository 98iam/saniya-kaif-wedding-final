import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useTilt3D } from "@/lib/useTilt3D";

interface Card3DWrapperProps {
  children: React.ReactNode;
  className?: string;
  accent?: "gold" | "marigold";
}

/**
 * 3D Book Page-Turn Stationery Card:
 *  - Hinged along the left spine (`transformOrigin: "left center"`)
 *  - Smoothly turns open (`rotateY: 32deg -> 0deg -> -18deg`) as you scroll
 *  - Reacts to mobile gyroscope / desktop pointer tilt like a 3D hologram
 */
export const Card3DWrapper: React.FC<Card3DWrapperProps> = ({
  children,
  className = "",
  accent = "gold",
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { tiltX, tiltY } = useTilt3D();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // 3D book page turn along left spine
  const pageTurnY = useTransform(
    scrollYProgress,
    [0, 0.28, 0.68, 1],
    [34, 0, 0, -24]
  );
  const pageTiltX = useTransform(
    scrollYProgress,
    [0, 0.28, 0.68, 1],
    [8, 0, 0, -6]
  );
  const pageScale = useTransform(
    scrollYProgress,
    [0, 0.26, 0.72, 1],
    [0.9, 1, 1, 0.93]
  );
  const pageOpacity = useTransform(
    scrollYProgress,
    [0, 0.16, 0.84, 1],
    [0.15, 1, 1, 0.3]
  );
  const spineShadowOpacity = useTransform(
    scrollYProgress,
    [0, 0.28, 0.68, 1],
    [0.32, 0.08, 0.08, 0.28]
  );

  // Subtle holographic phone-tilt depth
  const holoRotateY = useTransform(tiltX, [-0.5, 0.5], [-5, 5]);
  const holoRotateX = useTransform(tiltY, [-0.5, 0.5], [4, -4]);

  const borderColor =
    accent === "marigold" ? "border-[#D97706]/50" : "border-[#B68D40]/50";
  const innerBorder =
    accent === "marigold" ? "border-[#D97706]/25" : "border-[#B68D40]/25";

  return (
    <div ref={containerRef} className="w-full" style={{ perspective: "1600px" }}>
      <motion.div
        style={{
          rotateY: pageTurnY,
          rotateX: pageTiltX,
          scale: pageScale,
          opacity: pageOpacity,
          transformOrigin: "left center",
          transformStyle: "preserve-3d",
        }}
        className="will-change-transform"
      >
        <motion.div
          style={{
            rotateY: holoRotateY,
            rotateX: holoRotateX,
            transformStyle: "preserve-3d",
          }}
          className={`relative overflow-hidden rounded-r-2xl rounded-l-md border ${borderColor} bg-[#FBF7EE] p-2.5 text-[#1C1917] shadow-[0_32px_80px_-15px_rgba(0,0,0,0.72)] ${className}`}
        >
          {/* Left-edge book spine crease shadow */}
          <motion.div
            style={{ opacity: spineShadowOpacity }}
            className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-[#1C1917]/35 via-[#1C1917]/10 to-transparent"
            aria-hidden="true"
          />

          {/* Double inner letterpress border matching the physical card */}
          <div
            className={`paper-grain relative rounded-r-xl rounded-l-sm border ${innerBorder} px-5 py-7 sm:px-8 sm:py-9`}
          >
            {children}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};
