import React from "react";
import { Toggle } from "radix-ui";
import { Volume2, VolumeX } from "lucide-react";
import { motion } from "motion/react";

interface AudioToggleProps {
  pressed: boolean;
  onPressedChange: (pressed: boolean) => void;
}

export const AudioToggle: React.FC<AudioToggleProps> = ({
  pressed,
  onPressedChange,
}) => {
  return (
    <Toggle.Root
      pressed={pressed}
      onPressedChange={onPressedChange}
      aria-label={pressed ? "Mute background music" : "Play background music"}
      className="group fixed top-4 right-4 z-40 flex h-11 items-center gap-2 rounded-full border border-[#B68D40]/35 bg-[#141210]/75 px-3.5 text-xs tracking-[0.12em] uppercase text-[#F5F0E6] backdrop-blur-md transition-colors hover:border-[#B68D40]/70 focus:outline-none"
    >
      <motion.span
        key={pressed ? "on" : "off"}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 350, damping: 24 }}
        className="text-[#B68D40]"
      >
        {pressed ? (
          <Volume2 className="h-4 w-4 stroke-[1.5]" />
        ) : (
          <VolumeX className="h-4 w-4 stroke-[1.5]" />
        )}
      </motion.span>
      <span className="hidden sm:inline font-display text-[11px]">
        {pressed ? "Sound On" : "Sound Off"}
      </span>
    </Toggle.Root>
  );
};
