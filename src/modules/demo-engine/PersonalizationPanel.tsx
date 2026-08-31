"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import type { PersonalizationState } from "./types";

const relationships = ["Partner", "Girlfriend", "Boyfriend", "Wife", "Husband", "Best Friend"];

interface PersonalizationPanelProps {
  value: PersonalizationState;
  onChange: (value: PersonalizationState) => void;
  onStarted: () => void;
}

export function PersonalizationPanel({
  value,
  onChange,
  onStarted,
}: PersonalizationPanelProps) {
  const [draft, setDraft] = useState(value);

  const updateDraft = (next: Partial<PersonalizationState>) => {
    onStarted();
    setDraft((current) => ({ ...current, ...next }));
  };

  return (
    <div className="rounded-[1.25rem] border border-white/10 bg-white/[0.035] p-4 sm:p-5">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#c9a84c]/15 text-[#e6cc8a]">
          <SlidersHorizontal className="h-4 w-4" />
        </span>
        <div>
          <h3 className="text-base font-semibold text-[#f4efe6]">
            Personalize the fictional demo
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-white/55">
            Local preview only. Nothing is saved or collected.
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.2fr_auto] lg:items-end">
        <label className="block">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45">
            Name
          </span>
          <input
            value={draft.name}
            onChange={(event) => updateDraft({ name: event.target.value })}
            className="mt-2 min-h-11 w-full rounded-xl border border-white/10 bg-black/20 px-3 text-sm text-white outline-none transition-colors placeholder:text-white/25 focus:border-[#c9a84c]/60"
            placeholder="Emma"
          />
        </label>

        <label className="block">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45">
            From
          </span>
          <input
            value={draft.from}
            onChange={(event) => updateDraft({ from: event.target.value })}
            className="mt-2 min-h-11 w-full rounded-xl border border-white/10 bg-black/20 px-3 text-sm text-white outline-none transition-colors placeholder:text-white/25 focus:border-[#c9a84c]/60"
            placeholder="Daniel"
          />
        </label>

        <label className="block">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45">
            Relationship
          </span>
          <select
            value={draft.relationship}
            onChange={(event) => updateDraft({ relationship: event.target.value })}
            className="mt-2 min-h-11 w-full rounded-xl border border-white/10 bg-black/20 px-3 text-sm text-white outline-none transition-colors focus:border-[#c9a84c]/60"
          >
            {relationships.map((relationship) => (
              <option key={relationship} value={relationship}>
                {relationship}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          onClick={() => onChange({
            name: draft.name.trim() || "Emma",
            from: draft.from.trim() || "Daniel",
            relationship: draft.relationship,
          })}
          className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#c9a84c] px-5 text-sm font-semibold text-[#17120a] transition-transform hover:scale-[1.02]"
        >
          Update Demo
        </button>
      </div>
    </div>
  );
}

