"use client";

import { useEffect, useState } from "react";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

const TARGET_MS = new Date(2027, 0, 1, 0, 0, 0, 0).getTime();

function getTimeLeft(): TimeLeft | null {
  const diff = TARGET_MS - Date.now();
  if (diff <= 0) return null;

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export default function NewYearCountdown() {
  const [mounted, setMounted] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setMounted(true);
    setTimeLeft(getTimeLeft());

    const timer = window.setInterval(() => {
      const next = getTimeLeft();
      setTimeLeft(next);
      if (!next) {
        window.clearInterval(timer);
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  if (!mounted) return null;

  if (!timeLeft) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="fixed top-4 right-4 z-50 overflow-hidden rounded-2xl bg-gradient-to-r from-amber-400 via-pink-500 to-indigo-500 p-[2px] shadow-xl animate-bounce"
      >
        <div className="flex items-center gap-2 rounded-[14px] bg-slate-950/95 px-4 py-2.5 text-white backdrop-blur">
          <span className="text-lg animate-pulse" aria-hidden="true">🎉</span>
          <div className="leading-tight">
            <p className="bg-gradient-to-r from-amber-300 via-pink-300 to-cyan-300 bg-clip-text font-serif text-base font-bold italic text-transparent sm:text-lg">
              Happy New Year 2027!
            </p>
            <p className="font-mono text-[10px] uppercase tracking-widest text-amber-200/90">
              Cheers to a bright year ahead ✨
            </p>
          </div>
          <span className="text-lg animate-pulse" aria-hidden="true">🎆</span>
        </div>
      </div>
    );
  }

  const units = [
    { label: "D", value: pad(timeLeft.days) },
    { label: "H", value: pad(timeLeft.hours) },
    { label: "M", value: pad(timeLeft.minutes) },
    { label: "S", value: pad(timeLeft.seconds) },
  ];

  return (
    <div
      role="timer"
      aria-label="Countdown to New Year 2027"
      className="fixed top-4 right-4 z-50 rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-amber-400 p-[1.5px] shadow-lg"
    >
      <div className="rounded-[14px] bg-slate-950/92 px-3.5 py-2 text-white backdrop-blur">
        <p className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-widest text-amber-300">
          <span>New Year 2027</span>
          <span className="animate-pulse" aria-hidden="true">✨</span>
        </p>
        <div className="mt-1 flex items-center gap-1.5 font-mono text-sm font-bold tabular-nums">
          {units.map((unit, index) => (
            <span key={unit.label} className="flex items-center gap-1">
              <span
                className={`inline-flex min-w-[2.2rem] items-baseline justify-center rounded-lg bg-white/10 px-1.5 py-0.5 ${unit.label === "S" ? "animate-pulse text-amber-300" : "text-white"
                  }`}
              >
                {unit.value}
                <span className="ml-0.5 text-[9px] font-normal text-white/70">{unit.label}</span>
              </span>
              {index < units.length - 1 ? <span className="text-white/40">:</span> : null}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

