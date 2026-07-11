export default function EditorialIntroduction() {
  return (
    <section className="bg-[#FFFDF9] py-20 sm:py-28 lg:py-32 px-6 sm:px-12 lg:px-20" aria-labelledby="editorial-intro-title">
      <div className="max-w-[1000px] mx-auto">
        {/* LABEL */}
        <span className="text-[#B76E79] text-[11px] sm:text-[13px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
          About This Collection
        </span>

        {/* TITLE */}
        <h2
          id="editorial-intro-title"
          className="text-[#171717] text-[36px] sm:text-[48px] lg:text-[56px] leading-[0.95] tracking-[-0.03em] font-black mt-4 mb-10"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          The LoveVerse Love Stories Collection
        </h2>

        {/* CONTENT */}
        <div className="prose prose-lg max-w-none text-[#5A5552] text-[16px] sm:text-[18px] leading-[1.9] font-[Poppins] font-light space-y-6">
          <p>
            Welcome to the LoveVerse Love Stories collection — a carefully curated archive of real romantic journeys, 
            emotional experiences, and unforgettable moments shared by people from every corner of the world. 
            Every story published on LoveVerse is a testament to the power of human connection, the resilience of 
            the heart, and the beauty of love in all its forms.
          </p>

          <p>
            Our collection spans eight distinct categories, each offering a unique window into the human experience 
            of love. From the exhilarating rush of <strong>college love stories</strong> to the quiet strength of 
            <strong> long-distance relationships</strong>, from the heart-wrenching vulnerability of 
            <strong> heartbreak stories</strong> to the triumphant joy of <strong>proposal stories</strong> — 
            every narrative has been selected for its authenticity, emotional depth, and ability to inspire.
          </p>

          <h3 className="text-[#171717] text-[22px] sm:text-[26px] font-black mt-10 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Our Editorial Standards
          </h3>

          <p>
            Every story featured on LoveVerse undergoes a rigorous editorial review process. Our team evaluates 
            each submission for emotional authenticity, narrative coherence, and universal relatability. We believe 
            that the most powerful love stories are those that feel real — not polished or performative, but raw, 
            honest, and deeply human. This commitment to authenticity is what sets LoveVerse apart from other 
            story collections.
          </p>

          <p>
            Whether you are here to find inspiration for your own romantic journey, to heal from a past 
            heartbreak, or simply to lose yourself in the beauty of someone else's love story, you have come 
            to the right place. Our <strong>soulmate stories</strong> explore the mysterious connections that 
            defy logic, while our <strong>emotional love stories</strong> remind us that vulnerability is not 
            weakness — it is the foundation of every meaningful relationship.
          </p>

          <h3 className="text-[#171717] text-[22px] sm:text-[26px] font-black mt-10 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            What You Will Find Here
          </h3>

          <ul className="list-disc pl-6 space-y-3 text-[#5A5552]">
            <li><strong>Real Love Stories</strong> — Authentic accounts of love found in unexpected places, from train stations to coffee shops to crowded city streets.</li>
            <li><strong>Romantic Love Stories</strong> — Heartwarming tales of grand gestures, quiet moments, and the everyday magic of being in love.</li>
            <li><strong>Emotional Love Stories</strong> — Deeply moving narratives that explore the full spectrum of romantic emotion, from joy to grief and everything in between.</li>
            <li><strong>Proposal Stories</strong> — The most romantic question ever asked, captured in all its nervous, beautiful, life-changing glory.</li>
            <li><strong>Soulmate Stories</strong> — Tales of cosmic connections, serendipitous meetings, and love that feels destined.</li>
            <li><strong>Heartbreak Stories</strong> — Honest explorations of love lost, lessons learned, and the strength found in moving forward.</li>
            <li><strong>College Love Stories</strong> — Nostalgic memories of young love, campus romances, and the relationships that shape who we become.</li>
            <li><strong>Long Distance Love Stories</strong> — Inspiring accounts of love that refused to let geography stand in its way.</li>
          </ul>

          <p className="mt-8">
            Each story includes estimated reading times, so you can choose the perfect narrative for your mood 
            and schedule. Our most popular stories are updated regularly based on reader engagement, ensuring 
            that you always have access to the content that resonates most with our community.
          </p>

          <p>
            LoveVerse is more than a collection of stories — it is a community built on the belief that every 
            love story deserves to be told, heard, and celebrated. Whether you are here to read, to find 
            inspiration for your own <strong>proposal ideas</strong>, or to explore our 
            <strong> relationship advice</strong> and <strong>love quotes</strong>, we invite you to stay 
            a while and discover the stories that make love the most powerful force in the universe.
          </p>
        </div>
      </div>
    </section>
  );
}