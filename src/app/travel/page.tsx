import TravelHero from "@/components/travel/TravelHero";
import TravelCard from "@/components/travel/TravelCard";

import { romanticDestinations } from "@/data/travel/romanticDestinations";
import { honeymoonDestinations } from "@/data/travel/honeymoonDestinations";
import { proposalDestinations } from "@/data/travel/proposalDestinations";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title:
    "Best Romantic Destinations, Honeymoon Guides & Proposal Ideas | LoveVerse",

  description:
    "Discover romantic destinations, honeymoon guides, proposal destinations, luxury couple getaways, travel itineraries and unforgettable love-inspired adventures worldwide.",

  keywords: [
    "romantic destinations",
    "honeymoon destinations",
    "proposal destinations",
    "couple travel",
    "luxury honeymoon",
    "romantic getaways",
    "travel for couples",
    "best honeymoon destinations",
    "best proposal destinations",
    "LoveVerse",
  ],

  alternates: {
    canonical: "https://myloveverse.com/travel",
  },

  openGraph: {
    title:
      "Best Romantic Destinations, Honeymoon Guides & Proposal Ideas",
    description:
      "Explore the world's most romantic destinations, luxury honeymoons and unforgettable proposal locations.",
    url: "https://myloveverse.com/travel",
    siteName: "LoveVerse",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Best Romantic Destinations, Honeymoon Guides & Proposal Ideas",
    description:
      "Explore romantic travel inspiration from around the world.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function TravelPage() {
  const featuredDestinations = [
    ...romanticDestinations.slice(0, 2),
    ...honeymoonDestinations.slice(0, 2),
    ...proposalDestinations.slice(0, 2),
  ];

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "LoveVerse Travel",
    description:
      "Romantic destinations, honeymoon guides and proposal destinations.",
    url: "https://myloveverse.com/travel",
  };

  return (
    <main className="bg-[#fff8fb] overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />

      {/* HERO */}
      <TravelHero />

      <section className="max-w-5xl mx-auto px-6 py-16 text-center">
  <h1 className="text-5xl font-black text-[#09122C]">
    Romantic Travel Guides For Couples
  </h1>

  <p className="mt-6 text-lg text-gray-600 leading-relaxed">
    Explore the world's most romantic destinations,
    luxury honeymoon escapes, proposal destinations,
    couple travel itineraries and unforgettable love
    stories. Whether you're planning a surprise proposal,
    dream honeymoon or romantic getaway, LoveVerse helps
    couples discover extraordinary experiences.
  </p>
</section>

      {/* FEATURED DESTINATIONS */}
      <section className="pb-24 px-6 lg:px-10">

        <div className="max-w-[1500px] mx-auto">

          <div className="text-center mb-14">

            <span className="text-[#ff2f7b] font-black tracking-[0.2em] uppercase text-xs">
              Featured Escapes
            </span>

            <h2 className="mt-4 text-[#09122C] font-black
            text-[36px]
            sm:text-[48px]
            lg:text-[56px]
            leading-[1.05]">

              Romantic Destinations
              <span className="block">
                Worth Falling In Love With
              </span>

            </h2>

          </div>

          <div
            className="
            grid
            grid-flow-col
            md:grid-flow-row
            gap-6
            md:grid-cols-2
            xl:grid-cols-4
            overflow-x-auto
            md:overflow-visible
            snap-x
            snap-mandatory
            px-4
            md:px-0
            pb-6
            md:pb-0
          "
            style={{ gridAutoColumns: 'minmax(280px, 1fr)' }}
          >

            {featuredDestinations.map((destination) => (
              <div
                key={destination.slug}
                className="snap-center min-w-[240px] md:min-w-0"
              >
                <TravelCard
                  destination={destination}
                />
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* ROMANTIC DESTINATIONS */}

      <section className="pb-24 px-6 lg:px-10">

        <div className="max-w-[1500px] mx-auto">

          <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 text-center md:text-left gap-6 md:gap-0">

            <div>

              <span className="text-[#ff2f7b] font-black tracking-[0.2em] uppercase text-xs">
                Romantic Destinations
              </span>

              <h2 className="mt-3 text-[#09122C]
              font-black
              text-[30px]
              sm:text-[36px]
              md:text-[44px]
              leading-[1.1]">

                Dreamy Places
                For Couples

              </h2>

            </div>

            <Link
              href="/travel/romantic-destinations"
              className="hidden md:flex items-center gap-2 text-[#ff2f7b] font-black"
            >
              Explore All

              <ArrowRight size={18} />

            </Link>

          </div>

          <div
            className="
            grid
            grid-flow-col
            md:grid-flow-row
            gap-6
            md:grid-cols-2
            xl:grid-cols-4
            overflow-x-auto
            md:overflow-visible
            snap-x
            snap-mandatory
            px-4
            md:px-0
            pb-6
            md:pb-0
          "
            style={{ gridAutoColumns: 'minmax(280px, 1fr)' }}
          >

            {romanticDestinations.slice(0, 4).map((item) => (
              <div
                key={item.slug}
                className="snap-center min-w-[240px] md:min-w-0"
              >
                <TravelCard
                  destination={item}
                />
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* HONEYMOON DESTINATIONS */}

      <section className="pb-24 px-6 lg:px-10">

        <div className="max-w-[1500px] mx-auto">

          <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 text-center md:text-left gap-6 md:gap-0">

            <div>

              <span className="text-[#ff2f7b] font-black tracking-[0.2em] uppercase text-xs">
                Honeymoon Escapes
              </span>

              <h2 className="mt-3 text-[#09122C]
              font-black
              text-[30px]
              sm:text-[36px]
              md:text-[44px]
              leading-[1.1]">

                Luxury Honeymoon
                Experiences

              </h2>

            </div>

            <Link
              href="/travel/honeymoon-destinations"
              className="hidden md:flex items-center gap-2 text-[#ff2f7b] font-black"
            >
              Explore All

              <ArrowRight size={18} />

            </Link>

          </div>

          <div
            className="
            grid
            grid-flow-col
            md:grid-flow-row
            gap-6
            md:grid-cols-2
            xl:grid-cols-4
            overflow-x-auto
            md:overflow-visible
            snap-x
            snap-mandatory
            px-4
            md:px-0
            pb-6
            md:pb-0
          "
            style={{ gridAutoColumns: 'minmax(280px, 1fr)' }}
          >

            {honeymoonDestinations.slice(0, 4).map((item) => (
              <div
                key={item.slug}
                className="snap-center min-w-[240px] md:min-w-0"
              >
                <TravelCard
                  destination={item}
                />
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* PROPOSAL DESTINATIONS */}

      <section className="pb-24 px-6 lg:px-10">

        <div className="max-w-[1500px] mx-auto">

          <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 text-center md:text-left gap-6 md:gap-0">

            <div>

              <span className="text-[#ff2f7b] font-black tracking-[0.2em] uppercase text-xs">
                Proposal Destinations
              </span>

              <h2 className="mt-3 text-[#09122C]
              font-black
              text-[30px]
              sm:text-[36px]
              md:text-[44px]
              leading-[1.1]">

                Perfect Places
                To Pop The Question

              </h2>

            </div>

            <Link
              href="/travel/proposal-destinations"
              className="hidden md:flex items-center gap-2 text-[#ff2f7b] font-black"
            >
              Explore All

              <ArrowRight size={18} />

            </Link>

          </div>

          <div
            className="
            grid
            grid-flow-col
            md:grid-flow-row
            gap-6
            md:grid-cols-2
            xl:grid-cols-4
            overflow-x-auto
            md:overflow-visible
            snap-x
            snap-mandatory
            px-4
            md:px-0
            pb-6
            md:pb-0
          "
            style={{ gridAutoColumns: 'minmax(280px, 1fr)' }}
          >

            {proposalDestinations.slice(0, 4).map((item) => (
              <div
                key={item.slug}
                className="snap-center min-w-[240px] md:min-w-0"
              >
                <TravelCard
                  destination={item}
                />
              </div>
            ))}

          </div>

        </div>

      </section>
      <section className="max-w-7xl mx-auto px-6 pb-24">

<h2 className="text-4xl font-black mb-8">
Popular Travel Guides
</h2>

<div className="grid md:grid-cols-3 gap-6">

<Link href="/travel/honeymoon-destinations/paris-honeymoon-guide">
Paris Honeymoon Guide
</Link>

<Link href="/travel/honeymoon-destinations/maldives-honeymoon-guide">
Maldives Honeymoon Guide
</Link>

<Link href="/travel/proposal-destinations/paris-proposal-guide">
Paris Proposal Guide
</Link>

<Link href="/travel/proposal-destinations/goa-proposal-guide">
Goa Proposal Guide
</Link>

<Link href="/travel/romantic-destinations/santorini-romantic-guide">
Santorini Romantic Guide
</Link>

</div>

</section>

<section className="max-w-5xl mx-auto px-6 pb-24">
  <h2 className="text-4xl font-black text-[#09122C] mb-8">
    Best Romantic Destinations In The World
  </h2>

  <p className="text-lg leading-relaxed text-gray-700">
    From the overwater villas of the Maldives to the
    charming streets of Paris, LoveVerse helps couples
    discover the world's most romantic destinations.
    Explore honeymoon guides, proposal destinations,
    luxury hotels and unforgettable travel experiences
    designed for couples seeking romance and adventure.
  </p>
</section>

      {/* LOVEVERSE CTA */}

      <section className="pb-32 px-6 lg:px-10">

        <div className="max-w-[1500px] mx-auto">

          <div className="relative overflow-hidden rounded-[50px]
          bg-gradient-to-br
          from-[#ff2f7b]
          via-[#ff4b92]
          to-[#ff6ba5]
          p-10
          sm:p-16
          lg:p-24">

            <div className="max-w-4xl mx-auto text-center">

              <h2 className="
              text-white
              font-black
              text-[40px]
              sm:text-[56px]
              lg:text-[64px]
              leading-[1.0]
              tracking-[-2px]
              ">

                Ready To Create
                <span className="block">
                  Your Own Love Story?
                </span>

              </h2>

              <p className="
              mt-8
              text-white/80
              text-lg
              sm:text-xl
              leading-relaxed
              ">

                Explore breathtaking destinations,
                dream honeymoons and unforgettable
                romantic experiences around the world.

              </p>

              <Link
                href="/share-your-story"
                className="
                inline-flex
                mt-10
                items-center
                justify-center
                h-[64px]
                px-10
                rounded-full
                bg-white
                text-[#09122C]
                font-black
                "
              >
                Share Your Love Story
              </Link>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}