"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, Loader, Play, Sparkles } from "lucide-react";
import type { DemoCategory, DemoExperienceMeta, PersonalizationState } from "./types";
import { PersonalizationPanel } from "./PersonalizationPanel";
import { trackDemoEvent } from "./analytics";

interface DemoExperienceSelectorProps {
  category: DemoCategory;
  eyebrow: string;
  title: string;
  intro: string;
  experiences: DemoExperienceMeta[];
  initialPersonalization: PersonalizationState;
}

export function DemoExperienceSelector({
  category,
  eyebrow,
  title,
  intro,
  experiences,
  initialPersonalization,
}: DemoExperienceSelectorProps) {
  const [personalization, setPersonalization] = useState(initialPersonalization);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [personalizationStarted, setPersonalizationStarted] = useState(false);

  const activeExperience = useMemo(
    () => experiences.find((experience) => experience.id === activeId) ?? null,
    [activeId, experiences],
  );
  const ActiveDemo = activeExperience?.loader ?? null;

  const selectExperience = (experience: DemoExperienceMeta) => {
    setActiveId(experience.id);
    trackDemoEvent(`${category}_demo_selected`, {
      event_label: experience.id,
      demo_id: experience.id,
    });
    trackDemoEvent(`${category}_demo_opened`, {
      event_label: experience.id,
      demo_id: experience.id,
    });
  };

  const handlePersonalizationStarted = () => {
    if (personalizationStarted) return;
    setPersonalizationStarted(true);
    trackDemoEvent("personalization_started", { event_label: category });
  };

  return (
    <section
      id="experiences"
      className="relative overflow-hidden px-4 py-24 sm:px-6 sm:py-32"
      aria-label="Choose your interactive LoveVerse demo experience"
    >
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute left-1/2 top-10 h-[420px] w-[800px] -translate-x-1/2 rounded-full bg-[#c9a84c]/8 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[320px] w-[520px] rounded-full bg-[#8b3a5a]/10 blur-[110px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#c9a84c]">
            {eyebrow}
          </p>
          <h2 className="mt-4 font-playfair text-4xl font-extrabold tracking-tight text-[#f4efe6] sm:text-5xl">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/62 sm:text-lg">
            {intro}
          </p>
        </div>

        <div className="mt-12">
          <PersonalizationPanel
            value={personalization}
            onChange={setPersonalization}
            onStarted={handlePersonalizationStarted}
          />
        </div>

        <div className="mt-8">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/45">
            Choose Your Experience
          </p>
          <div className="grid gap-5 lg:grid-cols-3">
            {experiences.map((experience, index) => (
              <motion.article
                key={experience.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className={`group relative overflow-hidden rounded-[1.25rem] border border-white/10 ${experience.surface} p-5 transition-colors hover:border-white/25`}
              >
                <div className="relative h-40 overflow-hidden rounded-2xl border border-white/10 bg-black/20">
                  {experience.thumbnail}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 to-transparent"
                  />
                  <span
                    className="absolute left-3 top-3 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#17120a]"
                    style={{ background: experience.accent }}
                  >
                    {experience.tone}
                  </span>
                </div>

                <div className="mt-5">
                  <h3 className="text-2xl font-bold text-[#f4efe6]">
                    {experience.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/58">
                    {experience.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs text-white/45">
                    <Clock className="h-3.5 w-3.5" />
                    {experience.duration}
                  </span>
                  <button
                    type="button"
                    onClick={() => selectExperience(experience)}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold text-[#17120a] transition-transform hover:scale-[1.02]"
                    style={{ background: experience.accent }}
                  >
                    <Play className="h-4 w-4" />
                    Experience
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeExperience && ActiveDemo && (
            <motion.div
              key={activeExperience.id}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 28 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10"
            >
              <ActiveDemo
                personalization={personalization}
                onClose={() => setActiveId(null)}
                onTryAnother={() => setActiveId(null)}
                onCompleted={() =>
                  trackDemoEvent(`${category}_demo_completed`, {
                    event_label: activeExperience.id,
                    demo_id: activeExperience.id,
                  })
                }
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export function DemoLoader() {
  return (
    <div className="mt-10 flex min-h-[420px] items-center justify-center rounded-[1.5rem] border border-white/10 bg-[#08060b]">
      <div className="flex flex-col items-center gap-4 text-sm text-white/50">
        <span className="relative flex h-14 w-14 items-center justify-center">
          <span className="absolute inset-0 rounded-full border border-[#c9a84c]/20" />
          <Loader className="h-6 w-6 animate-spin text-[#c9a84c]" />
        </span>
        <span className="inline-flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#c9a84c]" />
          Preparing your surprise...
        </span>
      </div>
    </div>
  );
}

