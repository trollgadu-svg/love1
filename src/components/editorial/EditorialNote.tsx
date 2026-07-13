"use client";

interface EditorialNoteProps {
  note?: string;
}

const DEFAULT_NOTE =
  "This story is an original LoveVerse narrative inspired by real emotions and relationship experiences. Characters and events may be adapted for storytelling while reflecting authentic relationship dynamics.";

export default function EditorialNote({ note }: EditorialNoteProps) {
  const displayNote = note || DEFAULT_NOTE;

  return (
    <section className="bg-[#FFFDF9] px-6 sm:px-12 lg:px-20 py-0">
      <div className="max-w-[700px] mx-auto">
        <div className="py-8 sm:py-10">
          <div className="bg-[#FFFAF5] border border-[rgba(183,110,121,0.15)] rounded-lg p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <span className="text-[#B76E79] text-lg mt-0.5 shrink-0">&#x1F4DD;</span>
              <div>
                <span className="text-[#B76E79] text-[11px] sm:text-[13px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
                  Editorial Note
                </span>
                <p className="text-[#5A5552] text-[13px] sm:text-[14px] leading-[1.7] font-[Poppins] font-light mt-2">
                  {displayNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}