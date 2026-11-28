import React, { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
} from "motion/react";
import { WEDDING_DATA } from "@/data/wedding";
import { useTilt3D } from "@/lib/useTilt3D";

/**
 * 3-Layer 3D Fly-Through ("Meet the Bride"):
 *  - Back Layer: Royal maroon & gold wedding stage (slow depth parallax)
 *  - Mid Layer: Saniya's untouched real cutout portrait (snaps sharp into focus)
 *  - Front Layer: Carved Mughal archway flying open & blurring out like a DSLR lens
 *  - Holographic Gyroscope / Pointer shift across all 3 depth planes
 */
export const MeetTheBride3D: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const { tiltX, tiltY } = useTilt3D();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Back stage moves slowly + gentle phone-tilt counter-shift
  const stageScale = useTransform(scrollYProgress, [0.1, 0.85], [1.02, 1.16]);
  const stageOpacity = useTransform(
    scrollYProgress,
    [0.05, 0.2, 0.85, 0.98],
    [0.2, 1, 1, 0.35]
  );
  const stageTiltX = useTransform(tiltX, [-0.5, 0.5], [-10, 10]);
  const stageTiltY = useTransform(tiltY, [-0.5, 0.5], [-8, 8]);

  // Bride portrait rises forward + DSLR focus rack (4px -> 0px)
  const brideScale = useTransform(
    scrollYProgress,
    [0.12, 0.55, 0.82],
    [0.68, 1.0, 1.08]
  );
  const brideY = useTransform(scrollYProgress, [0.12, 0.55], [50, 0]);
  const brideOpacity = useTransform(
    scrollYProgress,
    [0.1, 0.24, 0.82, 0.96],
    [0, 1, 1, 0.2]
  );
  const brideBlurVal = useTransform(scrollYProgress, [0.14, 0.4], [5, 0]);
  const brideFilter = useMotionTemplate`blur(${brideBlurVal}px)`;
  const brideTiltX = useTransform(tiltX, [-0.5, 0.5], [12, -12]);
  const brideTiltY = useTransform(tiltY, [-0.5, 0.5], [8, -8]);

  // Foreground Mughal archway flies rapidly past camera & racks out of focus (0px -> 10px)
  const archScale = useTransform(scrollYProgress, [0.14, 0.62], [1.0, 3.15]);
  const archOpacity = useTransform(
    scrollYProgress,
    [0.1, 0.22, 0.48, 0.65],
    [0, 1, 0.85, 0]
  );
  const archBlurVal = useTransform(scrollYProgress, [0.22, 0.54], [0, 10]);
  const archFilter = useMotionTemplate`blur(${archBlurVal}px)`;
  const archTiltX = useTransform(tiltX, [-0.5, 0.5], [22, -22]);
  const archTiltY = useTransform(tiltY, [-0.5, 0.5], [16, -16]);

  // Title reveal once inside the archway
  const titleOpacity = useTransform(
    scrollYProgress,
    [0.25, 0.42, 0.78, 0.92],
    [0, 1, 1, 0]
  );
  const titleY = useTransform(scrollYProgress, [0.25, 0.45], [20, 0]);

  return (
    <section ref={sectionRef} className="relative h-[260dvh] bg-[#140D0E]">
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
        <div className="relative mx-auto h-full w-full max-w-[480px] overflow-hidden md:border-x md:border-[#B68D40]/20">
          {/* LAYER 1 (BACK): Royal Wedding Stage */}
          <motion.div
            style={{
              scale: stageScale,
              opacity: stageOpacity,
              x: stageTiltX,
              y: stageTiltY,
            }}
            className="absolute inset-0 will-change-transform"
          >
            <img
              src="images/bride-stage.webp"
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#140D0E]/75 via-transparent to-[#140D0E]/90" />
          </motion.div>

          {/* LAYER 2 (MIDDLE): Untouched Real Bride Portrait Cutout */}
          <motion.div
            style={{
              scale: brideScale,
              y: brideY,
              x: brideTiltX,
              translateY: brideTiltY,
              opacity: brideOpacity,
              filter: brideFilter,
            }}
            className="absolute inset-x-0 bottom-0 top-16 flex items-end justify-center px-4 will-change-transform"
          >
            <div
              className="pointer-events-none absolute bottom-12 h-80 w-72 rounded-full bg-[#F59E0B]/20 blur-3xl"
              aria-hidden="true"
            />
            <img
              src="images/bride-cutout.png"
              alt="Saniya — The Bride"
              className="relative max-h-[76dvh] w-auto object-contain drop-shadow-[0_24px_45px_rgba(0,0,0,0.85)]"
            />
          </motion.div>

          {/* Editorial Title */}
          <motion.div
            style={{ opacity: titleOpacity, y: titleY }}
            className="pointer-events-none absolute inset-x-0 top-0 z-10 pt-10 px-6 text-center"
          >
            <p className="font-display text-[11px] tracking-[0.26em] uppercase text-[#D4B475]">
              Meet The Bride
            </p>
            <h2 className="mt-1 font-script text-5xl sm:text-6xl text-[#FAF7F2] drop-shadow-md">
              {WEDDING_DATA.couple.bride}
            </h2>
            <p className="mt-1 text-xs tracking-wide text-[#FAF7F2]/80">
              {WEDDING_DATA.couple.brideParents}
            </p>
          </motion.div>

          {/* LAYER 3 (FOREGROUND): Carved Gold Mughal Archway flying past & blurring */}
          <motion.div
            style={{
              scale: archScale,
              opacity: archOpacity,
              filter: archFilter,
              x: archTiltX,
              y: archTiltY,
            }}
            className="pointer-events-none absolute inset-0 z-20 origin-center will-change-transform"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 400 720"
              preserveAspectRatio="none"
              className="h-full w-full"
            >
              <path
                d="M0,0 H400 V720 H0 Z M52,720 V260 C52,195 85,165 112,155 C124,118 160,92 200,72 C240,92 276,118 288,155 C315,165 348,195 348,260 V720 Z"
                fill="#141210"
                fillRule="evenodd"
              />
              <path
                d="M52,720 V260 C52,195 85,165 112,155 C124,118 160,92 200,72 C240,92 276,118 288,155 C315,165 348,195 348,260 V720"
                fill="none"
                stroke="#B68D40"
                strokeWidth="3.5"
              />
              <path
                d="M62,720 V264 C62,205 92,176 118,167 C129,132 163,108 200,88 C237,108 271,132 282,167 C308,176 338,205 338,264 V720"
                fill="none"
                stroke="#D4B475"
                strokeWidth="1"
                strokeOpacity="0.65"
              />
            </svg>
          </motion.div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-[#140D0E] to-transparent" />
        </div>
      </div>
    </section>
  );
};
