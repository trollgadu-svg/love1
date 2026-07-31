/**
 * Editorial sections — prose content for "What Is A Romantic Surprise Box?" and related.
 * Uses prose for rich text formatting with proper heading hierarchy.
 */
import { memo } from 'react';
import Link from 'next/link';
import {
  MEMORY_HIGHLIGHTS,
  LONG_DISTANCE_IDEAS,
  ANNIVERSARY_MILESTONES,
  DIY_IDEAS,
  LUXURY_IDEAS,
  PERSONALIZED_IDEAS,
} from '@/data/romantic-surprise-box-ideas/data';

/* ───────────────────────────────
   WhatIsSection
──────────────────────────────── */
export const WhatIsSection = memo(function WhatIsSection() {
  return (
    <section id="what-is-a-surprise-box" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="prose prose-amber prose-lg max-w-none">
          <h2>What Is A Romantic Surprise Box?</h2>
          <p>
            A romantic surprise box is more than a package. It is a story told through objects, notes,
            sensations, and the tension of anticipation. The moment the lid lifts, the recipient enters a
            carefully designed experience that feels as intimate as a private letter.
          </p>
          <p>
            At LoveVerse, we think of surprise boxes as modern keepsakes. They are containers of meaning,
            built from small gestures that add up to a single powerful message: I know you, I choose you,
            and I remember our journey together.
          </p>
          <p>
            In 2026, the most compelling romantic surprise boxes blend personalization with sensory detail.
            They are not just about what is inside, but how each item is arranged, how the notes are written,
            and how the reveal is orchestrated. That is where storytelling, emotion, and presentation converge.
          </p>
          <h3>Storytelling that makes a gift feel unforgettable</h3>
          <p>
            A romantic surprise box begins with a narrative. The story can be a celebration of first impressions,
            a tribute to shared trips, a promise for future adventures, or an expression of daily love. Every
            object in the box should support that story: a ticket stub from your first show, a handwritten note
            recalling a joke, a scent that brings back a sunset on the beach.
          </p>
          <h3>Emotional connection through details</h3>
          <p>
            Personalization is the heartbeat of a romantic surprise box. When you include someone's favorite
            chocolate, a custom song lyric, or a little object that only the two of you would understand, you
            create a connection that goes beyond the surface. These details demonstrate that the box was made
            with them in mind, and that is what turns a gift into a memory.
          </p>
          <h3>Anticipation and surprise psychology</h3>
          <p>
            Great surprise boxes harness anticipation. The packaging should hint at the experience without
            revealing too much. Layered envelopes, hidden notes, and thoughtful textures encourage curiosity
            as the recipient slowly discovers each item. This is the same psychology behind unboxing videos
            and the joy of opening a present: the journey is as important as the destination.
          </p>
          <h3>Presentation matters</h3>
          <p>
            The first thing your partner sees is the box itself. Choose a container that feels special, whether
            it is a velvet keepsake box, a handcrafted wooden crate, or a floral gift bag. Inside, use tissue,
            ribbons, and personalized cards to create an orderly, luxurious feeling. Presentation elevates
            ordinary items into a cohesive experience.
          </p>
          <h3>Why a surprise box is the perfect romantic gift</h3>
          <p>
            Surprise boxes are ideal for romantic gifting because they allow multiple layers of thought. A
            single box can hold a mix of practical treats, emotional keepsakes, and playful surprises. It is
            the closest thing to a mini celebration in a box—a moment your partner can open, savor, and remember.
          </p>
          <p>
            Whether the occasion is an anniversary, birthday, Valentine's Day, long-distance reunion, or
            simply a Tuesday when you want to say &ldquo;I love you,&rdquo; a romantic surprise box can bring
            warmth, wonder, and a refreshed sense of closeness.
          </p>
        </div>
      </div>
    </section>
  );
});

