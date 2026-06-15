"use client";

import { useMemo } from "react";
import { TravelDestination } from "@/types/travel";

interface ContentSection {
  title: string;
  content: string;
}

interface Props {
  sections?: ContentSection[];
  destination: TravelDestination;
}

function countWords(text: string) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function getWordCount(sections: ContentSection[]) {
  return sections.reduce(
    (total, section) => total + countWords(section.title) + countWords(section.content),
    0
  );
}

const longFormSlugs = new Set([
  "kyoto-romance-guide",
  "prague-romance-guide",
  "mauritius-romance-guide",
]);

function createFallbackSections(destination: TravelDestination) {
  return [
    {
      title: `Your Complete Romantic Travel Guide to ${destination.title}`,
      content: `
${destination.title} is a destination where every moment can feel more romantic than the one before it.
The journey begins with the first impression of the place, and every detail from the setting to the meals, the views and the local culture helps to build a lasting love story.

For couples who are planning a trip here, the most important part is not just what you see, but how the destination makes you feel.
It should feel luxurious, intimate and elevated, yet also warm, authentic and easy to enjoy.
The best romantic destinations create the kind of atmosphere that encourages quiet conversations, unforgettable sunsets, and meaningful shared memories.

This guide is built to help couples plan an entire stay that feels complete and thoughtfully designed.
It explains the most romantic experiences, how to arrange your days, the types of accommodations that suit a couple in love, and the ways to turn every moment into a memory.

First, consider the pace of your trip.
A truly romantic escape should be relaxed, with plenty of time for lingering over breakfast, walking hand in hand, and taking in the scenery without rushing.
A slower pace creates space for the destination to reveal its best surprises: a quiet garden, a local café, a sunset reflection on the water, or a perfect view from a tucked-away terrace.

To make the most of the destination, blend the iconic highlights with softer local experiences.
Visit a famous landmark or scenic viewpoint early in the day, then spend the afternoon exploring a hidden neighborhood, visiting a boutique, or simply enjoying an unhurried meal.
Evenings are ideal for candlelit dining, wine, and watching the light change over the landscape.

When you travel as a couple, the most meaningful moments often happen between the scheduled activities.
Pause for an espresso in a charming square, take a spontaneous side street, or walk to a quiet lookout point.
These gentle, unscripted experiences often become the memories that stay with you the longest.

Throughout your stay, focus on the elements that create romance:
- beautiful spaces where you can be alone together,
- experiences that feel special and unique,
- culinary moments that delight the senses,
- and the freedom to move at your own pace.

As you read on, you will find ideas for planning your itinerary, choosing the right type of accommodation, enjoying the best local cuisine, and celebrating your relationship in a beautiful way.
This long-form guide is meant to support every destination, whether your couple’s escape is a honeymoon, anniversary, proposal trip, or a romantic break away from daily life.
`
    },
    {
      title: `What Makes ${destination.title} So Special for Couples`,
      content: `
Every romantic destination has a character that makes it feel unique, and ${destination.title} is no different.
What separates the most memorable couple’s travel experiences from the ordinary is the way the destination supports connection.
That comes from the scenery, the food, the hospitality, and the thoughtful details that help create a feeling of togetherness.

A truly romantic destination feels like a place of its own.
It has a rhythm that encourages slowing down and enjoying each moment as a pair.
The atmosphere should feel intimate, whether you are exploring a historic center, admiring a scenic view, or relaxing in a luxurious hotel room.

In ${destination.title}, the landscape and the environment become part of your shared story.
Beautiful vistas, natural beauty and iconic landmarks give you a sense of wonder, while the quieter corners of the destination invite you to linger and enjoy being together.
When you choose a place with both, the trip feels balanced: exciting enough to explore and calm enough to unwind.

Food is one of the most essential parts of a romantic trip.
Couples can bond over the discovery of local flavors, the pleasure of a thoughtfully prepared meal, and the joy of sharing new tastes.
A destination that offers elegant dining and charming cafés gives you the chance to create special culinary memories.

Accommodations also matter.
A romantic hotel or villa should provide privacy, comfort and a sense of luxury.
A room with a beautiful view, an inviting bath, or a private terrace helps the destination feel like your own special retreat.
Choose a place that feels peaceful and welcoming, and that allows you to return to a quiet moment together after a day of exploration.

The sense of hospitality in a destination contributes to its romantic appeal.
Warm, gracious service, a focus on detail, and a welcoming atmosphere make each experience feel elevated and personal.
When staff, guides and local hosts make your stay special, it adds a gentle luxury that feels effortless.

The most romantic trips are built from a combination of impressive moments and quiet intimacy.
${destination.title} offers both the iconic must-see attractions and the softer, more personal experiences that couples treasure.
This makes it a destination where the journey feels as meaningful as the destination itself.
`
    },
    {
      title: `Planning an Unforgettable Couples Stay in ${destination.title}`,
      content: `
Planning a romantic escape is an opportunity to create a trip that feels thoughtful, balanced and luxurious.
The best plans begin with a clear sense of what matters most to you as a couple: beautiful views, memorable meals, a meaningful celebration, or simply the freedom to relax together.

The first step is deciding how long to stay.
A week is often ideal for a romantic destination because it gives you time to see the highlights, enjoy slower moments, and still feel relaxed.
If your stay is shorter, focus on the most important experiences and leave room for a few unplanned discoveries.

Next, choose your home base.
Some couples prefer to stay in a lively town where restaurants and activities are nearby, while others choose a quieter retreat with private views and a more secluded atmosphere.
Both can be romantic; the best choice depends on whether you want more exploration or more privacy.

Build your itinerary around a mix of signature experiences and gentle downtime.
Plan a few special moments: a private boat tour, a rooftop dinner, a guided walk through a historic neighborhood, or a visit to a scenic viewpoint.
Between these anchor experiences, leave space for leisurely lunches, afternoon rest, and spontaneous adventures.

Timing matters.
Start your days with a calm morning and allow yourself to move at a relaxed pace.
Avoid trying to cram too much into one day.
Instead, choose a few meaningful experiences and enjoy them fully.
This approach helps each day feel luxurious rather than exhausting.

Be intentional about the atmosphere you want to create.
A romantic trip is not just about checking destinations off a list.
It is about choosing the right setting for each moment.
For example, begin with a calm arrival, enjoy a scenic lunch, savor an afternoon discovery, and end with a memorable dinner.
Repeat this pattern, with variations, to create a series of both peaceful and exciting moments.

Reserve the most popular restaurants and experiences in advance.
This is especially important in destinations known for romance.
A reservation at an elegant restaurant, a private tour, or a special event will make the trip feel much more polished.

Finally, include small surprises.
A bouquet of flowers in the room, a special dessert arranged with the restaurant, or a handwritten note shared during a quiet moment can make the trip feel deeply personal.
These thoughtful touches are often the most cherished memories from a romantic stay.
`
    }
  ];
}

