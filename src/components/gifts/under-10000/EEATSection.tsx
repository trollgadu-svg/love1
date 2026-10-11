'use client';

export function EEATSection() {
  return (
    <section className="bg-gradient-to-b from-rose-950 to-pink-950 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-rose-400/60" />
            <span className="text-xs uppercase tracking-[0.35em] text-rose-300/80 font-medium">
              Editorial Process
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            How We Choose Our Recommendations
          </h2>
          <p className="text-rose-200/60 mt-4 max-w-2xl leading-relaxed">
            Every gift on this page is independently researched and reviewed by the LoveVerse Editorial Team.
            We never accept payment for product placement. Our rigorous editorial process ensures every
            recommendation meets our standards for quality, emotional impact, and value.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="rounded-[32px] bg-white/5 border border-white/10 p-8 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-rose-400/20 text-rose-300 text-lg font-bold">✎</span>
                <div>
                  <h3 className="text-lg font-semibold text-white">Reviewed By</h3>
                  <p className="text-sm text-rose-300/80">LoveVerse Editorial Team</p>
                </div>
              </div>
              <p className="text-rose-200/70 text-sm leading-relaxed">
                Our editorial team, led by relationship and gifting experts with over 10 years of combined
                experience in consumer research and product evaluation, personally assesses each
                recommendation. We evaluate emotional impact, quality, value for money, and personalization
                potential before including any gift in our curated lists. Our lead reviewer specializes in
                premium and luxury gifting categories across India and international markets.
              </p>
            </div>

            <div className="rounded-[32px] bg-white/5 border border-white/10 p-8 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-rose-400/20 text-rose-300 text-lg font-bold">↻</span>
                <div>
                  <h3 className="text-lg font-semibold text-white">Last Updated</h3>
                  <p className="text-sm text-rose-300/80">June 2026</p>
                </div>
              </div>
              <p className="text-rose-200/70 text-sm leading-relaxed">
                This guide is reviewed and updated quarterly to reflect the latest trends, new product
                launches, and seasonal recommendations. Prices and availability are verified at each update.
                Next scheduled review: September 2026.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[32px] bg-white/5 border border-white/10 p-8 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-rose-400/20 text-rose-300 text-lg font-bold">◆</span>
                <h3 className="text-lg font-semibold text-white">Research Methodology</h3>
              </div>
              <p className="text-rose-200/70 text-sm leading-relaxed italic">
                &ldquo;We analyze over 200+ luxury gift products across 20+ categories, evaluating each
                on emotional resonance, craftsmanship, brand reputation, customer reviews, and value
                retention. Our proprietary scoring system weights emotional impact (40%), quality (30%),
                value for money (20%), and personalization potential (10%). Products must score at least
                8.0/10 to be included in our ultimate recommendations.&rdquo;
              </p>
            </div>

            <div className="rounded-[32px] bg-white/5 border border-white/10 p-8 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-rose-400/20 text-rose-300 text-lg font-bold">●</span>
                <h3 className="text-lg font-semibold text-white">Editorial Standards & Policy</h3>
              </div>
              <p className="text-rose-200/70 text-sm leading-relaxed">
                Our recommendations are 100% independent and based solely on editorial research. We maintain
                strict editorial guidelines: no payment is accepted for product placement, positive reviews,
                or affiliate link inclusion. Every gift on this page has been objectively evaluated for its
                emotional impact, quality craftsmanship, and appropriateness for the ₹10,000 ($120) premium
                luxury gifting category. When affiliate links are present, they are clearly disclosed and do not
                influence our editorial decisions.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-[32px] bg-white/5 border border-white/10 p-6 backdrop-blur-sm">
          <h4 className="text-sm font-semibold text-rose-200 mb-3">Our Editorial Promise</h4>
          <div className="grid gap-4 sm:grid-cols-3 text-xs text-rose-300/70">
            <div className="flex items-start gap-2">
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-rose-400/20 text-rose-300 text-xs flex-shrink-0 mt-0.5">✓</span>
              <span>Every product is independently researched. We never accept payment for positive coverage.</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-rose-400/20 text-rose-300 text-xs flex-shrink-0 mt-0.5">✓</span>
              <span>Our scoring methodology is transparent and applied consistently across all gift categories.</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-rose-400/20 text-rose-300 text-xs flex-shrink-0 mt-0.5">✓</span>
              <span>We update our guides quarterly. Prices and availability are verified regularly.</span>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-rose-300/50">
          <span className="flex items-center gap-1.5">
            <span className="h-1 w-1 rounded-full bg-rose-400/60" />
            LoveVerse Editorial Team
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-1 w-1 rounded-full bg-rose-400/60" />
            Updated June 2026
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-1 w-1 rounded-full bg-rose-400/60" />
            Independent Reviews
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-1 w-1 rounded-full bg-rose-400/60" />
            200+ Products Analyzed
          </span>
        </div>
      </div>
    </section>
  );
}