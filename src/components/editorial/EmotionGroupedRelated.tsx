"use client";

import Link from "next/link";
import type { LoveStory } from "@/types/loveStories";

interface EmotionGroup {
  label: string;
  slug: string;
  stories: LoveStory[];
}

interface EmotionGroupedRelatedProps {
  currentStory: LoveStory;
  allStories: LoveStory[];
}

const EMOTION_GROUP_MAP: Record<string, { label: string; slug: string }> = {
  "Heartbreak": { label: "Heartbreak", slug: "heartbreak-stories" },
  "Soulmate": { label: "Soulmate", slug: "soulmate-stories" },
  "Emotional": { label: "Emotional", slug: "emotional-stories" },
  "Long Distance": { label: "Long Distance", slug: "long-distance-stories" },
  "Proposal": { label: "Proposal", slug: "proposal-stories" },
};

function getStoryEmotionGroups(story: LoveStory): EmotionGroup[] {
  const groups: EmotionGroup[] = [];
  const storyThemes = story.themes || [];
  const category = story.category.toLowerCase();

  for (const [keyword, info] of Object.entries(EMOTION_GROUP_MAP)) {
    const matchesTheme = storyThemes.some((t) =>
      t.toLowerCase().includes(keyword.toLowerCase())
    );
    const matchesCategory = category.includes(keyword.toLowerCase());
    if (matchesTheme || matchesCategory) {
      groups.push({
        label: info.label,
        slug: info.slug,
        stories: [],
      });
    }
  }

  // If no specific groups found, add emotional as default
  if (groups.length === 0) {
    groups.push({
      label: "Emotional",
      slug: "emotional-stories",
      stories: [],
    });
  }

  return groups;
}

export default function EmotionGroupedRelated({
  currentStory,
  allStories,
}: EmotionGroupedRelatedProps) {
  const emotionGroups = getStoryEmotionGroups(currentStory);

  // Populate each group with stories (excluding current)
  const groupsWithStories = emotionGroups.map((group) => {
    // Try to match stories by theme or category
    const related = allStories
      .filter((s) => s.slug !== currentStory.slug)
      .filter((s) => {
        const sThemes = s.themes || [];
        const sCat = s.category.toLowerCase();
        const kw = group.label.toLowerCase();
        return (
          sThemes.some((t) => t.toLowerCase().includes(kw)) ||
          sCat.includes(kw)
        );
      })
      .slice(0, 3);

    return { ...group, stories: related };
  });

  // Filter out groups with no stories
  const nonEmptyGroups = groupsWithStories.filter((g) => g.stories.length > 0);

  if (nonEmptyGroups.length === 0) return null;

  return (
    <section className="bg-[#FFFDF9] py-16 sm:py-20 lg:py-24 px-6 sm:px-12 lg:px-20">
      <div className="max-w-[1100px] mx-auto">
        <span className="text-[#B76E79] text-[11px] sm:text-[13px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
          Readers Who Enjoyed This Story Also Read
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 mt-10">
          {nonEmptyGroups.map((group, gIdx) => (
            <div key={gIdx}>
              <h3 className="text-[#171717] text-[20px] sm:text-[24px] font-black font-[Playfair Display] mb-5">
                {group.label}
              </h3>
              <div className="space-y-4">
                {group.stories.map((story, sIdx) => (
                  <Link
                    key={sIdx}
                    href={`/love-stories/${story.slug}`}
                    className="group block border-b border-[rgba(23,23,23,0.06)] pb-4 last:border-b-0"
                  >
                    <p className="text-[#5A5552] text-[14px] sm:text-[15px] leading-[1.5] font-[Poppins] font-light group-hover:text-[#B76E79] transition-colors duration-300">
                      {story.title}
                    </p>
                    <span className="text-[#B76E79] text-[11px] font-bold tracking-[0.15em] uppercase font-[Poppins] mt-1 inline-block">
                      Read Story →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}