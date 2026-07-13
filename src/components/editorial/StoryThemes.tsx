"use client";

interface StoryThemesProps {
  themes: string[];
}

const themeEmojiMap: Record<string, string> = {
  "Lost Love": "\uD83D\uDC94",
  "Long Distance": "\uD83D\uDEEB\uFE0F",
  "Heartbreak": "\uD83D\uDC94",
  "Soulmate": "\uD83D\uDC91",
  "Second Chances": "\uD83C\uDF1F",
  "Emotional Healing": "\uD83C\uDF3F",
  "Childhood Friends": "\uD83E\uDDD6\u200D",
  "Marriage": "\uD83D\uDC8D",
  "Friends to Lovers": "\uD83E\uDD70",
  "Sacrifice": "\uD83E\uDD1D",
  "One-sided Love": "\uD83D\uDC9D",
  "Unexpected Proposal": "\uD83D\uDC8D",
  "Healing": "\uD83C\uDF3F",
  "Secret Love": "\uD83E\uDD2B",
  "True Love": "\uD83D\uDC98",
  "Forever": "\u267B\uFE0F",
  "Hope": "\uD83C\uDF1F",
  "Destiny": "\u2728",
};

function getThemeEmoji(theme: string): string {
  const lower = theme.toLowerCase();
  for (const [key, emoji] of Object.entries(themeEmojiMap)) {
    if (lower.includes(key.toLowerCase())) return emoji;
  }
  return "\u2764\uFE0F";
}

export default function StoryThemes({ themes }: StoryThemesProps) {
  if (!themes || themes.length === 0) return null;

  return (
    <section className="bg-[#FFFDF9] px-6 sm:px-12 lg:px-20 py-0">
      <div className="max-w-[700px] mx-auto">
        <div className="pt-8 sm:pt-10 pb-6">
          <span className="text-[#B76E79] text-[11px] sm:text-[13px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
            Story Themes
          </span>
          <div className="flex flex-wrap gap-3 mt-4">
            {themes.map((theme, index) => (
              <span
                key={index}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#FFF5F5] border border-[rgba(183,110,121,0.2)] rounded-full text-[13px] sm:text-[14px] text-[#5D2333] font-medium font-[Poppins] tracking-wide"
              >
                <span className="text-[15px]">{getThemeEmoji(theme)}</span>
                {theme}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}