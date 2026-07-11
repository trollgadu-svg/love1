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
              Every story published on LoveVerse is carefully reviewed by our editorial team before publication. 
              We evaluate each submission for emotional authenticity, narrative quality, and alignment with our 
              mission of celebrating real love in all its forms. Our editors work closely with contributors to 
              ensure that every story maintains its authentic voice while meeting our standards for readability 
              and emotional impact. We do not publish AI-generated content or stories that feel fabricated — 
              every narrative you read on LoveVerse comes from a real person's experience.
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
              While love stories are personal narratives, we take factual accuracy seriously. Our team verifies 
              that all stories are original submissions and cross-checks any specific claims, locations, or 
              references made within each narrative. For our informational content — including relationship 
              advice, proposal guides, and curated recommendations — we cite reputable sources, consult with 
              relationship experts, and regularly update our content to reflect the latest insights. Our 
              fact-checking process ensures that you can trust both the emotional authenticity of our stories 
              and the accuracy of our practical guidance.
            </p>
          </div>

          {/* WHY TRUST */}
          <div>
            <h3
              className="text-[#171717] text-[24px] sm:text-[28px] leading-[1.1] font-black mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Why Millions Trust LoveVerse
            </h3>
            <p className="text-[#5A5552] text-[15px] sm:text-[16px] leading-[1.9] font-[Poppins] font-light">
              Since our founding, LoveVerse has grown into a trusted destination for millions of readers 
              seeking authentic love stories, practical relationship guidance, and romantic inspiration. Our 
              commitment to editorial integrity, user privacy, and community respect sets us apart. Every 
              story on our platform is published with the explicit consent of its author, and we provide 
              clear attribution and credit for all content. We do not use deceptive advertising practices, 
              sell user data, or compromise the trust our readers place in us. When you read a story on 
              LoveVerse, you are experiencing a genuine human moment — carefully curated, respectfully 
              presented, and shared with love.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}