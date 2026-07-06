"use client";

import { motion, AnimatePresence } from "framer-motion";
import { LUXURY_GOLD, WARM_WHITE } from "./constants";
import { useRevealContent } from "./hooks/useRevealContent";
import type { RevealContent as RevealContentData } from "./types/RevealContent";
import RevealPhoto from "./RevealPhoto";
import RevealHeading from "./RevealHeading";
import RevealMessage from "./RevealMessage";
import RevealSignature from "./RevealSignature";
import LoveLetterEnvelope from "./LoveLetterEnvelope";
import MemoryCards from "./MemoryCards";
import RevealButtons from "./RevealButtons";

interface RevealContentProps {
  content: RevealContentData;
}

export default function RevealContent({ content }: RevealContentProps) {
  const { vis, openLetter } = useRevealContent(
    !!content.letter,
    !!content.memoryCards && content.memoryCards.length > 0,
    content.message?.length || 0
  );

  return (
    <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-6 w-full">
      {/* Photo */}
      <AnimatePresence>
        {content.photo && (
          <RevealPhoto
            src={content.photo}
            alt={content.photoAlt}
            visible={vis.photo}
          />
        )}
      </AnimatePresence>

      {/* Heading */}
      <RevealHeading
        badge={content.badge}
        title={content.title}
        coupleNames={content.coupleNames}
        badgeVisible={vis.badge}
        titleVisible={vis.title}
        namesVisible={vis.names}
      />

      {/* Message */}
      <RevealMessage
        paragraphs={content.message}
        visible={vis.message}
      />

      {/* Signature */}
      <RevealSignature
        text={content.signature}
        visible={vis.signature}
      />

      {/* Love Letter */}
      {content.letter && (
        <LoveLetterEnvelope
          subject={content.letter.subject}
          content={content.letter.content}
          visible={vis.letter}
          isOpen={vis.letterOpen}
          onOpen={openLetter}
        />
      )}

      {/* Memory Cards */}
      <MemoryCards
        cards={content.memoryCards}
        visible={vis.memoryCards}
      />

      {/* Buttons */}
      <RevealButtons visible={vis.buttons} options={content.buttons} />
    </div>
  );
}
