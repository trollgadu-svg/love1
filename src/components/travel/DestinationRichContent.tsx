"use client";

import type { ReactNode } from "react";

import { TravelDestination } from "@/types/travel";

interface ContentSection {
  title: string;
  content: string;
}

interface Props {
  sections?: ContentSection[];
  destination: TravelDestination;
}

// Turns simple [label](/internal-or-external-url) syntax inside authored
// paragraphs into real links. Authored content without links renders exactly
// as plain text.
const LINK_PATTERN = /\[([^\]]+)\]\((\/[^)\s]+|https?:\/\/[^)\s]+)\)/g;

function renderParagraph(paragraph: string) {
  const nodes: ReactNode[] = [];
  let last = 0;
  let key = 0;
  let match: RegExpExecArray | null;

  LINK_PATTERN.lastIndex = 0;
  while ((match = LINK_PATTERN.exec(paragraph)) !== null) {
    if (match.index > last) {
      nodes.push(paragraph.slice(last, match.index));
    }
    const href = match[2];
    const isExternal = /^https?:/.test(href);
    nodes.push(
      <a
        key={key++}
        href={href}
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="text-[#ff2f7b] font-semibold underline decoration-[#ff2f7b]/40 underline-offset-4 hover:decoration-[#ff2f7b] transition"
      >
        {match[1]}
      </a>
    );
    last = match.index + match[0].length;
  }
  if (last < paragraph.length) {
    nodes.push(paragraph.slice(last));
  }

  return nodes.length > 0 ? nodes : paragraph;
}

export default function DestinationRichContent({
  sections = [],
  destination,
}: Props) {
  // Render only authored content. Thin pages stay honest and short instead of
  // being padded with generic or repeated destination paragraphs.
  if (!sections.length) return null;

  const sources = destination.sources;

  return (
    <section className="relative py-12 sm:py-16 lg:py-24 overflow-hidden">

      {/* Luxury Background Glow */}

      <div className="absolute top-0 left-0 w-72 h-72 sm:w-96 sm:h-96 bg-pink-200/20 blur-[150px] rounded-full" />

      <div className="absolute bottom-0 right-0 w-72 h-72 sm:w-96 sm:h-96 bg-rose-200/20 blur-[150px] rounded-full" />

      <div className="relative max-w-screen-7xl mx-auto px-4 sm:px-6 lg:px-10">

        {/* Header */}

        <div className="text-center">

          <span className="inline-block text-[#ff2f7b] uppercase tracking-[0.25em] text-xs font-black">
            LoveVerse Travel Guide
          </span>

          <h2 className="mt-4 text-[#09122C] font-black leading-[1.05] tracking-tight text-[clamp(28px,4.5vw,48px)]">
            Complete Destination Guide
          </h2>

          <p className="mt-6 text-[#5d6475] text-[clamp(15px,1.8vw,18px)] leading-relaxed max-w-6xl mx-auto">
            Everything couples need to know before planning a romantic escape, honeymoon, anniversary trip or proposal journey.
          </p>

        </div>

        {/* Content Sections */}

        <div className="mt-16 space-y-16">

          {sections.map((section, index) => (

            <article key={index} className="mx-auto mb-16 w-full max-w-6xl p-6 sm:p-8 lg:p-10 bg-[#fff4f9]/60 ring-1 ring-pink-50/40 shadow-xl rounded-[34px]">

              {/* Section Number */}

              <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-8">

                <div className="w-14 h-14 rounded-full bg-[#ff2f7b] text-white flex items-center justify-center font-black text-lg shadow-md">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="h-px flex-1 bg-pink-100" />

              </div>

              {/* Title */}

              <h3 className="text-[#09122C] font-black leading-tight tracking-tight text-[clamp(24px,3.5vw,40px)]">
                {section.title}
              </h3>

              {/* Content */}

              <div className="mt-10 space-y-6">

                {section.content
                  .split("\n")
                  .filter(Boolean)
                  .map((paragraph, idx) => (

                    <p key={idx} className="text-[#5d6475] text-[clamp(15px,1.8vw,18px)] leading-[1.9]">
                      {renderParagraph(paragraph)}
                    </p>

                  ))}

              </div>

            </article>

          ))}

        </div>

        {/* Sources */}

        {sources?.length ? (

          <div className="mt-16 mx-auto w-full max-w-6xl p-6 sm:p-8 bg-[#fff4f9]/60 ring-1 ring-pink-50/40 shadow-xl rounded-[34px]">

            <span className="inline-block text-[#ff2f7b] uppercase tracking-[0.25em] text-xs font-black">
              Sources And Further Reading
            </span>

            <ul className="mt-6 space-y-3">

              {sources.map((source) => (

                <li key={source.url} className="text-[#5d6475] text-[clamp(15px,1.8vw,18px)] leading-[1.9]">

                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#ff2f7b] font-semibold underline decoration-[#ff2f7b]/40 underline-offset-4 hover:decoration-[#ff2f7b] transition"
                  >
                    {source.label}
                  </a>

                </li>

              ))}

            </ul>

          </div>

        ) : null}

      </div>

    </section>
  );
}
