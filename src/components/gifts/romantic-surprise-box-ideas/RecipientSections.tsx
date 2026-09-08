/**
 * Recipient-specific sections — Wife, Husband, Couples, Girlfriend, Boyfriend.
 */
import { memo } from 'react';

/* ───────────────────────────────
   ForWifeSection
──────────────────────────────── */
export const ForWifeSection = memo(function ForWifeSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white" id="for-wife">
      <div className="mx-auto max-w-6xl">
        <div className="prose prose-amber prose-lg max-w-none">
          <h2>Surprise Boxes For Wife</h2>
          <p>
            Surprise boxes for wives should feel elegant and deeply personal. This is a gift that honors the partnership you share while celebrating the person she is inside and out.
          </p>
          <p>
            The most memorable boxes for wives are built on the idea of thoughtfully chosen luxury. That can mean a silk eye mask, a framed photo from a shared trip, a favorite dessert, and a handwritten note that names the ways she makes everyday life feel extraordinary.
          </p>
          <p>
            A bride or wife often carries the weight of home, work, and emotional labor. A surprise box for her should be a gentle invitation to pause, breathe, and receive. Curate self-care items, meaningful keepsakes, and small indulgences that help her feel seen and adored.
          </p>
          <p>
            When you create a box for your wife, think about the story you want to tell. Is it a celebration of your journey so far? A promise for the next chapter? A reminder of the quiet mornings and late-night conversations you share? Each item should reinforce that story.
          </p>
          <p>
            Make the presentation matter. Choose a keepsake box with texture or a floral pattern, and nest items in soft tissue, satin ribbon, and a sprig of dried lavender. The first glance should feel luxurious, and each layer should feel like a thoughtful discovery.
          </p>
          <p>
            Include a mix of sensory and sentimental items. A scented candle can create atmosphere, a polished notebook can invite future plans, and a handwritten list of reasons you love her can become the emotional core of the box. Together, they create a balanced experience.
          </p>
          <p>
            For wives who love connection, consider a &ldquo;memory and future&rdquo; format. Add one item from your past together—a ticket stub, a pressed flower, a photo—and pair it with one item that points toward a future moment—an invitation, a promise card, or a plan for a weekend escape.
          </p>
          <p>
            Ultimately, surprise boxes for wives should feel intentional and intimate. They are not just about the items; they are about the care behind those items. When she opens a box that reflects her personality, your shared history, and your love, it becomes a moment she will revisit in her mind for months to come.
          </p>
        </div>
      </div>
    </section>
  );
});

/* ───────────────────────────────
   ForHusbandSection
──────────────────────────────── */
export const ForHusbandSection = memo(function ForHusbandSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-amber-50" id="for-husband">
      <div className="mx-auto max-w-6xl">
        <div className="prose prose-amber prose-lg max-w-none">
          <h2>Surprise Boxes For Husband</h2>
          <p>
            Surprise boxes for husbands should feel grounded, intentional, and meaningful. They are an opportunity to celebrate your bond with something that reflects his tastes, his routines, and your shared life.
          </p>
          <p>
            For many husbands, the best boxes blend usefulness with sentiment. A practical item he will use—coffee beans, grooming essentials, a travel organizer—paired with a personal keepsake, like a photo or a note, makes the box feel both thoughtful and tailored.
          </p>
          <p>
            Think about the rhythms that make him feel at ease. Does he love slow weekends, sports nights, outdoor adventures, or quiet evenings at home? Build the box around that core idea, and add personal touches that make the surprise feel specific to him.
          </p>
          <p>
            Presentation matters even for a husband's box. Choose packaging with strong lines and rich textures: leather, wood-grain paper, matte black details, or earth-toned kraft paper. The opening should feel satisfying and intentional, not rushed.
          </p>
          <p>
            Include a handwritten note that reflects on a moment when he made you feel safe, seen, or understood. The note does not need to be long, but it should feel real. That emotional thread is what transforms a practical collection into a romantic gesture.
          </p>
          <p>
            A &ldquo;shared experience&rdquo; twist can make the gift feel especially meaningful. Add something for the two of you to do together: a reservation card for a date night, a recipe kit, a playlist, or a promise to take a day trip. This turns the box from a present into a plan.
          </p>
          <p>
            You can also include a small keepsake that captures your story: a map of a place you visited together, a keychain engraved with a special date, or a photo from a favorite weekend. These items add depth without overwhelming the box.
          </p>
          <p>
            In the end, a husband's surprise box should feel personal, grounded, and polished. When he opens something that reflects both who he is and what you love about him, the gift becomes a quiet but powerful reminder of your connection.
          </p>
        </div>
      </div>
    </section>
  );
});

