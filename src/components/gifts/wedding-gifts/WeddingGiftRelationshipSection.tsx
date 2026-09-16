type RelationshipGuidanceItem = {
  title: string;
  description: string;
};

export function WeddingGiftRelationshipSection({ relationshipGuidance }: { relationshipGuidance: RelationshipGuidanceItem[] }) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
      <h2 className="font-(--font-playfair) text-4xl sm:text-5xl">
        Wedding Gifts Based on Your Relationship With the Couple
      </h2>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {relationshipGuidance.map((item) => (
          <div key={item.title} className="border-l border-[#b48a5c] pl-5">
            <h3 className="font-(--font-playfair) text-2xl text-[#29251f]">{item.title}</h3>
            <p className="mt-2 leading-7 text-[#665d52]">{item.description}</p>
          </div>
        ))}
      </div>

      <p className="mt-8 max-w-3xl text-sm leading-7 text-[#665d52]">
        Spending should depend on your personal finances, your relationship with the couple and local expectations. There is no universal mandatory amount for a wedding gift.
      </p>
    </section>
  );
}
