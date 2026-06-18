"use client";

export default function ProposalCategories() {
  const categories = [
    "All",
    "Beach",
    "Luxury",
    "Travel",
    "Rooftop",
    "Home",
    "Adventure",
  ];

  return (
    <div className="mt-16 max-w-[1400px] mx-auto px-4 sm:px-6">
      <div className="flex flex-wrap items-center gap-0 border-b border-[#171717]/10">
        {categories.map((item, index) => (
          <button
            key={item}
            className={`px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 hover:text-[#B76E79] ${
              index === 0
                ? "border-b-2 border-[#B76E79] text-[#B76E79]"
                : "text-[#171717]/40 hover:border-b-2 hover:border-[#B76E79]/30"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}