import Link from "next/link";
import {
  Heart, Star, Gift, Plane, Ship, Wine, PartyPopper,
  Gem, BookOpen, Sun, Snowflake, Leaf, Flower2, Globe2, Landmark, Home
} from "lucide-react";

const faqData = [
  {
    question: "What are the best romantic date ideas?",
    answer: "The best romantic date ideas include sunset beach walks, candlelit dinner at home, rooftop stargazing, couples spa day, hot air balloon ride, wine tasting, and weekend getaways. Explore our 150+ curated date ideas for every mood and budget."
  },
  {
    question: "What are the best date ideas in India?",
    answer: "The best date ideas in India include sunset walks on Marine Drive in Mumbai, boating in Udaipur's lakes, exploring the backwaters of Kerala, a romantic dinner in Jaipur's palaces, trekking in Manali, and beach dates in Goa. Explore our dedicated India date ideas page for 100+ romantic experiences across Indian cities."
  },
  {
    question: "What are the best date ideas in the world?",
    answer: "The best date ideas around the world include a Seine river cruise in Paris, watching the sunset in Santorini, a private pool villa in Bali, cherry blossom picnics in Tokyo, gondola rides in Venice, and hot air balloon rides in Cappadocia. Visit our world date ideas page for 150+ international destinations."
  },
  {
    question: "What are cheap date ideas for couples?",
    answer: "Cheap date ideas include picnic in the park, movie night at home with homemade popcorn, hiking on a scenic trail, cooking together, visiting a free museum, bike riding, board game night, watching sunset, and stargazing."
  },
  {
    question: "What are luxury date experiences?",
    answer: "Luxury date experiences include private yacht cruises, fine dining at Michelin-starred restaurants, helicopter tours, spa retreats, private villa stays, first-class travel to exotic destinations, and penthouse dining with skyline views."
  },
  {
    question: "What are indoor date ideas?",
    answer: "Indoor date ideas include cooking a gourmet meal together, wine and paint night, indoor camping with fairy lights, board game marathon, themed movie night, karaoke, building a fort, and having a spa night at home."
  },
  {
    question: "What are anniversary date ideas?",
    answer: "Anniversary date ideas include recreating your first date, booking a romantic suite, writing love letters, planning a surprise getaway, renewing vows on a beach, private dinner under the stars, and a couples photoshoot."
  },
  {
    question: "What are rainy day date ideas?",
    answer: "Rainy day date ideas include cozying up with a movie marathon and hot chocolate, baking together, playing board games, visiting an aquarium or museum, having an indoor picnic, reading books together by the window, and cooking a comfort meal as a team."
  },
  {
    question: "What are long distance date ideas?",
    answer: "Long distance date ideas include virtual cooking sessions, watching movies together with streaming party apps, playing online multiplayer games, taking virtual museum tours, sending surprise care packages, writing love letters, and planning future trips together."
  },
  {
    question: "What are winter date ideas?",
    answer: "Winter date ideas include ice skating under twinkling lights, visiting Christmas markets, cozying up by a fireplace with hot chocolate, building a snowman, planning a cabin getaway, skiing or snowboarding together, and cooking hearty meals as a couple."
  },
  {
    question: "What are summer date ideas?",
    answer: "Summer date ideas include beach days with sunset walks, outdoor concerts, rooftop dining, road trips to coastal towns, stargazing on warm nights, paddleboarding at sunrise, food festivals, and sunset sailing trips."
  },
  {
    question: "What are proposal date ideas?",
    answer: "Proposal date ideas include a beach sunset proposal, hot air balloon ride with a ring, private rooftop dinner, recreating your first date and proposing at the end, a surprise getaway to a romantic destination, and a scavenger hunt leading to the proposal spot."
  }
];

