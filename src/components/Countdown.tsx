import React, { useEffect, useState } from "react";

interface CountdownProps {
  targetIso: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calcTimeLeft(targetMs: number): TimeLeft {
  const diff = Math.max(0, targetMs - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export const Countdown: React.FC<CountdownProps> = ({ targetIso }) => {
  const targetMs = new Date(targetIso).getTime();
  const [time, setTime] = useState<TimeLeft>(() => calcTimeLeft(targetMs));

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(calcTimeLeft(targetMs));
    }, 1000);
    return () => window.clearInterval(id);
  }, [targetMs]);

  const items = [
    { label: "Days", value: time.days },
    { label: "Hours", value: time.hours },
    { label: "Mins", value: time.minutes },
    { label: "Secs", value: time.seconds },
  ];

  return (
    <div className="grid grid-cols-4 gap-2 max-w-xs mx-auto">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-lg border border-[#B68D40]/30 bg-[#F3EDE3] px-1.5 py-2.5 text-center"
        >
          <div className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] tabular-nums leading-none">
            {String(item.value).padStart(2, "0")}
          </div>
          <div className="mt-1 text-[10px] tracking-[0.14em] uppercase text-[#8C6239]">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
};
