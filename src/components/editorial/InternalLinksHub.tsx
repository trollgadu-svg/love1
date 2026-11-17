import Link from "next/link";

const linkSections = [
  {
    title: "Love Stories",
    links: [
      { name: "Real Love Stories", href: "/love-stories/real-love-stories" },
      { name: "Romantic Love Stories", href: "/love-stories/romantic-love-stories" },
      { name: "Emotional Love Stories", href: "/love-stories/emotional-love-stories" },
      { name: "Soulmate Stories", href: "/love-stories/soulmate-stories" },
      { name: "Proposal Stories", href: "/love-stories/proposal-stories" },
      { name: "College Love Stories", href: "/love-stories/college-love-stories" },
      { name: "Long Distance Stories", href: "/love-stories/long-distance-love-stories" },
      { name: "Heartbreak Stories", href: "/love-stories/heartbreak-stories" },
      { name: "Story Submission Guidelines", href: "/love-stories/submit" },
    ],
  },
  {
    title: "Proposal Ideas",
    links: [
      { name: "All Proposal Ideas", href: "/proposal-ideas" },
      { name: "Beach Proposals", href: "/proposal-ideas/beach-proposals" },
      { name: "Adventure Proposals", href: "/proposal-ideas/adventure-proposals" },
      { name: "Romantic Proposals", href: "/proposal-ideas/romantic-proposals" },
      { name: "Surprise Proposals", href: "/proposal-ideas/surprise-proposals" },
      { name: "Destination Proposals", href: "/proposal-ideas/destination-proposals" },
    ],
  },
  {
    title: "Relationship Tools",
    links: [
      { name: "Love Calculator", href: "/love-games/love-calculator" },
      { name: "Relationship Advice", href: "/relationship-advice" },
      { name: "Love Quotes", href: "/quotes" },
      { name: "Love Letters", href: "/love-letters" },
      { name: "Anniversary Wishes", href: "/messages/anniversary-messages" },
      { name: "Date Ideas", href: "/date-ideas" },
      { name: "Couple Games", href: "/love-games" },
    ],
  },
  {
    title: "Gifts & More",
    links: [
      { name: "Gift Guide", href: "/gifts" },
      { name: "Romantic Destinations", href: "/travel" },
      { name: "Love Messages", href: "/messages" },
      { name: "Relationship Tests", href: "/love-tools" },
      { name: "Would You Rather", href: "/would-you-rather-couples" },
    ],
  },
];

export default function InternalLinksHub() {
  return (
    <section
      className="bg-[#F6EEE7] py-20 sm:py-28 lg:py-32 px-6 sm:px-12 lg:px-20"
      aria-labelledby="internal-links-title"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* HEADER */}
        <span className="text-[#B76E79] text-[11px] sm:text-[13px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
          Explore More
        </span>
        <h2
          id="internal-links-title"
          className="text-[#171717] text-[36px] sm:text-[48px] lg:text-[56px] leading-[0.95] tracking-[-0.03em] font-black mt-4 mb-14"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Discover Everything LoveVerse
        </h2>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 lg:gap-16">
          {linkSections.map((section, sectionIndex) => (
            <div key={sectionIndex}>
              <h3
                className="text-[#171717] text-[18px] sm:text-[20px] font-black mb-6 tracking-[-0.01em]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      href={link.href}
                      className="text-[#5A5552] text-[14px] sm:text-[15px] font-[Poppins] font-light hover:text-[#B76E79] transition-colors duration-300"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
