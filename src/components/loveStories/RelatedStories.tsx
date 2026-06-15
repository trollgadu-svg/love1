"use client";

import StoryCard from "./StoryCard";

export default function RelatedStories({
  stories,
}: {
  stories: any[];
}) {

  return (
    <section className="relative overflow-hidden bg-[#fff8fb] py-14 sm:py-20 lg:py-28">

      {/* BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute top-0 left-[-150px] w-[280px]
h-[280px]
sm:w-[500px]
sm:h-[500px] bg-pink-100/40 blur-[160px] rounded-full" />

        <div className="absolute bottom-0 right-[-150px] w-[500px] h-[500px] bg-rose-100/40 blur-[160px] rounded-full" />

      </div>

      <div className="relative max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10">

        {/* HEADER */}
        <div className="
flex
flex-col
lg:flex-row
lg:items-end
lg:justify-between
gap-6
lg:gap-10
mb-10
sm:mb-16
lg:mb-20
">

          <div>

            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white border border-pink-100 shadow-sm text-pink-500 text-[10px]
sm:text-[11px] font-black tracking-[0.18em] uppercase mb-5
sm:mb-8">

              ❤️ Continue Reading

            </div>

            <h2 className="text-[#09122C] text-[36px]
sm:text-[56px]
md:text-[72px]
lg:text-[100px] leading-[0.92] tracking-[-2px]
sm:tracking-[-3px] font-black max-w-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>

              More Emotional
              <span className="block text-pink-500">
                Love Stories
              </span>

            </h2>

          </div>

          <p className="max-w-2xl text-[#5f6675] text-[15px]
sm:text-[18px]
lg:text-[24px]
leading-[1.8]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>

            Discover unforgettable emotional journeys,
            soulmate moments, heartbreak memories and
            beautiful forever stories written from the heart.

          </p>

        </div>

        {/* STORIES */}
        <div
  className="
  grid
  grid-cols-1
  sm:grid-cols-2
  xl:grid-cols-3
  gap-5
  sm:gap-6
  lg:gap-8
"
>

        {stories.map((story, index) => (
  <div key={index}>
    <StoryCard story={story} />
  </div>
))}
        </div>

      </div>

    </section>
  );
}