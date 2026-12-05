"use client";

import { useEffect, useRef, useState } from "react";

const TOTAL_SECONDS = 120;
const QUADRANTS = [
  "Upper right — outside and inside",
  "Upper left — outside and inside",
  "Lower left — outside and inside",
  "Lower right — outside and inside",
];

export default function BrushingTimer() {
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const elapsed = TOTAL_SECONDS - secondsLeft;
  const quadrantIndex = Math.min(
    Math.floor(elapsed / 30),
    QUADRANTS.length - 1,
  );

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            setRunning(false);
            setDone(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running]);

  function start() {
    if (done) {
      setSecondsLeft(TOTAL_SECONDS);
      setDone(false);
    }
    setRunning(true);
  }

  function pause() {
    setRunning(false);
  }

  function reset() {
    setRunning(false);
    setDone(false);
    setSecondsLeft(TOTAL_SECONDS);
  }

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const progress = (elapsed / TOTAL_SECONDS) * 100;

  return (
    <div>
      <p className="text-sm text-slate-500">
        Dentists recommend brushing for two full minutes. The timer switches
        area every 30 seconds so every part of your mouth gets equal time.
      </p>
      <div className="mt-5 text-center">
        <p
          className="text-6xl font-extrabold tabular-nums text-teal-700"
          aria-live="polite"
        >
          {minutes}:{seconds.toString().padStart(2, "0")}
        </p>
        <div className="mx-auto mt-4 h-3 max-w-md overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-teal-600 transition-all duration-1000"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-4 font-medium text-slate-800">
          {done
            ? "Done — two minutes! Rinse and smile."
            : running
              ? `Now brush: ${QUADRANTS[quadrantIndex]}`
              : "Press start, then brush gently in small circles."}
        </p>
        <div className="mt-5 flex justify-center gap-3">
          {running ? (
            <button
              type="button"
              onClick={pause}
              className="rounded-full bg-sky-600 px-6 py-2.5 font-semibold text-white hover:bg-sky-700"
            >
              Pause
            </button>
          ) : (
            <button
              type="button"
              onClick={start}
              className="rounded-full bg-teal-600 px-6 py-2.5 font-semibold text-white hover:bg-teal-700"
            >
              {done ? "Brush again" : elapsed > 0 ? "Resume" : "Start brushing"}
            </button>
          )}
          <button
            type="button"
            onClick={reset}
            className="rounded-full border border-slate-300 px-6 py-2.5 font-semibold text-slate-700 hover:bg-slate-50"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
