export default function TrustSignals() {
  return (
    <section
      className="bg-[#FFFDF9] py-20 sm:py-28 lg:py-32 px-6 sm:px-12 lg:px-20"
      aria-labelledby="trust-title"
    >
      <div className="max-w-[1000px] mx-auto">
        {/* LABEL */}
        <span className="text-[#B76E79] text-[11px] sm:text-[13px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
          Why Trust LoveVerse
        </span>

        {/* TITLE */}
        <h2
          id="trust-title"
          className="text-[#171717] text-[36px] sm:text-[48px] lg:text-[56px] leading-[0.95] tracking-[-0.03em] font-black mt-4 mb-14"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Our Editorial Commitment
        </h2>

        {/* TRUST SIGNALS */}
        <div className="space-y-12">
          {/* EDITORIAL PROCESS */}
          <div className="border-b border-[rgba(23,23,23,0.06)] pb-10">
            <h3
              className="text-[#171717] text-[24px] sm:text-[28px] leading-[1.1] font-black mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Editorial Process
            </h3>
            <p className="text-[#5A5552] text-[15px] sm:text-[16px] leading-[1.9] font-[Poppins] font-light">
              The LoveVerse Editorial Team organizes, edits, formats, reviews, and publishes the stories in
              this collection. Stories may be original, editorially written, or inspired by common relationship
              experiences. Editorial review supports clarity and presentation; it does not verify that a story
              describes a real-world event.
            </p>
          </div>

          {/* FACT CHECKING */}
          <div className="border-b border-[rgba(23,23,23,0.06)] pb-10">
            <h3
              className="text-[#171717] text-[24px] sm:text-[28px] leading-[1.1] font-black mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Editorial Transparency
            </h3>
            <p className="text-[#5A5552] text-[15px] sm:text-[16px] leading-[1.9] font-[Poppins] font-light">
              These story pages are intended for reflection and entertainment. We do not present fictional or
              inspired narratives as verified real-world accounts. Editorial review is not fact-checking or
              independent verification of events described in a story.
            </p>
          </div>

          {/* WHY TRUST */}
          <div>
            <h3
              className="text-[#171717] text-[24px] sm:text-[28px] leading-[1.1] font-black mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Why Readers Trust LoveVerse
            </h3>
            <p className="text-[#5A5552] text-[15px] sm:text-[16px] leading-[1.9] font-[Poppins] font-light">
              The team maintains the Love Stories collection and is responsible for its editing, organization,
              formatting, and publication. Where a story&apos;s origin is not specifically identified, readers
              should not assume it is a verified personal account.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}