export default function SeoContent() {
  return (
    <>
      {/* ─────── SEO CONTENT: WHAT ARE THE BEST ROMANTIC DATE IDEAS? ─────── */}
      <section className="max-w-6xl mx-auto px-5 py-12 md:py-20 border-t border-white/5">
        <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-4 md:mb-6">The Ultimate Guide</p>
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 md:mb-8">
          <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">What Are The Best Romantic Date Ideas?</span>
        </h2>
        <div className="text-sm md:text-lg text-white/60 leading-relaxed space-y-5 md:space-y-6 max-w-6xl">
          <p>
            The best romantic date ideas are those that create space for genuine connection, whether through shared experiences, heartfelt conversations, or simply being present. After curating hundreds of date experiences at LoveVerse, the most memorable dates are not necessarily the most expensive — they are the ones that feel intentional and personal. From a quiet sunset picnic at a scenic viewpoint to a surprise weekend escape to a charming bed and breakfast, the best dates reflect your unique relationship and show your partner that you truly know what makes them smile.
          </p>
          <p>
            We recommend starting with experiences that encourage conversation and discovery. Romantic date ideas like cooking a new recipe together, taking a dance class, or going stargazing with a telescope and a blanket create natural opportunities for bonding. If you love the written word, pairing your date with a heartfelt love letter can transform an already special evening into something unforgettable. And for those who draw inspiration from others, reading real <Link href="/love-stories" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">love stories</Link> can spark ideas for your own romantic adventures.
          </p>
          <p>
            The key is to focus on the time spent together rather than the scale of the gesture. A perfectly planned evening — complete with your partner's favorite music, cuisine, and atmosphere — will always outshine a generic luxury experience. Browse our complete collection of 150+ date ideas and find the perfect experience for your next special moment.
          </p>
        </div>
      </section>

      {/* ─────── AEO: FIRST DATE IDEAS ─────── */}
      <section className="max-w-6xl mx-auto px-5 py-12 md:py-20 border-t border-white/5">
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-black tracking-tight mb-4 md:mb-6">
          <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">What Are The Best First Date Ideas?</span>
        </h2>
        <p className="text-sm md:text-lg text-white/60 leading-relaxed max-w-6xl">
          The best <Link href="/date-ideas/first-date-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">first date ideas</Link> focus on low-pressure environments that encourage natural conversation. Coffee dates at a cozy café, casual walks in a scenic park, visiting a museum or art gallery, trying a fun activity like mini golf or bowling, or grabbing a casual meal at a neighborhood restaurant are all excellent choices. The goal is to create a relaxed setting where both people can be themselves, ask questions, and discover common interests. For conversation inspiration, explore our <Link href="/love-tools/crush-compatibility-test" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">conversation starters</Link> and <Link href="/love-tools/marriage-compatibility-test" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">compatibility test</Link> to learn more about what makes a connection thrive.
        </p>
      </section>

      {/* ─────── AEO: ANNIVERSARY DATE IDEAS ─────── */}
      <section className="max-w-6xl mx-auto px-5 py-12 md:py-20 border-t border-white/5">
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-black tracking-tight mb-4 md:mb-6">
          <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">What Are The Best Anniversary Date Ideas?</span>
        </h2>
        <p className="text-sm md:text-lg text-white/60 leading-relaxed max-w-6xl">
          The best <Link href="/date-ideas/anniversary-date-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">anniversary date ideas</Link> celebrate your unique journey as a couple. Recreate your first date, plan a surprise weekend getaway, exchange heartfelt letters using our <Link href="/love-letter-generator" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">love letter generator</Link>, book a private dinner at a restaurant with meaning, or arrange a couples photoshoot to capture this milestone. Adding a collection of <Link href="/quotes" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">romantic quotes</Link> to your anniversary card or speech can make the moment even more special. Whether it is your first anniversary or your fiftieth, the most memorable celebrations honor your shared history while creating new memories to cherish.
        </p>
      </section>

      {/* ─────── AEO: LUXURY DATE EXPERIENCES ─────── */}
      <section className="max-w-6xl mx-auto px-5 py-12 md:py-20 border-t border-white/5">
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-black tracking-tight mb-4 md:mb-6">
          <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Luxury Date Experiences For Couples</span>
        </h2>
        <p className="text-sm md:text-lg text-white/60 leading-relaxed max-w-6xl">
          Luxury date experiences create memories that last a lifetime. From private yacht cruises along stunning coastlines to helicopter tours over iconic cityscapes, these experiences are designed for couples who appreciate the finer things. A Michelin-starred dinner with wine pairing, a weekend at a world-class spa resort, or a private villa stay with butler service can transform an ordinary date into an unforgettable celebration. For the ultimate in luxury, consider booking a stay at one of the world's most <Link href="/travel/romantic-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">romantic destinations</Link>, planning a surprise proposal at an exclusive location, or surprising your partner with a curated <Link href="/gifts/luxury-romantic-gifts" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">luxury gift</Link> that speaks their love language.
        </p>
      </section>

      {/* ─────── AEO: INDOOR DATE IDEAS ─────── */}
      <section className="max-w-6xl mx-auto px-5 py-12 md:py-20 border-t border-white/5">
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-black tracking-tight mb-4 md:mb-6">
          <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Indoor Date Ideas For Couples</span>
        </h2>
        <p className="text-sm md:text-lg text-white/60 leading-relaxed max-w-6xl">
          Indoor date ideas prove that you do not need to leave home to create a magical experience. Cook a gourmet meal together, set up a wine and paint night in your living room, build an indoor fort with fairy lights for a cozy movie marathon, or create a couples spa day with face masks and massages. Board game tournaments, karaoke nights, themed dinner parties, and baking challenges are also wonderful ways to bond indoors. For even more inspiration, read real <Link href="/love-stories" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">love stories</Link> from couples who found creative ways to connect at home, and surprise your partner with a handwritten love letter to set the mood for a perfect evening in.
        </p>
      </section>

      {/* ─────── AEO: OUTDOOR DATE IDEAS ─────── */}
      <section className="max-w-6xl mx-auto px-5 py-12 md:py-20 border-t border-white/5">
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-black tracking-tight mb-4 md:mb-6">
          <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Outdoor Date Ideas For Couples</span>
        </h2>
        <p className="text-sm md:text-lg text-white/60 leading-relaxed max-w-6xl">
          Outdoor date ideas connect couples with nature, adventure, and each other. Hike to a scenic viewpoint for a packed picnic, cycle along a coastal path hand in hand, go kayaking on a calm lake at sunset, or simply lie on a blanket and stargaze far from city lights. Beach walks at sunrise, vineyard tours with wine tasting, botanical garden explorations, and outdoor concerts are all wonderful ways to enjoy the fresh air together. For couples who love to explore, planning a weekend road trip or visiting one of the world's most romantic destinations can turn a simple outdoor date into an unforgettable adventure. Discover more outdoor inspiration in our <Link href="/travel" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">travel</Link> section, built for couples who love exploring together.
        </p>
      </section>

      {/* ─────── SEO: BEST DATE IDEAS FOR LONG DISTANCE COUPLES ─────── */}
      <section className="max-w-6xl mx-auto px-5 py-12 md:py-20 border-t border-white/5">
        <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-4 md:mb-6">Distance Love</p>
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 md:mb-8">
          <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Best Date Ideas For Long Distance Couples</span>
        </h2>
        <div className="text-sm md:text-lg text-white/60 leading-relaxed space-y-5 md:space-y-6 max-w-6xl">
          <p>
            Long distance relationships require creativity and intention when it comes to date nights, but distance does not have to keep you apart. Virtual date ideas have evolved far beyond simple video calls — you can cook the same recipe together over a video call, watch a movie simultaneously using streaming party apps, play online multiplayer games, or take a virtual museum tour side by side. The key is creating shared experiences that make you feel connected despite the miles between you.
          </p>
          <p>
            One of the most powerful tools for long distance couples is the written word. Exchanging heartfelt <Link href="/love-letters" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">love letters</Link> or using our love letter generator to craft the perfect message can bridge emotional distance in ways that texts and calls cannot. Sending surprise care packages, planning future trips together, and scheduling regular "date nights" with a set activity all help maintain intimacy. And when you are feeling the weight of separation, our collection of <Link href="/quotes/missing-you-quotes" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">missing you messages</Link> can help you express exactly what is in your heart.
          </p>
          <p>
            The most important thing is to stay consistent with your shared rituals. Whether it is a Sunday morning video call with coffee, a shared digital journal, or a surprise delivery of their favorite takeout, these small gestures add up to a strong, resilient bond that can withstand any distance.
          </p>
        </div>
      </section>

      {/* ─────── SEO: CHEAP DATE IDEAS ─────── */}
      <section className="max-w-6xl mx-auto px-5 py-12 md:py-20 border-t border-white/5">
        <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-4 md:mb-6">Budget Romance</p>
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 md:mb-8">
          <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Cheap Date Ideas For Couples</span>
        </h2>
        <div className="text-sm md:text-lg text-white/60 leading-relaxed space-y-5 md:space-y-6 max-w-6xl">
          <p>
            Romance does not require a big budget — some of the best date experiences cost little to nothing. A picnic in a scenic park with homemade sandwiches, a sunset walk along the beach, or a stargazing session with a blanket and a thermos of hot chocolate can be far more romantic than an expensive dinner. The magic lies in the intention and presence you bring, not the price tag.
          </p>
          <p>
            For couples looking to keep things affordable, explore our collection of <Link href="/date-ideas/cheap-date-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">cheap date ideas</Link> and romantic date ideas that prioritize creativity over cost. Free community events, hiking trails, museum free days, and volunteer activities are all wonderful ways to spend time together without spending much. You can also explore our <Link href="/love-tools" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">relationship activities</Link> section for interactive experiences that strengthen your bond without breaking the bank.
          </p>
          <p>
            Remember, the best dates are defined by the connection they create, not the money spent. A homemade dinner with candlelight, a DIY spa night, or a bike ride through a scenic route can create memories that rival any luxury experience.
          </p>
        </div>
      </section>

      {/* ─────── SEO: DATE NIGHT IDEAS AT HOME ─────── */}
      <section className="max-w-6xl mx-auto px-5 py-12 md:py-20 border-t border-white/5">
        <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-4 md:mb-6">Home Romance</p>
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 md:mb-8">
          <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Date Night Ideas At Home</span>
        </h2>
        <div className="text-sm md:text-lg text-white/60 leading-relaxed space-y-5 md:space-y-6 max-w-6xl">
          <p>
            Staying in does not mean settling for a boring evening. With a little creativity, your home can become a magical venue. Set the scene with dim lighting, candles, and a carefully curated playlist. Cook a multi-course meal together, complete with a new recipe you have never tried. Create a DIY wine tasting with bottles from different regions, or set up a paint-and-sip night in your living room.
          </p>
          <p>
            Themed date nights at home add an element of fun and adventure. Try an indoor camping night with a blanket fort, fairy lights, and a projector for outdoor movies. Host a board game tournament with prizes, have a karaoke showdown, or build a pillow fort and watch your favorite childhood movies. For couples who love storytelling, reading real <Link href="/love-stories" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">love stories</Link> together or writing love letters to each other can create deeply intimate moments that strengthen your emotional bond.
          </p>
          <p>
            The beauty of at-home date nights is that they can be as simple or as elaborate as you want. What matters most is being fully present with each other and creating a space where your bond can thrive.
          </p>
        </div>
      </section>

      {/* ─────── SEO: SEASONAL DATE IDEAS ─────── */}
      <section className="max-w-6xl mx-auto px-5 py-12 md:py-20 border-t border-white/5">
        <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-4 md:mb-6">Seasonal Romance</p>
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 md:mb-8">
          <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Seasonal Date Ideas For Couples</span>
        </h2>
        <div className="text-sm md:text-lg text-white/60 leading-relaxed space-y-6 md:space-y-8 max-w-6xl">
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-white/80 mb-3 flex items-center gap-3">
              <Flower2 className="w-5 h-5 text-amber-400" strokeWidth={1.5} />
              Spring Date Ideas
            </h3>
            <p className="text-white/60 leading-relaxed">
              Spring brings blooming flowers, warming weather, and a sense of renewal that is perfect for romance. Visit a botanical garden in full bloom, plan a picnic in a cherry blossom park, go on a scenic hike to see wildflowers, attend an outdoor farmers market together, or take a weekend trip to a countryside bed and breakfast. Spring is also ideal for outdoor photography sessions, bike rides through nature trails, and al fresco dining at sidewalk cafés.
            </p>
          </div>
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-white/80 mb-3 flex items-center gap-3">
              <Sun className="w-5 h-5 text-amber-400" strokeWidth={1.5} />
              Summer Date Ideas
            </h3>
            <p className="text-white/60 leading-relaxed">
              Summer is the season of long days, warm nights, and endless possibilities for romance. Beach days with sunset walks, outdoor concerts under the stars, rooftop dining with city views, road trips to coastal towns, and stargazing on warm nights are all quintessential summer date experiences. Try paddleboarding together at sunrise, attend a food festival, go on a sunset sail, or simply enjoy ice cream while strolling through a boardwalk. Summer is also perfect for planning a weekend getaway to a lake house or beach resort.
            </p>
          </div>
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-white/80 mb-3 flex items-center gap-3">
              <Leaf className="w-5 h-5 text-amber-400" strokeWidth={1.5} />
              Fall Date Ideas
            </h3>
            <p className="text-white/60 leading-relaxed">
              Autumn's crisp air, vibrant foliage, and cozy atmosphere create a naturally romantic backdrop. Go apple picking at an orchard, take a scenic drive through fall colors, visit a pumpkin patch, attend a harvest festival, or plan a hike through a forest ablaze with autumn leaves. Cooler evenings are perfect for bonfires with s'mores, outdoor movie nights with blankets, and couples photoshoots among the golden leaves. Fall is also the season for wine tasting tours, as vineyards are at their most beautiful during the harvest.
            </p>
          </div>
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-white/80 mb-3 flex items-center gap-3">
              <Snowflake className="w-5 h-5 text-amber-400" strokeWidth={1.5} />
              Winter Date Ideas
            </h3>
            <p className="text-white/60 leading-relaxed">
              Winter transforms the world into a cozy wonderland perfect for intimate romance. Ice skating under twinkling lights, visiting Christmas markets with mulled wine, building a snowman together, or cozying up by a fireplace with hot chocolate are classic winter date experiences. Plan a weekend cabin getaway in the mountains, go skiing or snowboarding together, attend a holiday concert, or simply enjoy a movie marathon with homemade cookies. Winter evenings are also perfect for cooking hearty meals together, playing board games by the fire, and writing love letters while snow falls outside the window.
            </p>
          </div>
        </div>
      </section>

      {/* ─────── SEO: DATE IDEAS BY RELATIONSHIP STAGE ─────── */}
      <section className="max-w-6xl mx-auto px-5 py-12 md:py-20 border-t border-white/5">
        <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-4 md:mb-6">Relationship Stages</p>
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 md:mb-8">
          <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Date Ideas By Relationship Stage</span>
        </h2>
        <div className="text-sm md:text-lg text-white/60 leading-relaxed space-y-6 md:space-y-8 max-w-6xl">
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-white/80 mb-3">First Date</h3>
            <p className="text-white/60 leading-relaxed">
              First dates are about creating a comfortable, low-pressure environment where genuine connection can flourish. Coffee at a cozy café, a walk through a scenic park, visiting a museum or art gallery, or trying a fun activity like mini golf are all excellent choices. The goal is conversation and discovery — choose settings where you can talk easily and learn about each other without distractions. Keep it simple, be yourself, and focus on having fun rather than trying to impress.
            </p>
          </div>
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-white/80 mb-3">New Relationship</h3>
            <p className="text-white/60 leading-relaxed">
              In the early stages of a relationship, dates should balance excitement with getting to know each other deeper. Try new experiences together like cooking classes, hiking new trails, attending live music shows, or exploring different neighborhoods in your city. This is the time to discover shared interests and create inside jokes. Plan dates that allow for both conversation and shared activity — a pottery class, a dance lesson, or a bike ride with a picnic stop all provide natural opportunities for bonding.
            </p>
          </div>
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-white/80 mb-3">Serious Relationship</h3>
            <p className="text-white/60 leading-relaxed">
              For established couples, date nights are essential for maintaining the spark and preventing routine from taking over. Prioritize time together by scheduling regular date nights, trying new activities, and planning surprise experiences. Weekend getaways, trying restaurants you have never been to, taking a class together, or volunteering for a cause you both care about can deepen your connection. This is also the stage where <Link href="/love-letter-generator" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">love letter generator</Link> tools and <Link href="/proposal-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">proposal ideas</Link> become relevant as you think about the future together.
            </p>
          </div>
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-white/80 mb-3">Engagement</h3>
            <p className="text-white/60 leading-relaxed">
              The engagement period is a magical time filled with celebration and anticipation. Plan dates that honor this special chapter — visit the place where you got engaged for an anniversary, take engagement photos in a meaningful location, attend wedding tastings together as fun date activities, or plan a couples getaway to celebrate before the wedding. This is also the perfect time to explore <Link href="/travel/romantic-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">romantic destinations</Link> for your honeymoon and dream about your future adventures together.
            </p>
          </div>
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-white/80 mb-3">Marriage</h3>
            <p className="text-white/60 leading-relaxed">
              Married couples often need to be most intentional about date nights, as daily responsibilities can easily take over. Prioritize regular date nights that feel like the early days — dress up, go somewhere new, and focus on each other without distractions. Recreate your first date, plan surprise date nights for each other, take weekend trips to reconnect, and never stop courting each other. Long-term married couples can explore <Link href="/date-ideas/anniversary-date-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">anniversary date ideas</Link> and <Link href="/gifts" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">gift ideas</Link> to keep the spark alive year after year.
            </p>
          </div>
        </div>
      </section>

      {/* ─────── GEO COMPARISON TABLE 1 ─────── */}
      <section className="max-w-6xl mx-auto px-5 py-12 md:py-20 border-t border-white/5">
        <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-4 md:mb-6">Quick Comparison</p>
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 md:mb-8">
          <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Date Ideas Comparison Table</span>
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs md:text-base border-collapse">
            <thead>
              <tr className="border-b border-white/10">
                <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80 sticky left-0 bg-[#0a0a0f] z-10">Date Idea</th>
                <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80">Budget</th>
                <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80">Romance</th>
                <th className="py-3 md:py-4 font-bold text-white/80">Difficulty</th>
              </tr>
            </thead>
            <tbody className="text-white/60">
              {[
                { idea: "Picnic", budgetINR: "₹500", budgetUSD: "$10", romance: "★★★★", difficulty: "Easy" },
                { idea: "Rooftop Dinner", budgetINR: "₹2k–₹10k", budgetUSD: "$25–$120", romance: "★★★★★", difficulty: "Medium" },
                { idea: "Beach Sunset", budgetINR: "₹500–₹2k", budgetUSD: "$10–$25", romance: "★★★★★", difficulty: "Easy" },
                { idea: "Spa Day", budgetINR: "₹2k–₹10k", budgetUSD: "$25–$120", romance: "★★★★★", difficulty: "Easy" },
                { idea: "Road Trip", budgetINR: "₹5k+", budgetUSD: "$60+", romance: "★★★★", difficulty: "Medium" },
                { idea: "Hot Air Balloon", budgetINR: "₹10k+", budgetUSD: "$120+", romance: "★★★★★", difficulty: "Hard" },
                { idea: "Cooking Class", budgetINR: "₹500–₹2k", budgetUSD: "$10–$25", romance: "★★★★", difficulty: "Easy" },
                { idea: "Wine Tasting", budgetINR: "₹2k–₹10k", budgetUSD: "$25–$120", romance: "★★★★★", difficulty: "Easy" },
                { idea: "Stargazing", budgetINR: "₹500", budgetUSD: "$10", romance: "★★★★★", difficulty: "Easy" },
                { idea: "Private Yacht", budgetINR: "₹10k+", budgetUSD: "$120+", romance: "★★★★★", difficulty: "Hard" },
              ].map((row, i) => (
                <tr key={row.idea} className={`border-b border-white/5 ${i % 2 === 0 ? 'bg-white/[0.01]' : ''}`}>
                  <td className="py-2 md:py-3 pr-3 md:pr-6 font-semibold text-white/80 sticky left-0 bg-[#0a0a0f] z-10">{row.idea}</td>
                  <td className="py-2 md:py-3 pr-3 md:pr-6 text-amber-400">
                    <span className="block">{row.budgetINR}</span>
                    <span className="block text-[10px] text-white/40">{row.budgetUSD}</span>
                  </td>
                  <td className="py-2 md:py-3 pr-3 md:pr-6 text-amber-400">{row.romance}</td>
                  <td className="py-2 md:py-3">{row.difficulty}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ─────── GEO COMPARISON TABLE 2 ─────── */}
      <section className="max-w-6xl mx-auto px-5 py-12 md:py-20 border-t border-white/5">
        <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-4 md:mb-6">Occasion Guide</p>
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 md:mb-8">
          <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Best Date Ideas By Occasion</span>
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs md:text-base border-collapse">
            <thead>
              <tr className="border-b border-white/10">
                <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80 sticky left-0 bg-[#0a0a0f] z-10">Occasion</th>
                <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80">Best Date</th>
                <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80">Budget</th>
                <th className="py-3 md:py-4 font-bold text-white/80">Romance</th>
              </tr>
            </thead>
            <tbody className="text-white/60">
              {[
                { occasion: "First Date", best: "Coffee Date", budgetINR: "₹500", budgetUSD: "$10", romance: "★★★★" },
                { occasion: "Anniversary", best: "Luxury Dinner", budgetINR: "₹5k+", budgetUSD: "$60+", romance: "★★★★★" },
                { occasion: "Long Distance", best: "Virtual Movie Night", budgetINR: "₹500", budgetUSD: "$10", romance: "★★★★" },
                { occasion: "Proposal", best: "Beach Sunset", budgetINR: "₹5k+", budgetUSD: "$60+", romance: "★★★★★" },
                { occasion: "Married Couples", best: "Weekend Escape", budgetINR: "₹5k+", budgetUSD: "$60+", romance: "★★★★★" },
                { occasion: "Valentine's Day", best: "Romantic Dinner", budgetINR: "₹2k–₹10k", budgetUSD: "$25–$120", romance: "★★★★★" },
                { occasion: "Birthday", best: "Surprise Getaway", budgetINR: "₹5k+", budgetUSD: "$60+", romance: "★★★★★" },
                { occasion: "Just Because", best: "Picnic In The Park", budgetINR: "₹500", budgetUSD: "$10", romance: "★★★★" },
                { occasion: "New Relationship", best: "Cooking Class", budgetINR: "₹500–₹2k", budgetUSD: "$10–$25", romance: "★★★★" },
                { occasion: "Engagement", best: "Sunset Cruise", budgetINR: "₹10k+", budgetUSD: "$120+", romance: "★★★★★" },
              ].map((row, i) => (
                <tr key={row.occasion} className={`border-b border-white/5 ${i % 2 === 0 ? 'bg-white/[0.01]' : ''}`}>
                  <td className="py-2 md:py-3 pr-3 md:pr-6 font-semibold text-white/80 sticky left-0 bg-[#0a0a0f] z-10">{row.occasion}</td>
                  <td className="py-2 md:py-3 pr-3 md:pr-6 text-white/70">{row.best}</td>
                  <td className="py-2 md:py-3 pr-3 md:pr-6 text-amber-400">
                    <span className="block">{row.budgetINR}</span>
                    <span className="block text-[10px] text-white/40">{row.budgetUSD}</span>
                  </td>
                  <td className="py-2 md:py-3 text-amber-400">{row.romance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ─────── HOW TO CHOOSE THE PERFECT DATE IDEA ─────── */}
      <section className="max-w-6xl mx-auto px-5 py-12 md:py-20 border-t border-white/5">
        <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-4 md:mb-6">Date Planning Guide</p>
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 md:mb-8">
          <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">How To Choose The Perfect Date Idea</span>
        </h2>
        <div className="text-sm md:text-lg text-white/60 leading-relaxed space-y-5 md:space-y-6 max-w-6xl">
          <p>
            Choosing the perfect date idea is easier when you start with your partner's personality and preferences. Are they adventurous or more introverted? Do they prefer quiet, intimate settings or lively, social environments? The most successful dates align with your partner's natural inclinations while adding thoughtfulness that shows genuine effort.
          </p>
          <p>
            Consider the stage of your relationship and the message you want to send. A first date should be low-pressure and focused on conversation, while a milestone anniversary calls for something more elaborate and memorable. For those who love words, pairing a date with a heartfelt love letter can elevate any experience. If you are planning a <Link href="/proposal-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">proposal</Link>, choose a location that holds significance in your relationship or one of the world's most romantic destinations to create an unforgettable moment.
          </p>
          <p>
            Budget matters, but creativity often counts for more. A thoughtfully planned picnic with your partner's favorite foods can be far more memorable than an expensive restaurant where you cannot hear each other talk. Pay attention to the little details — their favorite music playing softly, a small surprise that references an inside joke, or a location that has special meaning. These personal touches are what transform a good date into an unforgettable one.
          </p>
        </div>
      </section>

      {/* ─────── FAQ ─────── */}
      <section className="max-w-5xl mx-auto px-5 py-8 md:py-20">
        <div className="text-center mb-6 md:mb-12">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">FAQ</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Frequently Asked Questions</span>
          </h2>
        </div>
        <div className="space-y-3 md:space-y-4">
          {faqData.map((faq, index) => (
            <details
              key={index}
              className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-3 md:p-5 transition-all duration-300 hover:border-amber-500/10 open:bg-white/[0.04]"
            >
              <summary className="flex cursor-pointer items-center justify-between text-xs md:text-lg font-semibold text-white/80 group-open:text-white">
                <span>{faq.question}</span>
                <span className="ml-3 md:ml-4 text-base md:text-xl text-amber-400 transition-transform duration-300 group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2 md:mt-3 text-[10px] md:text-sm leading-6 md:leading-7 text-white/40">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* ─────── RELATED GUIDES ─────── */}
      <section className="border-t border-white/5 max-w-7xl mx-auto px-5 py-8 md:py-16">
        <div className="text-center mb-6 md:mb-10">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Related Guides</span>
          </h2>
        </div>

        <div className="mb-8 md:mb-12">
          <h3 className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-amber-500/80 mb-4 md:mb-6">Relationship Resources</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {[
              { href: "/love-letter-generator", icon: BookOpen, title: "Love Letter Generator", desc: "Generate heartfelt love letters with AI" },
              { href: "/love-letters", icon: BookOpen, title: "Love Letters", desc: "Inspiring love letter examples for every occasion" },
              { href: "/love-stories", icon: BookOpen, title: "Love Stories", desc: "Real love stories from couples worldwide" },
              { href: "/quotes", icon: Star, title: "Romantic Quotes", desc: "The best romantic quotes to express your love" },
              { href: "/love-tools", icon: Heart, title: "Love Tools", desc: "Quizzes and tests to strengthen your bond" },
              { href: "/love-tools/soulmate-calculator", icon: Heart, title: "Soulmate Calculator", desc: "Calculate your soulmate compatibility" },
              { href: "/love-tools/marriage-compatibility-test", icon: Heart, title: "Compatibility Test", desc: "Test your relationship compatibility" },
              { href: "/love-tools/red-flag-test", icon: Heart, title: "Red Flag Test", desc: "Identify red flags in your relationship" },
              { href: "/love-tools/green-flag-test", icon: Heart, title: "Green Flag Test", desc: "Spot healthy relationship signs" },
              { href: "/love-tools/flirting-style-quiz", icon: Heart, title: "Flirting Quiz", desc: "Discover your flirting style" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href} className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-4 md:p-5 transition-all duration-300 hover:border-amber-500/10 hover:bg-white/[0.04]">
                  <Icon className="w-5 h-5 md:w-6 md:h-6 text-amber-400/60 group-hover:text-amber-400 transition-colors" strokeWidth={1.5} />
                  <h3 className="mt-2 text-xs md:text-sm font-bold text-white/80 group-hover:text-white transition-colors">{item.title}</h3>
                  <p className="mt-1 text-[10px] md:text-xs text-white/40">{item.desc}</p>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="mb-8 md:mb-12">
          <h3 className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-amber-500/80 mb-4 md:mb-6">Planning & Inspiration</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {[
              { href: "/travel/romantic-destinations", icon: Plane, title: "Romantic Destinations", desc: "Dreamy escapes for couples worldwide" },
              { href: "/proposal-ideas", icon: Gem, title: "Proposal Ideas", desc: "Creative ways to pop the question" },
              { href: "/gifts", icon: Gift, title: "Gifts For Couples", desc: "Thoughtful gifts for every occasion" },
              { href: "/travel", icon: Plane, title: "Travel Guides", desc: "Romantic getaways and travel inspiration" },
              { href: "/date-ideas/anniversary-date-ideas", icon: PartyPopper, title: "Anniversary Ideas", desc: "Celebrate your love in style" },
              { href: "/date-ideas/luxury-date-ideas", icon: Wine, title: "Luxury Dates", desc: "Premium date experiences" },
              { href: "/date-ideas/travel-date-ideas", icon: Plane, title: "Travel Dates", desc: "Adventures for couples on the go" },
              { href: "/gifts/luxury-romantic-gifts", icon: Gift, title: "Luxury Gifts", desc: "Premium gift ideas for your partner" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href} className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-4 md:p-5 transition-all duration-300 hover:border-amber-500/10 hover:bg-white/[0.04]">
                  <Icon className="w-5 h-5 md:w-6 md:h-6 text-amber-400/60 group-hover:text-amber-400 transition-colors" strokeWidth={1.5} />
                  <h3 className="mt-2 text-xs md:text-sm font-bold text-white/80 group-hover:text-white transition-colors">{item.title}</h3>
                  <p className="mt-1 text-[10px] md:text-xs text-white/40">{item.desc}</p>
                </Link>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-amber-500/80 mb-4 md:mb-6">Travel & Romance</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {[
              { href: "/travel/romantic-destinations", icon: Globe2, title: "Romantic Destinations", desc: "The world's most romantic places" },
              { href: "/travel/honeymoon-destinations", icon: Ship, title: "Honeymoon Destinations", desc: "Perfect escapes for newlyweds" },
              { href: "/proposal-ideas", icon: Gem, title: "Proposal Ideas", desc: "Unforgettable ways to propose" },
              { href: "/travel/romantic-hotels", icon: Home, title: "Romantic Hotels", desc: "Stay in the most romantic hotels" },
              { href: "/travel/weekend-getaways", icon: Plane, title: "Weekend Getaways", desc: "Quick romantic escapes" },
              { href: "/date-ideas/india", icon: Landmark, title: "Date Ideas in India", desc: "Romantic dates across Indian cities" },
              { href: "/date-ideas/world", icon: Globe2, title: "Date Ideas Worldwide", desc: "International romantic experiences" },
              { href: "/gifts/experience-gifts-for-couples", icon: Gift, title: "Experience Gifts", desc: "Give the gift of an experience" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href} className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-4 md:p-5 transition-all duration-300 hover:border-amber-500/10 hover:bg-white/[0.04]">
                  <Icon className="w-5 h-5 md:w-6 md:h-6 text-amber-400/60 group-hover:text-amber-400 transition-colors" strokeWidth={1.5} />
                  <h3 className="mt-2 text-xs md:text-sm font-bold text-white/80 group-hover:text-white transition-colors">{item.title}</h3>
                  <p className="mt-1 text-[10px] md:text-xs text-white/40">{item.desc}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}