/* ───────────────────────────────
   ForCouplesSection
──────────────────────────────── */
export const ForCouplesSection = memo(function ForCouplesSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#faf8f7]" id="for-couples">
      <div className="mx-auto max-w-6xl">
        <div className="prose prose-amber prose-lg max-w-none">
          <h2>Surprise Boxes For Couples</h2>
          <p>
            Surprise boxes for couples are a chance to celebrate the relationship itself. These boxes are designed for shared moments, mutual memories, and experiences that feel richer when opened together.
          </p>
          <div className="not-prose grid gap-6 sm:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-2xl font-semibold text-gray-900">Date Night Box</h3>
              <p className="mt-3 text-gray-600">A romantic evening-in with a playlist, candles, gourmet snacks, and a shared activity that brings you closer.</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-2xl font-semibold text-gray-900">Adventure Box</h3>
              <p className="mt-3 text-gray-600">Gear, maps, and playful prompts for a spontaneous outing or a weekend seeking new memories together.</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-2xl font-semibold text-gray-900">Travel Box</h3>
              <p className="mt-3 text-gray-600">Travel-inspired keepsakes, destination notes, and items that prepare you for your next getaway as a couple.</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-2xl font-semibold text-gray-900">Memory Box</h3>
              <p className="mt-3 text-gray-600">A joint collection of shared photos, tickets, and letters that tell the story of your partnership.</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:col-span-2">
              <h3 className="text-2xl font-semibold text-gray-900">Weekend Escape Box</h3>
              <p className="mt-3 text-gray-600">Everything you need for a short escape: cozy essentials, itinerary notes, and a reminder that the best gifts are the ones you experience together.</p>
            </div>
          </div>
          <p className="mt-6">
            Couple-focused boxes are especially effective because they provide a shared experience. They remind both partners that the gift is not just for one person—it is for the two of you and the story you are creating together.
          </p>
        </div>
      </div>
    </section>
  );
});

/* ───────────────────────────────
   ForGirlfriendSection
──────────────────────────────── */
export const ForGirlfriendSection = memo(function ForGirlfriendSection() {
  return (
    <section id="for-girlfriend" className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="mx-auto max-w-6xl">
        <div className="prose prose-amber prose-lg max-w-none">
          <h2>Surprise Boxes For Girlfriend</h2>
          <p>
            A surprise box for your girlfriend should feel feminine, thoughtful, and beautifully personal. It is a chance to celebrate the relationship she shares with you through small, curated moments.
          </p>
          <p>
            Start by thinking about her daily rhythms and favorite indulgences. Does she love a quiet self-care evening? Is she sentimental about shared memories? Does she delight in luxurious sweets, soft textures, or poetic notes? The best gift boxes blend all of those signals into one cohesive experience.
          </p>
          <p>
            Because girlfriend surprise boxes are often built around emotion, include items that remind her of your story. A handwritten note recalling your first trip together, a photo from a weekend getaway, a playlist of songs that matter to both of you, and a small piece of jewelry or fragrance can all work beautifully.
          </p>
          <p>
            Don't underestimate the power of presentation. Choose a box that feels special—velvet, metallic, or floral. Wrap each item in tissue, include a ribbon, and add personal tags to make every layer feel like a new discovery.
          </p>
          <p>
            When your girlfriend opens the gift, the emotion should build gradually. Let the first item be a playful teaser, the second item be a luxurious treat, and the third item be the most personal keepsake. This sequence creates a small unboxing journey that deepens the moment.
          </p>
          <p>
            Whether the occasion is a birthday, anniversary, holiday, or surprise &ldquo;just because,&rdquo; your goal is to help her feel seen and loved. A well-crafted surprise box becomes a physical expression of that intention.
          </p>
          <p>
            For a love story box that truly resonates, pair tangible items with written words. A letter, a memory map, or a list of reasons you love her adds emotional weight that items alone cannot provide.
          </p>
          <p>
            In short, surprise boxes for girlfriends should feel intentional, elegant, and intimate. When you create a gift that reflects who she is and what you share, the box becomes a moment she will treasure long after the ribbon is untied.
          </p>
        </div>
      </div>
    </section>
  );
});

/* ───────────────────────────────
   ForBoyfriendSection
──────────────────────────────── */
export const ForBoyfriendSection = memo(function ForBoyfriendSection() {
  return (
    <section id="for-boyfriend" className="py-16 px-4 sm:px-6 lg:px-8 bg-amber-50">
      <div className="mx-auto max-w-6xl">
        <div className="prose prose-amber prose-lg max-w-none">
          <h2>Surprise Boxes For Boyfriend</h2>
          <p>
            A surprise box for your boyfriend should feel authentic, exciting, and personal. It is a chance to give him something practical, sentimental, and a little unexpected all at once.
          </p>
          <p>
            Think about his interests, favorite hobbies, and everyday comforts. Does he love coffee, adventure, tech, or cozy nights in? A thoughtfully curated box can combine his favorite flavors, small gadgets, and a love note that reminds him why he matters.
          </p>
          <p>
            For boyfriends, the best boxes often balance fun with familiarity. Include a playful item that makes him smile, a useful item he will actually use, and a sentimental item that makes the box feel special. This combination ensures the gift is memorable without being over-the-top.
          </p>
          <p>
            A &ldquo;date night in&rdquo; box can be a strong choice: gourmet snacks, a playlist, a game, and a handwritten invitation for a night together. Or create an &ldquo;adventure&rdquo; box with a map, an experience voucher, and a travel keepsake for the next trip.
          </p>
          <p>
            The packaging should communicate warmth and intention. Choose masculine textures like leather, wood grain, or earthy linen. Add a custom label or band with a short message to make the box feel tailored.
          </p>
          <p>
            If you're sending a box for a special occasion, include one item that symbolizes your relationship—a photo, a ticket stub, or a note about a shared memory. That personal element is what transforms a nice gift into a romantic surprise.
          </p>
          <p>
            The best boyfriend surprise boxes speak to who he is and how he loves to be loved. When you create a box that feels both useful and meaningful, you give him a reminder that your love is both thoughtful and true.
          </p>
        </div>
      </div>
    </section>
  );
});