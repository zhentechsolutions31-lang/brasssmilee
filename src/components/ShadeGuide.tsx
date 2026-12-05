"use client";

import { useState } from "react";

const SHADES = [
  { id: "A1", label: "Very bright", color: "#F8F6F0", note: "A very bright, natural-white shade. Keep it up with twice-daily brushing and regular cleanings." },
  { id: "A2", label: "Bright white", color: "#F1EBDD", note: "A bright, healthy white. Normal for well-cared-for teeth — maintain it with daily brushing and flossing." },
  { id: "B1", label: "Light natural", color: "#EDE3C8", note: "A light, natural shade. Most people sit around here — gentle whitening toothpaste can help with surface stains." },
  { id: "B2", label: "Natural", color: "#E8D9B0", note: "A typical natural shade. Surface stains from coffee or tea are common here; a whitening toothpaste or strips may help." },
  { id: "C1", label: "Lightly stained", color: "#E0CB96", note: "Light staining is showing. Review your brushing routine and consider a dentist cleaning before any whitening product." },
  { id: "C2", label: "Noticeably stained", color: "#D6BC7E", note: "Staining is clearly visible. A professional cleaning is the best first step — it removes tartar no brush can reach." },
  { id: "D3", label: "Heavily stained", color: "#C9A95F", note: "Heavy staining. See a dentist before whitening: some stains do not respond to whitening, and the cause matters." },
  { id: "D4", label: "Dark / discoloured", color: "#B08D3E", note: "A dark shade can mean deep staining or a problem inside the tooth. Please see a dentist before trying any whitening." },
];

export default function ShadeGuide() {
  const [selected, setSelected] = useState<(typeof SHADES)[number] | null>(null);

  return (
    <div>
      <p className="text-sm text-slate-500">
        Tap the shade closest to your teeth in daylight (hold a white card
        next to them for comparison). This is an educational comparison, not
        a dental measurement.
      </p>
      <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-8">
        {SHADES.map((shade) => (
          <button
            key={shade.id}
            type="button"
            onClick={() => setSelected(shade)}
            aria-pressed={selected?.id === shade.id}
            className={`flex flex-col items-center gap-1 rounded-xl border-2 p-2 transition ${
              selected?.id === shade.id
                ? "border-teal-600 ring-2 ring-teal-100"
                : "border-slate-200 hover:border-teal-300"
            }`}
          >
            <span
              className="h-12 w-full rounded-lg border border-slate-200"
              style={{ backgroundColor: shade.color }}
            />
            <span className="text-xs font-semibold text-slate-800">{shade.id}</span>
            <span className="text-center text-[11px] leading-tight text-slate-500">
              {shade.label}
            </span>
          </button>
        ))}
      </div>
      {selected && (
        <div className="mt-5 rounded-xl border border-teal-200 bg-teal-50 p-5">
          <p className="font-semibold text-teal-800">
            Shade {selected.id} — {selected.label}
          </p>
          <p className="mt-2 leading-relaxed text-slate-700">{selected.note}</p>
        </div>
      )}
    </div>
  );
}