/* ───────────────────────────────
   WhyPersonalSection
──────────────────────────────── */
export const WhyPersonalSection = memo(function WhyPersonalSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="mx-auto max-w-7xl">
        <div className="prose prose-amber prose-lg max-w-none">
          <h2>Why Surprise Boxes Feel More Personal</h2>
          <p>
            A surprise box feels more personal than a single gift because it mirrors the way people build
            relationships: with many small moments rather than one grand gesture. Each item represents a memory,
            interest, or feeling, and together they create an impression of intimacy.
          </p>
          <h3>Thoughtfulness in every selection</h3>
          <p>
            Personal gifts require thought. A surprise box shows care because you chose multiple elements that
            align with the recipient's preferences, your shared history, and the occasion. That kind of
            selection is inherently personal.
          </p>
          <h3>Customization over consumption</h3>
          <p>
            In a world full of mass-produced gifts, a surprise box stands out precisely because it feels
            customized. When you add handwritten notes, tailored treats, and custom keepsakes, you shift the
            focus from the item itself to the meaning behind it.
          </p>
          <h3>Emotionally layered moments</h3>
          <p>
            A well-crafted box is layered emotionally. The first item might be playful, the second nostalgic,
            the third intimate. This sequence helps build a narrative that reflects the complexity of your
            relationship—fun, serious, loving, and memorable.
          </p>
          <h3>Built for both giving and receiving</h3>
          <p>
            The person giving the gift invests time and intention. The person receiving it experiences the
            reveal and the surprise. That shared emotional exchange makes surprise boxes inherently more
            meaningful than a single choice item.
          </p>
        </div>
      </div>
    </section>
  );
});

