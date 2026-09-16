export function TraditionalModernSection() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
      <h2 className="font-(--font-playfair) text-4xl sm:text-5xl">Traditional vs Modern Wedding Gifts</h2>

      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <div className="rounded-[1.25rem] border border-[#d8c8b4] bg-[#fffdf9] p-6">
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#986b3f]">Traditional</h3>
          <p className="mt-3 leading-7 text-[#665d52]">
            Traditional wedding gifts remain relevant when they are useful or meaningful: dinnerware, cookware, glassware, bedding, cash, and keepsakes from the main collection all fit naturally with a wedding occasion.
          </p>
        </div>

        <div className="rounded-[1.25rem] border border-[#d8c8b4] bg-[#fffdf9] p-6">
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#986b3f]">Modern</h3>
          <p className="mt-3 leading-7 text-[#665d52]">
            Modern wedding gifts often mean experiences and flexibility: travel experiences, hotel and resort vouchers, fine dining gift cards, date-night outings, honeymoon experience contributions, and personalized artwork can be more memorable than additional household objects.
          </p>
        </div>
      </div>
    </section>
  );
}