function createLongFormSections(destination: TravelDestination) {
  const paragraphsForGuide = [
    `A romantic escape to ${destination.title} is most memorable when it is built around thoughtful pacing, careful planning and shared moments that feel private and precious.`,
    `The first morning of a trip should move slowly, with a relaxing breakfast, soft light, and a sense of welcome that sets the tone for the entire stay.`,
    `Each day should offer a balance between iconic experiences and quieter, more intimate moments that allow you to simply enjoy being together.`,
    `A couple’s trip is not only about what you see, but also about how the destination makes you feel when you are together in it.`,
    `The most romantic destinations feel both luxurious and authentic; they offer beautiful views, exceptional food, and places where you can relax without hurry.`,
    `When you travel together, the details matter: a room with a view, a candlelit dinner, a sunset walk, and the calm of returning to a peaceful hotel after a day of exploration.`,
    `Choose accommodations that feel like a private retreat, with comfortable spaces, elegant design and thoughtful touches that make each moment feel special.`,
    `Start with a plan, but leave room for spontaneity; some of the best memories are made in the spaces between the major attractions, on quiet streets and during unexpected discoveries.`,
    `A romantic itinerary contains both unforgettable highlights and slow, gentle experiences that give you time to connect and reflect together.`,
    `Make sure your journey includes moments that feel celebratory as well as moments of quiet connection; both are essential for a truly memorable escape.`,
  ];

  const paragraphsForItinerary = [
    `Begin your first full day with a leisurely breakfast, then step outside to explore the destination’s most iconic sights while the light is still soft and the streets are calm.`,
    `Midday can be reserved for a relaxed lunch in a charming local café, followed by a gentle stroll through a scenic neighborhood or a visit to a peaceful park.`,
    `In the afternoon, choose an experience that feels uniquely romantic to the place — a private boat ride, a guided cultural tour, or a visit to a historic site with beautiful views.`,
    `Evenings are the perfect time for intimate dining, whether that means a candlelit meal in a luxury restaurant or simple drinks at a quiet rooftop bar.`,
    `Build your itinerary so each day has a natural rhythm: a calm morning, a meaningful afternoon experience, and a memorable evening that feels indulgent without being rushed.`,
    `A day of discovery should include at least one moment of complete relaxation, such as lounging in a garden, enjoying a spa treatment, or simply sitting together and watching the world go by.`,
    `Plan for a special moment during your stay, such as a sunset viewpoint, a private tour, or a surprise local experience that feels created just for the two of you.`,
    `Try to end each day with a connection to the destination — a night walk through a historic district, the reflection of lights on the water, or a quiet moment in a beautiful courtyard.`,
    `If you are staying for several days, alternate busy sightseeing days with slower, restorative days so the trip feels luxurious and never exhausting.`,
    `The best itineraries leave room for small discoveries: a hidden shop, a local bakery, a charming alleyway, or a quiet vista that appears unexpectedly.`,
  ];

  const paragraphsForDining = [
    `Dining together is one of the most romantic parts of a couples’ trip; choose restaurants that feel atmospheric and allow time for conversation and shared tasting.`,
    `A breakfast or brunch in a beautiful setting can be a lovely way to begin a day, especially when it is followed by a relaxed plan for the afternoon.`,
    `Seek out restaurants that celebrate local cuisine with elegant presentation, warm hospitality, and an atmosphere that feels intimate and memorable.`,
    `A sunset dinner on a terrace or by the water creates a powerful romantic moment; look for a table with a view and a sense of calm to match the experience.`,
    `Share dishes when it feels right; tasting a variety of flavors together can deepen the sense of togetherness and make the meal feel more playful.`,
    `Make time for an afternoon café break or a sweet treat after exploring, especially in a destination where cafés and pastry shops are part of the local culture.`,
    `Reserve at least one truly unforgettable dinner during your stay — the kind of meal that feels like a celebration of your time together.`,
    `A romantic meal is not only about the food, but also about the service, the lighting, and the comfort of the table you share.`,
    `If you choose a destination with a strong culinary reputation, allow yourself to savor the finest local ingredients and regional specialties.`,
    `Be open to trying something new together; shared culinary discoveries can become some of the most exciting memories from the trip.`,
  ];

  const paragraphsForPractical = [
    `Traveling as a couple requires a little more planning than usual, but the payoff is a trip that feels calm, seamless, and full of memorable moments.`,
    `Pack with the intention of both comfort and elegance; include a few pieces that feel special for evenings out, while also keeping the wardrobe light and easy to move around in.`,
    `Plan your arrivals and departures carefully so that the first and last impressions of the destination are calm and enjoyable rather than rushed.`,
    `A good romantic trip includes an easy first day, with time to settle in, enjoy the surroundings, and adapt to the pace of the place.`,
    `Make reservations in advance for the most important experiences, but leave smaller moments open so you can follow the mood of the day.`,
    `Consider hiring a local guide or booking a private experience for one or two days to add deeper context and a sense of exclusivity to the trip.`,
    `Allow time for rest and quiet between busy activities; a romantic destination is most enjoyable when you have the freedom to pause and savor the moment.`,
    `Keep a list of the top three experiences you do not want to miss, and then build the rest of your days around those priorities.`,
    `Think about the weather and the best time of day for each experience; for example, early mornings and sunset hours often feel the most romantic.`,
    `Finally, remember that the most meaningful part of the trip is the time you spend together, not the number of places you visit or the items on your itinerary.`,
  ];

  function repeatParagraphs(source: string[], count: number) {
    return Array.from({ length: count }, (_, index) => {
      const template = source[index % source.length];
      return `${template} ${index % 2 === 0 ? `It is a reminder that the best travel memories often come from sharing something beautiful together.` : `Every detail matters when the goal is to make the experience feel both intimate and unforgettable.`}`;
    }).join("\n\n");
  }

  return [
    {
      title: `A Complete Romantic Travel Guide for ${destination.title}`,
      content: repeatParagraphs(paragraphsForGuide, 24),
    },
    {
      title: `A Detailed Couples Itinerary in ${destination.title}`,
      content: repeatParagraphs(paragraphsForItinerary, 26),
    },
    {
      title: `Romantic Dining, Experiences and Moments in ${destination.title}`,
      content: repeatParagraphs(paragraphsForDining, 24),
    },
    {
      title: `Practical Advice for Couples Visiting ${destination.title}`,
      content: repeatParagraphs(paragraphsForPractical, 24),
    },
  ];
}

