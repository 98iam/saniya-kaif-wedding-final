import React from "react";
import { CalendarPlus, MapPin, Phone } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import { Card3DWrapper } from "@/components/Card3DWrapper";
import { SkCrest } from "@/components/SkCrest";
import {
  HaldiGarlandMotif,
  HeartWedsMotif,
  MughalDivider,
} from "@/components/OrnamentalMotifs";
import { Countdown } from "@/components/Countdown";
import { FamilyAccordion } from "@/components/FamilyAccordion";

interface GuestProps {
  guestName?: string;
  guestCity?: string;
}

/**
 * Page 1 of the PDF — Cover Card
 */
export const CardPageOne: React.FC<GuestProps> = ({ guestName, guestCity }) => {
  return (
    <Card3DWrapper>
      <div className="relative text-center">
        {/* Top-right SK floral crest matching Page 1 */}
        <div className="flex items-start justify-between">
          <div className="w-12" />
          <div className="flex-1">
            <p className="font-script text-3xl sm:text-4xl text-[#2C221E]">
              Wedding Invitation
            </p>
            {/* Date Badge: November (30) 2026 / Monday */}
            <div className="mt-3 flex items-center justify-center gap-2.5 text-xs tracking-[0.12em] text-[#57534E]">
              <span className="border-y border-[#B68D40]/45 px-2.5 py-0.5 font-display text-[11px] uppercase">
                November
              </span>
              <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#B68D40] font-serif text-2xl font-semibold text-[#1C1917] tabular-nums">
                30
              </span>
              <span className="border-y border-[#B68D40]/45 px-2.5 py-0.5 font-display text-[11px] tabular-nums">
                2026
              </span>
            </div>
            <p className="mt-1 font-script text-lg text-[#57534E]">Monday</p>
          </div>
          <SkCrest className="h-12 w-12 shrink-0 text-[#B68D40]" />
        </div>

        {/* Saniya Weds Kaif */}
        <div className="mt-6">
          <h2 className="font-script text-5xl sm:text-6xl text-[#1C1917]">
            {WEDDING_DATA.couple.bride}
          </h2>
          <div className="my-1 flex justify-center text-[#8C6239]">
            <HeartWedsMotif className="h-12 w-32" />
          </div>
          <h2 className="font-script text-5xl sm:text-6xl text-[#1C1917]">
            {WEDDING_DATA.couple.groom}
          </h2>
        </div>

        {/* Personalized "To," lines only when ?to= is provided; otherwise warm invitation line */}
        {guestName ? (
          <div className="mx-auto mt-7 max-w-xs text-left">
            <div className="flex items-baseline gap-2 border-b border-[#1C1917]/25 pb-1">
              <span className="font-script text-xl text-[#8C6239]">To,</span>
              <span className="font-serif text-lg italic font-medium text-[#1C1917]">
                {guestName}
              </span>
            </div>
            {guestCity && (
              <div className="mt-2 border-b border-[#1C1917]/25 pb-1 pl-7">
                <span className="font-serif text-base italic text-[#57534E]">
                  {guestCity}
                </span>
              </div>
            )}
          </div>
        ) : (
          <div className="mx-auto mt-7 max-w-xs border-y border-[#B68D40]/25 py-3">
            <p className="font-serif text-base italic text-[#57534E]">
              With immense joy &amp; warmest regards, we invite you to celebrate
              with us
            </p>
          </div>
        )}

        {/* FROM block */}
        <div className="mt-7 border-t border-[#B68D40]/25 pt-5 text-center">
          <p className="font-display text-[10px] tracking-[0.22em] uppercase text-[#8C857B]">
            From
          </p>
          <p className="mt-1 font-serif text-base font-semibold text-[#1C1917]">
            Shaikh Sajidali (Mofar) Yasinbhai (Kharusha)
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
            {WEDDING_DATA.hosts.address}
          </p>
          <div className="mt-2 flex items-center justify-center gap-3 text-xs text-[#57534E] tabular-nums">
            {WEDDING_DATA.hosts.phones.map((p) => (
              <a
                key={p}
                href={`tel:+91${p}`}
                className="inline-flex items-center gap-1 hover:text-[#1C1917]"
              >
                <Phone className="h-3 w-3 text-[#B68D40]" />
                {p}
              </a>
            ))}
          </div>
        </div>
      </div>
    </Card3DWrapper>
  );
};

