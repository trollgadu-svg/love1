type StyleGuidanceItem = {
  title: string;
  description: string;
};

export function WeddingGiftStyleSection({ styleGuidance }: { styleGuidance: StyleGuidanceItem[] }) {
  return (
    <section className="border-y border-[#d8c8b4] bg-[#eee4d7] px-5 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-(--font-playfair) text-4xl sm:text-5xl">Choose a Wedding Gift by Style</h2>

        <div className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {styleGuidance.map((item) => (
            <div key={item.title} className="rounded-[1.25rem] border border-[#d8c8b4] bg-[#f8f4ee] p-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#986b3f]">{item.title}</h3>
              <p className="mt-3 leading-7 text-[#665d52]">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
