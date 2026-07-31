import { Heart, Sparkles, Gift, Star, Shield, Package, AlertTriangle, Lightbulb } from 'lucide-react';

export function HowToChooseSection() {
  return (
    <>
      {/* How to Choose a Premium Gift */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.35em] text-blue-600 mb-3 font-medium">Buying Guide</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">How to Choose a Premium Gift Under ₹5,000 <span className="text-blue-600">($60)</span></h2>
          <p className="text-gray-500 mb-16 max-w-7xl leading-relaxed">Follow our framework to select a gift that truly resonates.</p>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Heart, title: 'Know Their Love Language', desc: 'Is your partner words of affirmation, quality time, or physical touch? A premium watch says "I value your time" while fine jewelry says "you are precious to me." Match the gift to how they feel most loved.' },
              { icon: Star, title: 'Prioritize Emotional Impact', desc: 'At ₹5,000 ($60), emotional resonance matters more than features. A custom art commission of your first date creates more lasting joy than a generic luxury item. Ask: "Will this make them feel seen?"' },
              { icon: Sparkles, title: 'Look for Heirloom Quality', desc: 'Choose items built to last decades, not months. Swiss watches, solid gold jewelry, and premium leather goods hold both emotional and financial value. Avoid trendy pieces that will feel dated next year.' },
              { icon: Shield, title: 'Verify Authenticity', desc: 'Always buy from authorized dealers or trusted platforms. Counterfeit luxury goods are rampant at this price point. Request certificates of authenticity for watches, jewelry, and designer items.' },
              { icon: Gift, title: 'Consider the Presentation', desc: 'A ₹5,000 ($60) gift deserves a ₹500 ($6) presentation. Premium wrapping, a handwritten letter, and a thoughtful reveal moment can double the emotional impact of any gift.' },
              { icon: Lightbulb, title: 'Personalization Multiplies Value', desc: 'Engraved messages, custom packaging, or bespoke designs make a ₹4,500 ($54) gift feel like a million bucks. Personalized items score 40% higher on emotional impact in our research.' },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-blue-100 bg-gradient-to-b from-white to-blue-50/30 p-6 hover:shadow-lg hover:border-blue-300 transition-all">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-100 text-blue-700 mb-4"><item.icon className="h-6 w-6" /></div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Luxury vs Personalized Gifts */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-blue-50/30">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.35em] text-blue-600 mb-3 font-medium">Decision Guide</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Luxury vs. Personalized: Which Wins at ₹5,000 <span className="text-blue-600">($60)</span>?</h2>
          <p className="text-gray-500 mb-16 max-w-7xl leading-relaxed">Both approaches have unique strengths. Here's how to decide.</p>

          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border border-blue-200 bg-white p-8 sm:p-10 hover:shadow-xl transition-all">
              <div className="inline-flex items-center gap-2 bg-blue-100 rounded-full px-4 py-1.5 text-xs font-medium text-blue-700 mb-6"><Sparkles className="h-3.5 w-3.5" /> Luxury Route</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Go Luxury When...</h3>
              <ul className="space-y-4">
                {[
                  'Your partner values status and craftsmanship',
                  'You want a gift that holds or appreciates in value',
                  'The occasion calls for timeless elegance (anniversary, milestone)',
                  'Your partner has mentioned a specific brand or item',
                  'You want a gift that makes a bold statement',
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-gray-700"><span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">✓</span>{item}</li>
                ))}
              </ul>
              <div className="mt-8 p-5 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100">
                <p className="text-sm text-gray-600 font-medium">Best Picks:</p>
                <p className="text-sm text-gray-500 mt-1">Premium Designer Watch (₹4,500), Fine Jewelry Collection (₹4,800), Luxury Leather Bundle (₹4,000)</p>
              </div>
            </div>

            <div className="rounded-3xl border border-blue-200 bg-white p-8 sm:p-10 hover:shadow-xl transition-all">
              <div className="inline-flex items-center gap-2 bg-purple-100 rounded-full px-4 py-1.5 text-xs font-medium text-purple-700 mb-6"><Heart className="h-3.5 w-3.5" /> Personalized Route</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Go Personalized When...</h3>
              <ul className="space-y-4">
                {[
                  'Your partner values sentiment over status',
                  'You want a one-of-a-kind gift they can\'t buy themselves',
                  'The relationship is new and you want to show deep thought',
                  'Your partner is hard to shop for (they have everything)',
                  'You want maximum emotional impact per rupee spent',
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-gray-700"><span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-xs font-bold">♥</span>{item}</li>
                ))}
              </ul>
              <div className="mt-8 p-5 rounded-2xl bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-100">
                <p className="text-sm text-gray-600 font-medium">Best Picks:</p>
                <p className="text-sm text-gray-500 mt-1">Custom Commissioned Art (₹4,200), Personalized Luxury Book (₹3,500), Bespoke Fragrance (₹4,300)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gifts by Relationship Stage */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.35em] text-blue-600 mb-3 font-medium">Relationship Guide</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Premium Gifts by Relationship Stage</h2>
          <p className="text-gray-500 mb-16 max-w-7xl leading-relaxed">The right gift depends on where you are in your journey together.</p>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { stage: 'New Relationship (0-6 months)', icon: Sparkles, picks: 'Designer accessories, premium fragrance, luxury experience', tip: 'Choose something impressive but not overwhelming. A ₹3,500 ($42) designer accessory shows taste without over-commitment.' },
              { stage: 'Growing Together (6-18 months)', icon: Heart, picks: 'Custom art, personalized jewelry, weekend getaway', tip: 'Deepen the bond with gifts that reference shared memories. A custom art commission of your first trip together is perfect.' },
              { stage: 'Committed (1-3 years)', icon: Star, picks: 'Fine jewelry, luxury watches, bespoke experiences', tip: 'Investment-grade gifts signal long-term intent. A ₹4,800 ($58) diamond piece says "I see a future with you."' },
              { stage: 'Long-Term / Married (3+ years)', icon: Gift, picks: 'Heirloom jewelry, luxury travel, premium home investments', tip: 'Focus on legacy and shared life. A luxury home item or couples\' experience strengthens your shared foundation.' },
            ].map((item) => (
              <div key={item.stage} className="rounded-2xl border border-blue-100 bg-gradient-to-b from-white to-blue-50/30 p-6 hover:shadow-lg transition-all">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-100 text-blue-700 mb-4"><item.icon className="h-5 w-5" /></div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{item.stage}</h3>
                <p className="text-xs text-blue-600 font-medium mb-2">Best Picks:</p>
                <p className="text-gray-600 text-sm mb-3">{item.picks}</p>
                <div className="border-t border-blue-100 pt-3 mt-3">
                  <p className="text-xs text-gray-500 italic">{item.tip}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gifts by Personality */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-blue-50/30">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.35em] text-blue-600 mb-3 font-medium">Personality Guide</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Gifts by Personality Type</h2>
          <p className="text-gray-500 mb-16 max-w-7xl leading-relaxed">Match the gift to their unique personality for maximum impact.</p>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { type: 'The Romantic', emoji: '🌹', desc: 'Lives for grand gestures and emotional moments.', gift: 'Custom art commission, luxury getaway, personalized love book' },
              { type: 'The Minimalist', emoji: '◻️', desc: 'Values quality over quantity. Clean, timeless design.', gift: 'Premium designer watch, fine jewelry, luxury leather goods' },
              { type: 'The Adventurer', emoji: '⛰️', desc: 'Thrives on experiences and new discoveries.', gift: 'Luxury travel package, premium outdoor gear, experience box' },
              { type: 'The Sentimentalist', emoji: '📖', desc: 'Cherishes memories and meaningful keepsakes.', gift: 'Custom photo book deluxe, personalized jewelry, memory box' },
              { type: 'The Trendsetter', emoji: '✨', desc: 'Always ahead of the curve. Loves exclusive finds.', gift: 'Bespoke fragrance, designer accessories, limited edition items' },
              { type: 'The Homebody', emoji: '🏠', desc: 'Finds joy in comfort and domestic bliss.', gift: 'Luxury home decor, premium bedding, home theater system' },
            ].map((item) => (
              <div key={item.type} className="rounded-2xl border border-blue-100 bg-white p-6 hover:shadow-lg transition-all">
                <div className="text-3xl mb-3">{item.emoji}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">{item.type}</h3>
                <p className="text-gray-500 text-sm mb-3">{item.desc}</p>
                <div className="border-t border-blue-100 pt-3">
                  <p className="text-xs text-blue-600 font-medium">Best Gift: <span className="text-gray-600 font-normal">{item.gift}</span></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gifts to Avoid */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-3 mb-3"><AlertTriangle className="h-5 w-5 text-amber-500" /><p className="text-xs uppercase tracking-[0.35em] text-amber-600 mb-3 font-medium">Common Mistakes</p></div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Premium Gifts to Avoid at ₹5,000 <span className="text-blue-600">($60)</span></h2>
          <p className="text-gray-500 mb-16 max-w-7xl leading-relaxed">Even at premium price points, some gifts miss the mark. Here's what to skip.</p>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Counterfeit Luxury Goods', reason: 'Fake watches, bags, and jewelry damage trust. A genuine ₹3,000 ($36) gift beats a fake ₹5,000 ($60) one every time.' },
              { title: 'Generic Gift Baskets', reason: 'Pre-made baskets feel impersonal. At ₹5,000 ($60), every element should be thoughtfully chosen for your partner.' },
              { title: 'Trendy Tech Gadgets', reason: 'Last year\'s hot gadget is this year\'s drawer filler. Invest in timeless pieces that won\'t feel dated in 6 months.' },
              { title: 'Clothing Without Size Confirmation', reason: 'Unless you know their exact measurements, clothing is risky. Stick to accessories or experiences.' },
              { title: 'Fitness or Self-Improvement Items', reason: 'Gym equipment or diet plans can send the wrong message. Unless explicitly requested, avoid these.' },
              { title: 'Overly Practical Gifts', reason: 'At this premium level, the gift should feel like a treat, not a necessity. Save appliances for everyday shopping.' },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-amber-200 bg-gradient-to-b from-amber-50/50 to-white p-6 hover:shadow-lg transition-all">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-amber-100 text-amber-700 mb-4"><AlertTriangle className="h-5 w-5" /></div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.reason}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Presentation & Wrapping Ideas */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.35em] text-blue-600 mb-3 font-medium">Presentation Guide</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Premium Presentation & Wrapping Ideas</h2>
          <p className="text-gray-500 mb-16 max-w-7xl leading-relaxed">The reveal is half the magic. Make your ₹5,000 ($60) gift feel like a million bucks.</p>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-3"><Package className="h-6 w-6 text-blue-600" /> Premium Wrapping Ideas</h3>
              <div className="space-y-4">
                {[
                  { title: 'Japanese Furoshiki Wrapping', desc: 'Use a premium silk scarf as wrapping—it becomes a second gift. Choose colors that match their style.' },
                  { title: 'Layered Tissue & Ribbon', desc: 'Multiple layers of premium tissue paper in coordinating colors, finished with a thick satin ribbon and wax seal.' },
                  { title: 'Wooden Keepsake Box', desc: 'Present the gift in a high-quality wooden box they can repurpose for jewelry or keepsakes.' },
                  { title: 'Minimalist Kraft & Gold', desc: 'High-quality kraft paper with gold foil stamping and dried flowers. Elegant and Instagram-worthy.' },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4 bg-white rounded-xl p-5 border border-blue-100 shadow-sm">
                    <div className="flex-shrink-0 w-1 bg-blue-500 rounded-full" />
                    <div>
                      <h4 className="font-semibold text-gray-900">{item.title}</h4>
                      <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-3"><Sparkles className="h-6 w-6 text-blue-600" /> Memorable Reveal Ideas</h3>
              <div className="space-y-4">
                {[
                  { title: 'The Scavenger Hunt', desc: 'Create a trail of clues leading to the gift. Each clue references a shared memory. Builds anticipation and emotional connection.' },
                  { title: 'The Candlelit Reveal', desc: 'Set up a dinner with candles, rose petals, and the gift as the centerpiece. The ambiance elevates the moment.' },
                  { title: 'The Memory Timeline', desc: 'Present photos of your journey together, with the gift as the final reveal. Each photo tells your story.' },
                  { title: 'The Surprise Getaway', desc: 'Pack a bag with essentials and reveal the destination only when you arrive. The gift becomes part of the adventure.' },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4 bg-white rounded-xl p-5 border border-blue-100 shadow-sm">
                    <div className="flex-shrink-0 w-1 bg-purple-500 rounded-full" />
                    <div>
                      <h4 className="font-semibold text-gray-900">{item.title}</h4>
                      <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}