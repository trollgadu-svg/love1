"use client";

export default function ProposalCategories() {
  return (
    <div className="mx-auto mt-12 flex max-w-[1200px] flex-wrap justify-center gap-3">
      {[
        "Beach Proposal",
        "Luxury Proposal",
        "Home Proposal",
        "Romantic Setup",
        "Proposal Decoration",
        "Surprise Proposal",
        "Candlelight Proposal",
        "Proposal Inspiration",
      ].map((item) => (
        <div key={item} className="rounded-full border border-[#e7dde3] bg-white/80 px-5 py-3 text-sm font-semibold text-[#6b4b63]">
          {item}
        </div>
      ))}
    </div>
  );
}