/* ───────────────────────────────
   MemoryBoxesSection
──────────────────────────────── */
export const MemoryBoxesSection = memo(function MemoryBoxesSection() {
  return (
    <section id="memory-boxes" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="text-sm uppercase tracking-[0.32em] text-amber-700">Memory Boxes</p>
          <h2 className="mt-4 text-4xl font-semibold text-gray-900">The Heart of LoveVerse</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="prose prose-amber prose-lg max-w-none">
            <p>
              Memory boxes are LoveVerse signature content. They are designed to preserve the happiest moments
              of your relationship in a beautifully curated container that can be opened again and again.
            </p>
            <p>
              A strong memory box is anchored by physical reminders: photos, tickets, notes, and small souvenirs.
              These items are often simple, but they are powerful because they are shared and specific.
            </p>
            <h3>What to include in your memory box</h3>
            <ul>
              {MEMORY_HIGHLIGHTS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              Start with a central keepsake, like a photo from your first date or a pressed flower from a trip.
              Surround it with supporting items that amplify the memory: a letter that explains the moment, a
              movie ticket from your first cinema outing, or a travel memento that sparks the same emotions.
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="space-y-5">
              <div className="rounded-3xl bg-amber-50 p-6">
                <h3 className="text-xl font-semibold text-gray-900">Memory Box Blueprint</h3>
                <p className="text-gray-600">Collect keepsakes, add handwritten notes, and choose packaging that feels timeless.</p>
              </div>
              <div className="rounded-3xl border border-amber-100 bg-white p-6">
                <h3 className="text-xl font-semibold text-gray-900">First Date Photo</h3>
                <p className="text-gray-600">Remind them of the moment your story began.</p>
              </div>
              <div className="rounded-3xl border border-amber-100 bg-white p-6">
                <h3 className="text-xl font-semibold text-gray-900">Movie Ticket</h3>
                <p className="text-gray-600">Capture the nostalgia of the first time you laughed together.</p>
              </div>
              <div className="rounded-3xl border border-amber-100 bg-white p-6">
                <h3 className="text-xl font-semibold text-gray-900">Future Plans Card</h3>
                <p className="text-gray-600">Add a promise of what you want to build together next.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

/* ───────────────────────────────
   LongDistanceSection
──────────────────────────────── */
export const LongDistanceSection = memo(function LongDistanceSection() {
  return (
    <section id="long-distance" className="py-16 px-4 sm:px-6 lg:px-8 bg-[#faf8f7]">
      <div className="mx-auto max-w-7xl">
        <div className="prose prose-amber prose-lg max-w-none">
          <h2>Long Distance Surprise Boxes</h2>
          <p>
            Long distance relationships deserve gifts that bridge the miles. A surprise box sent from afar
            should feel intimate, thoughtful, and comforting, reminding your partner that love can be present
            even when you are apart.
          </p>
          <h3>Long distance care package ideas</h3>
          <ul>
            {LONG_DISTANCE_IDEAS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            An effective long distance box blends nostalgia with practical comfort. Include handwritten letters,
            a playlist they can play when they miss you, familiar scents, and a small item that can be held to
            feel close.
          </p>
          <p>
            You can also create a ritual around the box. Send a &ldquo;watch this with me&rdquo; note, schedule
            an unboxing call, or mark a countdown calendar for the next time you will be together.
          </p>
        </div>
      </div>
    </section>
  );
});

/* ───────────────────────────────
   AnniversarySection
──────────────────────────────── */
export const AnniversarySection = memo(function AnniversarySection() {
  return (
    <section id="anniversary" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="prose prose-amber prose-lg max-w-none">
          <h2>Anniversary Surprise Boxes</h2>
          <p>
            Anniversary boxes are ideal for commemorating the milestones that matter most. They transform a date
            into a celebration of your shared history and your future together.
          </p>
          <h3>Milestones worth marking</h3>
          <ul>
            {ANNIVERSARY_MILESTONES.map((year) => (
              <li key={year}>{year}</li>
            ))}
          </ul>
          <p>
            For an anniversary gift box, emphasize sentimental items, a beautiful presentation, and a note that
            reflects on the year that passed. Include small tokens of the last 12 months and a promise for what
            comes next.
          </p>
        </div>
      </div>
    </section>
  );
});

/* ───────────────────────────────
   BirthdaySection
──────────────────────────────── */
export const BirthdaySection = memo(function BirthdaySection() {
  return (
    <section id="birthday" className="py-16 px-4 sm:px-6 lg:px-8 bg-amber-50">
      <div className="mx-auto max-w-7xl">
        <div className="prose prose-amber prose-lg max-w-none">
          <h2>Birthday Surprise Boxes</h2>
          <p>
            Birthday surprise boxes are an opportunity to celebrate the person as an individual. Build a box
            around their favorite treats, hobbies, and the special details that make their year uniquely theirs.
          </p>
          <p>
            Include one playful item, one pampering item, and one heartfelt note. This balance feels celebratory
            and deeply personal, and it turns the birthday into an experience rather than a single gift.
          </p>
        </div>
      </div>
    </section>
  );
});

/* ───────────────────────────────
   ValentineSection
──────────────────────────────── */
export const ValentineSection = memo(function ValentineSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8" id="valentines">
      <div className="mx-auto max-w-7xl">
        <div className="prose prose-amber prose-lg max-w-none">
          <h2>Valentine's Surprise Boxes</h2>
          <p>
            Valentine's surprise boxes are classic for a reason. They combine romance, intimacy, and small
            luxuries into one unforgettable package.
          </p>
          <p>
            For Valentine's Day, choose items that feel indulgent and sweet—a keepsake, a decadent treat, a
            soft candle, and a handwritten love letter. Make the presentation romantic with deep hues, floral
            details, or glittering accents.
          </p>
        </div>
      </div>
    </section>
  );
});

/* ───────────────────────────────
   ByOccasionSection
──────────────────────────────── */
export const ByOccasionSection = memo(function ByOccasionSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="prose prose-amber prose-lg max-w-none">
          <h2>Surprise Boxes By Occasion</h2>
          <p>
            The right surprise box can turn any celebration into an intimate memory. Beyond birthdays and
            anniversaries, LoveVerse boxes shine for holidays, proposals, and once-in-a-lifetime ceremonies.
          </p>
          <ul className="space-y-4">
            <li>
              <strong>Christmas Surprise Boxes</strong> — cozy seasonal treats, scented candles, warm notes, and
              small surprises that feel festive and heartfelt.
            </li>
            <li>
              <strong>New Year Surprise Boxes</strong> — a fresh start bundle with goal cards, celebration
              keepsakes, and tickets to a shared experience for the year ahead.
            </li>
            <li>
              <strong>Proposal Surprise Boxes</strong> — elegant presentation, symbolic keepsakes, and a
              heartfelt letter that creates the perfect lead-in to the big question.
            </li>
            <li>
              <strong>Wedding Surprise Boxes</strong> — thoughtful bridal or groom boxes with pampering treats,
              vow notebooks, and items that celebrate the wedding journey.
            </li>
          </ul>
          <p>
            Occasion-based boxes are all about context. They give every gift a purpose, helping you choose items
            that match the moment and elevate the meaning behind the surprise.
          </p>
        </div>
      </div>
    </section>
  );
});

/* ───────────────────────────────
   DIYSection
──────────────────────────────── */
export const DIYSection = memo(function DIYSection() {
  return (
    <section id="diy" className="py-16 px-4 sm:px-6 lg:px-8 bg-amber-50">
      <div className="mx-auto max-w-7xl">
        <div className="prose prose-amber prose-lg max-w-none">
          <h2>DIY Surprise Boxes</h2>
          <p>
            DIY romantic surprise boxes are among the most heartfelt gifts you can give. They let you control
            every detail, choose a theme that suits your partner, and demonstrate effort in a memorable way.
          </p>
          <h3>Materials that make DIY shine</h3>
          <p>
            Start with a quality container: a wooden box, decorative tin, or kraft gift box. Add tissue paper,
            ribbon, and printed labels to create a polished base. Accent the box with dried flowers, metallic
            stickers, or a custom tag.
          </p>
          <h3>Themes that feel intentional</h3>
          <p>
            Choose a theme before you shop. Themes help you stay focused and ensure the items work together.
            Popular DIY surprise box themes include memory boxes, spa nights, travel adventures, cozy movie
            nights, and celebration bundles.
          </p>
          <h3>Assembly guide for a beautiful finished gift</h3>
          <p>
            Layer your box carefully. Place the heaviest items at the bottom and use soft fillers to protect
            fragile pieces. Tuck notes between layers, and keep the most emotional item toward the top for a
            memorable reveal.
          </p>
          <h3>Packaging ideas to elevate the unboxing</h3>
          <p>
            Packaging is part of the gift. Wrap the box in a fabric ribbon, add a wax seal, or attach a custom
            tag. Use scented tissue paper or sprinkle a small amount of dried petals inside to make the unboxing
            feel luxurious.
          </p>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {DIY_IDEAS.map((idea) => (
            <div key={idea} className="rounded-3xl border border-white bg-white p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900">{idea}</h3>
              <p className="mt-3 text-gray-600">
                Build a box that is as meaningful as the moment it celebrates. Keep the concept simple and let
                the details do the work.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

/* ───────────────────────────────
   LuxurySection
──────────────────────────────── */
export const LuxurySection = memo(function LuxurySection() {
  return (
    <section id="luxury" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="prose prose-amber prose-lg max-w-none">
          <h2>Luxury Surprise Boxes</h2>
          <p>
            Luxury surprise boxes are about elevated choices: premium texture, designer treats, and a sense of
            indulgence. They are perfect for anniversaries, milestone birthdays, or when you want to create a
            truly special experience.
          </p>
          <p>
            Focus on one or two standout items and complement them with refined accessories. A handcrafted
            fragrance, artisanal chocolate, silk robe, or elegant candle can instantly make the box feel luxurious.
          </p>
          <h3>Luxury ideas worth considering</h3>
          <ul>
            {LUXURY_IDEAS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            For premium romance, pair luxury keepsakes with sensory touches like a linen sachet, velvet jewelry
            pouch, or curated playlist. The finer details make the gift feel like a celebration from the moment
            it is opened.
          </p>
          <p>
            Explore more luxury romantic gift inspiration in our dedicated section at{' '}
            <Link href="/gifts/luxury-romantic-gifts" className="font-semibold text-amber-700 hover:text-amber-900">
              Luxury Romantic Gifts
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
});

/* ───────────────────────────────
   PersonalizedSection
──────────────────────────────── */
export const PersonalizedSection = memo(function PersonalizedSection() {
  return (
    <section id="personalized" className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="mx-auto max-w-7xl">
        <div className="prose prose-amber prose-lg max-w-none">
          <h2>Personalized Surprise Boxes</h2>
          <p>
            Personalized surprise boxes are the truest expression of a relationship. They turn ordinary items
            into meaningful treasures and make each gift feel designed just for your partner.
          </p>
          <h3>Personalization ideas to add love</h3>
          <ul>
            {PERSONALIZED_IDEAS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            Custom touches can include engraved jewelry, photo prints, personalized packaging, names or
            coordinates, and stories written in your own words. Each detail adds emotional texture.
          </p>
          <p>
            If you want a prominent LoveVerse recommendation, our personalized gift guide is a great companion
            to this page. Visit{' '}
            <Link href="/gifts/personalized-romantic-gifts" className="font-semibold text-amber-700 hover:text-amber-900">
              Personalized Romantic Gifts
            </Link>{' '}
            for more ideas.
          </p>
        </div>
      </div>
    </section>
  );
});