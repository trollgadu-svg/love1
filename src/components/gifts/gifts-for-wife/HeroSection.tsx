import Link from 'next/link';

export function HeroSection() {
  return (
    <section className="border-b border-[#e8d8d2] bg-[#fbf6f1] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <nav aria-label="Breadcrumb" className="mb-10 text-sm text-[#806b65]"><Link href="/" className="hover:text-[#9b4d58]">Home</Link><span className="px-2">/</span><Link href="/gifts" className="hover:text-[#9b4d58]">Gifts</Link><span className="px-2">/</span><span aria-current="page">Gifts for Wife</span></nav>
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-[#9b4d58]">LoveVerse editorial gift guide <span className="ml-3 text-[#806b65]">Updated September 2026</span></p>
        <h1 className="max-w-4xl font-playfair text-4xl leading-tight text-[#292321] sm:text-6xl lg:text-7xl">Best Gifts for Wife (2026): 15 Thoughtful &amp; Romantic Ideas</h1>
        <p className="mt-7 max-w-3xl text-lg leading-8 text-[#5d514d] sm:text-xl">Find a gift she&apos;ll genuinely appreciate, from personalized keepsakes and elegant everyday pieces to romantic experiences and meaningful surprises, with ideas for every budget in India and the USA.</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row"><a href="#gift-picks" className="inline-flex items-center justify-center bg-[#9b4d58] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#7f3d48]">Explore 15 Gift Ideas</a><a href="#gift-finder" className="inline-flex items-center justify-center border border-[#9b4d58] px-6 py-3 text-sm font-semibold text-[#9b4d58] transition hover:bg-[#f3e3df]">Find a Gift for Her</a></div>
        <p className="mt-6 text-sm text-[#806b65]">15 carefully selected ideas <span className="px-2">•</span> India + USA budgets <span className="px-2">•</span> No filler</p>
      </div>
    </section>
  );
}
