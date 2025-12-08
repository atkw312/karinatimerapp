"use client";

import { useRouter } from "next/navigation";

export const presets = [
  { name: "Pomodoro 25/5", type: "pomodoro", work: 25, break: 5 },
  { name: "Flowmodoro", type: "flowmodoro", work: 0, break: 0 },
  { name: "Stopwatch", type: "stopwatch", work: 0, break: 0 },
  { name: "Long Study 50/10", type: "pomodoro", work: 50, break: 10 },
];

export default function PresetsPage() {
  const router = useRouter();

  const choosePreset = (index: number) => {
    router.push(`/timer?preset=${index}`);
  };

  return (
    <div className="p-6 text-white">
      <h1 className="text-3xl font-bold mb-6">Choose a Preset</h1>

      <div className="space-y-4">
        {presets.map((p, i) => (
          <button
            key={i}
            onClick={() => choosePreset(i)}
            className="block w-full bg-white/10 hover:bg-white/20 p-4 rounded-lg text-left transition"
          >
            <div className="text-xl font-semibold">{p.name}</div>
            <div className="text-sm opacity-80 capitalize">Type: {p.type}</div>
            <div className="text-sm opacity-60">
              {p.type === "pomodoro"
                ? `${p.work} min work • ${p.break} min break`
                : p.type === "flowmodoro"
                  ? "Counts up • No break"
                  : "Stopwatch mode"}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
