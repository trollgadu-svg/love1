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
              LoveVerse publishes original relationship narratives and labels each story with an editorial note.
              Some characters or events are adapted for storytelling. We review stories for clarity, consistency,
              and respectful treatment of the people and themes they portray. Reader inquiries are considered
              separately and do not become published stories automatically.
            </p>
          </div>

          {/* FACT CHECKING */}
          <div className="border-b border-[rgba(23,23,23,0.06)] pb-10">
            <h3
              className="text-[#171717] text-[24px] sm:text-[28px] leading-[1.1] font-black mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Fact-Checking & Accuracy
            </h3>
            <p className="text-[#5A5552] text-[15px] sm:text-[16px] leading-[1.9] font-[Poppins] font-light">
              These stories are narratives, and their editorial notes explain when details may be adapted.
              They should not be treated as verified accounts of identifiable couples or as relationship advice.
              Our practical guides are separate from the story collection and include sources where relevant.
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
              Each story has its own title, editorial note, and reading time so you can choose what to read.
              If you would like to suggest a personal experience for editorial consideration, start with an
              inquiry and review the privacy guidance before sharing names, photographs, or private messages.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
