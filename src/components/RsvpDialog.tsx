import React, { useState } from "react";
import { Dialog } from "radix-ui";
import { AnimatePresence, motion } from "motion/react";
import { Check, Send, X } from "lucide-react";
import confetti from "canvas-confetti";
import { WEDDING_DATA } from "@/data/wedding";

interface RsvpDialogProps {
  defaultName: string;
  defaultCity: string;
}

export const RsvpDialog: React.FC<RsvpDialogProps> = ({
  defaultName,
  defaultCity,
}) => {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(defaultName);
  const [guests, setGuests] = useState("2");
  const [attending, setAttending] = useState<
    "Both Haldi & Nikah" | "Nikah & Dinner Only" | "Sending Duas"
  >("Both Haldi & Nikah");
  const [dua, setDua] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    void confetti({
      particleCount: 55,
      spread: 65,
      origin: { y: 0.7 },
      colors: ["#B68D40", "#D4B475", "#FAF7F2", "#D97706"],
    });

    const msg = [
      `Assalamu Alaikum! RSVP for Saniya & Kaif's Wedding:`,
      `Guest: ${name || defaultName}${defaultCity ? ` (${defaultCity})` : ""}`,
      `Attending: ${attending}`,
      `Guests: ${guests}`,
      dua.trim() ? `Dua & Wishes: ${dua.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const waUrl = `https://wa.me/${WEDDING_DATA.hosts.whatsappPrimary}?text=${encodeURIComponent(
      msg
    )}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(val) => {
        setOpen(val);
        if (!val) setSubmitted(false);
      }}
    >
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#1C1917] px-7 py-3 font-display text-xs tracking-[0.18em] uppercase text-[#FAF7F2] transition-colors hover:bg-[#332E2A]"
        >
          <Send className="h-3.5 w-3.5 stroke-[1.5] text-[#B68D40]" />
          Confirm RSVP &amp; Duas
        </button>
      </Dialog.Trigger>

      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-[#141210]/70 backdrop-blur-sm"
              />
            </Dialog.Overlay>
            <Dialog.Content asChild>
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.97 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="fixed left-1/2 top-1/2 z-50 w-[92vw] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[#1C1917]/12 bg-[#FAF7F2] p-6 text-[#1C1917] shadow-2xl focus:outline-none"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <Dialog.Title className="font-display text-base tracking-[0.15em] uppercase text-[#1C1917]">
                      RSVP &amp; Blessings
                    </Dialog.Title>
                    <Dialog.Description className="mt-1 text-sm text-[#57534E]">
                      Send your confirmation directly on WhatsApp to the host
                      family.
                    </Dialog.Description>
                  </div>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Close RSVP"
                      className="flex h-9 w-9 items-center justify-center rounded-full text-[#8C857B] hover:bg-[#1C1917]/5 hover:text-[#1C1917]"
                    >
                      <X className="h-4 w-4 stroke-[1.5]" />
                    </button>
                  </Dialog.Close>
                </div>

                {submitted ? (
                  <div className="mt-6 py-6 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#B68D40]/40 bg-[#B68D40]/10 text-[#B68D40]">
                      <Check className="h-5 w-5 stroke-[1.5]" />
                    </div>
                    <p className="mt-4 font-display text-sm tracking-[0.14em] uppercase text-[#1C1917]">
                      JazakAllah Khair
                    </p>
                    <p className="mt-1.5 text-base text-[#57534E]">
                      WhatsApp opened with your RSVP details for Saniya &amp;
                      Kaif.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                    <div>
                      <label className="block text-xs tracking-[0.12em] uppercase text-[#8C857B]">
                        Guest Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-[#1C1917]/15 bg-white px-3.5 py-2.5 text-base text-[#1C1917] focus:border-[#B68D40] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      {(
                        [
                          "Both Haldi & Nikah",
                          "Nikah & Dinner Only",
                          "Sending Duas",
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setAttending(opt)}
                          className={`rounded-lg border px-2 py-2.5 text-xs leading-tight transition-colors min-h-[44px] ${
                            attending === opt
                              ? "border-[#B68D40] bg-[#B68D40]/12 text-[#1C1917] font-medium"
                              : "border-[#1C1917]/12 bg-white text-[#57534E]"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>

                    <div>
                      <label className="block text-xs tracking-[0.12em] uppercase text-[#8C857B]">
                        Number of Guests
                      </label>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-[#1C1917]/15 bg-white px-3.5 py-2.5 text-base text-[#1C1917] focus:border-[#B68D40] focus:outline-none"
                      >
                        {["1", "2", "3", "4", "5+", "Family"].map((n) => (
                          <option key={n} value={n}>
                            {n}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs tracking-[0.12em] uppercase text-[#8C857B]">
                        Dua / Message (Optional)
                      </label>
                      <textarea
                        rows={2}
                        value={dua}
                        onChange={(e) => setDua(e.target.value)}
                        placeholder="BarakAllahu lakuma..."
                        className="mt-1.5 w-full rounded-lg border border-[#1C1917]/15 bg-white px-3.5 py-2 text-base text-[#1C1917] focus:border-[#B68D40] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full min-h-[48px] rounded-full bg-[#1C1917] py-3 font-display text-xs tracking-[0.18em] uppercase text-[#FAF7F2] transition-colors hover:bg-[#332E2A]"
                    >
                      Send via WhatsApp
                    </button>
                  </form>
                )}
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
};