/**
 * Page 2 of the PDF — Nikah & Dinner Programme Card
 */
export const CardPageTwo: React.FC = () => {
  return (
    <Card3DWrapper>
      <div className="text-center">
        <p className="font-script text-3xl text-[#2C221E]">
          Wedding Invitation
        </p>
        <p className="mt-2 font-serif text-sm italic text-[#8C6239]">
          {WEDDING_DATA.blessing.line1}
          <br />
          {WEDDING_DATA.blessing.line2}
        </p>

        <div className="my-4 flex justify-center text-[#B68D40]">
          <MughalDivider className="w-40 h-5" />
        </div>

        <p className="font-serif text-base font-semibold text-[#1C1917]">
          {WEDDING_DATA.hosts.names}
        </p>
        <p className="mt-1.5 text-sm italic leading-relaxed text-[#57534E]">
          {WEDDING_DATA.hosts.inviteLine}
        </p>

        <div className="my-6 space-y-1">
          <h3 className="font-script text-5xl text-[#1C1917]">
            {WEDDING_DATA.couple.bride}
          </h3>
          <p className="text-xs text-[#57534E]">
            ({WEDDING_DATA.couple.brideParents})
          </p>
          <p className="py-1 font-serif text-base italic text-[#8C6239]">Weds</p>
          <h3 className="font-script text-5xl text-[#1C1917]">
            {WEDDING_DATA.couple.groom}
          </h3>
          <p className="text-xs text-[#57534E]">
            ({WEDDING_DATA.couple.groomParents})
          </p>
        </div>

        <div className="border-t border-[#B68D40]/30 pt-5">
          <p className="font-script text-2xl text-[#1C1917]">Programme</p>
          <p className="mt-1 text-xs italic text-[#57534E]">
            {WEDDING_DATA.events.nikah.hijriDate}
          </p>

          <div className="mt-4 flex items-center justify-center gap-4 border-y border-[#B68D40]/30 py-3.5">
            <span className="font-display text-xs tracking-[0.16em] uppercase text-[#1C1917]">
              {WEDDING_DATA.events.nikah.day}
            </span>
            <span className="font-serif text-4xl font-semibold text-[#8C6239] tabular-nums leading-none">
              30<sup className="text-sm">th</sup>
            </span>
            <div className="text-left font-display text-[11px] tracking-[0.14em] uppercase text-[#1C1917] tabular-nums">
              <div>November</div>
              <div>2026</div>
            </div>
          </div>

          <div className="mt-4 space-y-1 text-sm text-[#1C1917]">
            <p>
              <span className="font-display text-[11px] tracking-[0.12em] uppercase text-[#8C6239]">
                Nikah:{" "}
              </span>
              {WEDDING_DATA.events.nikah.nikahTime}
            </p>
            <p className="tabular-nums">
              <span className="font-display text-[11px] tracking-[0.12em] uppercase text-[#8C6239]">
                Dinner:{" "}
              </span>
              {WEDDING_DATA.events.nikah.dinnerTime}
            </p>
          </div>

          <div className="mt-5 rounded-xl bg-[#F3EDE3] p-4">
            <p className="font-display text-[10px] tracking-[0.2em] uppercase text-[#8C6239]">
              Venue
            </p>
            <p className="mt-1 font-serif text-lg font-semibold text-[#1C1917]">
              {WEDDING_DATA.events.nikah.venueName}
            </p>
            <p className="text-xs text-[#57534E]">
              {WEDDING_DATA.events.nikah.venueAddress}
            </p>

            <div className="mt-3.5 flex flex-wrap justify-center gap-2.5">
              <a
                href={WEDDING_DATA.events.nikah.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#1C1917] px-4 py-1.5 text-[11px] font-display tracking-[0.14em] uppercase text-[#FAF7F2]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#B68D40]" />
                Directions
              </a>
              <a
                href={WEDDING_DATA.events.nikah.calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#1C1917]/20 px-4 py-1.5 text-[11px] font-display tracking-[0.14em] uppercase text-[#1C1917]"
              >
                <CalendarPlus className="h-3.5 w-3.5 text-[#B68D40]" />
                Save Date
              </a>
            </div>
          </div>

          <div className="mt-6">
            <Countdown targetIso={WEDDING_DATA.events.nikah.isoDate} />
          </div>
        </div>
      </div>
    </Card3DWrapper>
  );
};

/**
 * Page 3 of the PDF — With Best Compliments From & Sweet Words
 */
export const CardPageThree: React.FC = () => {
  return (
    <Card3DWrapper>
      <div className="text-center">
        <p className="font-display text-xs tracking-[0.2em] uppercase text-[#8C6239]">
          With Best Compliments From
        </p>
        <div className="my-3 flex justify-center text-[#B68D40]">
          <MughalDivider className="w-44 h-5" />
        </div>
        <p className="text-xs text-[#57534E]">
          Tap any family group to read every name
        </p>
      </div>

      <div className="mt-5">
        <FamilyAccordion groups={WEDDING_DATA.compliments} />
      </div>

      <div className="mt-7 rounded-xl border border-[#B68D40]/25 bg-[#F3EDE3] p-5 text-center">
        <p className="font-display text-[11px] tracking-[0.2em] uppercase text-[#8C6239]">
          Sweet Words
        </p>
        <blockquote className="mt-2.5 font-serif text-lg italic leading-relaxed text-[#1C1917]">
          “{WEDDING_DATA.sweetWords.verseLine1}
          <br />
          {WEDDING_DATA.sweetWords.verseLine2}”
        </blockquote>
        <p className="mt-2.5 text-xs tracking-wide text-[#57534E]">
          — {WEDDING_DATA.sweetWords.kids.join(", ")}...
        </p>
      </div>
    </Card3DWrapper>
  );
};

/**
 * Page 4 of the PDF — Phoolon Ki Mehfil (Haldi) Card
 */
export const CardPageFour: React.FC = () => {
  return (
    <Card3DWrapper accent="marigold">
      <div className="text-center">
        <div className="flex justify-center">
          <HaldiGarlandMotif className="h-11 w-52" />
        </div>

        <p className="mt-1 font-display text-[11px] tracking-[0.22em] uppercase text-[#D97706]">
          {WEDDING_DATA.events.haldi.subtitle}
        </p>
        <h2 className="mt-1 font-script text-4xl sm:text-5xl text-[#2C221E]">
          {WEDDING_DATA.events.haldi.title}
        </h2>

        <p className="mt-2.5 font-serif text-base italic text-[#57534E]">
          {WEDDING_DATA.events.haldi.tagline}
        </p>

        <div className="mt-5 flex items-center justify-center gap-4 border-y border-[#D97706]/30 py-4">
          <span className="font-display text-xs tracking-[0.16em] uppercase text-[#1C1917]">
            {WEDDING_DATA.events.haldi.day}
          </span>
          <span className="font-serif text-4xl font-semibold text-[#D97706] tabular-nums leading-none">
            27<sup className="text-sm">th</sup>
          </span>
          <div className="text-left font-display text-[11px] tracking-[0.14em] uppercase text-[#1C1917] tabular-nums">
            <div>November</div>
            <div>2026</div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-[#FEF3C7]/60 p-3.5 text-center">
          <div>
            <p className="font-display text-[10px] tracking-[0.16em] uppercase text-[#B45309]">
              Dawat
            </p>
            <p className="mt-0.5 font-serif text-base font-semibold text-[#1C1917] tabular-nums">
              At {WEDDING_DATA.events.haldi.dawatTime}
            </p>
          </div>
          <div className="border-l border-[#D97706]/25">
            <p className="font-display text-[10px] tracking-[0.16em] uppercase text-[#B45309]">
              Venue
            </p>
            <p className="mt-0.5 font-serif text-base font-semibold text-[#1C1917]">
              {WEDDING_DATA.events.haldi.venueName}
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap justify-center gap-2.5">
          <a
            href={WEDDING_DATA.events.haldi.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#D97706] px-4 py-1.5 text-[11px] font-display tracking-[0.14em] uppercase text-white"
          >
            <MapPin className="h-3.5 w-3.5" />
            Directions
          </a>
          <a
            href={WEDDING_DATA.events.haldi.calendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#D97706]/40 px-4 py-1.5 text-[11px] font-display tracking-[0.14em] uppercase text-[#92400E]"
          >
            <CalendarPlus className="h-3.5 w-3.5" />
            Save Date
          </a>
        </div>
      </div>
    </Card3DWrapper>
  );
};
