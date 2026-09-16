export function WeddingGiftBuyingGuide() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="font-(--font-playfair) text-4xl sm:text-5xl">How to Choose the Right Wedding Gift</h2>
          <ol className="mt-7 list-decimal space-y-3 pl-5 leading-7 text-[#665d52]">
            <li>Check whether the couple has a wedding registry before choosing a gift.</li>
            <li>Consider how well you know the couple and how formal the relationship is.</li>
            <li>Decide whether they would prefer something useful or something memorable.</li>
            <li>Match the gift to your comfortable budget and local expectations.</li>
            <li>Consider whether personalization is appropriate for your relationship.</li>
            <li>Think about delivery, portability, and whether the gift is easy to transport.</li>
            <li>Add a thoughtful card or message that speaks directly to their life together.</li>
          </ol>
        </div>

        <div>
          <h2 className="font-(--font-playfair) text-4xl sm:text-5xl">Common Wedding Gift Mistakes to Avoid</h2>
          <ul className="mt-7 list-disc space-y-3 pl-5 leading-7 text-[#665d52]">
            <li>Ignoring a wedding registry when one exists.</li>
            <li>Buying a duplicate household item they likely already have.</li>
            <li>Choosing something too personal for the relationship.</li>
            <li>Forgetting delivery timing and local shipping realities.</li>
            <li>Spending beyond your means just to make an impression.</li>
            <li>Choosing an impressive gift that does not suit the couple’s real life.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
