import React, { useEffect, useMemo, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import { ChevronDown, Phone, Share2 } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import { weddingAudio } from "@/lib/audio";
import { requestGyroPermission } from "@/lib/useTilt3D";
import { SkCrest } from "@/components/SkCrest";
import { ScrollSequenceCanvas } from "@/components/ScrollSequenceCanvas";
import { AudioToggle } from "@/components/AudioToggle";
import { RsvpDialog } from "@/components/RsvpDialog";
import { ThreePetalsOverlay } from "@/components/ThreePetalsOverlay";
import { MeetTheBride3D } from "@/components/MeetTheBride3D";
import {
  CardPageFour,
  CardPageOne,
  CardPageThree,
  CardPageTwo,
} from "@/components/InvitationCards";

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const coverZoneRef = useRef<HTMLDivElement | null>(null);
  const palaceZoneRef = useRef<HTMLDivElement | null>(null);
  const haldiZoneRef = useRef<HTMLDivElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const [loadProgress, setLoadProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [audioOn, setAudioOn] = useState(false);
  const userMutedRef = useRef(false);
  const [petalMode, setPetalMode] = useState<"nikah" | "haldi">("nikah");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const guest = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    const to = params.get("to")?.trim() || "";
    const city = params.get("city")?.trim() || "";
    return { name: to, city };
  }, []);

  useEffect(() => {
    if (loadProgress >= 0.3) {
      setIsReady(true);
    }
    const timer = window.setTimeout(() => setIsReady(true), 2600);
    return () => window.clearTimeout(timer);
  }, [loadProgress]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.35,
      smoothWheel: true,
      touchMultiplier: 1.2,
    });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // First tap unlocks both romantic background music and iOS gyroscope 3D tilt
  useEffect(() => {
    const unlock = () => {
      requestGyroPermission();
      if (!userMutedRef.current) {
        weddingAudio.startAmbient();
        setAudioOn(true);
      }
    };
    window.addEventListener("pointerdown", unlock, { once: true });
    return () => window.removeEventListener("pointerdown", unlock);
  }, []);

  useEffect(() => {
    const haldiEl = haldiZoneRef.current;
    if (!haldiEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setPetalMode(entry.isIntersecting ? "haldi" : "nikah");
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(haldiEl);
    return () => observer.disconnect();
  }, []);

  const handleToggleAudio = (next: boolean) => {
    userMutedRef.current = !next;
    setAudioOn(next);
    if (next) {
      weddingAudio.startAmbient();
    } else {
      weddingAudio.stopAmbient();
    }
  };

  const handleForwardInvite = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}`;
    const shareText = `In The Name Of Allah — You are warmly invited to the Wedding Ceremony of Saniya & Kaif on Monday, 30 November 2026 in Ahmedabad.`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Saniya & Kaif — Wedding Invitation",
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch {
        // User cancelled or unsupported; fallback to WhatsApp
      }
    }

    const waUrl = `https://wa.me/?text=${encodeURIComponent(
      `${shareText}\n${shareUrl}`
    )}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-[100dvh] bg-[#141210] text-[#F5F0E6]">
      {/* Thin gold progress thread at the top edge */}
      <motion.div
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-[#B68D40]"
      />

      {/* Real-time Three.js 3D Petals & Gold Dust */}
      <ThreePetalsOverlay mode={petalMode} />

      {/* Preloader */}
      <AnimatePresence>
        {!isReady && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#141210] px-6 text-center"
          >
            <SkCrest className="h-16 w-16 text-[#B68D40]" />
            <p className="mt-4 font-display text-xs tracking-[0.24em] uppercase text-[#B68D40]">
              Saniya &amp; Kaif
            </p>
            <div className="mt-4 h-[1px] w-44 overflow-hidden bg-[#F5F0E6]/15">
              <div
                className="h-full bg-[#B68D40] transition-all duration-200"
                style={{
                  width: `${Math.min(100, Math.round(loadProgress * 100))}%`,
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AudioToggle pressed={audioOn} onPressedChange={handleToggleAudio} />

      {/* ============================================================
          CHAPTER 1: SEAMLESS ENVELOPE -> BOOK COVER (CARD I)
         ============================================================ */}
      <section ref={coverZoneRef} className="relative bg-[#141210]">
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
          <div className="relative mx-auto h-full w-full max-w-[480px] md:border-x md:border-[#B68D40]/15">
            <ScrollSequenceCanvas
              basePath="frames/nikah-open"
              frameCount={200}
              triggerRef={coverZoneRef}
              onLoadProgress={setLoadProgress}
            />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#141210]/95 via-[#141210]/55 to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#141210] via-[#141210]/75 to-transparent" />
          </div>
        </div>

        <div className="relative z-10 -mt-[100dvh]">
          {/* Beat 1A: Closed Envelope Hero */}
          <div className="mx-auto flex h-[100dvh] max-w-[480px] flex-col items-center justify-between px-6 pt-8 pb-12 text-center">
            <div className="flex flex-col items-center">
              <SkCrest className="h-12 w-12 text-[#B68D40]" />
              <p className="mt-2 font-display text-[11px] tracking-[0.22em] uppercase text-[#B68D40]">
                Wedding Invitation
              </p>
              {guest.name ? (
                <div className="mt-2.5 border-t border-[#B68D40]/25 pt-2">
                  <p className="text-xs italic text-[#F5F0E6]/70">To,</p>
                  <p className="font-serif text-lg font-medium text-[#F5F0E6]">
                    {guest.name}
                    {guest.city ? (
                      <span className="text-[#F5F0E6]/75"> · {guest.city}</span>
                    ) : null}
                  </p>
                </div>
              ) : (
                <p className="mt-2 text-sm italic text-[#F5F0E6]/75">
                  In The Name Of Allah
                </p>
              )}
            </div>

            <div className="flex flex-col items-center">
              <h1 className="font-script text-5xl sm:text-6xl text-[#F5F0E6]">
                {WEDDING_DATA.couple.bride}{" "}
                <span className="text-3xl text-[#B68D40]">&amp;</span>{" "}
                {WEDDING_DATA.couple.groom}
              </h1>
              <p className="mt-1 font-display text-[11px] tracking-[0.2em] uppercase text-[#F5F0E6]/80 tabular-nums">
                Monday · 30 November 2026
              </p>

              <div className="mt-5 flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase text-[#B68D40]">
                <span>Scroll slowly to unfold</span>
                <ChevronDown className="h-3.5 w-3.5 animate-bounce stroke-[1.5]" />
              </div>
            </div>
          </div>

          {/* Beat 1B: Seamless Seal Release -> directly into Card I Book Cover */}
          <div className="flex h-[85dvh] items-center justify-center px-6 text-center">
            <p className="font-serif text-base italic text-[#F5F0E6]/70 drop-shadow">
              Breaking the seal...
            </p>
          </div>

          {/* Beat 1C: Card I turns open right as envelope finishes opening */}
          <div className="mx-auto flex min-h-[125dvh] max-w-[460px] flex-col items-center justify-center px-4 py-12">
            <p className="mb-4 font-display text-[10px] tracking-[0.24em] uppercase text-[#B68D40]">
              The Cover Card
            </p>
            <CardPageOne guestName={guest.name} guestCity={guest.city} />
          </div>
        </div>
      </section>

      {/* ============================================================
          CHAPTER 2 & 3: 30-SECOND MAHAL FLIGHT -> 3D BOOK PAGES II & III
         ============================================================ */}
      <section ref={palaceZoneRef} className="relative bg-[#141210]">
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
          <div className="relative mx-auto h-full w-full max-w-[480px] md:border-x md:border-[#B68D40]/15">
            <ScrollSequenceCanvas
              basePath="frames/palace"
              frameCount={420}
              triggerRef={palaceZoneRef}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#141210]/70 via-[#141210]/20 to-[#141210]/85" />
          </div>
        </div>

        <div className="relative z-10 -mt-[100dvh]">
          <div className="flex h-[90dvh] flex-col items-center justify-center px-6 text-center">
            <p className="font-display text-[11px] tracking-[0.26em] uppercase text-[#B68D40]">
              Insha Allah
            </p>
            <p className="mt-2 font-script text-4xl text-[#F5F0E6]">
              Entering the Mahal
            </p>
          </div>
          <div className="flex h-[90dvh] items-center justify-center px-6 text-center">
            <p className="font-serif text-base italic text-[#F5F0E6]/75">
              Candlelit archways &amp; floating rose petals...
            </p>
          </div>

          <div className="mx-auto flex min-h-[150dvh] max-w-[460px] flex-col items-center justify-center px-4 py-14">
            <p className="mb-4 font-display text-[10px] tracking-[0.24em] uppercase text-[#B68D40]">
              Nikah &amp; Dinner
            </p>
            <CardPageTwo />
          </div>

          <div className="flex h-[90dvh] flex-col items-center justify-center px-6 text-center">
            <p className="font-display text-[11px] tracking-[0.26em] uppercase text-[#B68D40]">
              Together As One Family
            </p>
            <p className="mt-2 font-serif text-lg italic text-[#F5F0E6]/80">
              Honouring our elders &amp; loved ones
            </p>
          </div>
          <div className="h-[90dvh]" aria-hidden="true" />

          <div className="mx-auto flex min-h-[150dvh] max-w-[460px] flex-col items-center justify-center px-4 py-14">
            <p className="mb-4 font-display text-[10px] tracking-[0.24em] uppercase text-[#B68D40]">
              Family &amp; Blessings
            </p>
            <CardPageThree />
          </div>

          <div className="flex h-[120dvh] items-center justify-center px-6 text-center">
            <p className="font-serif text-base italic text-[#F5F0E6]/75">
              Into the heart of the celebration...
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================
          CHAPTER 3.5: 3D FLY-THROUGH — MEET THE BRIDE (SANIYA)
         ============================================================ */}
      <MeetTheBride3D />

      {/* ============================================================
          CHAPTER 4: HALDI COURTYARD -> 3D BOOK PAGE IV
         ============================================================ */}
      <section ref={haldiZoneRef} className="relative bg-[#1C1610]">
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
          <div className="relative mx-auto h-full w-full max-w-[480px] md:border-x md:border-[#D97706]/25">
            <ScrollSequenceCanvas
              basePath="frames/haldi"
              frameCount={240}
              triggerRef={haldiZoneRef}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1C1610]/70 via-transparent to-[#1C1610]/85" />
          </div>
        </div>

        <div className="relative z-10 -mt-[100dvh]">
          <div className="flex h-[150dvh] flex-col items-center justify-center px-6 text-center">
            <p className="font-display text-[11px] tracking-[0.26em] uppercase text-[#F59E0B]">
              Friday · 27 November 2026
            </p>
            <h2 className="mt-2 font-script text-5xl text-[#FAF7F2] drop-shadow-md">
              Phoolon Ki Mehfil
            </h2>
            <p className="mt-2 text-xs tracking-[0.18em] uppercase text-[#FAF7F2]/80">
              Keep scrolling through the courtyard
            </p>
          </div>

          <div className="mx-auto flex min-h-[150dvh] max-w-[460px] flex-col items-center justify-center px-4 py-14">
            <p className="mb-4 font-display text-[10px] tracking-[0.24em] uppercase text-[#F59E0B]">
              Haldi Celebration
            </p>
            <CardPageFour />
          </div>

          <div className="h-[80dvh]" aria-hidden="true" />
        </div>
      </section>

      {/* ============================================================
          CHAPTER 5: RSVP, FORWARD INVITE & LARGE SIGNATURE
         ============================================================ */}
      <section className="paper-grain relative z-30 bg-[#FAF7F2] px-5 py-20 text-[#1C1917]">
        <div className="mx-auto max-w-md text-center">
          <SkCrest className="mx-auto h-12 w-12 text-[#B68D40]" />
          <p className="mt-3 font-display text-xs tracking-[0.22em] uppercase text-[#B68D40]">
            Kindly Respond
          </p>
          <h2 className="mt-1 font-script text-4xl text-[#1C1917]">
            Saniya &amp; Kaif
          </h2>
          <p className="mt-2 text-sm text-[#57534E]">
            Your presence and duas are the greatest blessing to our family.
          </p>

          <div className="mt-6 flex flex-col items-center gap-3">
            <RsvpDialog defaultName={guest.name} defaultCity={guest.city} />

            <button
              type="button"
              onClick={handleForwardInvite}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#1C1917]/20 bg-white/80 px-6 py-2.5 font-display text-[11px] tracking-[0.16em] uppercase text-[#1C1917] transition-colors hover:border-[#B68D40] hover:bg-white"
            >
              <Share2 className="h-3.5 w-3.5 stroke-[1.5] text-[#B68D40]" />
              Forward Invite on WhatsApp
            </button>
          </div>

          <div className="mt-10 border-t border-[#1C1917]/10 pt-7">
            <p className="font-display text-[10px] tracking-[0.2em] uppercase text-[#8C857B]">
              Host Contact
            </p>
            <p className="mt-1 font-serif text-base font-semibold text-[#1C1917]">
              {WEDDING_DATA.hosts.names}
            </p>
            <div className="mt-3 flex flex-wrap justify-center gap-4 text-sm">
              {WEDDING_DATA.hosts.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:+91${phone}`}
                  className="inline-flex min-h-[40px] items-center gap-1.5 tabular-nums text-[#57534E] hover:text-[#1C1917]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#B68D40]" />
                  {phone}
                </a>
              ))}
            </div>
          </div>

          {/* Large prominent "Created by Mofik" signature */}
          <div className="mt-12 border-t border-[#B68D40]/30 pt-8">
            <p className="font-display text-xs tracking-[0.26em] uppercase text-[#8C6239]">
              Created By
            </p>
            <p className="mt-1 font-script text-4xl sm:text-5xl text-[#1C1917]">
              Mofik
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