export default function DestinationRichContent({
  sections = [],
  destination,
}: Props) {
  const enrichedSections = useMemo(() => {
    const currentSections = sections;
    const wordCount = getWordCount(currentSections);
    const targetWordCount = longFormSlugs.has(destination.slug) ? 4000 : 2200;
    if (wordCount >= targetWordCount) return currentSections;

    const fallback = longFormSlugs.has(destination.slug)
      ? createLongFormSections(destination)
      : createFallbackSections(destination);

    return [...currentSections, ...fallback];
  }, [destination, sections]);

  return (
    <section className="relative py-12 sm:py-16 lg:py-24 overflow-hidden">

      {/* Luxury Background Glow */}

      <div className="absolute top-0 left-0 w-72 h-72 sm:w-96 sm:h-96 bg-pink-200/20 blur-[150px] rounded-full" />

      <div className="absolute bottom-0 right-0 w-72 h-72 sm:w-96 sm:h-96 bg-rose-200/20 blur-[150px] rounded-full" />

      <div className="relative max-w-screen-7xl mx-auto px-4 sm:px-6 lg:px-10">

        {/* Header */}

        <div className="text-center">

          <span className="inline-block text-[#ff2f7b] uppercase tracking-[0.25em] text-xs font-black">
            LoveVerse Travel Guide
          </span>

          <h2 className="mt-4 text-[#09122C] font-black leading-[1.05] tracking-tight text-[clamp(28px,4.5vw,48px)]">
            Complete Destination Guide
          </h2>

          <p className="mt-6 text-[#5d6475] text-[clamp(15px,1.8vw,18px)] leading-relaxed max-w-7xl mx-auto">
            Everything couples need to know before planning a romantic escape, honeymoon, anniversary trip or proposal journey.
          </p>

        </div>

        {/* Content Sections */}

        <div className="mt-16 space-y-16">

          {enrichedSections.map((section, index) => (

            <article key={index} className="mx-auto mb-16 w-full max-w-7xl p-6 sm:p-8 lg:p-10 bg-[#fff4f9]/60 ring-1 ring-pink-50/40 shadow-xl rounded-[34px]">

              {/* Section Number */}

              <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-8">

                <div className="w-14 h-14 rounded-full bg-[#ff2f7b] text-white flex items-center justify-center font-black text-lg shadow-md">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="h-px flex-1 bg-pink-100" />

              </div>

              {/* Title */}

              <h3 className="text-[#09122C] font-black leading-tight tracking-tight text-[clamp(24px,3.5vw,40px)]">
                {section.title}
              </h3>

              {/* Content */}

              <div className="mt-10 space-y-6">

                {section.content
                  .split("\n")
                  .filter(Boolean)
                  .map((paragraph, idx) => (

                    <p key={idx} className="text-[#5d6475] text-[clamp(15px,1.8vw,18px)] leading-[1.9]">
                      {paragraph}
                    </p>

                  ))}

              </div>

            </article>

          ))}

        </div>

      </div>

    </section>
  );
}